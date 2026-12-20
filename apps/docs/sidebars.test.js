const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const sidebars = require('./sidebars');

test('Every Mate article belongs to the Mate sidebar, including the overview', () => {
  const pages = fs.readdirSync(path.join(__dirname, 'content/mate'))
    .filter((name) => /\.mdx?$/.test(name))
    .map((name) => 'mate/' + path.parse(name).name);

  // A ref links to an article without assigning its sidebar in Docusaurus.
  function documents(items) {
    return items.flatMap((item) => {
      if (item.type === 'category') return documents(item.items);
      return item.type === 'doc' ? [item.id] : [];
    });
  }

  assert.ok(sidebars.mate, 'Missing the dedicated Mate sidebar');
  assert.deepEqual(documents(sidebars.mate).sort(), pages.sort());
});
