/**
 * Where a list on a phone stands when it opens: the pages of the phone menu, and the contents of a page.
 *
 * rows: the top and bottom of every row and label of the list in their order, measured from the start of what
 * scrolls; a label says so (label: true). page: the index of the current row. group: the index of the row or label
 * that names the group the current row stands in, or -1. view: the height of the list's window. whole: the height
 * of all that scrolls. above, below: the height of the shade the window draws on its upper edge once the list has
 * moved, and on its lower edge while more follows. near: how far down the window, as a part of it, the current row
 * may start for the list to stay at its start (1: anywhere it is whole in view).
 *
 * A row near the start leaves the list at its start. Further down the current row stands a third down the window,
 * or lower where that keeps the name of its group in view. The list never stops inside a row: it stops in the gap
 * above one, and that gap stands at the lower end of the upper shade, so the first row under the shade is whole.
 * It never stops between a label and the row under it. The current row is clear of both shades.
 */
function opensAt({ rows, page, group, view, whole, above = 0, below = 0, near = 0.7 }) {
  const current = rows[page];
  const end = Math.max(0, whole - view);
  if (!current || !end || (current.top <= view * near && current.bottom <= view - below)) {
    return 0;
  }
  const clear = view - above - below;
  let target = current.top - clear / 3;
  const named = rows[group];
  if (named && named.top < target && current.bottom - named.top <= clear - 8) {
    target = named.top;
  }
  target = Math.min(target, end + above);
  let stop = 0;
  for (let i = 1; i < rows.length; i++) {
    const gap = (rows[i - 1].bottom + rows[i].top) / 2;
    if (gap > target) {
      break;
    }
    if (!rows[i - 1].label) {
      stop = gap;
    }
  }
  return Math.max(0, Math.floor(stop - above));
}

/**
 * How far such a list must move when a row takes the keyboard, so that the row stands whole between the shades of
 * both edges, its outline included.
 *
 * top, bottom: the row, measured from the upper edge of the list's window. view: the height of that window.
 * above, below: the room the list keeps free at its edges (its scroll padding: the shade and 8px of air).
 *
 * A row that is clear stays where it is. A row higher than the room between the shades shows its start.
 */
function clearBy({ top, bottom, view, above = 0, below = 0 }) {
  if (top < above || bottom - top > view - above - below) {
    return top - above;
  }
  if (bottom > view - below) {
    return bottom - (view - below);
  }
  return 0;
}

module.exports = { opensAt, clearBy };
