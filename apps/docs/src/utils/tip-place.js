/**
 * Where the name of a control stands (see tips.ts).
 *
 * anchor: the box of the control in the window. tip: the width of the name, and its height with the gap that parts
 * it from the control. within: the left and right edge of the part of the page the control stands in. top: how far
 * down the window the bars of the page reach.
 *
 * The name stands above its control, centred on it and moved inward only as far as the edges of that part demand:
 * it never reaches into the column beside it. Only where the bars of the page leave no room above, it stands under
 * the control. Its box starts on a whole pixel and never leaves a gap to the control: the pointer can go from one
 * to the other.
 */
function placeTip({ anchor, tip, within, top = 0 }) {
  const centre = (anchor.left + anchor.right) / 2;
  const left = Math.max(within.left, Math.min(centre - tip.width / 2, within.right - tip.width));
  const below = anchor.top - tip.height < top;
  return {
    left: Math.round(left),
    top: below ? Math.floor(anchor.bottom) : Math.ceil(anchor.top - tip.height),
    side: below ? 'below' : 'above',
  };
}

module.exports = { placeTip };
