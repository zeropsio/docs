'use strict';

const vm = require('vm');
const fs = require('fs');
const nodePath = require('path');

// Converters: MDX/JSX -> Markdown.
//
// Each `convert*` function takes a string of MDX/HTML and returns a string with
// the matching component(s) replaced by readable markdown. Converters that need
// data resolution take a `(content, siteDir)` signature and a `getDataJson`
// loader is injected from the host plugin.
//
// Kept as pure regex/string functions so they can be unit-tested without
// pulling in Docusaurus or fs.

// ----- helpers ----------------------------------------------------------

function getAttr(attrs, name) {
    if (!attrs) return null;
    const re = new RegExp(`${name}=["']([^"']*)["']`);
    const m = attrs.match(re);
    return m ? m[1] : null;
}

// Find the index of the closing brace that matches the opening brace at
// `openIdx`. Respects nested braces and `'`/`"`/`` ` `` string literals.
// Returns -1 if not found.
function findMatchingBrace(str, openIdx) {
    if (str[openIdx] !== '{') return -1;
    let depth = 0;
    let inString = null; // ', ", `, or null
    for (let i = openIdx; i < str.length; i++) {
        const ch = str[i];
        const prev = i > 0 ? str[i - 1] : '';
        if (inString) {
            if (ch === inString && prev !== '\\') inString = null;
            continue;
        }
        if (ch === "'" || ch === '"' || ch === '`') {
            inString = ch;
            continue;
        }
        if (ch === '{') depth++;
        else if (ch === '}') {
            depth--;
            if (depth === 0) return i;
        }
    }
    return -1;
}

// Walk a JSX-array literal body (without the wrapping [ ]) and yield each
// top-level object item as a raw string. Strips outer { }.
function splitTopLevelObjects(arrayBody) {
    const items = [];
    let i = 0;
    while (i < arrayBody.length) {
        while (i < arrayBody.length && arrayBody[i] !== '{') i++;
        if (i >= arrayBody.length) break;
        const close = findMatchingBrace(arrayBody, i);
        if (close === -1) break;
        items.push(arrayBody.slice(i + 1, close));
        i = close + 1;
    }
    return items;
}

// ----- code samples -----------------------------------------------------

// A code sample is not page markup: its `import` lines, tags and blank lines stay as written. `keep` takes every
// fenced block out before the page is cleaned and leaves a mark in its place, `restore` puts the blocks back at the
// indentation their marks have by then. Call `keep` again after a step that writes blocks of its own.
function codeKeeper() {
    const kept = [];
    const mark = (at) => `@@code-${at}@@`;
    return {
        keep(content) {
            const out = [];
            let open = null;
            for (const line of content.split('\n')) {
                const fence = line.match(/^([ \t]*)(`{3,}|~{3,})([^`]*)$/);
                if (!open) {
                    if (fence) open = { indent: fence[1], fence: fence[2], lines: [line] };
                    else out.push(line);
                    continue;
                }
                open.lines.push(line);
                if (fence && fence[2][0] === open.fence[0] && fence[2].length >= open.fence.length && !fence[3].trim()) {
                    const { indent, lines } = open;
                    kept.push(lines.map((text) => (text.startsWith(indent) ? text.slice(indent.length) : text.trimStart())));
                    out.push(indent + mark(kept.length - 1));
                    open = null;
                }
            }
            // A block without an end is no block: its lines stay where they were
            return (open ? [...out, ...open.lines] : out).join('\n');
        },
        restore(content) {
            return content.replace(/([ \t]*)@@code-(\d+)@@/g, (_, indent, at) =>
                kept[at].map((text) => (text ? indent + text : text)).join('\n'));
        },
    };
}

// ----- existing converters (kept here so tests can import them too) -----

function convertTabsToMarkdown(content) {
    const tabsPattern = /<Tabs[^>]*>([\s\S]*?)<\/Tabs>/g;
    return content.replace(tabsPattern, (_, tabsContent) => {
        // Attributes in any order, quoted with ' or ", so that a label like '"Cannot find module"' still matches.
        const tabItemPattern = /<TabItem\b([^>]*)>([\s\S]*?)<\/TabItem>/g;
        const result = [];
        let match;
        while ((match = tabItemPattern.exec(tabsContent)) !== null) {
            const [, attrs, itemContent] = match;
            const quoted = (name) => {
                const m = attrs.match(new RegExp(`\\b${name}=(["'])([\\s\\S]*?)\\1`));
                return m ? m[2] : null;
            };
            const label = quoted('label') || quoted('value') || '';
            // Take off only the indentation that all lines share, so that code inside the tab keeps its own.
            const lines = itemContent.split('\n');
            const shared = Math.min(
                ...lines.filter(line => line.trim()).map(line => line.match(/^ */)[0].length),
            );
            const cleanContent = lines
                .map(line => line.slice(Number.isFinite(shared) ? shared : 0))
                .join('\n')
                .trim();
            result.push(`**${label}:**\n\n${cleanContent}`);
        }
        return result.join('\n\n---\n\n');
    });
}

function convertDetailsToMarkdown(content) {
    const detailsPattern = /<details>\s*<summary>(<strong>)?([^<]+)(<\/strong>)?<\/summary>([\s\S]*?)<\/details>/g;
    return content.replace(detailsPattern, (_, __, summaryText, ___, detailsContent) => {
        const cleanContent = detailsContent
            .split('\n')
            .map(line => line.trim())
            .filter(line => line.length > 0)
            .join('\n')
            .trim();
        return `### ${summaryText.trim()}\n\n${cleanContent}`;
    });
}

function convertFAQToMarkdown(content) {
    content = content.replace(
        /<FAQItem\s+question="([^"]+)"\s*>([\s\S]*?)<\/FAQItem>/g,
        (_, question, answer) => `**Question: ${question}**\n\n${answer.trim()}\n`
    );
    content = content.replace(/<FAQ>([\s\S]*?)<\/FAQ>/g, (_, c) => c);
    return content;
}

// ----- new converters ---------------------------------------------------

// Map Note `type` -> Docusaurus admonition keyword.
const NOTE_TYPE_TO_ADMONITION = {
    tip: 'tip',
    success: 'tip',
    check: 'tip',
    warning: 'warning',
    error: 'danger',
    default: 'note',
};

function convertNoteToMarkdown(content) {
    return content.replace(
        /<Note(\s+[^>]*)?>([\s\S]*?)<\/Note>/g,
        (_, attrs, body) => {
            const type = getAttr(attrs, 'type') || 'default';
            const title = getAttr(attrs, 'title');
            const admonition = NOTE_TYPE_TO_ADMONITION[type] || 'note';
            const trimmedBody = body.trim();
            const titlePart = title ? `[${title}]` : '';
            return `\n:::${admonition}${titlePart}\n\n${trimmedBody}\n\n:::\n`;
        }
    );
}

// Convert <AsciiGraph>{`...`}<span>{`...`}</span>{`...`}</AsciiGraph> blocks
// to fenced code blocks. The component renders a <pre>; in markdown that's a
// triple-backtick block. Strips inline span highlights (text preserved).
// <AsciiGraph name="…" /> takes its text from src/components/AsciiGraph/graphs.js.
function convertAsciiGraphToMarkdown(content) {
    content = content.replace(/<AsciiGraph\b[^>]*?\bname=["']([^"']+)["'][^>]*?\/>/g, (_, name) => {
        const graph = asciiGraphs()[name];
        if (!graph) {
            // Dropped, because a tag left in place would let the children-based pattern below match up to a later </AsciiGraph>.
            console.warn(`[markdown-source-plugin] No AsciiGraph named "${name}" in graphs.js`);
            return '';
        }
        return `\n\`\`\`text\n${graph.text}\n\`\`\`\n`;
    });
    return content.replace(
        /<AsciiGraph(\s+[^>]*)?>([\s\S]*?)<\/AsciiGraph>/g,
        (_, _attrs, body) => {
            // Strip span wrappers (keep their inner text)
            let stripped = body
                .replace(/<span\b[^>]*>/g, '')
                .replace(/<\/span>/g, '');
            // Unwrap JSX template literals: {`text`} -> text. The text inside
            // backticks can span newlines but cannot contain a backtick.
            stripped = stripped.replace(/\{`([^`]*)`\}/g, '$1');
            // Drop any remaining `{` / `}` artifacts at boundaries that aren't
            // followed by template literal content (defensive — shouldn't fire
            // on well-formed input).
            stripped = stripped.replace(/^\s*\n+|\n+\s*$/g, '');
            return `\n\`\`\`text\n${stripped}\n\`\`\`\n`;
        }
    );
}

function asciiGraphs() {
    return require(nodePath.join(__dirname, '../../components/AsciiGraph/graphs.js'));
}

// <Diagram name="…" /> is a drawing. Its text version is in src/components/Diagram/texts.js.
function convertDiagramToMarkdown(content) {
    return content.replace(/<Diagram\b[^>]*?\bname=["']([^"']+)["'][^>]*?\/>/g, (_, name) => {
        const diagram = require(nodePath.join(__dirname, '../../components/Diagram/texts.js'))[name];
        if (!diagram) {
            console.warn(`[markdown-source-plugin] No Diagram named "${name}" in texts.js`);
            return '';
        }
        return `\n**${diagram.title}**\n\n${diagram.text}\n`;
    });
}

// Find each <DocCardList ... items={[...]} ... /> (or with explicit close)
// and replace with a markdown bullet list. Uses brace-balanced scanning so
// that `]` characters inside the items array (e.g. Icons['rocket-launch'])
// don't terminate the match early.
// The row that links a shared page to Mate and Box (<div className="z-where">) -> one line of links.
// Pictures of the dashboard (<Shot />), product marks (<Mark />) and logos (<Logo />) have nothing to add in text.
// The tick and the cross of the text (<Yes />, <No />, <Part />) are their words: "Yes: " before a sentence, "Yes" alone in a cell.
function convertWhereToMarkdown(content) {
    return content
        .replace(/<Part\s*\/>/g, '<Partly />')
        .replace(/<(Yes|No|Partly)\s*\/>(?:[ \t]+(?=[^|\s]))?/g, (mark, word) => (/\s$/.test(mark) ? `${word}: ` : word))
        // A mark or a logo inside a sentence leaves the space between the words around it
        .replace(/([ \t]*)<(?:Mark|Logo)\b[^>]*?\/>([ \t]*)/g, (_, before, after) => (before && after ? ' ' : ''))
        .replace(/\n?[ \t]*<Shot\b[^>]*?\/>[ \t]*\n?/g, '')
        .replace(/<div className="z-where">\s*([\s\S]*?)\s*<\/div>/g, (_, inner) => {
            const links = inner.match(/^- .*$/gm) || [];
            const label = inner.replace(/^- .*$/gm, '').trim();
            return `${label} ${links.map((line) => line.slice(2)).join(', ')}`;
        });
}

// What only lays a page out has nothing to say in text:
// a part that folds (<Fold>) is its heading and its text, a <div> or a <section> is its content, the list that jumps to the
// four sections of the home page repeats them, and the link around a section's name and headline there (z-home__head)
// becomes the linked name and a heading. A label in a <div> of its own line stands out as bold text.
function convertLayoutToMarkdown(content) {
    return content
        .replace(/^[ \t]*<\/?Fold>[ \t]*\n?/gm, '')
        .replace(/<nav className="z-home__jump"[\s\S]*?<\/nav>\n*/g, '')
        .replace(
            /<Link className="z-home__head" to="([^"]+)">\s*<span className="z-home__name">([\s\S]*?)<\/span>\s*<h2[^>]*>([\s\S]*?)<\/h2>\s*<\/Link>/g,
            (_, to, name, headline) => {
                const text = (html) => html
                    .replace(/<br\s*\/?>/g, ' ')
                    .replace(/<strong>([\s\S]*?)<\/strong>/g, '**$1**')
                    .replace(/<[^>]+>/g, '')
                    .replace(/\s+/g, ' ')
                    .trim();
                return `**[${text(name)}](${to})**\n\n## ${text(headline)}`;
            },
        )
        // The title of the page already is the heading of the text
        .replace(/^<h1>([\s\S]*?)<\/h1>$/gm, (_, title) => title.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim())
        .replace(/^[ \t]*<div\b[^>]*>([^<\n]+)<\/div>[ \t]*$/gm, (_, label) => `**${label.trim()}**`)
        .replace(/^[ \t]*<\/?(?:div|section)\b[^>]*>[ \t]*\n*/gm, '');
}

// The lists a page keeps in code (export const languages = […]) leave the text, and <GroupCards heading="…" items={languages} />
// becomes the heading and a list of links.
function convertExportedListsToMarkdown(content) {
    const lists = {};
    let out = content;
    let found;
    while ((found = out.match(/^export const (\w+) = (?=\[)/m))) {
        const start = found.index + found[0].length;
        const end = out.slice(start).search(/^\];?[ \t]*$/m);
        if (end === -1) break;
        const literal = out.slice(start, start + end + 1);
        lists[found[1]] = vm.runInNewContext(`(${literal})`, {}, { timeout: 1000 });
        out = out.slice(0, found.index) + out.slice(start + end).replace(/^\];?[ \t]*\n*/, '');
    }
    return out.replace(/<GroupCards\s+heading="([^"]+)"\s+items=\{(\w+)\}\s*\/>/g, (match, heading, name) => {
        if (!Array.isArray(lists[name])) {
            console.warn(`[markdown-source-plugin] No list named "${name}" for ${match}`);
            return '';
        }
        return `**${heading}**\n\n${lists[name].map((item) => `- [${item.name}](${item.link})`).join('\n')}`;
    });
}

// <ResourceTable resources={{ cpu: { min: '1' } }} /> -> the table it draws, with the defaults it fills in.
function convertResourceTableToMarkdown(content) {
    return content.replace(/^([ \t]*)<ResourceTable\b(?:\s+resources=\{([\s\S]*?)\})?\s*\/>/gm, (_, indent, literal) => {
        // eslint-disable-next-line global-require
        const defaults = require('../../components/ResourceTable/defaults.cjs');
        const given = literal ? vm.runInNewContext(`(${literal})`, {}, { timeout: 1000 }) : {};
        const rows = Object.keys(defaults).map((key) => ({ ...defaults[key], ...given[key] }));
        return ['| Resource | Minimum | Maximum |', '| --- | --- | --- |', ...rows.map((row) => `| ${row.name} | ${row.min} | ${row.max} |`)]
            .map((line) => indent + line)
            .join('\n');
    });
}

function convertDocCardListToMarkdown(content) {
    const TAG = '<DocCardList';
    const out = [];
    let cursor = 0;

    while (cursor < content.length) {
        const start = content.indexOf(TAG, cursor);
        if (start === -1) {
            out.push(content.slice(cursor));
            break;
        }
        out.push(content.slice(cursor, start));

        // Find items={...} within the tag's open marker. Scan forward until
        // we hit `/>` or `>` at depth 0 (outside string/braces).
        const itemsKeyIdx = content.indexOf('items={', start);
        if (itemsKeyIdx === -1) {
            // Malformed tag — drop the literal `<DocCardList` to avoid infinite loop.
            cursor = start + TAG.length;
            continue;
        }
        const braceOpen = itemsKeyIdx + 'items='.length;
        const braceClose = findMatchingBrace(content, braceOpen);
        if (braceClose === -1) {
            cursor = start + TAG.length;
            continue;
        }
        // Find tag close (`/>` or `>` followed by `</DocCardList>`)
        let i = braceClose + 1;
        while (i < content.length && content[i] !== '>') i++;
        let tagEnd;
        if (i >= content.length) {
            tagEnd = content.length;
        } else if (content[i - 1] === '/') {
            tagEnd = i + 1;
        } else {
            const closeTag = content.indexOf('</DocCardList>', i);
            tagEnd = closeTag !== -1 ? closeTag + '</DocCardList>'.length : i + 1;
        }

        const itemsLiteral = content.slice(braceOpen + 1, braceClose).trim();
        const arrayBody = itemsLiteral.startsWith('[') && itemsLiteral.endsWith(']')
            ? itemsLiteral.slice(1, -1)
            : itemsLiteral;

        const items = splitTopLevelObjects(arrayBody);
        const lines = items
            .map((item) => {
                const href = getAttr(item, 'href') || extractObjectField(item, 'href');
                const label = getAttr(item, 'label') || extractObjectField(item, 'label');
                const description = extractObjectField(item, 'description');
                if (!href || !label) return null;
                return description
                    ? `- [${label}](${href}) — ${description}`
                    : `- [${label}](${href})`;
            })
            .filter(Boolean);

        out.push(lines.length ? `\n${lines.join('\n')}\n` : '');
        cursor = tagEnd;
    }

    return out.join('');
}

// Extract `field: 'value'` or `field: "value"` from an object-literal body.
function extractObjectField(objBody, field) {
    const re = new RegExp(`\\b${field}\\s*:\\s*['"]([^'"]+)['"]`);
    const m = objBody.match(re);
    return m ? m[1] : null;
}

// Convert <Badge type="..." /> (and optionally text="..." for custom) to an
// inline italic label like *[Required]*.
const BADGE_TYPE_LABELS = {
    optional: 'Optional',
    required: 'Required',
    'required-some': 'Required for some runtimes',
};
function convertBadgeToMarkdown(content) {
    return content.replace(
        /<Badge(\s+[^>]*?)?\s*\/>/g,
        (_, attrs) => {
            const type = getAttr(attrs, 'type') || 'optional';
            const text = getAttr(attrs, 'text');
            let label;
            if (type === 'custom') label = text || '';
            else label = BADGE_TYPE_LABELS[type] || text || '';
            return label ? `*[${label}]*` : '';
        }
    );
}

// Unwrap <Button>…</Button> — leave inner content for downstream converters
// (typically a <Link>).
function convertButtonToMarkdown(content) {
    return content.replace(/<Button(\s+[^>]*)?>([\s\S]*?)<\/Button>/g, '$2');
}

// <Link href="x">text</Link> -> [text](x)
function convertLinkToMarkdown(content) {
    return content.replace(
        /<Link(\s+[^>]*?)?>([\s\S]*?)<\/Link>/g,
        (match, attrs, children) => {
            const href = getAttr(attrs, 'href');
            if (!href) return children;
            const cleanText = children
                .replace(/<code>(.*?)<\/code>/g, '`$1`')
                .replace(/<strong>(.*?)<\/strong>/g, '**$1**')
                .replace(/<em>(.*?)<\/em>/g, '*$1*')
                .replace(/<b>(.*?)<\/b>/g, '**$1**')
                .replace(/<[^>]+>/g, '')
                .trim();
            return `[${cleanText}](${href})`;
        }
    );
}

// <CustomCard title="X" emoji="🚀">body</CustomCard> -> ### 🚀 X\n\nbody
function convertCustomCardToMarkdown(content) {
    return content.replace(
        /<CustomCard(\s+[^>]*?)?>([\s\S]*?)<\/CustomCard>/g,
        (_, attrs, body) => {
            const title = getAttr(attrs, 'title') || '';
            const emoji = getAttr(attrs, 'emoji') || '';
            const header = emoji ? `${emoji} ${title}`.trim() : title;
            const trimmedBody = body.trim();
            return header
                ? `\n### ${header}\n\n${trimmedBody}\n`
                : `\n${trimmedBody}\n`;
        }
    );
}

// <DeployButton link="deno" /> -> markdown link to the recipe deploy URL.
function convertDeployButtonToMarkdown(content) {
    return content.replace(
        /<DeployButton(\s+[^>]*?)\s*\/>/g,
        (match, attrs) => {
            const link = getAttr(attrs, 'link');
            if (!link) return '';
            return `[Deploy "${link}" recipe on Zerops](https://app.zerops.io/recipe/?lf=${link})`;
        }
    );
}

// <Dropdown><DropdownItem title="X">body</DropdownItem>…</Dropdown>
// -> emit ### headers per item. We don't use <details> here because the
// existing convertDetailsToMarkdown would rewrite them inconsistently
// (it requires <strong> wrapping); a heading is the cleaner equivalent.
function convertDropdownToMarkdown(content) {
    // First, expand DropdownItem
    content = content.replace(
        /<DropdownItem(\s+[^>]*?)?>([\s\S]*?)<\/DropdownItem>/g,
        (_, attrs, body) => {
            const title = getAttr(attrs, 'title') || '';
            const trimmed = body.trim();
            return title
                ? `\n#### ${title}\n\n${trimmed}\n`
                : `\n${trimmed}\n`;
        }
    );
    // Then unwrap the Dropdown
    content = content.replace(/<Dropdown(?:\s+[^>]*)?>([\s\S]*?)<\/Dropdown>/g, '$1');
    return content;
}

// <Video src="/vids/x.webm" /> -> text link to the video file.
function convertVideoToMarkdown(content) {
    return content.replace(
        /<Video(\s+[^>]*?)\s*\/>/g,
        (_, attrs) => {
            const src = getAttr(attrs, 'src');
            return src ? `[Video: ${src}](${src})` : '';
        }
    );
}

// <CodingAgentsTopology /> -> render both Remote and Local modes as fenced
// code blocks, mirroring the toggle on the live page. Pulls the same build
// logic the React component uses via build.cjs.
function convertCodingAgentsTopologyToMarkdown(content) {
    if (!/<CodingAgentsTopology\s*\/>/.test(content)) return content;
    let build;
    let grid;
    try {
        // eslint-disable-next-line global-require
        build = require('../../components/CodingAgentsTopology/build.cjs');
        // eslint-disable-next-line global-require
        grid = require('../../components/CodingAgentsTopology/grid.cjs');
    } catch (e) {
        return content.replace(
            /<CodingAgentsTopology\s*\/>/g,
            '\n*See the live page for the interactive ZCP project topology diagram.*\n'
        );
    }
    const remote = grid.renderText(build.buildRemote());
    const local = grid.renderText(build.buildLocal());
    const block =
        '\n**Remote (zcp service)**\n\n```text\n' + remote + '\n```\n\n' +
        '**Local (zcli vpn up)**\n\n```text\n' + local + '\n```\n';
    return content.replace(/<CodingAgentsTopology\s*\/>/g, block);
}

// <IntroAgentVisual /> -> ASCII layout with the agent and recipe names laid
// out inside their boxes as text. The live page positions logo <img>
// elements absolutely at (col, row) slots designed for visual icons; in
// plain markdown those slots are too tight for text names (e.g. "Claude
// Code" + "Codex" would collide in the 14-cell agent box). Instead:
//   - Agents (4 items, narrow box): vertically stacked, 1 per row, centered
//   - Recipes (23 items, wide box): comma-wrapped at the box's inner width
// The boxes' outer geometry stays identical to the live page so the rest of
// the diagram (arrows, projects, services) lines up.
function convertIntroAgentVisualToMarkdown(content) {
    if (!/<IntroAgentVisual\s*\/>/.test(content)) return content;
    let build;
    let grid;
    try {
        // eslint-disable-next-line global-require
        build = require('../../components/IntroAgentVisual/build.cjs');
        // eslint-disable-next-line global-require
        grid = require('../../components/CodingAgentsTopology/grid.cjs');
    } catch (e) {
        return content.replace(
            /<IntroAgentVisual\s*\/>/g,
            '\n*See the live page for the visual map of supported coding agents and recipes.*\n'
        );
    }

    const { grid: g } = build.buildLayout();

    // Agent box geometry (from build.cjs: x=2, y=0, w=16, h=8, topLabel='ZCP MCP')
    const agentBoxCenter = 2 + Math.floor(16 / 2); // col 10
    const agentRowsStart = 2;
    build.AGENTS.forEach((a, i) => {
        const row = agentRowsStart + i; // rows 2, 3, 4, 5
        const startCol = agentBoxCenter - Math.floor(a.alt.length / 2);
        grid.text(g, startCol, row, a.alt);
    });

    // Recipe box geometry (from build.cjs: x=22, y=0, w=58, h=11)
    // Inner left col 24, inner width 54 chars, inner rows 1..9
    const recipeInnerLeft = 24;
    const recipeInnerWidth = 54;
    const recipeRows = [3, 5, 7]; // three evenly spaced rows inside the box
    const recipeLines = wrapCommaList(
        build.RECIPES.map((r) => r.alt),
        recipeInnerWidth,
        recipeRows.length
    );
    recipeLines.forEach((line, i) => {
        const row = recipeRows[i];
        // Center the line in the inner box for visual balance
        const startCol = recipeInnerLeft + Math.max(0, Math.floor((recipeInnerWidth - line.length) / 2));
        grid.text(g, startCol, row, line);
    });

    const ascii = grid.renderText(g);
    return content.replace(/<IntroAgentVisual\s*\/>/g, '\n```text\n' + ascii + '\n```\n');
}

// Wrap a list of names into up to `maxLines` comma-separated rows, each no
// wider than `width`. Greedily packs as many names per row as fit; if the
// list doesn't fit in `maxLines`, the last row ends with an ellipsis.
function wrapCommaList(items, width, maxLines) {
    const lines = [];
    let current = '';
    for (const item of items) {
        if (lines.length === maxLines) break;
        const sep = current ? ', ' : '';
        const candidate = current + sep + item;
        if (candidate.length <= width) {
            current = candidate;
            continue;
        }
        // Push current line, start a new one
        if (current) lines.push(current);
        if (lines.length === maxLines) break;
        current = item.length <= width ? item : item.slice(0, width);
    }
    if (current && lines.length < maxLines) lines.push(current);
    return lines;
}

// <section className="zcp-landscape-section"><header><h4/><div/><p.examples/></header><p>body</p></section>
// -> #### h4 / _examples_ / body
function convertSectionLandscapeToMarkdown(content) {
    return content.replace(
        /<section\s+className=["']zcp-landscape-section["']\s*>([\s\S]*?)<\/section>/g,
        (_, body) => {
            const h4Match = body.match(/<h4[^>]*>([\s\S]*?)<\/h4>/);
            const heading = h4Match ? h4Match[1].trim() : '';
            const examplesMatch = body.match(
                /<p\s+className=["']zcp-landscape-section__examples["']\s*>([\s\S]*?)<\/p>/
            );
            const examples = examplesMatch ? examplesMatch[1].trim() : '';
            const afterHeader = body.replace(/<header[\s\S]*?<\/header>/, '');
            const bodyParaMatch = afterHeader.match(/<p[^>]*>([\s\S]*?)<\/p>/);
            const bodyText = bodyParaMatch ? bodyParaMatch[1].trim() : '';

            let out = '';
            if (heading) out += `\n#### ${heading}\n`;
            if (examples) out += `\n_${examples}_\n`;
            if (bodyText) out += `\n${bodyText}\n`;
            return out;
        }
    );
}

// <ExpandableTable><table>...</table></ExpandableTable> -> just the table.
function convertExpandableTableToMarkdown(content) {
    return content.replace(
        /<ExpandableTable(?:\s+[^>]*)?>([\s\S]*?)<\/ExpandableTable>/g,
        '$1'
    );
}

// Standalone <UnorderedCodeList data={data.x.y} /> -> markdown bullet list of
// backticked items. `getData` is a `(siteDir) => object` loader.
function convertUnorderedCodeListStandalone(content, getData, siteDir) {
    return content.replace(
        /<UnorderedCodeList\s+data=\{([^}]+)\}\s*\/>/g,
        (match, dataPath) => {
            try {
                const data = getData(siteDir);
                const keys = dataPath.trim().replace(/^data\./, '').split('.');
                let val = data;
                for (const key of keys) {
                    if (val && typeof val === 'object' && key in val) val = val[key];
                    else return match;
                }
                if (Array.isArray(val)) {
                    return '\n' + val.map((item) => {
                        if (Array.isArray(item)) {
                            return `- ${item.map((s) => `\`${s}\``).join(', ')}`;
                        }
                        const commentMatch = String(item).match(/^(.+?)\s*\(([^()]+)\)\s*$/);
                        if (commentMatch) {
                            return `- \`${commentMatch[1].trim()}\` (${commentMatch[2].trim()})`;
                        }
                        return `- \`${item}\``;
                    }).join('\n') + '\n';
                }
                return `\`${val}\``;
            } catch (_) {
                return match;
            }
        }
    );
}

// Drop components that have no useful markdown representation (purely
// decorative / interactive without source content). Handles both self-closing
// and wrapping forms.
const SILENT_DROP_COMPONENTS = [
    'PricingCalculator',
    'BrandAssets',
    'TechCard',
    'GroupCards', // already a list of links above; this is a fallback
    'TabbedCodeBlocks',
    'ExpandableTable', // already converted to inner table above; this is a fallback
];
function dropSilentComponents(content, names = SILENT_DROP_COMPONENTS) {
    for (const name of names) {
        const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        // wrapping form first (lazy)
        content = content.replace(
            new RegExp(`<${escaped}\\b[^>]*>[\\s\\S]*?<\\/${escaped}>`, 'g'),
            ''
        );
        // self-closing form. Use brace-aware skip for props that contain `{...}`
        content = stripSelfClosing(content, name);
    }
    return content;
}

// Remove `<Name ... />` instances where `...` may include JSX expression
// containers `{ ... }` with `>` inside (e.g. `items={[ ...arrow funcs > 0 ... ]}`).
function stripSelfClosing(content, name) {
    const TAG = `<${name}`;
    const out = [];
    let cursor = 0;
    while (cursor < content.length) {
        const start = content.indexOf(TAG, cursor);
        if (start === -1) {
            out.push(content.slice(cursor));
            break;
        }
        out.push(content.slice(cursor, start));
        // After `<Name`, must be a non-identifier character (whitespace, /, or >)
        // to avoid matching `<NameSomething`.
        const after = content[start + TAG.length];
        if (after && /[a-zA-Z0-9_]/.test(after)) {
            // Not a real match — emit and advance one char
            out.push(content[start]);
            cursor = start + 1;
            continue;
        }
        // Walk forward, respecting strings + braces, looking for `/>` or `>`.
        let i = start + TAG.length;
        let inString = null;
        let braceDepth = 0;
        let tagEnd = -1;
        let selfClosing = false;
        while (i < content.length) {
            const ch = content[i];
            const prev = i > 0 ? content[i - 1] : '';
            if (inString) {
                if (ch === inString && prev !== '\\') inString = null;
                i++;
                continue;
            }
            if (ch === "'" || ch === '"' || ch === '`') {
                inString = ch;
                i++;
                continue;
            }
            if (ch === '{') {
                braceDepth++;
                i++;
                continue;
            }
            if (ch === '}') {
                braceDepth--;
                i++;
                continue;
            }
            if (braceDepth === 0 && ch === '/' && content[i + 1] === '>') {
                tagEnd = i + 2;
                selfClosing = true;
                break;
            }
            if (braceDepth === 0 && ch === '>') {
                tagEnd = i + 1;
                break;
            }
            i++;
        }
        if (tagEnd === -1) {
            // Couldn't parse — emit and advance.
            out.push(content[start]);
            cursor = start + 1;
            continue;
        }
        if (selfClosing) {
            cursor = tagEnd;
        } else {
            // Drop matching close tag too if present
            const closeTag = `</${name}>`;
            const closeIdx = content.indexOf(closeTag, tagEnd);
            cursor = closeIdx !== -1 ? closeIdx + closeTag.length : tagEnd;
        }
    }
    return out.join('');
}

// <UnorderedList data={data.x} /> renders a plain list. A nested array is one item, which the browser runs together.
function convertUnorderedListToMarkdown(content, getData, siteDir) {
    return content.replace(/<UnorderedList\s+data=\{([^}]+)\}\s*\/>/g, (match, dataPath) => {
        const data = getData(siteDir);
        let val = data;
        for (const key of dataPath.trim().replace(/^data\./, '').split('.')) {
            if (val && typeof val === 'object' && key in val) val = val[key];
            else return match;
        }
        if (!Array.isArray(val)) return match;
        return '\n' + val.map((item) => `- ${Array.isArray(item) ? item.join(', ') : item}`).join('\n') + '\n';
    });
}

// ----- Var components (src/components/content/var.js) --------------------
//
// Pages set values with <SetVar>, and shared components read them with <Var>, <IfVar>, <VarLink>, <VarCodeBlock> and <VarReasons>.
// These render them the way var.js does in the browser, so the markdown keeps every code sample and conditional paragraph.

function htmlToInlineMarkdown(html) {
    return String(html)
        .replace(/<code>([\s\S]*?)<\/code>/g, '`$1`')
        .replace(/<(strong|b)>([\s\S]*?)<\/\1>/g, '**$2**')
        .replace(/<(em|i)>([\s\S]*?)<\/\1>/g, '*$2*')
        .replace(/<a\s+[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/g, '[$2]($1)')
        .replace(/<[^>]+>/g, '');
}

function findMatchingBraceIgnoringQuotes(str, openIdx) {
    let depth = 0;
    for (let i = openIdx; i < str.length; i++) {
        if (str[i] === '{') depth++;
        else if (str[i] === '}' && --depth === 0) return i;
    }
    return -1;
}

// A JSX expression value. A fragment like {<>…</>} becomes inline markdown, anything else is evaluated with `data` in scope.
function evalVarExpression(expr, data) {
    const t = expr.trim();
    if (t.startsWith('<')) {
        // String containers like {' '} or {'--verbosity <LEVEL>'} hold literal text, so they're kept out of the tag stripping.
        const literals = [];
        const body = t.replace(/^<>/, '').replace(/<\/>$/, '').replace(/\{\s*(['"`])((?:\\.|(?!\1)[\s\S])*)\1\s*\}/g, (m, q, text) => {
            literals.push(text.replace(/\\(.)/g, '$1'));
            return `\u0000${literals.length - 1}\u0000`;
        });
        return htmlToInlineMarkdown(body).trim().replace(/\u0000(\d+)\u0000/g, (m, n) => literals[n]);
    }
    try {
        return vm.runInNewContext(`(${t})`, { data }, { timeout: 1000 });
    } catch (_) {
        return undefined;
    }
}

// React renders strings as they are, arrays item by item, and nothing for booleans and empty values.
function varToText(value) {
    if (value === null || value === undefined || typeof value === 'boolean') return '';
    if (Array.isArray(value)) return value.map(varToText).join('');
    return String(value);
}

// Collects every <SetVar> of the page and removes the tags. Handles value="…", value={…} and children.
function collectSetVars(content, data, convertChildren) {
    const vars = {};
    const re = /<SetVar\s+name=["']([^"']+)["']\s*/g;
    let out = '';
    let last = 0;
    let m;
    while ((m = re.exec(content))) {
        let j = re.lastIndex;
        let value;
        let end;
        if (content.startsWith('value=', j)) {
            j += 'value='.length;
            const ch = content[j];
            if (ch === '"' || ch === "'") {
                const close = content.indexOf(ch, j + 1);
                if (close === -1) continue;
                value = content.slice(j + 1, close);
                j = close + 1;
            } else if (ch === '{') {
                // A fragment contains prose, where an apostrophe isn't a string delimiter.
                const close = /^\{\s*</.test(content.slice(j, j + 40)) ? findMatchingBraceIgnoringQuotes(content, j) : findMatchingBrace(content, j);
                if (close === -1) {
                    console.warn(`[markdown-source-plugin] Can't read the value of SetVar "${m[1]}"`);
                    continue;
                }
                value = evalVarExpression(content.slice(j + 1, close), data);
                if (value === undefined) console.warn(`[markdown-source-plugin] Can't evaluate the value of SetVar "${m[1]}"`);
                j = close + 1;
            } else {
                continue;
            }
            const selfClose = content.indexOf('/>', j);
            if (selfClose === -1) continue;
            end = selfClose + 2;
        } else if (content[j] === '>') {
            const close = content.indexOf('</SetVar>', j);
            if (close === -1) continue;
            value = convertChildren(content.slice(j + 1, close).replace(/^\s*\n/, '').replace(/\n\s*$/, ''));
            end = close + '</SetVar>'.length;
        } else {
            continue;
        }
        vars[m[1]] = value;
        out += content.slice(last, m.index);
        last = end;
        re.lastIndex = end;
    }
    return { vars, content: out + content.slice(last) };
}

// Loads the JS modules that the page imports as a namespace (import * as x from '….js'), for <VarCodeBlock code={x.y}>.
// They hold only `export const name = …` values.
function loadNamespaceImports(content, siteDir, fileDir) {
    const modules = {};
    const re = /^import\s+\*\s+as\s+(\w+)\s+from\s+['"]([^'"]+)['"];?\s*$/gm;
    let m;
    while ((m = re.exec(content))) {
        const spec = m[2];
        if (/\.mdx?$/.test(spec) || !/^(@site\/|\.\.?\/)/.test(spec)) continue;
        const base = spec.startsWith('@site/') ? nodePath.join(siteDir, spec.slice('@site/'.length)) : nodePath.resolve(fileDir || siteDir, spec);
        const file = ['', '.js', '.mjs'].map((ext) => base + ext).find((f) => fs.existsSync(f) && fs.statSync(f).isFile());
        if (!file) continue;
        try {
            // Keeps a local binding, so that one export can use another. A line inside a template literal must not start with `export const`.
            const src = fs.readFileSync(file, 'utf8').replace(/^export\s+const\s+(\w+)\s*=/gm, 'const $1 = exports.$1 =');
            const exportsObj = {};
            vm.runInNewContext(src, { exports: exportsObj }, { timeout: 1000 });
            modules[m[1]] = exportsObj;
        } catch (err) {
            console.warn(`[markdown-source-plugin] Can't load ${spec}: ${err.message}`);
        }
    }
    return modules;
}

function fenceFor(code) {
    const longest = Math.max(2, ...(code.match(/`+/g) || []).map((run) => run.length));
    return '`'.repeat(longest + 1);
}

function resolveVarComponents(content, { data = {}, getData, siteDir, fileDir } = {}) {
    const convertChildren = (text) => (getData
        ? convertUnorderedListToMarkdown(convertUnorderedCodeListStandalone(text, getData, siteDir), getData, siteDir)
        : text);
    const modules = loadNamespaceImports(content, siteDir, fileDir);
    const collected = collectSetVars(content, data, convertChildren);
    const vars = collected.vars;
    content = collected.content;

    // Innermost first, so that nested blocks resolve too.
    let prev;
    do {
        prev = content;
        content = content.replace(/<IfVar\s+name=["']([^"']+)["']\s*>((?:(?!<IfVar\b)[\s\S])*?)<\/IfVar>/g,
            (match, name, children) => (vars[name] ? children : ''));
    } while (content !== prev);

    content = content.replace(/<VarCodeBlock\b([^>]*?)\/>/g, (match, attrs) => {
        let code = '';
        const codeExpr = attrs.match(/\bcode=\{\s*(\w+)\.(\w+)\s*\}/);
        const codeVar = getAttr(attrs, 'codeVar');
        if (codeExpr) {
            const mod = modules[codeExpr[1]];
            if (mod && typeof mod[codeExpr[2]] === 'string') code = mod[codeExpr[2]];
        } else if (codeVar) {
            code = varToText(vars[codeVar]);
        }
        if (!code) console.warn(`[markdown-source-plugin] Can't resolve the code of ${match.trim()}`);
        const languageVar = getAttr(attrs, 'languageVar');
        const language = getAttr(attrs, 'language') || (languageVar && varToText(vars[languageVar])) || 'javascript';
        for (const key of Object.keys(vars)) {
            code = code.split(`{{${key}}}`).join(String(vars[key]));
        }
        const fence = fenceFor(code);
        return `\n${fence}${language}\n${code}\n${fence}\n`;
    });

    content = content.replace(/<VarReasons\s+name=["']([^"']+)["']\s*\/>/g, (match, name) => {
        const reasons = vars[name];
        if (!Array.isArray(reasons) || reasons.length === 0) {
            return "If your application needs additional tools beyond the default environment, you'll need to build a custom runtime image.";
        }
        return reasons.map((reason) => `- ${htmlToInlineMarkdown(reason)}`).join('\n');
    });

    content = content.replace(
        /<VarLink\s+name=["']([^"']+)["']\s+path=["']([^"']+)["']\s*>([\s\S]*?)<\/VarLink>/g,
        (match, name, path, children) => {
            const href = path.replace(/\{\{VAR\}\}/g, varToText(vars[name]));
            const text = htmlToInlineMarkdown(children.replace(/<Var\s+name=["']([^"']+)["']\s*\/>/g, (m2, n) => varToText(vars[n]))).trim();
            return `[${text}](${href})`;
        }
    );

    // A value can itself contain <Var> tags, up to three levels deep.
    for (let pass = 0; pass < 3; pass++) {
        const next = content.replace(/<Var\s+name=["']([^"']+)["']\s*\/>/g, (match, name) => varToText(vars[name]));
        if (next === content) break;
        content = next;
    }
    return content;
}

// ----- Zerops Mate (src/components/mate) -------------------------------

// Replaces each self-closing <Name … /> with text, keeping its indent on every line.
function replaceMateTag(content, name, write) {
    const re = new RegExp('^([ \\t]*)<' + name + '\\b([^>]*?)\\/>', 'gm');
    return content.replace(re, (match, indent, attrs) => {
        const text = write(attrs || '');
        if (text === null) return match;
        return text.split('\n').map((line) => (line === '' ? '' : indent + line)).join('\n');
    });
}

// <ChatMessage>text</ChatMessage> -> the message as a quote, at its own indent.
function convertChatMessageToMarkdown(content) {
    return content.replace(/^([ \t]*)<ChatMessage>([\s\S]*?)<\/ChatMessage>/gm, (match, indent, text) =>
        text.trim().split('\n').map((line) => indent + '> ' + line.trim()).join('\n'));
}

// Keep the full film readable without the player.
function convertChangeTourToMarkdown(content) {
    if (!/<ChangeTour\b/.test(content)) return content;
    // eslint-disable-next-line global-require
    const { TOUR } = require('../../components/mate/fixture.cjs');
    return replaceMateTag(content, 'ChangeTour', () => TOUR.map((scene, i) =>
        (i + 1) + '. **' + scene.title + '.** ' + (scene.request ? '“' + scene.request + '” ' : '') +
        scene.caption + (scene.guide ? ' [' + scene.guide.label + '](' + scene.guide.to + ')' : '')).join('\n'));
}

// Every Mate picture to text, in one pass the page converter calls.
function convertMateKitToMarkdown(content) {
    let out = replaceMateTag(content, 'MateScreen', (attrs) => {
        const description = attrs.match(/\balt="([^"]+)"/);
        return description ? '*' + description[1] + '*' : null;
    });
    out = convertChangeTourToMarkdown(out);
    return convertChatMessageToMarkdown(out);
}

module.exports = {
    // helpers
    getAttr,
    findMatchingBrace,
    splitTopLevelObjects,
    stripSelfClosing,
    codeKeeper,
    // pre-existing
    convertTabsToMarkdown,
    convertDetailsToMarkdown,
    convertFAQToMarkdown,
    // new
    convertNoteToMarkdown,
    convertAsciiGraphToMarkdown,
    convertDiagramToMarkdown,
    convertWhereToMarkdown,
    convertLayoutToMarkdown,
    convertExportedListsToMarkdown,
    convertResourceTableToMarkdown,
    convertDocCardListToMarkdown,
    convertBadgeToMarkdown,
    convertButtonToMarkdown,
    convertLinkToMarkdown,
    convertCustomCardToMarkdown,
    convertDeployButtonToMarkdown,
    convertDropdownToMarkdown,
    convertVideoToMarkdown,
    convertCodingAgentsTopologyToMarkdown,
    convertIntroAgentVisualToMarkdown,
    convertChatMessageToMarkdown,
    convertMateKitToMarkdown,
    convertSectionLandscapeToMarkdown,
    convertExpandableTableToMarkdown,
    convertUnorderedCodeListStandalone,
    dropSilentComponents,
    resolveVarComponents,
    convertUnorderedListToMarkdown,
    NOTE_TYPE_TO_ADMONITION,
    BADGE_TYPE_LABELS,
    SILENT_DROP_COMPONENTS,
};
