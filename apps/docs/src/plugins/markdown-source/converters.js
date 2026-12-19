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
            const cleanContent = itemContent
                .split('\n')
                .map(line => line.replace(/^\s{4}/, ''))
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

// Find each <DocCardList ... items={[...]} ... /> (or with explicit close)
// and replace with a markdown bullet list. Uses brace-balanced scanning so
// that `]` characters inside the items array (e.g. Icons['rocket-launch'])
// don't terminate the match early.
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
    'BackgroundPattern',
    'ResourceTable',
    'TechCard',
    'GroupCards',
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

// ----- Zerops Mate's pictures (src/components/mate) ----------------------
//
// The Mate kit's components draw what src/components/mate/fixture.cjs holds;
// these write the same as text, so a page's .md twin carries the meaning of
// every picture. One converter per component, all run by convertMateKitToMarkdown.

function mateContent() {
    // eslint-disable-next-line global-require
    return require('../../components/mate/fixture.cjs');
}

// Replaces each self-closing <Name … /> with text, keeping its indent on every line.
function replaceMateTag(content, name, write) {
    const re = new RegExp('^([ \\t]*)<' + name + '\\b([^>]*?)\\/>', 'gm');
    return content.replace(re, (match, indent, attrs) => {
        const text = write(attrs || '');
        if (text === null) return match;
        return text.split('\n').map((line) => (line === '' ? '' : indent + line)).join('\n');
    });
}

function lowerFirst(text) {
    return text.charAt(0).toLowerCase() + text.slice(1);
}

// What a work card shows, in one sentence or a few: number, title, its stop, whether the next
// press is yours, the tile it shows, its line and its presses, an open Accept menu.
function workCardText(state, number, title) {
    const { CARD, STOPS, CHANGES, MATE, titleOf, releaseOf } = mateContent();
    const facts = CARD.states[state];
    if (!facts) return null;
    const name = title || titleOf(number);
    const parts = [facts.crop
        ? 'The work card **#' + number + ' ' + name + '**, its Accept arrow open.'
        : 'The work card **#' + number + ' ' + name + '** stands at **' + STOPS[facts.at] + '**' + (facts.waits ? ', the next press yours.' : '.')];
    if (facts.line === 'making') parts.push('It says "' + CARD.making.line + ' ' + CARD.making.next + '"');
    if (facts.service === 'running') parts.push('Its tile **' + CARD.service + '**, **' + CARD.running + '**, opens the copy.');
    if (facts.service === 'building') parts.push('Its tile says **' + CARD.building + '**; there is nothing to open yet.');
    if (facts.line === 'live') parts.push('It says "' + CARD.liveIn + ' ' + releaseOf(number).tag + '".');
    if (facts.line === 'failed') parts.push('It says "' + CARD.failed.cause + '", then, after ' + MATE + '\u2019s face, "' + CARD.failed.fixing + '".');
    if (facts.line === 'waits') {
        const base = (CHANGES[number] && CHANGES[number].builtOn) || 8;
        const words = CARD.waitsOn(base);
        parts.push('It says "' + words.line + '" and **' + CARD.builtOn + '** #' + base + ' ' + titleOf(base) + '. Where **Merge** would stand it reads **' + words.word + '**.');
    }
    const presses = facts.presses.map((press) =>
        press === 'ASK' ? '**' + CARD.ask + '**' : press === 'Accept ▾' ? '**Accept** with its arrow (▾)' : '**' + press + '**');
    if (presses.length === 1) parts.push('Its press is ' + presses[0] + '.');
    if (presses.length > 1) parts.push('Its presses are ' + presses.join(' and ') + '.');
    if (facts.menu) {
        const choices = CARD.accepts.map((choice) => '**' + choice.label + '** ("' + choice.tip + '")').join(' and ');
        parts.push('The arrow is open: "' + CARD.howFar(number) + '" offers ' + choices + '.');
    }
    return parts.join(' ');
}

// <WorkCard state="draft" number={8} title="…" /> -> one paragraph of what the card shows.
function convertWorkCardToMarkdown(content) {
    if (!/<WorkCard\b/.test(content)) return content;
    const { CARD } = mateContent();
    return replaceMateTag(content, 'WorkCard', (attrs) => {
        const numberMatch = attrs.match(/\bnumber=\{\s*(\d+)\s*\}/);
        const number = numberMatch ? Number(numberMatch[1]) : CARD.number;
        const text = workCardText(getAttr(attrs, 'state') || 'draft', number, getAttr(attrs, 'title'));
        return text === null ? null : '*' + text + '*';
    });
}

// <ChatMessage>text</ChatMessage> -> the message as a quote, at its own indent.
function convertChatMessageToMarkdown(content) {
    return content.replace(/^([ \t]*)<ChatMessage>([\s\S]*?)<\/ChatMessage>/gm, (match, indent, text) =>
        text.trim().split('\n').map((line) => indent + '> ' + line.trim()).join('\n'));
}

function sidebarText(menu) {
    const { MENU, MATES, CREW, PEOPLE } = mateContent();
    const rows = MENU[menu] || MENU.rows;
    const line = (row) => (typeof row.line === 'string' ? row.line : row.line.who + ': ' + row.line.text);
    const out = ['The menu lists your projects and Mates:', ''];
    for (const row of rows) {
        if (row.kind === 'group') {
            const names = row.mates.map((id) => MATES[id].name).join(' and ');
            out.push('- **' + row.project + '** holds two Mates, ' + names + ', and shows both faces. Its line: "' + line(row) + '"');
        } else if (row.kind === 'mate') {
            const mate = MATES[row.mate];
            const whose = mate.owner === 'you' ? 'your Mate' : PEOPLE[mate.owner].name + '\u2019s Mate';
            const crew = row.crew ? ', with ' + CREW.name + ' (' + CREW.mates.map((m) => m.name).join(', ') + ') as small faces after its name' : '';
            const count = row.count ? ', ' + row.count + (row.count === 1 ? ' open task' : ' open tasks') + (row.waits ? ', one waiting for you' : '') : '';
            const name = row.project ? row.project + '** · **' + mate.name : mate.name;
            out.push((row.kid ? '  - **' : '- **') + name + '**, ' + whose + crew + count + ': "' + line(row) + '"');
        } else {
            out.push('- **' + row.project + '**: "' + line(row) + '"');
        }
    }
    const you = PEOPLE.you;
    out.push('- At the foot: you, ' + you.name + ' (' + you.org + ' · ' + you.role + '), and the organization\u2019s balance, ' + you.balance + '.');
    return out.join('\n');
}

// <MateSidebar /> -> the menu's rows as a list.
function convertMateSidebarToMarkdown(content) {
    if (!/<MateSidebar\b/.test(content)) return content;
    return replaceMateTag(content, 'MateSidebar', (attrs) => sidebarText(getAttr(attrs, 'menu') || 'rows'));
}

// A Mate's answer in one line: its text, then each named part of it.
function answerText(item) {
    return item.text + (item.parts || []).map((part) => ' **' + part.head + '** ' + part.text).join('');
}

function threadText(thread, card) {
    const { THREADS, MATES } = mateContent();
    const items = THREADS[thread] || THREADS.first;
    return items.map((item) => {
        if (item.you) return '> ' + item.you;
        if (item.mate) return '**' + MATES[item.mate].name + '** (' + item.meta + '): ' + answerText(item);
        return '*' + workCardText(card || item.card.state, item.card.number) + '*';
    }).join('\n\n');
}

// <ChatThread thread="…" card="…" /> -> your message as a quote, Pip's answer, the card's paragraph.
function convertChatThreadToMarkdown(content) {
    if (!/<ChatThread\b/.test(content)) return content;
    return replaceMateTag(content, 'ChatThread', (attrs) =>
        threadText(getAttr(attrs, 'thread') || 'first', getAttr(attrs, 'card')));
}

// The project's Mates in one sentence: whose each is.
function matesText() {
    const { MATES, PEOPLE, WORDS } = mateContent();
    return Object.keys(MATES).map((id) => {
        const mate = MATES[id];
        return '**' + mate.name + '** (' + (mate.owner === 'you' ? 'yours, ' + WORDS.toReview(2) : PEOPLE[mate.owner].name + '\u2019s') + ')';
    }).join(' and ');
}

function projectText(moment, stage, behind, rowsOnly) {
    const { MOMENTS, RELEASES, CHANGES, PROJECT, WORDS } = mateContent();
    const at = MOMENTS[moment] || MOMENTS['merged-8'];
    const live = at.live ? RELEASES[at.live] : null;
    const next = at.next.length === 0
        ? '**' + WORDS.sameAsLive + '** ' + (live ? live.tag : '')
        : at.next.map((number) => '#' + number + ' ' + CHANGES[number].title).join(', ');
    const rows = [
        '| Row | What it shows | Show meeting point reveals |',
        '|---|---|---|',
        live
            ? '| **' + WORDS.production + '** | ' + WORDS.live + ', ' + live.tag + ', ' + WORDS.since(live.since) + ', with **' + WORDS.sites + '** and **' + WORDS.vault + '** | ' + live.shows + ' |'
            : '| **' + WORDS.production + '** | **' + WORDS.notLive + '**, with **' + WORDS.putLive + '** | Nothing: there is no Production yet |',
    ];
    if (stage) rows.push('| **' + WORDS.stage + '** | Follows main, with **' + WORDS.sites + '** | ' + at.shows + ' |');
    rows.push('| **' + WORDS.nextRelease + '** | ' + next + (behind ? ', marked **' + WORDS.behindMain + '**' : '') +
        (stage ? '; it runs on Stage' : ', with the service **' + PROJECT.service + '** (' + WORDS.running + ') to open and **' + WORDS.addStage + '**') +
        ' | ' + at.shows + ' |');
    const out = ['The ' + PROJECT.name + ' project page (' + at.name + '):', '', ...rows];
    if (!rowsOnly) {
        out.push('', 'Under them, the project\u2019s Mates: ' + matesText() + '. Then **' + WORDS.spend + '**: ' +
            PROJECT.spend.whole + PROJECT.spend.cents + ' ' + PROJECT.spend.words + '.');
    }
    return out.join('\n');
}

// <ProjectPage part="mates" /> -> the project's Mates and the offer of one more.
function matesPartText() {
    const { PROJECT, WORDS } = mateContent();
    return '*The ' + PROJECT.name + ' project page lists its **' + WORDS.mates + '**: ' + matesText() + '. After them stands **' +
        WORDS.addMate + '**: "' + WORDS.addMateLine + '".*';
}

// <ProjectPage moment="…" stage="true" behind="true" rows="only" /> -> its rows as a table.
function convertProjectPageToMarkdown(content) {
    if (!/<ProjectPage\b/.test(content)) return content;
    return replaceMateTag(content, 'ProjectPage', (attrs) => getAttr(attrs, 'part') === 'mates' ? matesPartText() : projectText(
        getAttr(attrs, 'moment') || 'merged-8',
        getAttr(attrs, 'stage') === 'true',
        getAttr(attrs, 'behind') === 'true',
        getAttr(attrs, 'rows') === 'only'));
}

function releaseText(kind) {
    const { RELEASE, CHANGES, MATES } = mateContent();
    const r = RELEASE.next;
    const rows = r.changes.map((change) => '#' + change.number + ' ' + CHANGES[change.number].title + ' (' + MATES[change.mate].name + ')').join(', ');
    const head = '*The card **' + (kind === 'releasing' ? r.releasing : r.title) + '**: "' + r.goes + '": ' + rows + '. Then "' + r.effects.join(' ') + '"';
    if (kind === 'releasing') {
        const services = r.services.map((service) => '**' + service.name + '** ' + r.steps.map((step, index) =>
            index < service.at ? step[2] : index === service.at ? '**' + step[1] + '**' : step[0]).join(', ')).join('; ');
        return head + ' Its steps per service: ' + services + '.*';
    }
    return head + ' Below it the slide, **' + r.slide + '**, and **' + r.all + '**.*';
}

// <PutLiveSheet /> -> the sheet in one paragraph.
function convertPutLiveSheetToMarkdown(content) {
    if (!/<PutLiveSheet\b/.test(content)) return content;
    const { PUT_LIVE: p } = mateContent();
    return replaceMateTag(content, 'PutLiveSheet', () => '*The sheet **' + p.title + '** asks **' + p.ask + '**: ' +
        p.choices.map((choice) => '**' + choice.title + '** (' + choice.figures + ')').join(' or ') + '. Under it, **' + p.whatGoesOut +
        '** (' + p.count + ') is folded, then the press **' + p.title + '**.*');
}

// <ReleaseSheet kind="next|first" /> -> one paragraph: what goes out and the press.
function convertReleaseSheetToMarkdown(content) {
    if (!/<ReleaseSheet\b/.test(content)) return content;
    return replaceMateTag(content, 'ReleaseSheet', (attrs) => releaseText(getAttr(attrs, 'kind') || 'next'));
}

function placesText(stage, moment) {
    const { PLACES, MOMENTS, RELEASES } = mateContent();
    const at = MOMENTS[moment] || MOMENTS['v0.1.1'];
    const rows = PLACES.map((place) => {
        if (place.optional && !stage) return '| **' + place.name + '** | Not added: **' + place.add + '** offers one. ' + place.addLine + ' | | |';
        const runs = place.id === 'production'
            ? (at.live ? at.live + ' (' + RELEASES[at.live].shows + ')' : 'Nothing yet: **Not live yet**')
            : place.id === 'stage' ? 'main (' + at.shows + ')' : place.runs;
        return '| **' + place.name + '** | ' + place.note + ' | ' + runs + ' | ' + place.who + ' |';
    });
    return ['Where a project runs, in the order work moves:', '', '| Place | What it is | What runs there | Who changes it |', '|---|---|---|---|', ...rows].join('\n');
}

// <PlacesStrip stage="true|false" moment="…" /> -> the places as a table.
function convertPlacesStripToMarkdown(content) {
    if (!/<PlacesStrip\b/.test(content)) return content;
    return replaceMateTag(content, 'PlacesStrip', (attrs) =>
        placesText(getAttr(attrs, 'stage') !== 'false', getAttr(attrs, 'moment') || 'v0.1.1'));
}

function tasksText() {
    const { TASKS, CHANGES, WORDS, MATE } = mateContent();
    const way = TASKS.way.map((step) => step.name + (step.count === undefined ? '' : ' ' + step.count)).join(', ');
    const out = ['*' + WORDS.tasks(MATE) + ', opened from the app bar, lists the work that waits for you under **' + TASKS.title +
        '**, with **' + WORDS.taskBoard + '** beside it for the whole project. The way a task goes: ' + way + '.*', ''];
    for (const group of TASKS.groups) {
        out.push('- **' + group.name + '**: ' + group.rows.map((row) => '#' + row.number + ' ' + CHANGES[row.number].title +
            (row.note ? ', ' + row.note : '') + ' (**' + row.press + '**)').join('; '));
    }
    return out.join('\n');
}

// <TasksPanel /> -> the panel's groups as a list.
function convertTasksPanelToMarkdown(content) {
    if (!/<TasksPanel\b/.test(content)) return content;
    return replaceMateTag(content, 'TasksPanel', () => tasksText());
}

// <AppFrame main="chat|project" marks="true" tasks="open" … /> -> what the
// screen shows and, with marks, the numbered list of where things are.
function convertAppFrameToMarkdown(content) {
    if (!/<AppFrame\b/.test(content)) return content;
    const { FRAME, THREADS, MOMENTS, CHANGES, RELEASES, MATE } = mateContent();
    return replaceMateTag(content, 'AppFrame', (attrs) => {
        const main = getAttr(attrs, 'main') || 'chat';
        const open = getAttr(attrs, 'tasks') === 'open';
        let what;
        if (main === 'project') {
            const at = MOMENTS[getAttr(attrs, 'moment') || 'merged-8'] || MOMENTS['merged-8'];
            const live = at.live ? 'Production runs ' + at.live + ' (' + RELEASES[at.live].shows + ')' : 'Production is **Not live yet**';
            const next = at.next.length === 0 ? '**Next release** is **Same as live**' : '**Next release** lists ' +
                at.next.map((n) => '#' + n + ' ' + CHANGES[n].title).join(', ') + ' (' + at.shows + ')';
            what = 'The main area shows the project page: ' + live + '; ' + next + '.';
        } else {
            const items = THREADS[getAttr(attrs, 'thread') || 'change-8'] || THREADS.first;
            const cardItem = items.find((item) => item.card);
            const state = getAttr(attrs, 'card') || cardItem.card.state;
            const asked = items.find((item) => item.you);
            const answer = items.find((item) => item.mate);
            what = 'The main area shows the conversation with ' + MATE + '. You wrote: "' + asked.you + '" ' + MATE + ' answered (' +
                answer.meta + '): "' + answerText(answer) + '" Under it, ' + lowerFirst(workCardText(state, cardItem.card.number));
        }
        if (open) what += ' ' + MATE + '\u2019s tasks is open over it.';
        const first = main === 'chat' && ['first', 'hero'].includes(getAttr(attrs, 'thread') || 'change-8');
        const order = main === 'project' ? ['menu', 'project'] : open ? ['menu', 'conversation', 'bar'] : ['menu', 'conversation', 'card', 'bar'];
        const out = ['*' + FRAME.caption + '. ' + what + '*'];
        if (getAttr(attrs, 'marks') === 'true') {
            out.push('', ...order.map((key, index) => (index + 1) + '. ' + FRAME.marks[key === 'menu' && first ? 'menuFirst' : key]));
        }
        return out.join('\n');
    });
}

// <ServiceWake /> -> the sleeping tile and the pane that wakes it.
function convertServiceWakeToMarkdown(content) {
    if (!/<ServiceWake\b/.test(content)) return content;
    const { WAKE } = mateContent();
    return replaceMateTag(content, 'ServiceWake', () =>
        '*The service tile reads **' + WAKE.service + '**, **' + WAKE.asleep + '** and its arrow (↗). Pressed in Mate, it opens a pane that says **' +
        WAKE.waking + '**: "' + WAKE.line(WAKE.service) + '"*');
}

// <VaultAsk /> -> what the card asks, where the value goes and its press.
function convertVaultAskToMarkdown(content) {
    if (!/<VaultAsk\b/.test(content)) return content;
    const { VAULT_ASK: v, MATE } = mateContent();
    return replaceMateTag(content, 'VaultAsk', (attrs) => /failed/.test(attrs)
        ? '*After the save, ' + MATE + '\u2019s card **' + v.title + '** says "' + v.failed + '" and "' + v.left + '". Its presses are **' + v.again + '** and **' + v.finish + '**.*'
        : '*' + MATE + '\u2019s card **' + v.title + '**: "' + v.why + '" A hidden field, "' + v.note + '", and one red press, **' + v.save + '**.*');
}

// <SideBrowser /> -> the side browser's bar and page in one paragraph.
function convertSideBrowserToMarkdown(content) {
    if (!/<SideBrowser\b/.test(content)) return content;
    const { SIDE_BROWSER: s } = mateContent();
    return replaceMateTag(content, 'SideBrowser', () => '*Mate\u2019s side browser: its version switch reads **' + s.version +
        '**, then Reload and **Open in new tab**. The page shows ' + s.shows + '. ' + s.versions + '*');
}

// <Layers /> -> the layers top to bottom, then who writes to each Zerops project.
function convertLayersToMarkdown(content) {
    if (!/<Layers\b/.test(content)) return content;
    const { LAYERS: l } = mateContent();
    return replaceMateTag(content, 'Layers', () => [
        ...l.bands.map((band) => '- **' + band.head + '**: ' + band.line + '.'),
        '- **' + l.mate.head + '**: ' + l.mate.line + '. Beside it, **' + l.service.head + '**: ' + l.service.line + '.',
        '- **' + l.zerops + '**:',
        ...l.targets.map((target) => '  - **' + target.name + '**' + (target.optional ? ' (' + target.optional + ')' : '') + ': ' +
            target.writes.join('; ') + (target.reads ? '; ' + target.reads : '') + '.'),
    ].join('\n'));
}

// <ReleaseResult /> -> each service's steps and the way out.
function convertReleaseResultToMarkdown(content) {
    if (!/<ReleaseResult\b/.test(content)) return content;
    const { RELEASE_RESULT: r } = mateContent();
    return replaceMateTag(content, 'ReleaseResult', () => '*The sheet **' + r.title + '**: ' +
        r.services.map((service) => '**' + service.name + '** ' + service.steps.join(', ') + (service.failed ? ', with **' + r.runAgain + '**' : '')).join('; ') +
        '. "' + r.line + '" Its press is **' + r.ask + '**.*');
}

// <RollbackSheet /> -> what leaves, what comes back, what stops.
function convertRollbackSheetToMarkdown(content) {
    if (!/<RollbackSheet\b/.test(content)) return content;
    const { ROLLBACK: r, CHANGES } = mateContent();
    return replaceMateTag(content, 'RollbackSheet', () => '*The sheet **' + r.title + '**. **' + r.leaves + '**: ' +
        r.left.map((number) => '#' + number + ' ' + CHANGES[number].title).join(', ') + '. **' + r.comesBack + '**: ' + r.to + ' ' + r.back + '. ' +
        r.stops.map((service) => '**' + service + '**: "' + r.stopped + '".').join(' ') + ' Its press is **' + r.title + '**.*');
}

function productionReleasesText() {
    const { PRODUCTION } = mateContent();
    return PRODUCTION.releases.map((release) => '- **' + release.tag + '** ' + release.title + (release.live ? ', marked **' + PRODUCTION.live + '**' : '') +
        ': ' + release.line + (release.rollBack ? '. Pointed at, it offers **' + PRODUCTION.rollBack(release.tag) + '**' : '') + '.').join('\n');
}

// <ProductionPage part="releases" /> -> Production's page, or its Releases, as a list.
function convertProductionPageToMarkdown(content) {
    if (!/<ProductionPage\b/.test(content)) return content;
    const { PRODUCTION, PROJECT } = mateContent();
    return replaceMateTag(content, 'ProductionPage', (attrs) => {
        const releases = '**' + PRODUCTION.sections.releases + '**, newest first:\n\n' + productionReleasesText();
        if (getAttr(attrs, 'part') === 'releases') return releases;
        const tag = getAttr(attrs, 'tag');
        const live = PRODUCTION.releases.find((release) => release.tag === tag) || PRODUCTION.releases[0];
        if (getAttr(attrs, 'part') === 'top') {
            return '*' + PRODUCTION.title + '\u2019s page: **' + PRODUCTION.live + '**, ' + live.tag + ' ("' + live.title + '"). **' +
                PRODUCTION.sections.addresses + '**: ' + PROJECT.address + ', opened in a new tab.*';
        }
        const service = PRODUCTION.services[0];
        return ['*' + PRODUCTION.title + '\u2019s page: **' + PRODUCTION.live + '**, ' + live.tag + ' ("' + live.title + '"), with **' +
            PRODUCTION.platform + '** at the top.*', '', releases, '',
            '**' + PRODUCTION.sections.addresses + '**: ' + PROJECT.address + '. **' + PRODUCTION.sections.services + '**: ' + service.name + ', ' +
            service.containers + ', ' + service.cost + '. **' + PRODUCTION.sections.vault + '**: "' + PRODUCTION.noValues + '"'].join('\n');
    });
}

// <NewProjectForm /> -> the two ways the form says what stops it.
function convertNewProjectFormToMarkdown(content) {
    if (!/<NewProjectForm\b/.test(content)) return content;
    const { NEW_PROJECT } = mateContent();
    return replaceMateTag(content, 'NewProjectForm', () => [
        '- Without the right to create projects, the form shows only "' + NEW_PROJECT.rights + '" in its place.',
        '- At Zerops\u2019 project limit, **' + NEW_PROJECT.start + '** waits and under it says: "' + NEW_PROJECT.limit + '" Then **' + NEW_PROJECT.credit + '**.',
    ].join('\n'));
}

// <ContextRing /> -> the ring at the composer and what its popover says.
function convertContextRingToMarkdown(content) {
    if (!/<ContextRing\b/.test(content)) return content;
    const { CONTEXT } = mateContent();
    return replaceMateTag(content, 'ContextRing', () =>
        '*At the composer\u2019s foot the ring reads ' + CONTEXT.percent + '. Its popover is headed **' + CONTEXT.head + '**, "' + CONTEXT.tokens +
        '", with a meter at ' + CONTEXT.percent + ', **' + CONTEXT.compact + '** and **' + CONTEXT.fresh + '**.*');
}

// <AccessPanel /> -> who has access by role, who merges and releases, and grants.
function convertAccessPanelToMarkdown(content) {
    if (!/<AccessPanel\b/.test(content)) return content;
    const { ACCESS, PEOPLE } = mateContent();
    return replaceMateTag(content, 'AccessPanel', () => [
        '**' + ACCESS.title + '**, as **' + ACCESS.manage + '** shows it. **' + ACCESS.byRole + '**, with **' + ACCESS.invite + '**:',
        '',
        ...ACCESS.groups.map((group) => '- **' + group.name + '** ("' + group.line + '"): ' +
            group.people.map((id) => PEOPLE[id].name + (id === 'you' ? ' (' + ACCESS.you + ')' : '')).join(', ') +
            (group.people.includes('you') ? '' : '. Each has **' + ACCESS.changeRole + '**')),
        '',
        '**' + ACCESS.merging.title + '**: "' + ACCESS.merging.line + '", with **' + ACCESS.merging.press + '**.',
        '',
        '**' + ACCESS.grant.title + '** ("' + ACCESS.grant.rule + '"), with **' + ACCESS.grant.press + '**: "' + ACCESS.grant.none + '"',
    ].join('\n'));
}

// <MergingDialog /> -> the dialog's two settings and their choices.
function convertMergingDialogToMarkdown(content) {
    if (!/<MergingDialog\b/.test(content)) return content;
    const { MERGING } = mateContent();
    const list = (choices) => choices.map((choice, index) => '**' + choice + '**' + (index === 0 ? ' (set)' : '')).join(', ');
    return replaceMateTag(content, 'MergingDialog', () =>
        '*The dialog **' + MERGING.manage + '** opens is titled **' + MERGING.title + '**: "' + MERGING.line + '" Its choices: ' +
        list(MERGING.choices) + ', then **' + MERGING.save + '**. Under them, **' + MERGING.newWork.title + '**: ' + list(MERGING.newWork.choices) + '.*');
}

// One item of a ChangeLife row as words, in the lane it sits in.
function changeLifeItemText(item, lane, toMain) {
    const { STOPS } = mateContent();
    if (item.say !== undefined) {
        const { PEOPLE } = mateContent();
        return (item.who ? PEOPLE[item.who].name + ' asks' : 'You ask') + ': "' + item.say + '".';
    }
    if (item.stop !== undefined) return mateContent().CHANGE_LIFE.lanes[lane].head + ' is **' + STOPS[item.stop] + '**.';
    if (item.copy !== undefined) {
        return '**' + item.copy + (item.number ? ' #' + item.number : '') + '** shows ' + item.shows + '.' + (item.hint ? ' ' + item.hint + '.' : '');
    }
    if (item.commit !== undefined) return 'main: ' + item.commit + '.';
    if (item.closed !== undefined) return item.closed + '.';
    if (item.live !== undefined) return 'At **' + item.live.step + '** visitors see ' + item.live.then + ', ' + item.live.tag + '.';
    if (item.loop !== undefined) return '**' + item.loop + '** changes it again.';
    if (item.press !== undefined) {
        const to = item.to === 'main' ? ', into main' : item.to === 'visitors' ? ', to Production' : '';
        return '**' + item.press + '**' + (item.by ? ', by ' + item.by : '') + to + '.' + (item.goes ? ' ' + item.goes + '.' : '');
    }
    if (item.build !== undefined) return '**' + item.build[0] + '**, then **' + item.build[1] + '**.';
    if (item.steps !== undefined) {
        const s = item.steps;
        return 'Its steps ' + s.before.map((step) => '**' + step + '**').join(', ') + ' run while visitors still see ' + s.still + '.';
    }
    if (item.shows !== undefined) {
        if (lane === 'main') return 'main ' + (toMain ? 'now shows ' : 'shows ') + item.shows + '.';
        return 'Visitors see ' + item.shows + (item.tag ? ', ' + item.tag : '') + '.';
    }
    return '';
}

// <ChangeLife variant="one" /> -> the lanes, then each row as a numbered line, top to bottom.
function changeLifeText(variant) {
    const { CHANGE_LIFE } = mateContent();
    const rows = CHANGE_LIFE.variants[variant] || CHANGE_LIFE.variants.one;
    const order = CHANGE_LIFE.lanesOf[variant] || ['work', 'main', 'visitors'];
    const lanes = order.map((lane) => '**' + CHANGE_LIFE.lanes[lane].head + '**, ' + CHANGE_LIFE.lanes[lane].line);
    const out = ['*' + (order.length > 3 ? 'Two changes\u2019 lives' : 'One change\u2019s life') + ', top to bottom, in ' + (order.length > 3 ? 'four' : 'three') + ' lanes: ' + lanes.join('; ') + '.*', ''];
    rows.forEach((row, index) => {
        const toMain = ['work', 'work2'].some((lane) => (row[lane] || []).some((item) => item.to === 'main'));
        const items = [];
        for (const lane of order) {
            for (const item of row[lane] || []) items.push(changeLifeItemText(item, lane, toMain));
        }
        if (row.gap) items.push(row.gap + '.');
        if (row.back) items.push(row.back.problem + ': ' + lowerFirst(row.back.request) + '.');
        if (row.fork) items.push(row.fork.map((end) => '**' + end.head + '**' + (end.tag ? ' (' + end.tag + ')' : '') + ': ' + end.text).join(' Or '));
        const words = items.filter(Boolean);
        if (row.note) words.push(row.note.text);
        out.push(String(index + 1) + '. ' + words.join(' '));
    });
    return out.join('\n');
}

function convertChangeLifeToMarkdown(content) {
    if (!/<ChangeLife\b/.test(content)) return content;
    return replaceMateTag(content, 'ChangeLife', (attrs) => changeLifeText(getAttr(attrs, 'variant') || 'one'));
}

// <TwoAnswers /> -> what you try in Mate, then what visitors use, at the same moment.
function convertTwoAnswersToMarkdown(content) {
    if (!/<TwoAnswers\b/.test(content)) return content;
    const { TWO_ANSWERS: t } = mateContent();
    return replaceMateTag(content, 'TwoAnswers', () => [
        '*Two windows at the same moment.*',
        '',
        '- **' + t.mate.head + '** (' + t.mate.line + '): ' + workCardText('draft', t.change, t.title).replace(/ Its presses.*$/, '') +
            ' Its copy, **' + t.mate.address + '**, shows ' + t.mate.shows + ' when you press Show meeting point.',
        '- **' + t.visitors.head + '** (' + t.visitors.line + ', ' + t.visitors.tag + '): **' + t.visitors.address + '** shows ' + t.visitors.shows + '.',
    ].join('\n'));
}

// <MainPreviewPop status="current|behind|updating" /> -> the pop, in one paragraph.
function convertMainPreviewPopToMarkdown(content) {
    if (!/<MainPreviewPop\b/.test(content)) return content;
    const { MAIN_PREVIEW_POP: w, CARD } = mateContent();
    return replaceMateTag(content, 'MainPreviewPop', (attrs) => {
        const status = getAttr(attrs, 'status') || 'current';
        const stands = status === 'current' ? '**' + w.current + '**' : '**' + w.behind + '**, with **' + (status === 'updating' ? w.updating : w.update) + '**';
        return '*The pop **' + w.title + '** says ' + stands + ', then "' + w.is + '" Its tile **' + CARD.service + '**, **' + CARD.running +
            '**, opens it. Its last row opens **' + w.tasks + '**.*';
    });
}

// <PlacesNow /> -> each copy as a list item: what it is, what it runs, where to open it, who can.
function convertPlacesNowToMarkdown(content) {
    if (!/<PlacesNow\b/.test(content)) return content;
    const { PLACES_NOW: p } = mateContent();
    return replaceMateTag(content, 'PlacesNow', () => p.rows.map((row) => {
        if (row.kind === 'stage') return '- **' + row.name + '**: no Stage yet, so it offers **' + row.add + '**. ' + row.line;
        const facts = [row.stopWord, row.status, row.runs, row.where, row.shows ? 'shows ' + row.shows : null,
            row.open ? 'open it from ' + row.open : null, row.newTab, row.kind === 'production' ? p.visitors : p.anyone].filter(Boolean);
        return '- **' + row.name + '**' + (row.title ? ' ' + row.title : '') + (row.tag ? ', ' + row.tag : '') + ': ' + facts.join('; ') + '.';
    }).join('\n'));
}

// <SharedPreview /> -> the two projects and what calls what.
function convertSharedPreviewToMarkdown(content) {
    if (!/<SharedPreview\b/.test(content)) return content;
    const { SHARED_PREVIEW: s } = mateContent();
    const list = (parts) => parts.map((part) => part.name + ' (' + part.line + ')').join(', ');
    return replaceMateTag(content, 'SharedPreview', () => [
        '- **' + s.mate.head + '**: ' + list(s.mate.previews) + ' both call ' + list(s.mate.main) + '.',
        '- **' + s.production.head + '**, a project of its own: ' + list(s.production.parts) + ' call ' + list(s.production.data) + '. Nothing in ' + s.mate.head + ' reaches it.',
    ].join('\n'));
}

// <Figure caption="…">…</Figure> -> what is inside, already as text, then the caption in italics.
// The caption is read whole (it may hold an apostrophe), so it must not hold a double quote.
function convertFigureToMarkdown(content) {
    if (!/<Figure\b/.test(content)) return content;
    return content.replace(/^([ \t]*)<Figure\b([^>]*)>[ \t]*\n([\s\S]*?)\n[ \t]*<\/Figure>/gm, (match, indent, attrs, inner) => {
        const caption = (attrs.match(/caption="([^"]*)"/) || [])[1];
        const lines = inner.split('\n');
        const cut = Math.min(...lines.filter((line) => line.trim() !== '').map((line) => line.match(/^[ \t]*/)[0].length));
        const body = lines.map((line) => indent + line.slice(Number.isFinite(cut) ? cut : 0)).join('\n');
        return caption ? body + '\n\n' + indent + '*' + caption + '*' : body;
    });
}

// Every Mate picture to text, in one pass the page converter calls.
function convertMateKitToMarkdown(content) {
    let out = content;
    out = convertServiceWakeToMarkdown(out);
    out = convertVaultAskToMarkdown(out);
    out = convertReleaseResultToMarkdown(out);
    out = convertSideBrowserToMarkdown(out);
    out = convertLayersToMarkdown(out);
    out = convertRollbackSheetToMarkdown(out);
    out = convertProductionPageToMarkdown(out);
    out = convertNewProjectFormToMarkdown(out);
    out = convertContextRingToMarkdown(out);
    out = convertAccessPanelToMarkdown(out);
    out = convertMergingDialogToMarkdown(out);
    out = convertAppFrameToMarkdown(out);
    out = convertMateSidebarToMarkdown(out);
    out = convertChatThreadToMarkdown(out);
    out = convertProjectPageToMarkdown(out);
    out = convertReleaseSheetToMarkdown(out);
    out = convertPutLiveSheetToMarkdown(out);
    out = convertPlacesStripToMarkdown(out);
    out = convertTasksPanelToMarkdown(out);
    out = convertWorkCardToMarkdown(out);
    out = convertChatMessageToMarkdown(out);
    out = convertChangeLifeToMarkdown(out);
    out = convertTwoAnswersToMarkdown(out);
    out = convertMainPreviewPopToMarkdown(out);
    out = convertPlacesNowToMarkdown(out);
    out = convertSharedPreviewToMarkdown(out);
    out = convertFigureToMarkdown(out);
    return out;
}

module.exports = {
    // helpers
    getAttr,
    findMatchingBrace,
    splitTopLevelObjects,
    stripSelfClosing,
    // pre-existing
    convertTabsToMarkdown,
    convertDetailsToMarkdown,
    convertFAQToMarkdown,
    // new
    convertNoteToMarkdown,
    convertAsciiGraphToMarkdown,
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
    convertWorkCardToMarkdown,
    convertChangeLifeToMarkdown,
    convertFigureToMarkdown,
    convertChatMessageToMarkdown,
    convertAppFrameToMarkdown,
    convertMateSidebarToMarkdown,
    convertChatThreadToMarkdown,
    convertProjectPageToMarkdown,
    convertReleaseSheetToMarkdown,
    convertPlacesStripToMarkdown,
    convertTasksPanelToMarkdown,
    convertServiceWakeToMarkdown,
    convertVaultAskToMarkdown,
    convertProductionPageToMarkdown,
    convertNewProjectFormToMarkdown,
    convertContextRingToMarkdown,
    convertAccessPanelToMarkdown,
    convertMergingDialogToMarkdown,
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
