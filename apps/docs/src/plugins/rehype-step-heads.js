/**
 * A heading that numbers a step of a walk-through ("## 2. Connect GitHub") gets its number apart from its words:
 * <h2 class="z-step-head"><span class="z-step-no">2</span> Connect GitHub</h2>. The styles draw the number in a
 * ring (zerops.css). The contents list and the address of the heading are made from the markdown before this runs,
 * so both keep the heading as it was written.
 */
const NUMBERED = /^(\d{1,2})\.\s+(?=\S)/;

function mark(node) {
  if (node.type === 'element' && /^h[2-4]$/.test(node.tagName)) {
    const first = (node.children || [])[0];
    const found = first?.type === 'text' ? first.value.match(NUMBERED) : null;
    if (found) {
      first.value = ` ${first.value.slice(found[0].length)}`;
      node.children.unshift({ type: 'element', tagName: 'span', properties: { className: ['z-step-no'] }, children: [{ type: 'text', value: found[1] }] });
      const given = node.properties?.className;
      const classes = Array.isArray(given) ? given : given ? String(given).split(/\s+/) : [];
      node.properties = { ...node.properties, className: [...classes, 'z-step-head'] };
    }
    return;
  }
  (node.children || []).forEach(mark);
}

module.exports = function rehypeStepHeads() {
  return (tree) => mark(tree);
};
