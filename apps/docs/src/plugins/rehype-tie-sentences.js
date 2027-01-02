/**
 * Ties the edges of every sentence in the paragraphs of the named wrappers with a no-break space: the first word
 * of a sentence to the second, and its last word to the one before it. However such a paragraph wraps, no sentence
 * leaves its first word alone at the end of a line or its last word alone at the start of the next one, whatever
 * the sentence says.
 *
 * Options: { within: ['class-name'] } names the wrappers by a class each of them carries.
 */
const NBSP = '\u00a0';
// Two words longer than this together are left alone: kept on one line they would leave a hole of their own
const LONGEST_PAIR = 28;
// A sentence runs to a full stop, question or exclamation mark (and what closes a quote or bracket) before a space,
// or to the end of the paragraph
const SENTENCE = /\S[\s\S]*?(?:[.!?]+["'\u201d\u2019)\]]*(?=\s|$)|$)/g;

function classesOf(node) {
  if (node.type === 'element') {
    const value = node.properties?.className;
    return Array.isArray(value) ? value.map(String) : String(value || '').split(/\s+/);
  }
  if (node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement') {
    const attribute = (node.attributes || []).find(
      (entry) => entry.type === 'mdxJsxAttribute' && (entry.name === 'className' || entry.name === 'class'),
    );
    return typeof attribute?.value === 'string' ? attribute.value.split(/\s+/) : [];
  }
  return [];
}

function isNamed(node, name) {
  return (node.type === 'element' && node.tagName === name) || (/^mdxJsx/.test(node.type) && node.name === name);
}

/** The text of a paragraph in reading order. What stands in code is read but never changed. */
function textNodes(node, inCode = false, found = []) {
  if (node.type === 'text') found.push({ node, inCode });
  else (node.children || []).forEach((child) => textNodes(child, inCode || isNamed(node, 'code'), found));
  return found;
}

function tieParagraph(paragraph) {
  const parts = textNodes(paragraph);
  const text = parts.map(({ node }) => node.value).join('');
  const out = text.split('');
  const fixed = parts.flatMap(({ node, inCode }) => node.value.split('').map(() => inCode));
  const tie = (start, end, before, after) => {
    if (fixed.slice(start, end).some(Boolean) || before.length + after.length > LONGEST_PAIR) return;
    out[start] = NBSP;
    for (let at = start + 1; at < end; at += 1) out[at] = '';
  };
  for (const sentence of text.matchAll(SENTENCE)) {
    const words = [...sentence[0].matchAll(/\S+/g)];
    if (words.length < 2) continue;
    const gap = (left, right) => tie(
      sentence.index + left.index + left[0].length,
      sentence.index + right.index,
      left[0],
      right[0],
    );
    gap(words[0], words[1]);
    if (words.length > 2) gap(words[words.length - 2], words[words.length - 1]);
  }
  let at = 0;
  for (const { node } of parts) {
    const { length } = node.value;
    node.value = out.slice(at, at + length).join('');
    at += length;
  }
}

module.exports = function rehypeTieSentences({ within = [] } = {}) {
  const walk = (node, inside) => {
    const here = inside || classesOf(node).some((name) => within.includes(name));
    if (here && isNamed(node, 'p')) {
      tieParagraph(node);
      return;
    }
    (node.children || []).forEach((child) => walk(child, here));
  };
  return (tree) => walk(tree, false);
};
