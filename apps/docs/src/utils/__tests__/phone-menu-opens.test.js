const test = require('node:test');
const assert = require('node:assert/strict');
const { opensAt, clearBy } = require('../phone-menu-opens');

/** Rows 44 high and 4 apart, from 16 down; a label takes the place of a row where its index is named. */
const list = (count) => Array.from({ length: count }, (_, i) => ({ top: 16 + i * 48, bottom: 16 + i * 48 + 44 }));
const whole = (rows) => rows[rows.length - 1].bottom + 32;
const insideRow = (rows, at) => rows.some((row) => at > row.top && at < row.bottom);

test('a page near the start leaves the list at its start', () => {
  const rows = list(40);
  assert.equal(opensAt({ rows, page: 3, group: 0, view: 574, whole: whole(rows) }), 0);
});

test('further down the list stops in a gap between two rows, with the page in view', () => {
  const rows = list(40);
  for (const page of [9, 14, 21, 33, 39]) {
    const at = opensAt({ rows, page, group: -1, view: 574, whole: whole(rows) });
    assert.equal(insideRow(rows, at), false, `page ${page} opens inside a row at ${at}`);
    assert.ok(rows[page].top >= at && rows[page].bottom <= at + 574, `page ${page} is not whole in view`);
  }
});

test('the name of the group stays in view where group and page fit the window', () => {
  const rows = list(40);
  const at = opensAt({ rows, page: 20, group: 12, view: 574, whole: whole(rows) });
  assert.equal(at, 16 + 12 * 48 - 2);
  assert.ok(rows[12].top >= at && rows[20].bottom <= at + 574);
});

test('a group too far above gives way to the page', () => {
  const rows = list(40);
  const at = opensAt({ rows, page: 30, group: 12, view: 574, whole: whole(rows) });
  assert.equal(insideRow(rows, at), false);
  assert.ok(rows[30].top >= at && rows[30].bottom <= at + 574);
  assert.ok(rows[12].bottom < at);
});

test('at the end of the list the row at the top is still whole', () => {
  const rows = list(40);
  const at = opensAt({ rows, page: 39, group: -1, view: 574, whole: whole(rows) });
  assert.ok(at <= whole(rows) - 574);
  assert.equal(insideRow(rows, at), false);
});

test('no current page leaves the list at its start', () => {
  const rows = list(10);
  assert.equal(opensAt({ rows, page: -1, group: -1, view: 574, whole: whole(rows) }), 0);
});

test('under a shade on the upper edge the first whole row starts where the shade ends', () => {
  const rows = list(40);
  for (const page of [12, 21, 33, 39]) {
    const at = opensAt({ rows, page, group: -1, view: 574, whole: whole(rows), above: 24, below: 24 });
    assert.equal(insideRow(rows, at + 24), false, `page ${page}: a row is cut where the shade ends`);
    assert.ok(rows[page].top >= at + 24 && rows[page].bottom <= at + 574 - 24, `page ${page} is under a shade`);
    assert.ok(at <= whole(rows) - 574);
  }
});

test('with near 1 the list stays at its start whenever the current row is then whole in view', () => {
  const rows = list(40);
  // The row that ends at 492 is clear of a lower shade of 72 in a window of 574; the next one is not
  assert.equal(opensAt({ rows, page: 9, group: -1, view: 574, whole: whole(rows), above: 24, below: 72, near: 1 }), 0);
  const at = opensAt({ rows, page: 10, group: -1, view: 574, whole: whole(rows), above: 24, below: 72, near: 1 });
  assert.ok(at > 0);
  assert.equal(insideRow(rows, at + 24), false);
  assert.ok(rows[10].top >= at + 24 && rows[10].bottom <= at + 574 - 72);
});

test('the list never stops between a label and the row under it', () => {
  const rows = list(40);
  rows[17].label = true;
  // Without the label the list would stop above row 18
  const plain = opensAt({ rows: list(40), page: 22, group: -1, view: 574, whole: whole(rows), above: 24, below: 24 });
  assert.equal(plain + 24, rows[18].top - 2);
  const at = opensAt({ rows, page: 22, group: -1, view: 574, whole: whole(rows), above: 24, below: 24 });
  assert.equal(at + 24, rows[17].top - 2);
  assert.ok(rows[22].bottom <= at + 574 - 24);
});

test('a list that fits its window does not move', () => {
  const rows = list(8);
  assert.equal(opensAt({ rows, page: 7, group: -1, view: 574, whole: whole(rows), above: 24, below: 72, near: 1 }), 0);
});

test('a row that takes the keyboard under the lower shade moves clear of it', () => {
  // Rows 44 high in a window of 658 that keeps 32 free at both edges
  for (const top of [660, 614, 613, 606, 590]) {
    const by = clearBy({ top, bottom: top + 44, view: 658, above: 32, below: 32 });
    assert.equal(top + 44 - by, 658 - 32, `a row at ${top} ends under the shade`);
  }
});

test('a row that takes the keyboard under the upper shade moves clear of it', () => {
  for (const top of [-46, -44, 0, 1, 8, 31]) {
    const by = clearBy({ top, bottom: top + 44, view: 658, above: 32, below: 32 });
    assert.equal(top - by, 32, `a row at ${top} starts under the shade`);
  }
});

test('a row that is clear of both shades stays where it is', () => {
  for (const top of [32, 300, 658 - 32 - 44]) {
    assert.equal(clearBy({ top, bottom: top + 44, view: 658, above: 32, below: 32 }), 0);
  }
});

test('a row higher than the room between the shades shows its start', () => {
  assert.equal(clearBy({ top: 100, bottom: 400, view: 300, above: 32, below: 80 }), 68);
});
