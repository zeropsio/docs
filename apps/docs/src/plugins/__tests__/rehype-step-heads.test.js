const test = require('node:test');
const assert = require('node:assert/strict');
const rehypeStepHeads = require('../rehype-step-heads');

const text = (value) => ({ type: 'text', value });
const el = (tagName, children = [], properties = {}) => ({ type: 'element', tagName, properties, children });
const run = (...nodes) => {
  rehypeStepHeads()({ type: 'root', children: nodes });
  return nodes;
};

test('The number of a step heading stands apart from its words', () => {
  const [head] = run(el('h2', [text('2. Connect GitHub')], { id: 'connect-github' }));
  assert.deepEqual(head.properties.className, ['z-step-head']);
  assert.equal(head.properties.id, 'connect-github');
  assert.deepEqual(head.children[0], el('span', [text('2')], { className: ['z-step-no'] }));
  assert.deepEqual(head.children[1], text(' Connect GitHub'));
});

test('A heading that only starts with a figure is left alone', () => {
  const [year, version, plain, paragraph] = run(
    el('h2', [text('2024 in numbers')]),
    el('h3', [text('1.2 and later')]),
    el('h2', [text('Connect GitHub')]),
    el('p', [text('1. Not a heading')]),
  );
  for (const node of [year, version, plain, paragraph]) {
    assert.equal(node.properties.className, undefined);
    assert.equal(node.children.length, 1);
  }
});

test('What follows the number keeps its parts', () => {
  const code = el('code', [text('zeropsSharedStorageMounts')]);
  const [head] = run(el('h3', [text('2. Delete the '), code, text(' variable')]));
  assert.equal(head.children.length, 4);
  assert.deepEqual(head.children[1], text(' Delete the '));
  assert.equal(head.children[2], code);
});
