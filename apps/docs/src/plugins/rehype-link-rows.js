/**
 * Marks the entries of a list that are a link and nothing else but the stop that ends them (li.z-link-row), and
 * the paragraphs that are (p.z-link-row). Such a link is what its whole row is for, so the styles give it the height
 * a finger needs (zerops.css). An entry or a paragraph with words beside its link is a sentence: its link stays a
 * link in a line of text and it is left alone.
 */
// Blank, the full stop that ends the entry, or the empty anchor that keeps an old address of the entry alive
const blank = (node) => (node.type === 'text' && /^[\s.,;]*$/.test(node.value)) || node.type === 'comment' || isEmptyAnchor(node);

// Written in a page as <a id="…"></a>, which arrives as a JSX node, or as an element once it is compiled
function isEmptyAnchor(node) {
  if ((node.children || []).length) return false;
  if (node.type === 'element') return node.tagName === 'a' && !node.properties?.href;
  return node.type === 'mdxJsxTextElement' && node.name === 'a' && !(node.attributes || []).some((attribute) => attribute.name === 'href');
}

/** The one element a node holds besides blank text, when it is a `name`. */
function only(node, name) {
  const children = (node.children || []).filter((child) => !blank(child));
  return children.length === 1 && children[0].type === 'element' && children[0].tagName === name ? children[0] : null;
}

function isLinkRow(entry) {
  const paragraph = only(entry, 'p');
  return Boolean(only(entry, 'a') || (paragraph && only(paragraph, 'a')));
}

function isLinkParagraph(node) {
  return node.type === 'element' && node.tagName === 'p' && Boolean(only(node, 'a')?.properties?.href);
}

function mark(node, row = false) {
  // The paragraph of an entry that is a row already is part of that row
  const entry = node.type === 'element' && node.tagName === 'li' && isLinkRow(node);
  if (entry || (!row && isLinkParagraph(node))) {
    const given = node.properties?.className;
    const classes = Array.isArray(given) ? given : given ? String(given).split(/\s+/) : [];
    node.properties = { ...node.properties, className: [...classes, 'z-link-row'] };
  }
  (node.children || []).forEach((child) => mark(child, entry));
}

module.exports = function rehypeLinkRows() {
  return (tree) => mark(tree);
};
module.exports.isLinkRow = isLinkRow;
module.exports.isLinkParagraph = isLinkParagraph;
