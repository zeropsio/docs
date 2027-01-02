const test = require('node:test');
const assert = require('node:assert/strict');
const { normalizePath, opensInPage } = require('../opens');

const pages = new Set(['/', '/features/scaling', '/mate/overview']);

test('a page of this build opens inside the page, with or without an anchor', () => {
  assert.equal(opensInPage('/features/scaling', pages), true);
  assert.equal(opensInPage('/features/scaling#vertical-scaling', pages), true);
  assert.equal(opensInPage('/features/scaling/', pages), true);
  assert.equal(opensInPage('/', pages), true);
});

test('an address the build does not have opens with a full page load', () => {
  assert.equal(opensInPage('/nodejs/how-to/scale', pages), false);
  assert.equal(opensInPage('/nodejs/how-to/scale#anchor', pages), false);
  assert.equal(opensInPage('/features', pages), false);
});

test('a path is compared without the slash at its end', () => {
  assert.equal(normalizePath('/mate/overview/'), '/mate/overview');
  assert.equal(normalizePath('/mate/overview?x=1#top'), '/mate/overview');
  assert.equal(normalizePath('/'), '/');
  assert.equal(normalizePath(''), '/');
});
