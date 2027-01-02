const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { convertHtmlTablesToMarkdown } = require('../index');

const siteDir = path.resolve(__dirname, '../../../..');

test('A table written as HTML becomes a Markdown table without its layout attributes', () => {
  const out = convertHtmlTablesToMarkdown(
    '<table data-rows="stacked">\n<thead><tr><th>Commands</th><th>When they run</th></tr></thead>\n<tbody>\n<tr><td><code>run.start</code></td><td>After <b>initCommands</b></td></tr>\n</tbody>\n</table>',
    siteDir,
  );
  assert.equal(out, '| Commands | When they run |\n| --- | --- |\n| `run.start` | After **initCommands** |\n');
  assert.doesNotMatch(out, /data-rows|<table|<td/);
});

test('A cell keeps the address of its link, a value in angle brackets and a bar', () => {
  const out = convertHtmlTablesToMarkdown(
    '<table><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td>Timezone</td><td>See <a href="https://nodatime.org/TimeZones">all possible values</a>. eg. `<CET>`, `<Europe/Prague>` or `a|b`</td></tr></tbody></table>',
    siteDir,
  );
  assert.match(out, /\[all possible values\]\(https:\/\/nodatime\.org\/TimeZones\)/);
  assert.match(out, /`<CET>`, `<Europe\/Prague>`/);
  assert.match(out, /`a\\\|b`/);
});

test('A list of versions in a cell keeps one line for the names of one version', () => {
  const out = convertHtmlTablesToMarkdown(
    '<table><thead><tr><th>Service</th><th>Versions</th></tr></thead><tbody><tr><td>Nginx</td><td><UnorderedCodeList data={data.nginx.base.runtime} /></td></tr></tbody></table>',
    siteDir,
  );
  const row = out.split('\n')[2];
  assert.match(row, /^\| Nginx \| (`[^`]+`(, `[^`]+`)*)(<br>`[^`]+`(, `[^`]+`)*)* \|$/);
});

test('A column under a head that spans several keeps that head in front of its own', () => {
  const out = convertHtmlTablesToMarkdown(
    '<table><thead><tr><th rowSpan={2}>Memory step</th><th colSpan={2}>`max_connections`</th><th colSpan={2}>pgBouncer clients</th></tr><tr><th>OLTP</th><th>OLAP</th><th>OLTP</th><th>OLAP</th></tr></thead><tbody><tr><td>`1 GiB`</td><td>50</td><td>25</td><td>920</td><td>420</td></tr></tbody></table>',
    siteDir,
  );
  assert.equal(
    out.split('\n')[0],
    '| Memory step | `max_connections`: OLTP | `max_connections`: OLAP | pgBouncer clients: OLTP | pgBouncer clients: OLAP |',
  );
  assert.equal(out.split('\n')[2], '| `1 GiB` | 50 | 25 | 920 | 420 |');
});

test('The Markdown of a page keeps the lines of a list of versions inside its table', () => {
  const fs = require('node:fs');
  const { cleanMarkdownForDisplay } = require('../index');
  const docsDir = path.join(siteDir, 'content');
  const source = fs.readFileSync(path.join(docsDir, 'zerops-yaml/base-list.mdx'), 'utf8');
  const out = cleanMarkdownForDisplay(source, 'zerops-yaml/base-list.mdx', siteDir, docsDir);
  const nginx = out.split('\n').find((line) => line.startsWith('| nginx |'));
  assert.match(nginx, /`alpine\/nginx@[^`]+`(, `[^`]+`)*<br>`ubuntu\/nginx@[^`]+`/);
  // A cell across two columns, written as colSpan={2}, says its versions under both of them
  const deno = out.split('\n').find((line) => line.startsWith('| Deno |')).split(' | ');
  assert.equal(deno.length, 4);
  assert.equal(deno[2], deno[3].replace(/ \|$/, ''));
  assert.doesNotMatch(out, /<table|<td|\[object Object\]/);
});
