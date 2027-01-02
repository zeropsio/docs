const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

const docs = path.resolve(__dirname, '../../../..');
const folder = path.join(docs, 'static/img/dashboard');
const sizes = require('../../../components/Shot/sizes.json');

// Width and height from the header of a WebP file.
function sizeOf(file) {
    const b = fs.readFileSync(file);
    const kind = b.toString('ascii', 12, 16);
    if (kind === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
    if (kind === 'VP8L') { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }
    if (kind === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
    throw new Error(`${file} is not a WebP picture`);
}

test('every dashboard picture exists in light and dark, with its real size in sizes.json', () => {
    const files = fs.readdirSync(folder).filter(f => f.endsWith('.webp')).map(f => f.slice(0, -5));
    assert.deepEqual([...files].sort(), Object.keys(sizes).sort());
    for (const id of files) {
        const [, name, theme] = id.match(/^(.+)-(light|dark)$/) ?? [];
        assert.ok(name, `${id}: a picture is named <name>-light or <name>-dark`);
        assert.ok(files.includes(`${name}-${theme === 'light' ? 'dark' : 'light'}`), `${name}: the other theme is missing`);
        assert.deepEqual(sizes[id], sizeOf(path.join(folder, `${id}.webp`)), id);
    }
});

test('every <Shot> on a page names a picture that exists', () => {
    const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(dir, e.name)) : /\.mdx?$/.test(e.name) ? [path.join(dir, e.name)] : []);
    for (const file of walk(path.join(docs, 'content'))) {
        for (const [, name] of fs.readFileSync(file, 'utf8').matchAll(/<Shot\b[^>]*?\bname=["']([^"']+)["']/g)) {
            assert.ok(sizes[`${name}-light`] && sizes[`${name}-dark`], `${path.relative(docs, file)}: ${name}`);
        }
    }
});
