const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '../../..');
const source = fs.readFileSync(path.join(root, 'components/Diagram/index.tsx'), 'utf8');
const texts = require('../../../components/Diagram/texts.js');
const C = require('../converters.js');

// The names that <Diagram name="…" /> accepts, read from the DIAGRAMS map of the component.
const names = [...source.match(/const DIAGRAMS = \{([^}]+)\}/)[1].matchAll(/(\w+):/g)].map(m => m[1]);

test('every diagram has a text version, and every text version a diagram', () => {
    assert.ok(names.length >= 13, 'the DIAGRAMS map was not read');
    assert.deepEqual([...names].sort(), Object.keys(texts).sort());
    for (const name of names) {
        const { title, text } = texts[name];
        assert.ok(typeof title === 'string' && title.length > 5 && !/[.:]$/.test(title), `${name}: title`);
        assert.ok(typeof text === 'string' && text.length > 80, `${name}: text`);
        assert.doesNotMatch(text, /<\/?[A-Za-z]|\bundefined\b|\[object Object\]/, `${name}: text is plain markdown`);
    }
});

test('a page prints the text version in place of each diagram', () => {
    for (const name of names) {
        const out = C.convertDiagramToMarkdown(`Before.\n\n<Diagram name="${name}" />\n\nAfter.`);
        assert.ok(out.includes(`**${texts[name].title}**`) && out.includes(texts[name].text), name);
        assert.doesNotMatch(out, /<Diagram/, name);
    }
});

test('the diagrams use only technology icons that exist', () => {
    for (const [, icon] of source.matchAll(/icon="([\w-]+)"/g)) {
        assert.ok(fs.existsSync(path.join(root, '../static/img/icons', `${icon}.svg`)), icon);
    }
    for (const [, mark] of source.matchAll(/<Mark name="([\w-]+)"/g)) {
        for (const file of [`${mark}.svg`, `${mark}-dark.svg`]) assert.ok(fs.existsSync(path.join(root, '../static/img/icons', file)), file);
    }
});
