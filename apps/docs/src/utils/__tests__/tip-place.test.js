const test = require('node:test');
const assert = require('node:assert/strict');
const { placeTip } = require('../tip-place');

/** A sign 44 wide and high whose left edge is given, 600 down the window. */
const sign = (left) => ({ left, right: left + 44, top: 600, bottom: 644 });

test('the name stands above its control, centred on it, and touches it', () => {
  const spot = placeTip({ anchor: sign(184), tip: { width: 136, height: 36 }, within: { left: 20, right: 370 }, top: 64 });
  assert.equal(spot.left, 184 + 22 - 68);
  assert.equal(spot.top + 36, 600);
  assert.equal(spot.side, 'above');
});

test('it moves inward only as far as the part of the page it stands in demands', () => {
  const first = placeTip({ anchor: sign(8), tip: { width: 278, height: 36 }, within: { left: 20, right: 300 } });
  assert.equal(first.left, 20);
  // The last sign of a column that ends at 1056: the name ends there too, and leaves the column beside it alone
  const last = placeTip({ anchor: { left: 1028, right: 1064, top: 600, bottom: 636 }, tip: { width: 136, height: 36 }, within: { left: 384, right: 1056 } });
  assert.equal(last.left + 136, 1056);
});

test('where the bars of the page leave no room above, it stands under its control', () => {
  const anchor = { left: 500, right: 536, top: 80, bottom: 116 };
  const spot = placeTip({ anchor, tip: { width: 140, height: 36 }, within: { left: 384, right: 1056 }, top: 64 });
  assert.equal(spot.side, 'below');
  assert.equal(spot.top, 116);
});

test('a control that stands between two pixels leaves no gap to its name', () => {
  const anchor = { left: 100, right: 144, top: 300.4, bottom: 344.4 };
  const over = placeTip({ anchor, tip: { width: 100, height: 36 }, within: { left: 32, right: 1408 } });
  assert.ok(over.top + 36 >= anchor.top && over.top + 36 - anchor.top < 1);
  const under = placeTip({ anchor, tip: { width: 100, height: 36 }, within: { left: 32, right: 1408 }, top: 280 });
  assert.ok(under.top <= anchor.bottom && anchor.bottom - under.top < 1);
});
