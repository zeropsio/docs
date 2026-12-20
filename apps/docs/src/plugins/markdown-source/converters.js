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

// Describe the starting card and the result of each choice in the exercise.
function workCardText(state, number, title) {
    const { CARD, STOPS, CHANGES, MATE, titleOf, releaseOf } = mateContent();
    const facts = CARD.states[state];
    if (!facts) return null;
    const change = CHANGES[number];
    const review = (facts.menu || (facts.at === 1 && facts.service === 'running')) && change && change.shows;
    const afterMerge = number === 1 ? 'The site is still unpublished.' : 'Visitors still see East gate until release.';
    const parts = ['**#' + number + ' ' + (title || titleOf(number)) + '** · **' + STOPS[facts.at] + '**' +
        (facts.waits ? ' · **Needs you**' : '') + '.'];
    if (facts.menu) {
        const [accept, automatic] = CARD.accepts;
        parts.push('**' + accept.label + '** opens a pull request and builds Preview #' + number + '. In this example the build passes. The code on `main` stays unchanged.');
        parts.push('The arrow beside **Accept** opens **' + CARD.howFar(number) + '**. With **' + automatic.label +
            '**, Mate merges once checks pass and approvals are in. ' + afterMerge);
        parts.push('For a manual review, choose **Accept**, then open **' + CARD.service + '** in Preview #' + number + '.');
    }
    if (facts.line === 'making') parts.push(CARD.making.line + ' ' + CARD.making.next);
    if (!facts.menu && facts.service === 'running') parts.push('Select **' + CARD.service + '** beside the green dot to open ' +
        (review ? 'Preview #' : 'Draft #') + number + '.');
    if (facts.service === 'building') parts.push('Wait for **' + CARD.building + '** to finish.');
    if (facts.line === 'live') parts.push(CARD.mergedLive(number, releaseOf(number).tag) + '.');
    if (facts.line === 'failed') parts.push('**' + CARD.service + '** shows **' + CARD.failed.cause +
        '**. **Merge** is disabled while ' + MATE + ' works on the fix.');
    if (review) {
        if (number === 1) {
            parts.push('Choose **Reserve a spot** for alex@example.com. The count falls from 12 to 11 and stays there after **Reload** or another attempt with the same email.');
        } else {
            parts.push('Choose **Show meeting point** to check ' + change.shows + (number === 2 ? ' and the map pin.' : '.'));
        }
        parts.push('**Merge** adds #' + number + ' to `main` and closes the Preview. ' + afterMerge);
        if (number === 8) parts.push('To try a revision instead, choose **' + CARD.ask + '**. Cancel to stay in review. Sending feedback returns #' +
            number + ' to **' + STOPS[0] + '**. In the revised Draft, choose **Show gate and time** and check for **' +
            change.shows + ' · 7 pm**. Choose **Accept** and repeat the check in the new Preview.');
        return parts.join(' ');
    }
    if (facts.line === 'waits') {
        const base = (change && change.builtOn) || 8;
        parts.push('**' + CARD.builtOn + ' #' + base + ' ' + titleOf(base) + '**. This change passed its check. **' +
            CARD.waitsOn(base).word + '** replaces **Merge** until #' + base + ' merges.');
    }
    const presses = facts.presses.filter((press) => press !== 'ASK').map((press) => '**' + press + '**');
    if (presses.length) parts.push('The card offers ' + presses.join(' and ') + '.');
    return parts.join(' ');
}

// <WorkCard state="draft" number={8} title="…" /> -> one paragraph of what the card shows.
function convertWorkCardToMarkdown(content) {
    if (!/<WorkCard\b/.test(content)) return content;
    const { CARD } = mateContent();
    return replaceMateTag(content, 'WorkCard', (attrs) => {
        const numberMatch = attrs.match(/\bnumber=\{\s*(\d+)\s*\}/);
        const number = numberMatch ? Number(numberMatch[1]) : CARD.number;
        return workCardText(getAttr(attrs, 'state') || 'draft', number, getAttr(attrs, 'title'));
    });
}

// <ChatMessage>text</ChatMessage> -> the message as a quote, at its own indent.
function convertChatMessageToMarkdown(content) {
    return content.replace(/^([ \t]*)<ChatMessage>([\s\S]*?)<\/ChatMessage>/gm, (match, indent, text) =>
        text.trim().split('\n').map((line) => indent + '> ' + line.trim()).join('\n'));
}

// The conversations show work in review. Main previews show merged code.
function convertProjectPageToMarkdown(content) {
    if (!/<ProjectPage\b/.test(content)) return content;
    const {
        MATES, PEOPLE, PROJECT, WORDS, CHANGES, MAIN_PREVIEW_POP,
    } = mateContent();
    return replaceMateTag(content, 'ProjectPage', () => [
        '**' + PROJECT.name + ' → ' + WORDS.mates + '**',
        '',
        '- Open **' + MATES.fen.name + '** for your conversation about **#8 ' + CHANGES[8].title + '**.',
        '- Open **' + MATES.rook.name + '** for ' + PEOPLE.teammate.name + '’s conversation about **#9 ' + CHANGES[9].title + '**.',
        '- **' + MAIN_PREVIEW_POP.door + '** on either card still shows ' + CHANGES[1].shows + '. Both changes are in review.',
        '- **' + WORDS.addMate + '** offers a personal Mate with its own workspace or an automated Mate that takes tasks from the Board.',
    ].join('\n'));
}

// The first deployment provisions separate Production services.
function convertPutLiveSheetToMarkdown(content) {
    if (!/<PutLiveSheet\b/.test(content)) return content;
    const { PUT_LIVE: p, CHANGES, ROLLBACK } = mateContent();
    return replaceMateTag(content, 'PutLiveSheet', () => [
        '**' + p.ask + '** Zerops bills the resources these services use on either plan. Stage is optional.',
        '',
        ...p.choices.map((plan) => '- **' + plan.title + '** ' + plan.summary),
        '',
        '**' + p.whatGoesOut + '** lists #1 ' + CHANGES[1].title + '. **Creates** lists the Production project with db and web. **' + p.title + '** starts deployment. ' +
            'Zerops builds, deploys and checks the app. At the public address, ' + ROLLBACK.to + ' shows ' +
            CHANGES[1].shows + ' with **12 of 12 spots left**. The test booking stayed in development.',
    ].join('\n'));
}

function convertReleaseSheetToMarkdown(content) {
    if (!/<ReleaseSheet\b/.test(content)) return content;
    const { RELEASE, CHANGES, MATES } = mateContent();
    const r = RELEASE.next;
    const rows = r.changes.map((change) => '#' + change.number + ' ' + CHANGES[change.number].title +
        ' (' + MATES[change.mate].name + ')').join(' and ');
    return replaceMateTag(content, 'ReleaseSheet', () => '**Release ' + r.tag + '**. **What goes out** lists ' + rows +
        '. ' + r.effects.join(' ') + ' **Change version number** requires a version newer than every previous release. ' +
        'Confirm with **slide to release ' + r.tag + '**. When the sheet says **Live in production**, visitors see the West gate map at the same address. ' +
        'The original booking stays in place, with **11 of 12 spots left**.');
}

// The review panel shows one independent Draft and two dependent pull requests.
function convertTasksPanelToMarkdown(content) {
    if (!/<TasksPanel\b/.test(content)) return content;
    const { TASKS, CHANGES, WORDS, MATE } = mateContent();
    const [drafts, prs] = TASKS.groups;
    const [draft] = drafts.rows;
    const [base, next] = prs.rows;
    const label = ({ number }) => '#' + number + ' ' + CHANGES[number].title;
    return replaceMateTag(content, 'TasksPanel', () => [
        '**' + WORDS.tasks(MATE) + ' → ' + TASKS.title + '**',
        '',
        '- **' + drafts.name + '.** ' + label(draft) + ' is independent. **Accept** starts its Preview build. After a successful build, review the gallery before merging.',
        '- **' + prs.name + '.** ' + label(next) + ' says **' + next.note + '**. Its directions depend on the new meeting point in ' + label(base) + '.',
        '',
        'Choose **Merge** on #' + base.number + '. Once its checks pass, #' + next.number +
            ' can merge too. Visitors still see East gate until release.',
    ].join('\n'));
}

// <ServiceWake /> -> the sleeping tile and the pane that wakes it.
function convertServiceWakeToMarkdown(content) {
    if (!/<ServiceWake\b/.test(content)) return content;
    const { WAKE } = mateContent();
    return replaceMateTag(content, 'ServiceWake', () =>
        '*The service tile reads **' + WAKE.service + '**, **' + WAKE.asleep + '** and its arrow (↗). Select it to open a pane that says **' +
        WAKE.waking + '**: "' + WAKE.line(WAKE.service) + '"*');
}

// <VaultAsk /> -> what the card asks, where the value goes and its press.
function convertVaultAskToMarkdown(content) {
    if (!/<VaultAsk\b/.test(content)) return content;
    const { VAULT_ASK: v, MATE } = mateContent();
    return replaceMateTag(content, 'VaultAsk', (attrs) => /failed/.test(attrs)
        ? '*After the save, ' + MATE + '\u2019s card **' + v.title + '** says "' + v.failed + '" and "' + v.left + '". Available actions: **' + v.again + '** and **' + v.finish + '**.*'
        : '*' + MATE + '\u2019s card **' + v.title + '**: "' + v.why + '" A hidden field, "' + v.note + '", and the confirmation button **' + v.save + '**.*');
}

// Keep the full film readable without the player.
function convertChangeTourToMarkdown(content) {
    if (!/<ChangeTour\b/.test(content)) return content;
    const { TOUR } = mateContent();
    return replaceMateTag(content, 'ChangeTour', () => TOUR.map((scene, i) =>
        (i + 1) + '. **' + scene.title + '.** ' + (scene.request ? '“' + scene.request + '” ' : '') +
        scene.caption + (scene.guide ? ' [' + scene.guide.label + '](' + scene.guide.to + ')' : '')).join('\n'));
}

// Both requests and the reservation happen in the same example Draft.
function convertOrientationToMarkdown(content) {
    if (!/<Orientation\b/.test(content)) return content;
    const { ORIENTATION: o, PROJECT, MATE } = mateContent();
    return replaceMateTag(content, 'Orientation', () => [
        '**Draft #' + o.number + ' · ' + o.title + '**',
        '',
        '1. Ask ' + MATE + ' to build the page. “' + o.message + '” ' + MATE + ' starts the web service and tests the button. **' + o.button + '** reveals **' + o.shows + '**.',
        '2. Continue in the same chat to update Draft #' + o.number + '. Send “' + o.followup + '”',
        '3. ' + MATE + ' adds PostgreSQL and checks the form. Reopen **' + PROJECT.service + '** on the same Draft.',
        '4. Choose **Reserve a spot** for draft@example.com. The page shows **11 of 12 spots left** and confirms ' + o.shows + '.',
    ].join('\n'));
}

// <SideBrowser /> -> the version label and the effect of reloading.
function convertSideBrowserToMarkdown(content) {
    if (!/<SideBrowser\b/.test(content)) return content;
    const { SIDE_BROWSER: s } = mateContent();
    return replaceMateTag(content, 'SideBrowser', () => 'The side browser shows **' + s.version +
        '**. Choose **Show meeting point** to reveal **' + s.shows + '**. **Reload** hides it again. ' +
        'Switch to **Merged · Fen** and try the same button. It still shows **East gate** until #8 merges. ' + s.versions);
}

// A test reservation writes to the Mate’s development database only.
function convertLayersToMarkdown(content) {
    if (!/<Layers\b/.test(content)) return content;
    const { MATE } = mateContent();
    return replaceMateTag(content, 'Layers', () => [
        '- **Development.** Choose **Reserve a spot** in ' + MATE + '’s Preview. The count falls from 12 to 11. In **' + MATE +
            ' → Data → db → reservations**, one new row has `id` 1 and `email_key` alex@example.com.',
        '- **Production.** Its separate database still has one visitor booking and 11 spots left.',
    ].join('\n'));
}

// The release failed partway through. The site already serves the new web version.
function convertReleaseResultToMarkdown(content) {
    if (!/<ReleaseResult\b/.test(content)) return content;
    const { RELEASE_RESULT: r } = mateContent();
    const [web, maps] = r.services;
    return replaceMateTag(content, 'ReleaseResult', () => [
        '**' + r.title + '**. **' + web.name + '** is live. **' + maps.name + '** shows **' + maps.steps.at(-1) + '**. Visitors see West gate without the map.',
        '',
        '- **' + r.runAgain + '** rebuilds and redeploys only ' + maps.name + ' at the same commit. The location stays visible while the map recovers.',
        '- **' + r.ask + '** shows the request to investigate, fix and release again.',
    ].join('\n'));
}

function convertRollbackSheetToMarkdown(content) {
    if (!/<RollbackSheet\b/.test(content)) return content;
    const { ROLLBACK: r, CHANGES } = mateContent();
    return replaceMateTag(content, 'RollbackSheet', () => '**' + r.title + '**. **' + r.leaves + '** lists ' +
        r.left.map((number) => '#' + number + ' ' + CHANGES[number].title).join(' and ') +
        '. Expand **Code** to check the target commit. Confirm with **slide to roll back to ' + r.to + '**. ' + r.savedAs +
        ' Visitors see East gate again without the map. The original booking stays in the database, with **11 of 12 spots left**.');
}

function productionReleasesText() {
    const { PRODUCTION } = mateContent();
    return PRODUCTION.releases.map((release) => '- **' + release.tag + '** ' + release.title + (release.live ? ', marked **' + PRODUCTION.live + '**' : '') +
        ' · ' + release.line + ', ' + release.at + (release.rollBack ? '. The row offers **' + PRODUCTION.rollBack(release.tag) + '**' : '') + '.').join('\n');
}

// The same version, release time and URL as the selected Production view.
function convertProductionPageToMarkdown(content) {
    if (!/<ProductionPage\b/.test(content)) return content;
    const { PRODUCTION, PROJECT } = mateContent();
    return replaceMateTag(content, 'ProductionPage', (attrs) => {
        const releases = '**' + PRODUCTION.sections.releases + '**, newest first\n\n' + productionReleasesText();
        if (getAttr(attrs, 'part') === 'releases') return releases;
        const tag = getAttr(attrs, 'tag');
        const live = PRODUCTION.releases.find((release) => release.tag === tag)
            || PRODUCTION.releases[0];
        const summary = '**' + PRODUCTION.title + ' · ' + PRODUCTION.live + '** ' + live.tag + ' (“' + live.title + '”), ' + live.at + '.';
        const address = '**' + PRODUCTION.sections.addresses + '** lists `' + PROJECT.address + '`.';
        if (getAttr(attrs, 'part') === 'top') return summary + ' ' + address;
        const service = PRODUCTION.services[0];
        return [summary + ' The header offers **' + PRODUCTION.platform + '**.', '', releases, '', address,
            '**' + PRODUCTION.sections.services + '** lists ' + service.name + ', ' + service.containers + ', ' + service.cost +
            '. **' + PRODUCTION.sections.vault + '** shows “' + PRODUCTION.noValues + '”'].join('\n');
    });
}

function convertNewProjectFormToMarkdown(content) {
    if (!/<NewProjectForm\b/.test(content)) return content;
    const { NEW_PROJECT } = mateContent();
    return replaceMateTag(content, 'NewProjectForm', () => [
        '- **Your permissions.** The form is missing. “' + NEW_PROJECT.rights + '”',
        '- **Project limit.** **' + NEW_PROJECT.start + '** is disabled. “' + NEW_PROJECT.limit + '” **' + NEW_PROJECT.credit + '**.',
    ].join('\n'));
}

// <ContextRing /> -> the ring at the composer and what its popover says.
function convertContextRingToMarkdown(content) {
    if (!/<ContextRing\b/.test(content)) return content;
    const { CONTEXT } = mateContent();
    return replaceMateTag(content, 'ContextRing', () =>
        '*The context indicator in the message box reads ' + CONTEXT.percent + '. Its popover is headed **' + CONTEXT.head + '**, "' + CONTEXT.tokens +
        '", with a meter at ' + CONTEXT.percent + ', **' + CONTEXT.compact + '** and **' + CONTEXT.fresh + '**.*');
}

// The access panel shows organization roles. The merge rule only narrows them.
function convertAccessPanelToMarkdown(content) {
    if (!/<AccessPanel\b/.test(content)) return content;
    const { ACCESS, PEOPLE } = mateContent();
    return replaceMateTag(content, 'AccessPanel', () => [
        '**' + ACCESS.manage + ' → ' + ACCESS.byRole + '**',
        '',
        ...ACCESS.groups.map((group) => '- **' + group.name + '** · ' +
            group.people.map((id) => PEOPLE[id].name + (id === 'you' ? ' (' + ACCESS.you + ')' : '')).join(' and ') +
            '. ' + group.line + '.'),
    ].join('\n'));
}

function convertMergingDialogToMarkdown(content) {
    if (!/<MergingDialog\b/.test(content)) return content;
    const { MERGING: m, PEOPLE } = mateContent();
    const picked = m.reviewers
        .filter(({ allowed }) => allowed)
        .map(({ who }) => PEOPLE[who].name).join(' and ');
    return replaceMateTag(content, 'MergingDialog', () => '**' + m.title + '**. Choose **' + m.choices[1] + '**. ' +
        'The example starts with ' + picked + ' selected. Select ' + PEOPLE.sam.name + ' as well and choose **' +
        m.save + '**. Only ' + picked + ' can merge. ' + PEOPLE.sam.name + ' still needs developer access. ' +
        PEOPLE.ada.name + ' can prepare a Draft and request a merge.');
}

function convertTaskAssignmentToMarkdown(content) {
    if (!/<TaskAssignment\b/.test(content)) return content;
    const { ASSIGN, PEOPLE, MATE } = mateContent();
    return replaceMateTag(content, 'TaskAssignment', () => [
        '**' + ASSIGN.mode + '** · ' + ASSIGN.title + '. The **For** field determines what happens after **Put on board**.',
        '',
        '- **' + ASSIGN.selected + '** reserves the task for ' + PEOPLE.teammate.name + '’s Mate. In **Backlog**, ' +
            PEOPLE.teammate.name + ' chooses **Take**. The check moves to **In progress**.',
        '- **' + MATE + '** reserves it for your Mate. You choose **Take** to start the check.',
        '- **Any Mate** leaves the task open. An eligible automated Mate can start immediately.',
    ].join('\n'));
}

function convertChangeLifeToMarkdown(content) {
    if (!/<ChangeLife\b/.test(content)) return content;
    const { CHANGE_LIFE } = mateContent();
    return replaceMateTag(content, 'ChangeLife', (attrs) => {
        const rows = CHANGE_LIFE[getAttr(attrs, 'variant') || 'one'];
        return rows.map((row, i) => (i + 1) + '. ' + row.map(({ title, detail }) =>
            '**' + title + '** — ' + detail).join(' ')).join('\n');
    });
}

// Follow one branch through review, merge and a manual release.
function convertTwoAnswersToMarkdown(content) {
    if (!/<TwoAnswers\b/.test(content)) return content;
    const { TWO_ANSWERS: t, CHANGE_LIFE } = mateContent();
    return replaceMateTag(content, 'TwoAnswers', () => [
        '**#' + t.change + ' ' + t.title + ' · Manual release on Zerops**',
        '',
        ...CHANGE_LIFE.one.map(([step], i) => (i + 1) + '. **' + step.title + '** — ' + step.detail),
    ].join('\n'));
}

// <MainPreviewPop status="current|behind|updating" /> -> the pop, in one paragraph.
function convertMainPreviewPopToMarkdown(content) {
    if (!/<MainPreviewPop\b/.test(content)) return content;
    const { MAIN_PREVIEW_POP: w, CARD } = mateContent();
    return replaceMateTag(content, 'MainPreviewPop', (attrs) => {
        const status = getAttr(attrs, 'status') || 'current';
        const stands = status === 'current' ? '**' + w.current + '**' : '**' + w.behind + '**, with **' + (status === 'updating' ? w.updating : w.update) + '**';
        return '*The panel **' + w.title + '** says ' + stands + ', then "' + (status === 'current' ? w.is : w.earlier) + '" Its tile **' + CARD.service + '**, **' + CARD.running +
            '**, opens it. Its last row opens **' + w.tasks + '**.*';
    });
}

// Three destinations for the same app at the same moment.
function convertPlacesNowToMarkdown(content) {
    if (!/<PlacesNow\b/.test(content)) return content;
    const { PLACES_NOW, MATE } = mateContent();
    const [draft, main, stage, production] = PLACES_NOW.rows;
    return replaceMateTag(content, 'PlacesNow', () => [
        '- **' + draft.name + '** · **Change card → web** shows the ' + main.shows + ' map and a photo gallery.',
        '- **' + main.name + '** · **' + MATE + ' → Main preview → web** shows the ' + main.shows +
            ' map without the gallery. Changes #8 and #9 have merged.',
        '- **' + production.name + '** · **Production → Sites → web** still opens ' + production.tag + ' at ' + production.shows + '.',
        '- Need a stable demo address? [Set up a ' + stage.name + '](#need-stage).',
    ].join('\n'));
}

// A shared test booking only becomes visible to the second Preview on reload.
function convertSharedPreviewToMarkdown(content) {
    if (!/<SharedPreview\b/.test(content)) return content;
    const { SHARED_PREVIEW: s } = mateContent();
    const [first, second] = s.mate.previews;
    return replaceMateTag(content, 'SharedPreview', () => [
        '- In **' + s.mate.head + '** both websites call the main preview’s API. Choose **Reserve a spot** in **' + first.line +
            '**. One row appears in `db / reservations` and the page shows **11 spots left**.',
        '- **' + second.line + '** still shows 12. Choose **Reload** and it also shows **11 spots left**. The shared table still holds one booking.',
        '- **' + s.production.head + '** uses its own database. Visitors still see **12 spots left** and there are no live bookings.',
    ].join('\n'));
}

// The static equivalent of a rehearsal includes the outcome in place of
// instructions to click, drag or reset controls that only exist on the web.
function convertFigureToMarkdown(content) {
    if (!/<Figure\b/.test(content)) return content;
    return content.replace(/^([ \t]*)<Figure\b([^>]*)>[ \t]*\n([\s\S]*?)\n[ \t]*<\/Figure>/gm, (match, indent, attrs, inner) => {
        const practice = /<(?:Orientation|ChangeLife|TwoAnswers|TaskAssignment|MergingDialog|TasksPanel|ProjectPage)\b/.test(inner)
            || /<(?:PutLiveSheet|ReleaseSheet|RollbackSheet|ReleaseResult|SharedPreview|PlacesNow|Layers)\b/.test(inner)
            || /<WorkCard\b[^>]*\bstate=["'](?:accept|review-passed)["']/.test(inner);
        const caption = !practice && (attrs.match(/caption="([^"]*)"/) || [])[1];
        const lines = inner.split('\n');
        const cut = Math.min(...lines.filter((line) => line.trim() !== '').map((line) => line.match(/^[ \t]*/)[0].length));
        const body = lines.map((line) => indent + line.slice(Number.isFinite(cut) ? cut : 0)).join('\n');
        return caption ? body + '\n\n' + indent + '*' + caption + '*' : body;
    });
}

// Every Mate picture to text, in one pass the page converter calls.
function convertMateKitToMarkdown(content) {
    let out = convertFigureToMarkdown(content);
    // Keep the shell commands without their mobile layout wrapper.
    out = out.replace(/<section className=\{styles\.commands\}>([\s\S]*?)<\/section>/g, '$1');
    out = replaceMateTag(out, 'MateScreen', (attrs) => {
        const description = attrs.match(/\balt="([^"]+)"/);
        return description ? '*' + description[1] + '*' : null;
    });
    out = convertServiceWakeToMarkdown(out);
    out = convertVaultAskToMarkdown(out);
    out = convertReleaseResultToMarkdown(out);
    out = convertSideBrowserToMarkdown(out);
    out = convertChangeTourToMarkdown(out);
    out = convertOrientationToMarkdown(out);
    out = convertLayersToMarkdown(out);
    out = convertRollbackSheetToMarkdown(out);
    out = convertProductionPageToMarkdown(out);
    out = convertNewProjectFormToMarkdown(out);
    out = convertContextRingToMarkdown(out);
    out = convertAccessPanelToMarkdown(out);
    out = convertMergingDialogToMarkdown(out);
    out = convertTaskAssignmentToMarkdown(out);
    out = convertProjectPageToMarkdown(out);
    out = convertReleaseSheetToMarkdown(out);
    out = convertPutLiveSheetToMarkdown(out);
    out = convertTasksPanelToMarkdown(out);
    out = convertWorkCardToMarkdown(out);
    out = convertChatMessageToMarkdown(out);
    out = convertChangeLifeToMarkdown(out);
    out = convertTwoAnswersToMarkdown(out);
    out = convertMainPreviewPopToMarkdown(out);
    out = convertPlacesNowToMarkdown(out);
    out = convertSharedPreviewToMarkdown(out);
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
    convertProjectPageToMarkdown,
    convertReleaseSheetToMarkdown,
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
