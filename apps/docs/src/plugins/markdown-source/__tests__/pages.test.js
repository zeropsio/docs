'use strict';

// What an agent reads: the Markdown of every page, and the list of pages in llms.txt.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { cleanMarkdownForDisplay } = require('../index');

const site = path.resolve(__dirname, '../../../..');
const content = path.join(site, 'content');
const pages = fs.readdirSync(content, { recursive: true }).filter((file) => /\.mdx$/.test(file)).sort();
const read = (file) => fs.readFileSync(path.join(content, file), 'utf8');
const quietly = (run) => {
    const { log } = console;
    console.log = () => {};
    try {
        return run();
    } finally {
        console.log = log;
    }
};

// The fenced blocks of a text without their indentation, and the text without them.
function split(text) {
    const blocks = [];
    const rest = [];
    let open = null;
    for (const line of text.split('\n')) {
        const fence = line.match(/^([ \t]*)(`{3,}|~{3,})([^`]*)$/);
        if (!open) {
            if (fence) open = { indent: fence[1].length, fence: fence[2], lines: [] };
            else rest.push(line);
        } else if (fence && fence[2].startsWith(open.fence) && !fence[3].trim()) {
            blocks.push(open.lines.join('\n'));
            open = null;
        } else {
            open.lines.push(line.slice(Math.min(open.indent, line.match(/^ */)[0].length)));
        }
    }
    return { blocks, rest: rest.join('\n') };
}

const exported = quietly(() => pages.map((file) => [file, cleanMarkdownForDisplay(read(file), file, site, content)]));

test('every code sample of a page is in its Markdown as written, with its imports and blank lines', () => {
    for (const [file, markdown] of exported) {
        const { blocks } = split(markdown);
        for (const block of split(read(file)).blocks) assert.ok(blocks.includes(block), `${file}:\n${block}`);
    }
});

test('the Markdown of a page holds no code of the page and no tags of its layout', () => {
    for (const [file, markdown] of exported) {
        const text = split(markdown).rest.replace(/`[^`\n]*`/g, '');
        assert.doesNotMatch(text, /^(import|export) /m, file);
        assert.doesNotMatch(text, /<\/?(div|section|h[1-6]|[A-Z]\w*)\b|className=|@@code-/, file);
    }
});

test('llms.txt lists every page once, with a description', () => {
    const lines = fs.readFileSync(path.join(site, 'static/llms.txt'), 'utf8').split('\n').filter((line) => /^- \[.*\.md\)/.test(line));
    const titles = pages.filter((file) => !/^(draft|unlisted):\s*true\s*$/m.test(read(file)));
    assert.equal(lines.length, titles.length);
    assert.equal(new Set(lines.map((line) => line.match(/\]\(([^)]+)\)/)[1])).size, lines.length);
    for (const line of lines) assert.match(line, /^- \[[^\]]+\]\(https:\/\/docs\.zerops\.io\/[^)]*\.md\): \S/);
});
