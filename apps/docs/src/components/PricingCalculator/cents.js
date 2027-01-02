// An amount in whole cents, half a cent up. It is taken to a tenth of a cent first, which no price here goes below,
// so that the noise of a float cannot turn a half into less.
function toCents(amount) {
  return Math.round(Math.round(amount * 1000) / 10) / 100;
}

module.exports = { toCents };
