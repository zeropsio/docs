const test = require('node:test');
const assert = require('node:assert/strict');
const { toCents } = require('../cents');

const money = (amount) => amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

test('half a cent goes up, whatever the float holds', () => {
  assert.equal(toCents(0.6 + 0.125 * 3 + 0.1), 1.08);
  assert.equal(toCents(1.075), 1.08);
  assert.equal(toCents(2.125), 2.13);
  assert.equal(toCents(1234.565), 1234.57);
});

test('an amount in whole cents stays as it is', () => {
  assert.equal(toCents(0), 0);
  assert.equal(toCents(8.35), 8.35);
  assert.equal(toCents(2 * (3 * 0.6 + 0.125 * 3 + 20 * 0.1)), 8.35);
});

test('the total is the sum of what the rows show', () => {
  const rows = [2 * (3 * 0.6 + 0.125 * 3 + 20 * 0.1), 0.6 + 0.125 * 3 + 0.1].map(toCents);
  assert.deepEqual(rows.map(money), ['8.35', '1.08']);
  assert.equal(money(rows.reduce((sum, row) => sum + row, 0)), '9.43');
});
