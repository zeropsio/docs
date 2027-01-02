const test = require('node:test');
const assert = require('node:assert/strict');
const rehypeWrapTables = require('../rehype-wrap-tables');

const el = (tagName, children = []) => ({ type: 'element', tagName, properties: {}, children });
const cell = (tagName, text) => el(tagName, [{ type: 'text', value: text }]);

/** A markdown table as the build sees it, run through the plugin. Returns the table. */
function marked(head, rows) {
  const table = el('table', [
    el('thead', [el('tr', head.map((name) => cell('th', name)))]),
    el('tbody', rows.map((row) => el('tr', row.map((text) => cell('td', text))))),
  ]);
  const tree = { type: 'root', children: [table] };
  rehypeWrapTables()(tree);
  assert.deepEqual(tree.children[0].properties.className, ['table-scroll-wrapper']);
  return table;
}

test('Every cell learns the name of its column, and a short value is marked', () => {
  const table = marked(['Service', 'Mode'], [['Docker', 'Fixed'], ['Runtime', 'A value far too long to count as a short one']]);
  const [first, second] = table.children[1].children;
  assert.equal(first.children[1].properties['data-label'], 'Mode');
  assert.equal(first.children[1].properties['data-short'], '');
  assert.equal(second.children[1].properties['data-short'], undefined);
  assert.equal(table.properties['data-cols'], '2');
});

test('A short value wider than the least a column of text takes is marked wide', () => {
  const table = marked(['Action', 'The VM'], [['Stop, then Start', 'Shuts down, then boots'], ['Reload', 'Keeps running']]);
  const [first, second] = table.children[1].children;
  assert.equal(first.children[0].properties['data-wide'], '');
  assert.equal(second.children[0].properties['data-wide'], undefined);
  assert.equal(second.children[0].properties['data-short'], '');
});

test('A table that fits the text keeps its short values on one line', () => {
  const table = marked(['Helper', 'Versions', 'Modes'], [['Postgres', '16, 17, 18', 'single, ha']]);
  assert.equal(table.properties['data-loose'], undefined);
});

test('A table that cannot fit the text with its short values on one line may wrap them', () => {
  const table = marked(
    ['Zerops concept', 'Resources', 'Data sources'],
    [
      ['YAML project import / export', 'zerops_project_l7_balancer_config', 'zerops_project_export, zerops_service_env_vars'],
      ['Backups', 'zerops_service_backup_config', 'None'],
    ],
  );
  assert.equal(table.properties['data-loose'], '');
  assert.equal(table.properties['data-tight'], undefined);
});

test('Names a little too long with short values beside them make a tight table, never a loose one', () => {
  const table = marked(
    ['Service type', 'Resources', 'Number of containers', 'High availability'],
    [
      ['Runtime services and Linux containers', 'Automatic', 'Automatic', 'Yours to implement'],
      ['Databases', 'Automatic', 'Fixed', 'Zerops-managed HA mode'],
    ],
  );
  assert.equal(table.properties['data-tight'], '');
  assert.equal(table.properties['data-loose'], undefined);
});

test('A cell that holds nothing but links is marked, a link in a sentence is not', () => {
  const text = (value) => ({ type: 'text', value });
  const link = (name) => ({ type: 'element', tagName: 'a', properties: { href: '#' }, children: [text(name)] });
  const row = el('tr', [
    el('td', [text('See the '), link('project')]),
    el('td', [link('zerops_project')]),
    el('td', [link('zerops_project'), text(', '), link('zerops_projects')]),
    el('td', [text('None')]),
  ]);
  const head = el('tr', ['Concept', 'Resources', 'Data sources', 'Imports'].map((name) => cell('th', name)));
  rehypeWrapTables()({ type: 'root', children: [el('table', [el('thead', [head]), el('tbody', [row])])] });
  assert.deepEqual(
    row.children.map((td) => td.properties['data-links']),
    [undefined, '', '', undefined],
  );
});

// ---------- Tables written as HTML in the page -----------------------------
const jsx = (name, children = [], attributes = {}) => ({
  type: 'mdxJsxFlowElement',
  name,
  attributes: Object.entries(attributes).map(([key, value]) => ({
    type: 'mdxJsxAttribute',
    name: key,
    value: typeof value === 'number' ? { type: 'mdxJsxAttributeValueExpression', value: String(value) } : value,
  })),
  children,
});
const text = (value) => ({ type: 'text', value });
const attributeOf = (node, name) => node.attributes.find((attribute) => attribute.name === name)?.value;

test('A table written as HTML is wrapped and labelled like a markdown table', () => {
  const row = jsx('tr', [jsx('td', [text('Shared CPU')]), jsx('td', [text('$0.60 per CPU / 30 days')])]);
  const table = jsx('table', [
    jsx('thead', [jsx('tr', [jsx('th', [text('Resource')]), jsx('th', [text('Price')])])]),
    jsx('tbody', [row]),
  ]);
  const tree = { type: 'root', children: [table] };
  rehypeWrapTables()(tree);
  assert.deepEqual(tree.children[0].properties.className, ['table-scroll-wrapper']);
  assert.equal(attributeOf(table, 'data-cols'), '2');
  assert.equal(attributeOf(row.children[1], 'data-label'), 'Price');
  assert.equal(attributeOf(row.children[1], 'data-short'), '');
  assert.equal(attributeOf(table, 'data-phone'), 'beside');
});

test('What a table says itself about a phone stands, and it is no list of records on a wide screen', () => {
  const long = 'Storage for files, backups and static assets. You pay for the quota that you set.';
  const table = jsx(
    'table',
    [
      jsx('thead', [jsx('tr', ['Service', 'Price', 'Description'].map((name) => jsx('th', [text(name)])))]),
      jsx('tbody', [jsx('tr', [jsx('td', [text('Object Storage')]), jsx('td', [text('$0.02 per GB')]), jsx('td', [text(long)])])]),
    ],
    { 'data-phone': 'above' },
  );
  rehypeWrapTables()({ type: 'root', children: [table] });
  assert.equal(attributeOf(table, 'data-phone'), 'above');
  assert.equal(attributeOf(table, 'data-lead'), undefined);
});

test('A head of two rows names every cell after its own column and gives the first cell of a group its name', () => {
  const head = jsx('thead', [
    jsx('tr', [
      jsx('th', [text('Memory step')], { rowSpan: 2 }),
      jsx('th', [text('max_connections')], { colSpan: 2 }),
      jsx('th', [text('pgBouncer clients')], { colSpan: 2 }),
    ]),
    jsx('tr', ['OLTP', 'OLAP', 'OLTP', 'OLAP'].map((name) => jsx('th', [text(name)]))),
  ]);
  const row = jsx('tr', ['256 MiB', '20', '10', '320', '120'].map((value) => jsx('td', [text(value)])));
  const table = jsx('table', [head, jsx('tbody', [row])]);
  rehypeWrapTables()({ type: 'root', children: [table] });
  assert.equal(attributeOf(table, 'data-cols'), '5');
  assert.deepEqual(
    row.children.map((cell) => attributeOf(cell, 'data-label')),
    ['Memory step', 'OLTP', 'OLAP', 'OLTP', 'OLAP'],
  );
  assert.equal(row.children[1].children[0].properties.className[0], 'z-table__group');
  assert.equal(row.children[1].children[0].children[0].value, 'max_connections');
  assert.equal(row.children[2].children[0].type, 'text');
  assert.equal(row.children[3].children[0].children[0].value, 'pgBouncer clients');
  assert.equal(attributeOf(table, 'data-phone'), 'beside');
});

test('A cell across several columns is named after all of them, and a component in a cell counts as long', () => {
  const head = jsx('thead', [jsx('tr', ['Setting', 'OLTP', 'OLAP', 'WriteHeavy'].map((name) => jsx('th', [text(name)])))]);
  const wide = jsx('td', [text('See Connection limits')], { colSpan: 3 });
  const list = jsx('td', [{ type: 'mdxJsxFlowElement', name: 'UnorderedCodeList', attributes: [], children: [] }]);
  const table = jsx('table', [
    head,
    jsx('tbody', [jsx('tr', [jsx('td', [text('max_connections')]), wide]), jsx('tr', [jsx('td', [text('jit')]), list, jsx('td', [text('On')]), jsx('td', [text('Off')])])]),
  ]);
  rehypeWrapTables()({ type: 'root', children: [table] });
  assert.equal(attributeOf(wide, 'data-label'), 'OLTP / OLAP / WriteHeavy');
  assert.equal(attributeOf(wide, 'data-short'), undefined);
  assert.equal(attributeOf(list, 'data-short'), undefined);
  assert.equal(attributeOf(list, 'data-long'), '');
  assert.equal(attributeOf(table, 'data-phone'), 'above');
});

test('A word that fits no column is marked to break, and the table does not turn loose for it', () => {
  const head = jsx('thead', [jsx('tr', ['Field', 'Details'].map((name) => jsx('th', [text(name)])))]);
  const token = jsx('td', [text('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoiYWRtaW4iLCJpYXQiOjE3MjkwNjk2MzJ9.xPrqHDtGhK5c7WMJliguwBeKI29qzAoD7KXrtACbjio')]);
  const plain = jsx('td', [text('The required secret used to sign the token.')]);
  const table = jsx('table', [
    head,
    jsx('tbody', [jsx('tr', [jsx('td', [text('Token Secret:')]), plain]), jsx('tr', [jsx('td', [text('Output:')]), token])]),
  ]);
  rehypeWrapTables()({ type: 'root', children: [table] });
  assert.equal(attributeOf(token, 'data-unbroken'), '');
  assert.equal(attributeOf(plain, 'data-unbroken'), undefined);
  assert.equal(attributeOf(table, 'data-loose'), undefined);
});

test('Tables with the same head on a page share the width of their columns of names and short values', () => {
  const table = (rows) =>
    el('table', [
      el('thead', [el('tr', ['Setting', 'Parameter', 'Default'].map((name) => cell('th', name)))]),
      el('tbody', rows.map((row) => el('tr', row.map((value) => cell('td', value))))),
    ]);
  const first = table([['How long the balancer waits for the header of a request', 'client_header_timeout', '10s']]);
  const second = table([
    ['How much memory a request may take before it is written to disk', 'client_body_buffer_size', '16k'],
    ['Cache open files', 'open_file_cache', 'on'],
  ]);
  const alone = el('table', [
    el('thead', [el('tr', ['Name', 'Value', 'Note'].map((name) => cell('th', name)))]),
    el('tbody', [el('tr', ['a', 'b', 'A note that is long enough to count as a column of text here'].map((value) => cell('td', value)))]),
  ]);
  rehypeWrapTables()({ type: 'root', children: [first, second, alone] });
  const line = (t, c) => t.children[0].children[0].children[c].children.find((child) => child.properties?.className?.[0] === 'z-table__col');
  // The column of text takes the rest: it carries no width
  assert.equal(line(first, 0), undefined);
  assert.equal(line(first, 1).properties.style, line(second, 1).properties.style);
  assert.equal(line(first, 1).properties.style, 'width:189px');
  assert.equal(line(first, 2).properties.style, 'width:60px');
  assert.equal(first.children[0].children[0].children[0].properties['data-rest'], '');
  assert.equal(first.children[1].children[0].children[1].properties['data-measured'], '');
  assert.equal(first.children[1].children[0].children[0].properties['data-measured'], undefined);
  // A short line in the column of text may wrap like the long ones beside it
  assert.equal(second.children[1].children[1].children[0].properties['data-short'], undefined);
  assert.equal(second.children[1].children[1].children[2].properties['data-short'], '');
  // A table whose head no other table shares is left as it is
  assert.equal(line(alone, 0), undefined);
});

test('A column of short values with one longer value is measured like them where another column takes the rest', () => {
  // As on the pricing page: the table says itself how it stands on a phone, so it is no list of records
  const table = (first, rows) => ({
    ...el('table', [
      el('thead', [el('tr', [first, 'Price', 'Description'].map((name) => cell('th', name)))]),
      el('tbody', rows.map((row) => el('tr', row.map((value) => cell('td', value))))),
    ]),
    properties: { 'data-phone': 'above' },
  });
  const text = 'What the resource is for, in a sentence too long for one line of a narrow column';
  const first = table('Resource', [
    ['Shared CPU', '$0.60 per CPU / 30 days', text],
    ['RAM', '$0.75 per 0.25 GB / 30 days', text],
    ['Disk', '$0.05 per 0.5 GB / 30 days', text],
  ]);
  const second = table('Service', [
    ['IPv4 address', '$3.00 per month', text],
    ['Object storage', '$0.02 per GB of quota / 30 days', text],
  ]);
  rehypeWrapTables()({ type: 'root', children: [first, second] });
  const head = (t, c) => t.children[0].children[0].children[c];
  const line = (t, c) => head(t, c).children.find((child) => child.properties?.className?.[0] === 'z-table__col');
  assert.equal(line(first, 1).properties.style, line(second, 1).properties.style);
  assert.equal(line(first, 2), undefined);
  assert.equal(head(first, 2).properties['data-rest'], '');
  assert.equal(head(second, 2).properties['data-rest'], '');
  // The short prices keep their one line, the longer one wraps in their width
  const prices = second.children[1].children.map((row) => row.children[1].properties);
  assert.equal(prices[0]['data-short'], '');
  assert.equal(prices[1]['data-short'], undefined);
  assert.equal(prices[1]['data-measured'], '');
});

test('Tables with the same head of two rows share their columns of names, past the cells that reach across', () => {
  const table = (rows) =>
    jsx('table', [
      jsx('thead', [
        jsx('tr', [jsx('th', [text('Service')], { rowSpan: 2 }), jsx('th', [text('OS')], { rowSpan: 2 }), jsx('th', [text('Versions')], { colSpan: 2 })]),
        jsx('tr', [jsx('th', [text('Build')]), jsx('th', [text('Runtime')])]),
      ]),
      jsx('tbody', rows),
    ]);
  const versions = 'alpine/bun@1.4, alpine/bun@1, alpine/bun@latest, ubuntu/bun@1.4, ubuntu/bun@1';
  const first = table([jsx('tr', [jsx('td', [text('PHP + Apache')]), jsx('td', [text('ubuntu / alpine')]), jsx('td', [text(versions)], { colSpan: 2 })])]);
  const second = table([jsx('tr', [jsx('td', [text('Nginx')]), jsx('td', [text('ubuntu')]), jsx('td', [text(versions)]), jsx('td', [text(versions)])])]);
  rehypeWrapTables()({ type: 'root', children: [first, second] });
  const line = (t) => t.children[0].children[0].children[0].children.find((child) => child.properties?.className?.[0] === 'z-table__col');
  assert.equal(line(first).properties.style, line(second).properties.style);
  assert.equal(attributeOf(second.children[1].children[0].children[0], 'data-measured'), '');
  assert.equal(attributeOf(second.children[1].children[0].children[2], 'data-measured'), undefined);
});

test('A table that says its rows are stacked keeps saying what each part is, and is neither loose nor measured', () => {
  const long = 'RAM / (max_connections × 8), at least 4 MiB';
  const table = jsx(
    'table',
    [
      jsx('thead', [jsx('tr', ['Setting', 'OLTP', 'OLAP', 'WriteHeavy'].map((name) => jsx('th', [text(name)])))]),
      jsx('tbody', [jsx('tr', ['idle_in_transaction_session_timeout', long, long, long].map((value) => jsx('td', [text(value)])))]),
    ],
    { 'data-rows': 'stacked' },
  );
  rehypeWrapTables()({ type: 'root', children: [table] });
  assert.equal(attributeOf(table, 'data-rows'), 'stacked');
  assert.equal(attributeOf(table, 'data-cols'), '4');
  assert.equal(attributeOf(table, 'data-loose'), undefined);
  assert.equal(attributeOf(table, 'role'), 'table');
  const [head, body] = table.children;
  assert.equal(attributeOf(head, 'role'), 'rowgroup');
  assert.equal(attributeOf(head.children[0], 'role'), 'row');
  assert.equal(attributeOf(head.children[0].children[1], 'role'), 'columnheader');
  assert.equal(attributeOf(body.children[0].children[1], 'role'), 'cell');
  assert.equal(attributeOf(body.children[0].children[1], 'data-label'), 'OLTP');
});

test('Tables that share a head keep one set of column lines, from the widest need, with every name whole', () => {
  const code = (value) => ({ type: 'element', tagName: 'td', properties: {}, children: [{ type: 'element', tagName: 'code', properties: {}, children: [{ type: 'text', value }] }] });
  const table = (rows) =>
    el('table', [
      el('thead', [el('tr', ['Setting', 'Parameter', 'Default', 'Range'].map((name) => cell('th', name)))]),
      el('tbody', rows.map(([setting, parameter, value, range]) => el('tr', [cell('td', setting), code(parameter), cell('td', value), cell('td', range)]))),
    ]);
  const buffers = table([['Number of buffers for large client headers', 'client_header_buffers_numbers', '4', '1-16']]);
  const cache = table([['How long a file that nobody asks for stays in the cache', 'open_file_cache_inactive', '200000', '1000-1000000']]);
  rehypeWrapTables()({ type: 'root', children: [buffers, cache] });
  const line = (t, c) => t.children[0].children[0].children[c].children.find((child) => child.properties?.className?.[0] === 'z-table__col').properties.style;
  const name = (t) => t.children[1].children[0].children[1].properties['data-name'];
  // 29 characters of code need 259px, the six digits 60px and the widest range 119px: with the 16px between them
  // that leaves the text 202px of the 672px, the 200px it needs to be read and 2px more, so both tables take these
  // widths and the long name stays whole
  assert.equal(name(buffers), '');
  for (const t of [buffers, cache]) {
    assert.equal(line(t, 1), 'width:259px');
    assert.equal(line(t, 2), 'width:60px');
    assert.equal(line(t, 3), 'width:119px');
  }
  // A table that stands alone measures nothing, and keeps its long name whole as well while the text keeps 200px:
  // 34 characters of code need 301px, the digit 8px and the range 32px, which with 24px between the columns leaves
  // the text 259px of the 672px
  const alone = table([['Number of buffers for large client headers', 'large_client_header_buffers_number', '4', '1-16']]);
  rehypeWrapTables()({ type: 'root', children: [alone] });
  assert.equal(name(alone), '');
  assert.equal(alone.children[0].children[0].children[1].children.some((child) => child.properties?.className?.[0] === 'z-table__col'), false);
});

test('Where the widest need leaves the text too little, a longer name takes room from the short columns of its own table', () => {
  const code = (value) => ({ type: 'element', tagName: 'td', properties: {}, children: [{ type: 'element', tagName: 'code', properties: {}, children: [{ type: 'text', value }] }] });
  const table = (rows) =>
    el('table', [
      el('thead', [el('tr', ['Setting', 'Parameter', 'Default', 'Range'].map((name) => cell('th', name)))]),
      el('tbody', rows.map(([setting, parameter, value, range]) => el('tr', [cell('td', setting), code(parameter), cell('td', value), cell('td', range)]))),
    ]);
  // 35 characters of code need 310px: with 60px and 119px that leaves the text 151px, less than the 200px it needs
  const buffers = table([['Number of buffers for large client headers', 'large_client_header_buffers_numbers', '4', '1-16']]);
  const cache = table([['How long a file that nobody asks for stays in the cache', 'open_file_cache_inactive', '200000', '1000-1000000']]);
  const tight = table([['How long a file that nobody asks for stays in the cache', 'large_client_header_buffers_numbers', '200000', '1000-1000000']]);
  rehypeWrapTables()({ type: 'root', children: [buffers, cache, tight] });
  const line = (t, c) => t.children[0].children[0].children[c].children.find((child) => child.properties?.className?.[0] === 'z-table__col').properties.style;
  const name = (t) => t.children[1].children[0].children[1].properties['data-name'];
  // The shared widths stay those of short values: 28 characters of code, the six digits and the widest range.
  // Where the rows stack, the column keeps the room of the longest name of the group
  assert.equal(line(cache, 1), 'width:250px;--z-whole:310px');
  assert.equal(line(cache, 2), 'width:60px');
  assert.equal(line(cache, 3), 'width:119px');
  // The 60px more come out of the range of the name's own table, which needs 43px for its own name
  assert.equal(name(buffers), '');
  assert.equal(line(buffers, 1), 'width:310px');
  assert.equal(line(buffers, 2), 'width:60px');
  // stacked, the range has the group's room again
  assert.equal(line(buffers, 3), 'width:59px;--z-whole:119px');
  // Where the short columns are full themselves the name gives way, and the table keeps the shared widths
  assert.equal(name(tight), undefined);
  assert.equal(line(tight, 1), 'width:250px;--z-whole:310px');
  assert.equal(line(tight, 3), 'width:119px');
});

test('A table that lacks the last column of a group keeps the widths of that group, and its text takes the room of the column it lacks', () => {
  const code = (value) => ({ type: 'element', tagName: 'td', properties: {}, children: [{ type: 'element', tagName: 'code', properties: {}, children: [{ type: 'text', value }] }] });
  const table = (names, rows) =>
    el('table', [
      el('thead', [el('tr', names.map((name) => cell('th', name)))]),
      el('tbody', rows.map(([setting, parameter, ...values]) => el('tr', [cell('td', setting), code(parameter), ...values.map((value) => cell('td', value))]))),
    ]);
  const four = ['Setting', 'Parameter', 'Default', 'Range'];
  const buffers = table(four, [['Number of buffers for large client headers', 'large_client_header_buffers_number', '4', '1-16']]);
  const cache = table(four, [['How long a file that nobody asks for stays in the cache', 'open_file_cache_inactive', '200000', '1000-1000000']]);
  const security = table(four.slice(0, 3), [['Emit nginx version in error messages and the Server header', 'server_tokens', 'off']]);
  rehypeWrapTables()({ type: 'root', children: [buffers, cache, security] });
  const line = (t, c) => t.children[0].children[0].children[c].children.find((child) => child.properties?.className?.[0] === 'z-table__col').properties.style;
  assert.equal(security.properties['data-follows'], '');
  assert.equal(buffers.properties['data-follows'], undefined);
  // The parameter and the default are as wide as the group's, 28 characters of code and six digits, and the column
  // of text, which takes the rest, has the 119px of the range and the 16px before it as well
  assert.equal(line(security, 1), line(cache, 1));
  assert.equal(line(security, 1), 'width:250px;--z-whole:301px');
  assert.equal(line(security, 2), 'width:60px');
  // The name of 34 characters took its 51px more from the range of its own table
  assert.equal(line(buffers, 1), 'width:301px');
  assert.equal(line(buffers, 3), 'width:68px;--z-whole:119px');
  assert.equal(security.children[0].children[0].children[0].properties['data-rest'], '');
});

test('In a table that fits only by wrapping, a column of single words is marked to take no more than its longest', () => {
  const text = (value) => ({ type: 'text', value });
  const link = (name) => ({ type: 'element', tagName: 'a', properties: { href: '#' }, children: [text(name)] });
  const row = (concept, resource, sources) => el('tr', [cell('td', concept), el('td', [link(resource)]), el('td', sources)]);
  const table = el('table', [
    el('thead', [el('tr', ['Zerops concept', 'Resources', 'Data sources'].map((name) => cell('th', name)))]),
    el('tbody', [
      row('Project', 'zerops_project', [link('zerops_project'), text(', '), link('zerops_projects')]),
      row('Project environment variables', 'zerops_project_prometheus_config', [text('None')]),
      row('YAML project import / export', 'zerops_project_import', [link('zerops_project_export')]),
    ]),
  ]);
  rehypeWrapTables()({ type: 'root', children: [table] });
  assert.equal(table.properties['data-loose'], '');
  const [first, second] = table.children[1].children;
  // The names of several words are no such column: they get the room the others leave
  assert.equal(first.children[0].properties['data-word'], undefined);
  assert.equal(second.children[0].properties['data-word'], undefined);
  assert.equal(first.children[1].properties['data-word'], '');
  assert.equal(first.children[2].properties['data-word'], '');
  assert.equal(second.children[2].properties['data-word'], '');
});

test('One value that cannot stand beside the name of its column on a phone puts every value of the table under', () => {
  const table = marked(
    ['Function', 'What it returns', 'Since'],
    [
      ['generateRandomString', 'A random string of the given length', '1.0'],
      ['upper', 'Upper case', '1.2'],
    ],
  );
  // The second column has one long value: every value of every record stands under the name of its column
  assert.equal(table.properties['data-phone'], 'above');
  // No cell says its own place: a record never mixes a value beside its name with one under
  for (const row of table.children[1].children) for (const value of row.children) assert.equal(value.properties['data-under'], undefined);
  // Where every value fits beside the name of its column, all stand beside
  const short = marked(['Function', 'What it returns', 'Since'], [['generateRandomString', 'A random string', '1.0'], ['upper', 'Upper case', '1.2']]);
  assert.equal(short.properties['data-phone'], 'beside');
});

test('Tables of one page with the same head take the same place for their values on a phone', () => {
  const code = (value) => el('td', [el('code', [{ type: 'text', value }])]);
  const table = (names) =>
    el('table', [
      el('thead', [el('tr', ['Setting', 'Parameter', 'Default', 'Range'].map((name) => cell('th', name)))]),
      el('tbody', names.map((name) => el('tr', [cell('td', 'How long the balancer waits'), code(name), cell('td', '10s'), cell('td', '1s-300s')]))),
    ]);
  const fits = table(['client_header_timeout', 'send_timeout']);
  const wide = table(['client_header_timeout', 'reset_timedout_connection']);
  rehypeWrapTables()({ type: 'root', children: [fits, wide] });
  assert.equal(wide.properties['data-phone'], 'above');
  assert.equal(fits.properties['data-phone'], 'above');
  // A table that says its form itself keeps it
  const said = table(['send_timeout']);
  said.properties['data-phone'] = 'table';
  rehypeWrapTables()({ type: 'root', children: [said, table(['reset_timedout_connection'])] });
  assert.equal(said.properties['data-phone'], 'table');
});

test('Only a single value column called Value, Meaning or Description may go without its name', () => {
  assert.equal(marked(['Status', 'Meaning'], [['OPEN', 'The command is running']]).properties['data-plain'], '');
  assert.equal(marked(['Header', 'value'], [['Host', 'Host requested by the client']]).properties['data-plain'], '');
  assert.equal(marked(['Container', 'Contents'], [['Build', 'Alpine Linux']]).properties['data-plain'], undefined);
  assert.equal(marked(['Status', 'Code', 'Meaning'], [['404', 'NO_ROUTE', 'No sandbox']]).properties['data-plain'], undefined);
});

test('A table of separate lists gets its lists written after it, each under the name of its column', () => {
  const table = el('table', [
    el('thead', [el('tr', [cell('th', 'Counts'), cell('th', 'Does not count')])]),
    el('tbody', [
      el('tr', [cell('td', 'A boot'), cell('td', 'Reading')]),
      el('tr', [{ ...cell('td', 'A shell'), properties: { id: 'shell' } }, cell('td', '')]),
    ]),
  ]);
  table.properties['data-lists'] = '';
  const tree = { type: 'root', children: [table, el('p')] };
  rehypeWrapTables()(tree);
  assert.equal(table.properties['data-phone'], 'lists');
  assert.equal(table.properties.role, 'table');
  // The box of the table says that lists follow it, so the styles can take one of the two out at every width
  assert.deepEqual(tree.children[0].properties.className, ['table-scroll-wrapper', 'z-table-box--lists']);
  const lists = tree.children[1];
  assert.deepEqual(lists.properties.className, ['z-table-lists']);
  const text = (node) => (node.type === 'text' ? node.value : (node.children || []).map(text).join(''));
  assert.deepEqual(lists.children.map((child) => child.tagName), ['p', 'ul', 'p', 'ul']);
  assert.equal(text(lists.children[0]), 'Counts');
  assert.deepEqual(lists.children[1].children.map(text), ['A boot', 'A shell']);
  // The empty cell is no entry of the second list
  assert.deepEqual(lists.children[3].children.map(text), ['Reading']);
  // What followed the table still follows
  assert.equal(tree.children[2].tagName, 'p');
});

test('In a table of two columns a long name stays whole where it leaves the second column half of the text', () => {
  const code = (value) => ({ type: 'element', tagName: 'td', properties: {}, children: [{ type: 'element', tagName: 'code', properties: {}, children: [{ type: 'text', value }] }] });
  const table = (rows) =>
    el('table', [
      el('thead', [el('tr', ['Resource', 'Import ID'].map((name) => cell('th', name)))]),
      el('tbody', rows.map(([name, value]) => el('tr', [code(name), cell('td', value)]))),
    ]);
  // 33 characters of code need 293px, which leaves the second column more than half of the 672px
  const fits = table([['zerops_project_l7_balancer_config', 'PROJECT_ID'], ['zerops_project', 'PROJECT_ID (existing allocation only)']]);
  // 40 characters need 352px: the name gives way at its marks instead
  const tooLong = table([['zerops_project_prometheus_config_options', 'PROJECT_ID']]);
  rehypeWrapTables()({ type: 'root', children: [fits, tooLong] });
  const name = (t) => t.children[1].children[0].children[0].properties['data-name'];
  assert.equal(name(fits), '');
  assert.equal(name(tooLong), undefined);
  // Beside the menus the table is 552px wide: 293px for the name still leave the text its 200px, so the names of
  // this table stay whole there as well
  assert.equal(fits.properties['data-roomy'], '');
  assert.equal(tooLong.properties['data-roomy'], undefined);
});

test('A table whose whole names would leave the text no room beside the menus lets them give way there', () => {
  const key = 'max_parallel_maintenance_workers';
  const text = 'Maximum parallel workers for maintenance';
  // 284px for the name, 56px for the type and 200px for the text, 48px between them: more than the narrowest table
  const three = marked(['Key', 'Type', 'Description'], [[key, 'integer', text]]);
  assert.equal(three.children[1].children[0].children[0].properties['data-name'], '');
  assert.equal(three.properties['data-roomy'], undefined);
  // A table without a long name has nothing to keep whole
  assert.equal(marked(['Key', 'Description'], [['short', text]]).properties['data-roomy'], undefined);
});

test('A short value in a column of text is marked, so it does not draw that column in', () => {
  const table = marked(
    ['', 'Base', 'Template'],
    [
      ['What it is', 'an image: files, a command, environment variables, a working directory', 'a base plus CPUs, memory, disk and a policy'],
      ['Start', 'cold boot', 'cold boot, or resume from memory if warm'],
    ],
  );
  const [, second] = table.children[1].children;
  assert.equal(second.children[1].properties['data-short'], '');
  assert.equal(second.children[1].properties['data-mixed'], '');
  // The names of the rows are all short: their column takes just the room they need
  assert.equal(second.children[0].properties['data-mixed'], undefined);
});

test('A long word of plain text carries marks where it may give way, and code and short words carry none', () => {
  const table = marked(['Concept', 'Resource'], [['Prometheus', 'zerops_project_prometheus_config'], ['Deploy', 'a short_name here']]);
  const [first, second] = table.children[1].children;
  const long = first.children[1].children;
  assert.deepEqual(
    long.map((node) => (node.type === 'text' ? node.value : node.tagName)),
    ['zerops_', 'wbr', 'project_', 'wbr', 'prometheus_', 'wbr', 'config'],
  );
  assert.deepEqual(long[1].properties.className, ['z-give']);
  assert.deepEqual(second.children[1].children, [{ type: 'text', value: 'a short_name here' }]);
  const code = el('code', [{ type: 'text', value: 'zerops_project_prometheus_config' }]);
  const coded = el('table', [
    el('thead', [el('tr', [cell('th', 'Key'), cell('th', 'Value')])]),
    el('tbody', [el('tr', [el('td', [code]), cell('td', 'x')])]),
  ]);
  rehypeWrapTables()({ type: 'root', children: [coded] });
  assert.deepEqual(code.children, [{ type: 'text', value: 'zerops_project_prometheus_config' }]);
});

test('A table of three columns on its own keeps a long name whole where its text keeps the room to be read', () => {
  const key = 'max_parallel_maintenance_workers';
  const roomy = marked(['Key', 'Type', 'Description'], [[key, 'integer', 'Maximum parallel workers for maintenance']]);
  assert.equal(roomy.children[1].children[0].children[0].properties['data-name'], '');
  const second = 'An explanation that is long enough to count as a column of text';
  const crowded = marked(['Key', 'What it does', 'Notes', 'More'], [[key, second, second, second]]);
  assert.equal(crowded.children[1].children[0].children[0].properties['data-name'], undefined);
});

test('A sentence that holds a long name in code is marked, and a value that is one name in code says so', () => {
  const code = (value) => el('code', [{ type: 'text', value }]);
  const table = el('table', [
    el('thead', [el('tr', [cell('th', 'Variable'), cell('th', 'Use')])]),
    el('tbody', [
      el('tr', [el('td', [code('ZEROPS_ENDPOINT')]), el('td', [{ type: 'text', value: 'Defaults to ' }, code('https://api.app-prg1.zerops.io'), { type: 'text', value: '.' }])]),
      el('tr', [el('td', [code('ZEROPS_TOKEN')]), el('td', [{ type: 'text', value: 'Run ' }, code('zbox wake --redeliver-secrets'), { type: 'text', value: ' first.' }])]),
    ]),
  ]);
  rehypeWrapTables()({ type: 'root', children: [table] });
  const [first, second] = table.children[1].children;
  assert.equal(first.children[0].properties['data-code'], '');
  assert.equal(first.children[1].properties['data-holds'], '');
  assert.equal(first.children[1].properties['data-code'], undefined);
  // A command of several words wraps at its spaces and holds nothing whole
  assert.equal(second.children[1].properties['data-holds'], undefined);
});

test('A cell that holds only a Yes or No mark is a short value, not a column of text', () => {
  const mark = (name) => el('td', [{ type: 'mdxJsxTextElement', name, attributes: [], children: [] }]);
  const table = el('table', [
    el('thead', [el('tr', [cell('th', 'Value'), cell('th', 'VPN'), cell('th', 'Use it for')])]),
    el('tbody', [
      el('tr', [cell('td', 'vpn'), mark('Yes'), cell('td', 'Production, which is what a new service starts with')]),
      el('tr', [cell('td', 'project'), mark('No'), cell('td', 'Development and debugging of several services at once')]),
    ]),
  ]);
  rehypeWrapTables()({ type: 'root', children: [table] });
  const [first, second] = table.children[1].children;
  assert.equal(first.children[1].properties['data-short'], '');
  assert.equal(second.children[1].properties['data-short'], '');
  assert.equal(first.children[1].properties['data-long'], undefined);
});

test('A name in code too wide to stand beside the name of its column on the narrowest phone puts the values of its table under', () => {
  const code = (value) => el('td', [el('code', [{ type: 'text', value }])]);
  const table = (names) =>
    el('table', [
      el('thead', [el('tr', ['Setting', 'Parameter', 'Default', 'Range'].map((name) => cell('th', name)))]),
      el('tbody', names.map((name) => el('tr', [cell('td', 'How long the balancer waits'), code(name), cell('td', '10s'), cell('td', '1s-300s')]))),
    ]);
  // "Parameter" takes 83px and 8px after it: 21 letters of code (186px) fit the 280px of a record beside it, 25 (220px) do not
  const fits = table(['client_header_timeout', 'send_timeout']);
  const wide = table(['client_header_timeout', 'reset_timedout_connection']);
  rehypeWrapTables()({ type: 'root', children: [fits] });
  rehypeWrapTables()({ type: 'root', children: [wide] });
  assert.equal(fits.properties['data-phone'], 'beside');
  assert.equal(wide.properties['data-phone'], 'above');
});

test('A value of one short word is marked to stay whole, and a longer one or one of several words is not', () => {
  const table = marked(['Setting', 'Default', 'Range'], [['Size of buffer for client request header', '1k', '1k-64k'], ['Buffering', 'on', 'on or off']]);
  const [first, second] = table.children[1].children;
  assert.equal(first.children[2].properties['data-whole'], '');
  assert.equal(first.children[1].properties['data-whole'], '');
  assert.equal(first.children[0].properties['data-whole'], undefined);
  assert.equal(second.children[2].properties['data-whole'], undefined);
  assert.equal(marked(['Key', 'Value'], [['a', 'thirteen-long']]).children[1].children[0].children[1].properties['data-whole'], undefined);
});

test('Where two columns of text share the rest, a table that holds only a dash in one of them keeps that column short', () => {
  const list = 'a list of versions that is long enough to count as a column of text, and then some more of it';
  const table = (rows) =>
    el('table', [
      el('thead', [el('tr', ['Service', 'OS', 'Build', 'Runtime'].map((name) => cell('th', name)))]),
      el('tbody', rows.map((row) => el('tr', row.map((text) => cell('td', text))))),
    ]);
  const both = table([['PHP', 'ubuntu', list, list]]);
  const dash = table([['nginx', 'ubuntu', '-', list], ['static', 'ubuntu', '-', list]]);
  rehypeWrapTables()({ type: 'root', children: [both, dash] });
  const build = (t, r) => t.children[1].children[r].children[2].properties;
  // The dash needs no column of text: it stays short, so the styles give it the room of its head and no more
  assert.equal(build(dash, 0)['data-short'], '');
  assert.equal(build(dash, 1)['data-short'], '');
  assert.equal(build(both, 0)['data-short'], undefined);
  // The first two columns still stand on the lines both tables share
  for (const t of [both, dash]) assert.equal(t.children[1].children[0].children[0].properties['data-measured'], '');
});

test('A name in code inside a sentence is held together with the marks around it, and a short or lone one is not', () => {
  const code = (value) => el('code', [{ type: 'text', value }]);
  const sentence = el('td', [
    { type: 'text', value: 'Files from ' },
    code('build.addToRunPrepare'),
    { type: 'text', value: '. Set it (' },
    code('run.prepareCommands'),
    { type: 'text', value: ') or use ' },
    code('sudo'),
    { type: 'text', value: ', then ' },
    code('zsc install alpine/python'),
    { type: 'text', value: '.' },
  ]);
  const lone = el('td', [code('build.prepareCommands')]);
  const table = el('table', [
    el('thead', [el('tr', [cell('th', 'Command'), cell('th', 'What it can use')])]),
    el('tbody', [el('tr', [lone, sentence])]),
  ]);
  rehypeWrapTables()({ type: 'root', children: [table] });
  const text = (node) => (node.type === 'text' ? node.value : (node.children || []).map(text).join(''));
  const shape = sentence.children.map((node) => (node.type === 'text' ? node.value : node.properties.className ? `[${text(node)}]` : `<${text(node)}>`));
  assert.deepEqual(shape, ['Files from ', '[build.addToRunPrepare.]', ' Set it ', '[(run.prepareCommands)]', ' or use ', '<sudo>', ', then ', '<zsc install alpine/python>', '.']);
  // The words of the sentence are the same, in the same order
  assert.equal(text(sentence), 'Files from build.addToRunPrepare. Set it (run.prepareCommands) or use sudo, then zsc install alpine/python.');
  // A cell that is the name and nothing else has nothing to hold it to
  assert.equal(lone.children[0].tagName, 'code');
});

test('A table whose whole names would leave its text too little room stacks its rows where the text is narrow', () => {
  const key = 'idle_in_transaction_session_timeout';
  const code = (text) => el('td', [el('code', [{ type: 'text', value: text }])]);
  const keys = (rows) =>
    el('table', [
      el('thead', [el('tr', ['Key', 'Type / unit', 'Description'].map((name) => cell('th', name)))]),
      el('tbody', rows),
    ]);
  const table = keys([
    el('tr', [code(key), cell('td', 'integer (ms)'), cell('td', 'Ends a session idle in a transaction for longer than this')]),
    el('tr', [code('max_connections'), cell('td', 'integer'), cell('td', 'How many clients may be connected at one time')]),
  ]);
  rehypeWrapTables()({ type: 'root', children: [table] });
  const [long] = table.children[1].children.map((row) => row.children[0]);
  // The name stays whole, the table is not one that keeps its text's room beside the menus, so its rows stack there
  assert.equal(long.properties['data-name'], '');
  assert.equal(table.properties['data-roomy'], undefined);
  assert.equal(table.properties['data-narrow'], 'stacked');
  // Its rows are laid out by the styles there, so every part keeps saying what it is
  assert.equal(table.properties.role, 'table');
  assert.equal(long.properties.role, 'cell');
  assert.equal(table.properties.style, undefined);

  // A table whose names leave the text its room there stays a table at every width
  const roomy = keys([el('tr', [code('effective_io_concurrency_safe'), cell('td', '8'), cell('td', 'Memory for each sort before it spills to disk')])]);
  rehypeWrapTables()({ type: 'root', children: [roomy] });
  assert.equal(roomy.properties['data-roomy'], '');
  assert.equal(roomy.properties['data-narrow'], undefined);

  // A cell across two columns belongs to no one line of a stacked row: such a table stays a table
  const across = el('td', [{ type: 'text', value: 'See the connection limits of the service for this one' }]);
  across.properties.colSpan = 2;
  const spanned = keys([
    el('tr', [code(key), cell('td', 'integer (ms)'), cell('td', 'Ends a session idle in a transaction for longer than this')]),
    el('tr', [code('max_connections'), across]),
  ]);
  rehypeWrapTables()({ type: 'root', children: [spanned] });
  assert.equal(spanned.properties['data-narrow'], undefined);
});

test('Tables of one page with the same head stack their rows together where one of them must', () => {
  const code = (text) => el('td', [el('code', [{ type: 'text', value: text }])]);
  const settings = (names, rows) =>
    el('table', [
      el('thead', [el('tr', names.map((name) => cell('th', name)))]),
      el('tbody', rows.map((values) => el('tr', [cell('td', values[0]), code(values[1]), ...values.slice(2).map((value) => cell('td', value))]))),
    ]);
  const head = ['Setting', 'Parameter', 'Default', 'Range'];
  const short = settings(head, [
    ['Maximum simultaneous connections per worker', 'worker_connections', '4000', '1024-65535'],
    ['Maximum number of elements in file cache', 'open_file_cache_max', '200000', '1000-1000000'],
  ]);
  const long = settings(head, [
    ['Size of buffer for client request header', 'client_header_buffer_size', '1k', '1k-64k'],
    ['Number of buffers for large client headers', 'large_client_header_buffers_number', '4', '1-16'],
  ]);
  const fewer = settings(head.slice(0, 3), [['Emit nginx version in error messages and headers', 'server_tokens', 'off']]);
  const other = settings(['Setting', 'Parameter', 'Unit'], [['Maximum simultaneous connections per worker', 'worker_connections', 'count']]);

  // Alone, the table of short names stays a table where the text is narrow
  const alone = JSON.parse(JSON.stringify(short));
  rehypeWrapTables()({ type: 'root', children: [alone] });
  assert.equal(alone.properties['data-narrow'], undefined);

  rehypeWrapTables()({ type: 'root', children: [short, long, fewer, other] });
  // The table with a name that must stay whole stacks, and with it the tables of the same head
  assert.equal(long.properties['data-narrow'], 'stacked');
  assert.equal(short.properties['data-narrow'], 'stacked');
  assert.equal(short.properties['data-roomy'], undefined);
  assert.equal(short.properties.role, 'table');
  // So does the table that only lacks the last column of that head
  assert.equal(fewer.properties['data-narrow'], 'stacked');
  // A table with another head keeps its own form
  assert.equal(other.properties['data-narrow'], undefined);
  // Stacked, the column of the long name is as wide in every table of the head as the longest name needs
  const lineOf = (table) => table.children[0].children[0].children[1].children.find((child) => child.properties?.className?.includes('z-table__col'));
  const width = (table) => Number(/^width:(\d+)px/.exec(lineOf(table).properties.style)[1]);
  const whole = (table) => Number((/--z-whole:(\d+)px/.exec(lineOf(table).properties.style) || [])[1]) || width(table);
  assert.equal(whole(short), whole(long));
  assert.equal(whole(fewer), whole(long));
  assert.equal(whole(long), width(long));
  assert.ok(width(short) < whole(short));
});

test('A table written in the page is marked like a markdown table, and takes a measure as a style object', () => {
  const attribute = (name, value) => ({ type: 'mdxJsxAttribute', name, value });
  const jsx = (name, children = [], attributes = []) => ({ type: 'mdxJsxFlowElement', name, attributes, children });
  const text = (value) => ({ type: 'text', value });
  const table = jsx('table', [
    jsx('thead', [jsx('tr', ['Key', 'Type / unit', 'Description'].map((name) => jsx('th', [text(name)])))]),
    jsx('tbody', [
      jsx('tr', [
        jsx('td', [{ type: 'element', tagName: 'code', properties: {}, children: [text('idle_in_transaction_session_timeout')] }]),
        jsx('td', [text('integer (ms)')]),
        jsx('td', [text('Ends a session that has stood idle inside a transaction for longer than this')]),
      ]),
    ]),
  ], [attribute('data-phone', 'above')]);
  rehypeWrapTables()({ type: 'root', children: [table] });
  assert.equal(table.attributes.find(({ name }) => name === 'data-narrow').value, 'stacked');

  // Words that must give way in one column: what the columns of words need goes on the table as a style object
  const link = (name) => jsx('a', [text(name)], [attribute('href', `https://registry.example/${name}`)]);
  const loose = jsx('table', [
    jsx('thead', [jsx('tr', ['Zerops concept', 'Resources', 'Data sources'].map((name) => jsx('th', [text(name)])))]),
    jsx('tbody', [
      jsx('tr', [jsx('td', [text('YAML project import / export')]), jsx('td', [link('zerops_project_l7_balancer_config')]), jsx('td', [link('zerops_project_export'), text(', '), link('zerops_service_env_vars')])]),
      jsx('tr', [jsx('td', [text('Object storage')]), jsx('td', [link('zerops_object_storage')]), jsx('td', [text('None')])]),
    ]),
  ]);
  rehypeWrapTables()({ type: 'root', children: [loose] });
  const style = loose.attributes.find(({ name }) => name === 'style');
  assert.equal(style.value.type, 'mdxJsxAttributeValueExpression');
  const [property] = style.value.data.estree.body[0].expression.properties;
  assert.equal(property.key.value, '--z-words');
  assert.match(property.value.value, /^\d+px$/);
});

test('In a table that fits only by wrapping, the column of words the narrowest text has room for keeps it', () => {
  const link = (text) => el('a', [{ type: 'text', value: text }]);
  link.to = (text) => ({ ...link(text), properties: { href: `https://registry.example/${text}` } });
  const links = (...names) => el('td', names.flatMap((name, at) => [...(at ? [{ type: 'text', value: ', ' }] : []), link.to(name)]));
  const table = el('table', [
    el('thead', [el('tr', ['Zerops concept', 'Resources', 'Data sources'].map((name) => cell('th', name)))]),
    el('tbody', [
      el('tr', [cell('td', 'YAML project import / export'), links('zerops_project_l7_balancer_config'), links('zerops_project_export', 'zerops_service_env_vars')]),
      el('tr', [cell('td', 'Object storage'), links('zerops_object_storage'), cell('td', 'None')]),
    ]),
  ]);
  rehypeWrapTables()({ type: 'root', children: [table] });
  const [first] = table.children[1].children;
  assert.equal(table.properties['data-loose'], '');
  assert.equal(table.properties['data-keeps'], '');
  // The last column has room for its longest link at the narrowest text; the column with the longer names gives way
  assert.equal(first.children[2].properties['data-keep'], '');
  assert.equal(first.children[1].properties['data-keep'], undefined);
  // What both columns of words need whole: the longest link of each with its arrow, and the room after the first.
  // The styles give the names of the rows what that leaves, down to their least, before a word breaks.
  const words = Math.ceil('zerops_project_l7_balancer_config'.length * 7.9 + 14 + 24) + Math.ceil('zerops_service_env_vars'.length * 7.9 + 14);
  assert.equal(table.properties.style, `--z-words:${words}px`);
});
