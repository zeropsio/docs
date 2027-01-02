const test = require('node:test');
const assert = require('node:assert/strict');
const rehypeLinkRows = require('../rehype-link-rows');

const text = (value) => ({ type: 'text', value });
const el = (tagName, children = [], properties = {}) => ({ type: 'element', tagName, properties, children });
const link = (label) => el('a', [text(label)], { href: '/somewhere' });
const classes = (node) => node.properties.className || [];

function run(...entries) {
  const list = el('ul', entries);
  rehypeLinkRows()({ type: 'root', children: [list] });
  return list.children;
}

test('An entry that is a link and nothing else is a link row', () => {
  const [tight, loose] = run(
    el('li', [text('\n'), link('Scaling'), text('\n')]),
    el('li', [text('\n'), el('p', [link('Backup')]), text('\n')]),
  );
  assert.deepEqual(classes(tight), ['z-link-row']);
  assert.deepEqual(classes(loose), ['z-link-row']);
});

test('The stop that ends an entry does not make it a sentence', () => {
  const [entry] = run(el('li', [link('Stop, start, restart and delete a service'), text('.')]));
  assert.deepEqual(classes(entry), ['z-link-row']);
});

test('An entry with words beside its link stays a sentence', () => {
  const [sentence, two, nested] = run(
    el('li', [link('Scaling'), text(': how a service grows.')]),
    el('li', [link('Scaling'), text(' '), link('Backup')]),
    el('li', [link('Scaling'), el('ul', [el('li', [text('More')])])]),
  );
  assert.deepEqual(classes(sentence), []);
  assert.deepEqual(classes(two), []);
  assert.deepEqual(classes(nested), []);
});

test('A class the entry has is kept', () => {
  const [entry] = run(el('li', [link('Scaling')], { className: ['task-list-item'] }));
  assert.deepEqual(classes(entry), ['task-list-item', 'z-link-row']);
});

test('An empty anchor that keeps an old address does not make the entry a sentence', () => {
  const written = { type: 'mdxJsxTextElement', name: 'a', attributes: [{ type: 'mdxJsxAttribute', name: 'id', value: 'old-address' }], children: [] };
  const [kept, jsx, two] = run(
    el('li', [el('a', [], { id: 'old-address' }), link('Errors')]),
    el('li', [written, link('Errors')]),
    el('li', [link('One'), link('Two')]),
  );
  assert.ok(classes(kept).includes('z-link-row'));
  assert.ok(classes(jsx).includes('z-link-row'));
  assert.ok(!classes(two).includes('z-link-row'));
});

test('A paragraph that is one link and nothing else is a row too, but not inside an entry that is one', () => {
  const rehypeLinkRows = require('../rehype-link-rows');
  const el = (tagName, children = [], properties = {}) => ({ type: 'element', tagName, properties, children });
  const text = (value) => ({ type: 'text', value });
  const link = () => el('a', [text('Read the reference')], { href: '/references/import' });
  const alone = el('p', [link(), text('.')]);
  const sentence = el('p', [text('See '), link(), text(' for the rest.')]);
  const anchor = el('p', [el('a', [], { id: 'old-address' })]);
  const inEntry = el('p', [link()]);
  const entry = el('li', [inEntry]);
  rehypeLinkRows()({ type: 'root', children: [alone, sentence, anchor, el('ul', [entry])] });
  assert.deepEqual(alone.properties.className, ['z-link-row']);
  assert.equal(sentence.properties.className, undefined);
  assert.equal(anchor.properties.className, undefined);
  assert.deepEqual(entry.properties.className, ['z-link-row']);
  assert.equal(inEntry.properties.className, undefined);
});
