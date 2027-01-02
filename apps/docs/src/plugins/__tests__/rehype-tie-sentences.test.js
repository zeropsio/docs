const test = require('node:test');
const assert = require('node:assert/strict');
const rehypeTieSentences = require('../rehype-tie-sentences');

const NBSP = '\u00a0';
const text = (value) => ({ type: 'text', value });
const el = (tagName, children, className) => ({ type: 'element', tagName, properties: className ? { className: [className] } : {}, children });
const textOf = (node) => (typeof node.value === 'string' ? node.value : (node.children || []).map(textOf).join(''));
const run = (tree) => {
  rehypeTieSentences({ within: ['lead'] })(tree);
  return tree;
};

test('The first and the last word of every sentence are tied to the word beside them', () => {
  const paragraph = el('p', [text('Mate is an environment with a cloud behind it. Your agents build the app.')]);
  run({ type: 'root', children: [el('div', [paragraph], 'lead')] });
  assert.equal(textOf(paragraph), `Mate${NBSP}is an environment with a cloud behind${NBSP}it. Your${NBSP}agents build the${NBSP}app.`);
});

test('A sentence is tied across the elements inside it, and the space between two sentences stays', () => {
  const paragraph = el('p', [text('It shows you the running app. '), el('strong', [text('You')]), text(' say when it goes live.')]);
  run({ type: 'root', children: [el('div', [paragraph], 'lead')] });
  assert.equal(textOf(paragraph), `It${NBSP}shows you the running${NBSP}app. You${NBSP}say when it goes${NBSP}live.`);
});

test('A wrapper written as a tag in MDX counts as well', () => {
  const paragraph = el('p', [text('You say when it goes live.')]);
  const wrapper = { type: 'mdxJsxFlowElement', name: 'div', attributes: [{ type: 'mdxJsxAttribute', name: 'className', value: 'home lead' }], children: [el('div', [paragraph])] };
  run({ type: 'root', children: [wrapper] });
  assert.equal(textOf(paragraph), `You${NBSP}say when it goes${NBSP}live.`);
});

test('Paragraphs outside the named wrappers, code and long pairs of words are left as they are', () => {
  const outside = el('p', [text('You say when it goes live.')]);
  const code = el('p', [el('code', [text('zsc scale ram')]), text(' sets it.')]);
  const long = el('p', [text('Infrastructure-as-code configuration files stay.')]);
  run({ type: 'root', children: [outside, el('div', [code, long], 'lead')] });
  assert.equal(textOf(outside), 'You say when it goes live.');
  assert.equal(textOf(code), `zsc scale ram sets${NBSP}it.`);
  assert.equal(textOf(long), `Infrastructure-as-code configuration files${NBSP}stay.`);
});
