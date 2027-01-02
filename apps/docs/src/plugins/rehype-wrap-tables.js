/**
 * Wraps every <table> in a horizontal scroll container at build time, a markdown table and one written as HTML alike.
 *
 * A table also learns how to stand where it is narrow, so that no column is squeezed or hidden:
 * - every body cell gets the name of its column (data-label), a short value is marked to stay on one line
 *   (data-short) and a long one is marked data-long; a short value in a column that also holds longer ones is marked
 *   data-mixed, so it does not draw a column of text in; a cell that holds nothing but links is marked data-links,
 *   so a record can keep the room of each link;
 * - a table of a name, a short value and an explanation is marked data-lead: each row is a record with the value
 *   under the name and the explanation under both, at every width;
 * - a table of names and short values, where a name is too long to count as short, is marked data-tight: every
 *   value keeps its one line, and a name that does not fit beside them wraps in even lines;
 * - a table that cannot fit the text while its short values stay on one line is marked data-loose: they may wrap,
 *   so the table fits by wrapping before it scrolls; a short value wider than 120px is marked data-wide, and its
 *   column gives way no further than that;
 * - a cell with a word that fits no column (a token, a hash) is marked data-unbroken: the word breaks where the
 *   line ends, and the table does not grow for it;
 * - a value of one short word, a range or a pair such as 1k-64k or on/off, is marked data-whole: it never breaks at
 *   its dash or slash, also where the short values of its table may wrap;
 * - data-phone says what a phone shows: "table" where the whole table fits, else a record per row. All the values of
 *   a table stand in one place there: "beside" the names of their columns only where the longest value of every
 *   column fits beside its name, else "above", each value under the name of its column. Tables of one page with the
 *   same head take the same place. In a record with a lead (data-lead) the short value stands under the name of its
 *   column in every row where one of them is too long to stand beside it (data-under), and on a phone always, as
 *   the explanation under it does (see the styles); a table of two columns whose second one is only called Value,
 *   Meaning or Description is marked data-plain, and its records leave that name out;
 * - a table whose columns are separate lists says data-lists in the page: no row of it is a record. It stays a table
 *   of equal columns where it is wide, and a phone shows the lists this plugin writes after it (z-table-lists), one
 *   under the other, each under the name of its column and without the cells that are empty;
 * - a name of one word that is longer than a short value (data-name) stays whole where the short columns of its
 *   table have room to spare for it (see the shared widths below), in a table of two columns where it leaves the
 *   second one half of the text, and in a table of three or more that stands alone where every column of text keeps
 *   200px; elsewhere it never takes the room of a column of text; a table whose names would still leave the text that
 *   room where the table is at its narrowest beside the menus is marked data-roomy, and its names stay whole there too;
 *   every other table with such names would leave its text less than that there, so it is marked
 *   data-narrow="stacked": where the text is narrow its rows stack, the name of a row on a line of its own and its
 *   values under it (see the styles), and the names stay whole;
 * - a sentence that holds such a name in code is marked data-holds and its column is counted as wide as the name,
 *   so the name stays in one piece there too; a value that is one name in code and nothing else is marked data-code;
 * - a long word of plain text carries marks (wbr.z-give) after its underscores, dots, slashes and dashes, which
 *   count only where the table is narrower than the text;
 * - a name in code inside a sentence is held together with the mark that follows it, a comma, a full stop or a
 *   bracket (span.z-hold): where a table is narrow, the styles move the name to a line of its own before they let it
 *   give way at its dots, and its mark goes with it;
 * - in a table that fits only by wrapping, a column that holds nothing but single words or links is marked
 *   data-word: it takes the room of its longest word, and the columns of names and text get what it leaves. Where
 *   the text is at its narrowest, such a column keeps its words whole (data-keep on its cells) if the others still
 *   have their room then; if only some can, the table is marked data-keeps and says what all its columns of words
 *   need whole (--z-words): the names of its rows give way to them, down to their least, before a word breaks, and
 *   the column whose words must give way gets all the rest.
 *
 * Tables with the same head on one page stand on the same lines: a column of short values or of names is as wide in
 * each of them as the widest of them needs, so the column of text beside it starts at the same place in every table.
 * They also take one form: where one of them stacks its rows in the narrow text (data-narrow), all of them do.
 *
 * A table written as HTML may say data-phone itself; then it is a plain table on a wide screen and that on a phone.
 * It may say data-rows="stacked" where its values cannot stand in two lines at most beside each other: every row
 * then shows its name on a line of its own and its values in equal columns under it (see the styles).
 * Its head may have two rows, with a name above a group of columns: every cell is named after its own column, and
 * the first cell of a group also carries the name of the group, which a record shows on a line of its own. A cell
 * that spans columns is named after all of them.
 */
const SHORT = 28;
const MEDIUM = 40;
const LONG = 60;
const PHONE_FITS = 36;
// The name of a column and its value stand on one line of a phone's record up to this many characters together
const BESIDE = 34;
// A name in code shorter than this never breaks; a longer one may give way at its dots and dashes (see InlineCode)
const SOFT = 16;
// A word longer than this fits no column: a token, a hash, a key
const UNBROKEN = 48;
// A value of one word up to this long never breaks: it is narrower than the least a column of text takes
const WORD = 12;
// What a table needs while no short value wraps, estimated in px at the size tables are set in: a character is about
// 8px wide, a column of text gives way down to 120px, columns stand 24px apart, and the text is 672px wide.
const CHARACTER = 8;
const TEXT_COLUMN = 120;
const BETWEEN = 24;
const TEXT_WIDTH = 672;

const JSX = new Set(['mdxJsxFlowElement', 'mdxJsxTextElement']);

/** The name of the tag, for an element of the markdown and for one written as HTML or JSX in the page. */
function tagOf(node) {
  if (node?.type === 'element') return node.tagName;
  if (JSX.has(node?.type)) return node.name || null;
  return null;
}

function getAttr(node, name) {
  if (node.type === 'element') return node.properties?.[name];
  const found = (node.attributes || []).find((attribute) => attribute.type === 'mdxJsxAttribute' && attribute.name === name);
  if (!found) return undefined;
  if (found.value === null || found.value === undefined) return '';
  return typeof found.value === 'string' ? found.value : found.value.value;
}

function setAttr(node, name, value) {
  if (node.type === 'element') {
    node.properties = node.properties || {};
    node.properties[name] = value;
    return;
  }
  node.attributes = (node.attributes || []).filter((attribute) => !(attribute.type === 'mdxJsxAttribute' && attribute.name === name));
  node.attributes.push({ type: 'mdxJsxAttribute', name, value });
}

function removeAttr(node, name) {
  if (node.type === 'element') {
    if (node.properties) delete node.properties[name];
    return;
  }
  node.attributes = (node.attributes || []).filter((attribute) => !(attribute.type === 'mdxJsxAttribute' && attribute.name === name));
}

/**
 * Sets custom properties for the styles on a node. An element of the markdown takes them as a style text; a tag
 * written in the page is JSX, where a style is an object.
 */
function setStyle(node, values) {
  if (node.type === 'element') {
    setAttr(node, 'style', Object.entries(values).map(([name, value]) => `${name}:${value}`).join(';'));
    return;
  }
  const literal = (value) => ({ type: 'Literal', value, raw: JSON.stringify(value) });
  const properties = Object.entries(values).map(([name, value]) => ({
    type: 'Property',
    kind: 'init',
    method: false,
    shorthand: false,
    computed: false,
    key: literal(name),
    value: literal(value),
  }));
  setAttr(node, 'style', {
    type: 'mdxJsxAttributeValueExpression',
    value: JSON.stringify(values),
    data: { estree: { type: 'Program', sourceType: 'module', body: [{ type: 'ExpressionStatement', expression: { type: 'ObjectExpression', properties } }] } },
  });
}

function textOf(node) {
  if (!node) return '';
  if (node.type === 'text') return node.value;
  return (node.children || []).map(textOf).join('');
}

/** A component draws its own content, which the build cannot read: its cell counts as a long one. */
function hasComponent(node) {
  return (node.children || []).some((child) => (JSX.has(child.type) && /^[A-Z]/.test(child.name || '')) || hasComponent(child));
}

/** A cell that holds a Yes or No mark and nothing else: it is as short as the word it stands for. */
function onlyMark(cell) {
  const children = (cell.children || []).filter((child) => child.type !== 'text' || child.value.trim());
  return children.length === 1 && JSX.has(children[0].type) && /^(Yes|No)$/.test(children[0].name || '');
}

function elements(node, ...tagNames) {
  return (node?.children || []).filter((child) => tagNames.includes(tagOf(child)));
}

function isLink(node) {
  return tagOf(node) === 'a';
}

/** A cell that holds links and, between them, nothing but spaces and commas. */
function onlyLinks(cell) {
  const children = cell.children || [];
  return children.some(isLink) && children.every((child) => isLink(child) || (child.type === 'text' && /^[\s,;/]*$/.test(child.value)));
}

function span(cell, name) {
  return Number(getAttr(cell, name) ?? getAttr(cell, name.toLowerCase())) || 1;
}

/**
 * The names above every column, from the top row of the head down: one name for a plain head, the name of the group
 * and then its own where the head has two rows.
 */
function columnNames(head) {
  const grid = [];
  elements(head, 'tr').forEach((row, r) => {
    grid[r] = grid[r] || [];
    let c = 0;
    for (const cell of elements(row, 'th', 'td')) {
      while (grid[r][c] !== undefined) c += 1;
      const name = textOf(cell).trim();
      const across = span(cell, 'colSpan');
      const down = span(cell, 'rowSpan');
      for (let i = 0; i < down; i += 1) {
        grid[r + i] = grid[r + i] || [];
        for (let j = 0; j < across; j += 1) grid[r + i][c + j] = name;
      }
      c += across;
    }
  });
  const width = Math.max(0, ...grid.map((row) => row.length));
  return Array.from({ length: width }, (_, c) => {
    const chain = [];
    grid.forEach((row) => {
      if (row[c] !== undefined && chain[chain.length - 1] !== row[c]) chain.push(row[c]);
    });
    return chain;
  });
}

function labelCells(table) {
  const head = elements(table, 'thead')[0];
  const body = elements(table, 'tbody')[0];
  if (!head || !body) return;
  const chains = columnNames(head);
  const names = chains.map((chain) => chain[chain.length - 1] || '');
  const grouped = chains.some((chain) => chain.length > 1);
  const widest = names.map((name) => name.length);
  const rows = elements(body, 'tr');
  let secondFits = rows.length > 0;
  let thirdLong = false;
  let longValue = false;
  let longestName = 0;
  let shortValues = true;
  let plain = true;
  // Whether some value is too long to stand beside the name of its column on a phone
  let under = false;
  const needs = names.map(() => 0);
  // What each column needs while every value in it stands in one piece
  const wholes = names.map(() => 0);
  const texts = [];
  const columns = [];
  const fields = [];
  const spanned = new Set();
  for (const row of rows) {
    let i = 0;
    for (const cell of elements(row, 'td', 'th')) {
      const across = span(cell, 'colSpan');
      if (span(cell, 'rowSpan') > 1) plain = false;
      const mark = onlyMark(cell);
      const component = !mark && hasComponent(cell);
      const text = mark ? 'Yes' : textOf(cell).trim();
      const length = component ? LONG + 1 : text.length;
      // A short value needs its whole length, a longer one its longest word and the least a column of text takes
      const word = Math.max(0, ...text.split(/\s+/).map((part) => part.length));
      // A word that fits no column breaks where the line ends (data-unbroken), so it asks for no room of its own
      const unbroken = word > UNBROKEN;
      if (unbroken) setAttr(cell, 'data-unbroken', '');
      // A name of one word that is longer than a short value: it needs its whole width to stay in one piece
      const name = !component && length > SHORT && length <= UNBROKEN && !/\s/.test(text);
      // A long name in code inside a sentence (data-holds) is counted whole, so it can stay in one piece there
      const codes = component ? [] : codeIn(cell).map((code) => code.trim());
      const held = name ? [] : codes.filter((code) => code.length > SHORT && code.length <= UNBROKEN && !/\s/.test(code));
      if (held.length) setAttr(cell, 'data-holds', '');
      // A value that is one name in code and nothing else
      if (codes.length === 1 && codes[0] === text && !/\s/.test(text)) setAttr(cell, 'data-code', '');
      const need =
        length <= SHORT
          ? length * CHARACTER
          : name
            ? widthOf(text, hasCode(cell), true)
            : Math.max(unbroken ? 0 : word * CHARACTER, TEXT_COLUMN, ...held.map((code) => widthOf(code, true, true)));
      const label = [...new Set(names.slice(i, i + across).filter(Boolean))].join(' / ');
      if (label) setAttr(cell, 'data-label', label);
      // On a phone a value stands beside the name of its column only where both fit one line. Nor where its longest
      // piece that cannot wrap, a short name in code or a word, would not fit the line of the narrowest phone beside
      // the name: it would drop under the name in that row alone. One value that cannot puts every value of the
      // table under the name of its column (below), so a reader finds all of them in one place
      const piece = Math.max(word * LETTER, ...codes.filter((code) => code.length <= SHORT).map((code) => code.length * PHONE_CODE + CODE_TINT));
      const wide = label.length * LABEL_CHARACTER + LABEL_GAP + piece > PHONE_LINE;
      const long = label.length + length > BESIDE || (across === 1 && wide);
      if (i > 0 && long) under = true;
      if (i > 0 && across === 1) (fields[i] = fields[i] || []).push({ cell, long });
      // One short word stays in one piece wherever its table stands
      if (!component && length > 0 && length <= WORD && !/\s/.test(text)) setAttr(cell, 'data-whole', '');
      if (across === 1) {
        if (length > SHORT && !name) texts[i] = true;
        needs[i] = Math.max(needs[i] || 0, need);
        if (name || length <= SHORT) wholes[i] = Math.max(wholes[i] || 0, widthOf(text, hasCode(cell), true) + (hasCode(cell) ? CODE_EDGE : 0));
        widest[i] = Math.max(widest[i] || 0, length);
        if (length > 0 && length <= SHORT) {
          setAttr(cell, 'data-short', '');
          // A short value that is wider than the least a column of text takes keeps that least where it has to wrap
          if (length * CHARACTER > TEXT_COLUMN) setAttr(cell, 'data-wide', '');
        }
        if (name) setAttr(cell, 'data-name', '');
        if (length > 0) (columns[i] = columns[i] || []).push({ cell, word: oneWord(cell, text, component) });
      } else {
        for (let j = i; j < i + across; j += 1) spanned.add(j);
      }
      if (length > LONG) setAttr(cell, 'data-long', '');
      if (onlyLinks(cell)) setAttr(cell, 'data-links', '');
      if (i === 1 && length > MEDIUM) secondFits = false;
      if (i === 2 && length > LONG) thirdLong = true;
      if (i > 0 && length > MEDIUM) longValue = true;
      if (i === 0) longestName = Math.max(longestName, length);
      else if (length > SHORT) shortValues = false;
      // The first cell of a group of columns carries the name of the group, for a record to show above its values
      const chain = chains[i] || [];
      if (chain.length > 1 && (i === 0 || (chains[i - 1] || [])[0] !== chain[0])) {
        cell.children = [
          { type: 'element', tagName: 'span', properties: { className: ['z-table__group'] }, children: [{ type: 'text', value: chain[0] }] },
          { type: 'element', tagName: 'span', properties: { className: ['z-table__value'] }, children: cell.children || [] },
        ];
      }
      i += across;
    }
  }
  // In a record with a lead the short value is the second column: one that is too long puts all of them under
  const underLead = () => {
    const field = fields[1];
    if (field && field.some(({ long }) => long)) for (const { cell } of field) setAttr(cell, 'data-under', '');
  };
  // Whether the names of one word could all stay whole and still leave every column of text the room to be read
  const room = needs.reduce((sum, need, c) => sum + (texts[c] ? Math.max(need, TEXT_ROOM) : need), 0) + BETWEEN * (needs.length - 1);
  roomy.set(table, rows.length > 0 && room <= TEXT_WIDTH);
  narrow.set(table, rows.length > 0 && room <= NARROW_WIDTH);
  // Only a table of plain rows can stack them: a cell across columns or rows belongs to no one line
  plainRows.set(table, plain && spanned.size === 0);
  for (const row of rows) {
    for (const cell of elements(row, 'td', 'th')) {
      giveWay(cell);
      if (getAttr(cell, 'data-code') === undefined) hold(cell);
    }
  }
  // A short value in a column of text (data-mixed) keeps its one line but does not draw its column in: only a column
  // that holds nothing but short values takes just the room they need. The names of the rows stay as they are: their
  // column is as wide as its short names, and a longer name wraps in that width.
  for (const column of columns.slice(1)) {
    if (!column) continue;
    const short = column.filter(({ cell }) => getAttr(cell, 'data-short') !== undefined);
    if (short.length && short.length < column.length) for (const { cell } of short) setAttr(cell, 'data-mixed', '');
  }
  setAttr(table, 'data-cols', String(names.length));
  // The one value of a record needs no name above it where that name only says that it is the value
  if (names.length === 2 && /^(value|meaning|description)$/i.test(names[1])) setAttr(table, 'data-plain', '');
  const lists = getAttr(table, 'data-lists') !== undefined;
  if (lists) setRoles(table);
  const stacked = getAttr(table, 'data-rows') === 'stacked';
  const tight = shortValues && longestName > SHORT && longestName <= MEDIUM;
  if (stacked) {
    // Its rows are laid out by the styles, not as a table: every part keeps saying what it is
    setRoles(table);
  } else if (lists) {
    // Separate lists: nothing to measure, and no row to make a record of
    setAttr(table, 'data-phone', 'lists');
    return;
  } else if (tight) setAttr(table, 'data-tight', '');
  else if (needs.reduce((sum, need) => sum + need, 0) + BETWEEN * (needs.length - 1) > TEXT_WIDTH) {
    setAttr(table, 'data-loose', '');
    // A column of single words takes the room of its longest word, so no room stands empty beside a name that wraps
    const words = names.map((_, c) => !spanned.has(c) && (columns[c] || []).length > 0 && columns[c].every(({ word }) => word));
    if (words.includes(true) && words.includes(false)) {
      words.forEach((yes, c) => {
        if (yes) for (const { cell } of columns[c]) setAttr(cell, 'data-word', '');
      });
      keepWords(table, words, columns, texts, wholes, names.length);
    }
  }
  // What the page says itself stands
  if (getAttr(table, 'data-phone') !== undefined || getAttr(table, 'data-lead') !== undefined) {
    if (getAttr(table, 'data-lead') !== undefined) underLead();
    return;
  }
  // A cell that reaches down over several rows belongs to all of them: such a table cannot be cut into records
  if (!plain) {
    setAttr(table, 'data-phone', 'table');
    return;
  }
  if (names.length === 3 && secondFits && thirdLong && !grouped) {
    setAttr(table, 'data-lead', '');
    underLead();
    return;
  }
  const fits = names.length <= 4 && widest.reduce((sum, length) => sum + length + 3, 0) <= PHONE_FITS;
  setAttr(table, 'data-phone', fits ? 'table' : longValue || under ? 'above' : 'beside');
  measured.add(table);
}

// The tables whose form on a phone this plugin chose: the tables of one head share it (see shareForm)
const measured = new WeakSet();

// A record on the narrowest phone (320px) is 280px wide; the name of a column is set in small capitals, about 9.2px
// a letter, with 8px after it; a letter of code in a record takes 8.3px
const PHONE_LINE = 280;
const LABEL_CHARACTER = 9.2;
const LABEL_GAP = 8;
const PHONE_CODE = 8.3;

// A name in code has a hairline around its tint
const CODE_EDGE = 2;
// The tables whose every row is a plain row of cells (see labelCells)
const plainRows = new WeakMap();
// Between the menu and the contents the text is 552px wide at its narrowest. The names of the rows keep 176px there
// while every column of words stays whole (see the styles), a word in the text of a table is about 7.9px a letter,
// and the arrow of a link that leaves the docs takes 14px.
const NARROWEST = 552;
const ROW_NAMES = 176;
const WORD_CHARACTER = 7.9;
const ARROW = 14;

/** What the longest word or link of a cell needs on one line. */
function wordWidth(cell) {
  const links = (cell.children || []).filter(isLink);
  const pieces = links.length ? links.map((link) => textOf(link).trim()) : textOf(cell).trim().split(/\s+/);
  const leaves = links.some((link) => /^https?:/.test(String(getAttr(link, 'href') || '')));
  return Math.max(0, ...pieces.map((piece) => piece.length * WORD_CHARACTER)) + (leaves ? ARROW : 0);
}

/**
 * In a table that fits only by wrapping, the columns of single words that can keep the room of their longest word
 * where the text is at its narrowest, the narrowest column first: each keeps its words whole (data-keep) while the
 * names of the rows, the columns of text and the other columns of words still have their least. Where only some can,
 * the table says so (data-keeps), and what all its columns of words need whole (--z-words): the styles give the
 * names of the rows what that leaves, between their least and the room they have where the table is wide.
 */
function keepWords(table, words, columns, texts, wholes, count) {
  const between = count > 3 ? GAP : BETWEEN;
  const after = (c) => (c < count - 1 ? between : 0);
  const candidates = [];
  let taken = 0;
  words.forEach((yes, c) => {
    if (yes) candidates.push({ c, need: Math.ceil(Math.max(...columns[c].map(({ cell }) => wordWidth(cell))) + after(c)) });
    else taken += c === 0 ? ROW_NAMES : texts[c] ? TEXT_COLUMN : (wholes[c] || 0) + after(c);
  });
  candidates.sort((a, b) => a.need - b.need);
  let kept = 0;
  candidates.forEach(({ c, need }, at) => {
    const others = (candidates.length - at - 1) * TEXT_COLUMN;
    if (taken + need + others > NARROWEST) return;
    taken += need;
    kept += 1;
    for (const { cell } of columns[c]) setAttr(cell, 'data-keep', '');
  });
  if (kept > 0 && kept < candidates.length) {
    setAttr(table, 'data-keeps', '');
    setStyle(table, { '--z-words': `${candidates.reduce((sum, { need }) => sum + need, 0)}px` });
  }
}

// The tables whose names of one word have room to stay whole (see alignColumns)
const roomy = new WeakMap();
// Between the menu and the contents a table is 552px wide at its narrowest; a table that keeps its names whole and
// every column of text its room within that, with a column's room to spare for what the estimate misses, needs no
// name to give way there
const NARROW_WIDTH = 520;
const narrow = new WeakMap();

/**
 * A long word of plain text in a cell, a name with underscores or an address, may give way after an underscore, a dot,
 * a slash or a dash where its table is narrower than the text and would scroll otherwise. The styles show these marks
 * only there; everywhere else the word stays whole. Code carries its own marks (see components/InlineCode).
 */
function giveWay(node) {
  if (!node.children) return;
  node.children = node.children.flatMap((child) => {
    if (child.type === 'inlineCode' || tagOf(child) === 'code' || tagOf(child) === 'pre') return [child];
    if (child.type !== 'text') {
      giveWay(child);
      return [child];
    }
    if (!/\S{17}/.test(child.value || '')) return [child];
    const parts = [];
    let part = '';
    for (const word of child.value.split(/(\s+)/)) {
      if (word.length <= SOFT) {
        part += word;
        continue;
      }
      [...word].forEach((character, at) => {
        part += character;
        // Never right after the marks a word starts with, and never before its last character
        if ('_./-'.includes(character) && /[A-Za-z0-9]/.test(word.slice(0, at)) && /[A-Za-z0-9]/.test(word[at + 1] || '')) {
          parts.push(part);
          part = '';
        }
      });
    }
    if (part) parts.push(part);
    if (parts.length < 2) return [child];
    return parts.flatMap((value, at) => [
      ...(at ? [{ type: 'element', tagName: 'wbr', properties: { className: ['z-give'] }, children: [] }] : []),
      { type: 'text', value },
    ]);
  });
}

/**
 * A name in code that stands inside a sentence, with the marks right before and after it: "(", ",", "." and the like.
 * They are held in one span, so a name that moves to the next line takes its comma with it. Only a name that may
 * give way at all is held: one word of code, 16 characters or more.
 */
function hold(node) {
  if (!node.children) return;
  const children = [];
  node.children.forEach((child, at) => {
    const tag = tagOf(child);
    if (tag !== 'code') {
      if (tag && tag !== 'pre' && tag !== 'a') hold(child);
      children.push(child);
      return;
    }
    const name = textOf(child).trim();
    if (name.length < SOFT || /\s/.test(name)) {
      children.push(child);
      return;
    }
    const held = [child];
    const before = children[children.length - 1];
    const opening = before?.type === 'text' ? /[([]+$/.exec(before.value) : null;
    if (opening) {
      before.value = before.value.slice(0, -opening[0].length);
      held.unshift({ type: 'text', value: opening[0] });
    }
    const after = node.children[at + 1];
    const closing = after?.type === 'text' ? /^[,.;:!?)\]]+/.exec(after.value) : null;
    if (closing) {
      after.value = after.value.slice(closing[0].length);
      held.push({ type: 'text', value: closing[0] });
    }
    children.push({ type: 'element', tagName: 'span', properties: { className: ['z-hold'] }, children: held });
  });
  node.children = children.filter((child) => child.type !== 'text' || child.value !== '');
}

/** A table the styles lay out their own way keeps saying what each of its parts is. */
function setRoles(table) {
  setAttr(table, 'role', 'table');
  for (const group of elements(table, 'thead', 'tbody')) {
    setAttr(group, 'role', 'rowgroup');
    for (const row of elements(group, 'tr')) {
      setAttr(row, 'role', 'row');
      for (const cell of elements(row, 'th', 'td')) setAttr(cell, 'role', tagOf(group) === 'thead' ? 'columnheader' : 'cell');
    }
  }
}

/** A copy of what a cell holds, without the addresses (id) that only the cell itself may carry. */
function copyOf(children) {
  const copy = JSON.parse(JSON.stringify(children || []));
  const strip = (node) => {
    if (tagOf(node)) removeAttr(node, 'id');
    (node.children || []).forEach(strip);
  };
  copy.forEach(strip);
  return copy;
}

/**
 * The lists of a table whose columns are separate lists (data-lists), for where it is narrow: the name of each
 * column, then its cells as a list, the empty ones left out.
 */
function listsOf(table) {
  const head = elements(table, 'thead')[0];
  const body = elements(table, 'tbody')[0];
  if (!head || !body) return null;
  const rows = elements(body, 'tr').map((row) => elements(row, 'td', 'th'));
  const children = [];
  headCells(head).forEach((name, c) => {
    const cells = rows.map((row) => row[c]).filter((cell) => cell && (textOf(cell).trim() || hasComponent(cell)));
    if (!name || !cells.length) return;
    children.push({ type: 'element', tagName: 'p', properties: { className: ['z-table-lists__name'] }, children: copyOf(name.children) });
    children.push({
      type: 'element',
      tagName: 'ul',
      properties: {},
      children: cells.map((cell) => ({ type: 'element', tagName: 'li', properties: {}, children: copyOf(cell.children) })),
    });
  });
  return children.length ? { type: 'element', tagName: 'div', properties: { className: ['z-table-lists'] }, children } : null;
}

/** The texts of the pieces of code in a cell. */
function codeIn(node) {
  return (node.children || []).flatMap((child) =>
    child.type === 'inlineCode' ? [child.value || ''] : tagOf(child) === 'code' ? [textOf(child)] : codeIn(child),
  );
}

/**
 * A cell that holds one word, or links of one word each, and so cannot wrap anyway. A name in code that may give
 * way at its dots and dashes does not count: it would break at each of them where its column is drawn in.
 */
function oneWord(cell, text, component) {
  if (component) return false;
  if (codeIn(cell).some((code) => code.length >= SOFT)) return false;
  if (!/\s/.test(text)) return true;
  return onlyLinks(cell) && (cell.children || []).filter(isLink).every((link) => !/\s/.test(textOf(link).trim()));
}

function hasCode(node) {
  return (node.children || []).some((child) => child.type === 'inlineCode' || tagOf(child) === 'code' || hasCode(child));
}

// What a value needs on one line, in px: a name in code is set wider than text and stands on a tint of its own,
// and in text a digit is wider than a letter
const CODE_CHARACTER = 8.5;
const CODE_TINT = 12;
const DIGIT = 10;
const LETTER = 8.2;

function widthOf(text, code, whole = false) {
  // What a short value takes; asked for the whole of a name of one word, what that takes in one piece
  const shown = text.slice(0, whole && !/\s/.test(text) ? UNBROKEN : SHORT);
  if (code) return shown.length * CODE_CHARACTER + CODE_TINT;
  const digits = (shown.match(/\d/g) || []).length;
  return digits * DIGIT + (shown.length - digits) * LETTER;
}

/**
 * Tables with the same head on one page (the name of the first column may differ) share the width of every column
 * that holds short values or names of one word: its head cell gets a line of that width (z-table__col) and its cells
 * are marked data-measured, so they take no more room than that. The column of text takes the rest (data-rest on its
 * head cell), in every table the same. Where two columns of text would be left, the one whose values are short but
 * for a few is measured as well, and its longer values wrap in the width of the short ones.
 *
 * A name of one word that is longer than a short value stays whole: the shared width of its column is the widest
 * need of any table of the group, so all of them keep one set of column lines. Only where that leaves the column of
 * text less than it needs to be read (TEXT_ROOM) do the tables keep the width of short values, and a table with a
 * longer name takes the room for it from its own short columns, from the last column on, the columns to the left of
 * the name staying on the shared lines. Where they leave none, the name gives way at its dots and dashes. Where the
 * rows of such tables stack (data-narrow), every column keeps the widest need of the group (--z-whole on its line).
 *
 * A table whose head is the start of such a group's head (the same columns, without the last ones) keeps the group's
 * widths for the columns it has: it is marked data-follows, which gives it the group's room between columns, and
 * its column of text takes the room of the columns it lacks.
 */
// Measured columns of a table with four or more columns stand 16px apart (see the styles)
const GAP = 16;
// What a column of text needs beside measured columns, so that a name of several words reads in two or three lines
const TEXT_ROOM = 200;
/** The head cell of each single column: the lowest one that stands above that column alone. */
function headCells(head) {
  const grid = [];
  elements(head, 'tr').forEach((row, r) => {
    grid[r] = grid[r] || [];
    let c = 0;
    for (const cell of elements(row, 'th', 'td')) {
      while (grid[r][c] !== undefined) c += 1;
      const across = span(cell, 'colSpan');
      const down = span(cell, 'rowSpan');
      for (let i = 0; i < down; i += 1) {
        grid[r + i] = grid[r + i] || [];
        for (let j = 0; j < across; j += 1) grid[r + i][c + j] = across === 1 ? cell : null;
      }
      c += across;
    }
  });
  const width = Math.max(0, ...grid.map((row) => row.length));
  return Array.from({ length: width }, (_, c) => {
    for (let r = grid.length - 1; r >= 0; r -= 1) if (grid[r][c]) return grid[r][c];
    return null;
  });
}

/** The cells of a body row by column, with nothing where a cell reaches across several. */
function cellsByColumn(row, count) {
  const cells = [];
  for (const cell of elements(row, 'td', 'th')) {
    if (span(cell, 'rowSpan') > 1) return null;
    const across = span(cell, 'colSpan');
    for (let j = 0; j < across; j += 1) cells.push(across === 1 ? cell : null);
  }
  return cells.length === count ? cells : null;
}

/** The cells of one column of a table that all hold one short word (data-whole), and nothing longer. */
function onlyWords(cells) {
  return cells.length > 0 && cells.every((cell) => getAttr(cell, 'data-whole') !== undefined);
}

/** The same head, but for the first column: that one names what the rows are, which differs from table to table. */
function headKey(head) {
  return columnNames(head).slice(1).map((chain) => chain.join(' > ')).join(' | ');
}

// The marks of a table that is laid out its own way at every width
const OWN_FORM = ['data-loose', 'data-lead', 'data-rows'];

/**
 * Tables of one page with the same head take one form. Where one of them stacks its rows in the narrow text, every
 * other one does too, also a table that only lacks the last columns of that head: a reader then finds each value in
 * the same place from table to table. So it is on a phone: where one of them is shown as records, all are, and
 * where one has its values under the names of their columns, all have.
 */
function shareForm(tables) {
  const groups = new Map();
  for (const table of tables) {
    const head = elements(table, 'thead')[0];
    const key = head ? headKey(head) : '';
    if (!key) continue;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(table);
  }
  for (const key of [...groups.keys()]) {
    const longer = [...groups.keys()].filter((other) => other.startsWith(`${key} | `));
    if (longer.length !== 1) continue;
    groups.get(longer[0]).push(...groups.get(key));
    groups.delete(key);
  }
  const stacks = (table) => getAttr(table, 'data-narrow') === 'stacked';
  for (const group of groups.values()) {
    if (group.length < 2) continue;
    const phones = group.filter((table) => measured.has(table));
    const places = phones.map((table) => getAttr(table, 'data-phone'));
    if (places.some((place) => place !== 'table')) {
      for (const table of phones) setAttr(table, 'data-phone', places.includes('above') ? 'above' : 'beside');
    }
    if (!group.some(stacks)) continue;
    for (const table of group) {
      if (stacks(table) || !plainRows.get(table) || OWN_FORM.some((name) => getAttr(table, name) !== undefined)) continue;
      removeAttr(table, 'data-roomy');
      setAttr(table, 'data-narrow', 'stacked');
      setRoles(table);
    }
  }
}

function alignColumns(tables) {
  const groups = new Map();
  // The names that keep their one line: those whose table measured room for them
  const whole = new Set();
  for (const table of tables) {
    const head = elements(table, 'thead')[0];
    const body = elements(table, 'tbody')[0];
    if (!head || !body || OWN_FORM.some((name) => getAttr(table, name) !== undefined)) continue;
    const heads = headCells(head);
    const rows = elements(body, 'tr').map((row) => cellsByColumn(row, heads.length));
    if (heads.length < 3 || heads.includes(null) || rows.includes(null)) continue;
    const key = headKey(head);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push({ table, heads, rows });
  }
  // The tables that lack the last columns of one other group follow that group
  const followers = new Map();
  for (const key of [...groups.keys()]) {
    const longer = [...groups.keys()].filter((other) => other.startsWith(`${key} | `));
    if (longer.length !== 1) continue;
    followers.set(longer[0], [...(followers.get(longer[0]) || []), ...groups.get(key)]);
    groups.delete(key);
  }
  for (const [key, group] of groups) {
    const following = followers.get(key) || [];
    if (group.length + following.length < 2) continue;
    const count = group[0].heads.length;
    const widths = [];
    const nearly = [];
    for (let c = 0; c < count; c += 1) {
      let width = Math.max(...group.map(({ heads }) => textOf(heads[c]).trim().length)) * CODE_CHARACTER;
      let all = 0;
      let longer = 0;
      let text = false;
      for (const { rows } of group) {
        for (const cells of rows) {
          if (!cells[c]) continue;
          const value = textOf(cells[c]).trim();
          all += 1;
          if ((hasComponent(cells[c]) && !onlyMark(cells[c])) || value.length > 2 * SHORT) text = true;
          else if (value.length > SHORT && /\s/.test(value)) longer += 1;
          else width = Math.max(width, widthOf(value, hasCode(cells[c])));
        }
      }
      widths.push(all && !text && !longer ? Math.ceil(width) : 0);
      // Short values with a longer one here and there, which takes two lines in the width of the short ones
      nearly.push(all && !text && longer * 4 <= all ? Math.ceil(width) : 0);
    }
    const fits = (list, free) => list.reduce((sum, width) => sum + width, 0) + BETWEEN * (count - 1) + free * TEXT_COLUMN <= TEXT_WIDTH;
    let text = widths.filter((width) => !width).length;
    // Where two columns would share the rest, each table would split it its own way: the one that holds short values
    // but for a few is measured like them, and the other takes the rest
    for (let c = 0; c < count && text > 1; c += 1) {
      if (widths[c] || !nearly[c]) continue;
      const measured = widths.map((width, i) => (i === c ? nearly[c] : width));
      if (!fits(measured, text - 1)) continue;
      widths[c] = nearly[c];
      text -= 1;
    }
    // Without a column of text nothing takes the rest, and where the measured columns leave it no room they stay free
    if (!text || !fits(widths, text)) continue;
    // What each measured column of a table needs for itself, with its names in one piece
    const needs = ({ heads, rows }) =>
      widths.map((width, c) => {
        if (!width || !heads[c]) return 0;
        let need = textOf(heads[c]).trim().length * CODE_CHARACTER;
        for (const cells of rows) {
          if (!cells[c]) continue;
          const value = textOf(cells[c]).trim();
          if (value.length > SHORT && /\s/.test(value)) continue;
          need = Math.max(need, widthOf(value, hasCode(cells[c]), true));
        }
        return Math.ceil(need);
      });
    // One set of lines for the whole group, from the widest need of each column, where the text keeps its room
    const widest = widths.map((width, c) => (width ? Math.max(width, ...group.map((table) => needs(table)[c])) : 0));
    const between = count > 3 ? GAP : BETWEEN;
    const rest = TEXT_WIDTH - widest.reduce((sum, width, c) => sum + (width ? width + (c < count - 1 ? between : 0) : 0), 0);
    if (fits(widest, text) && rest >= TEXT_ROOM * text) widest.forEach((width, c) => (widths[c] = width));
    // Where the rows of the group stack, the name of a row stands on a line of its own and the other columns have the
    // whole text: each keeps the widest need of the group there, so every table of it has the same lines
    const stacked = widths.map((width, c) => (width ? Math.max(width, widest[c]) : 0));
    const line = (c, width) => ({
      type: 'element',
      tagName: 'span',
      properties: { className: ['z-table__col'], style: `width:${width}px${stacked[c] > width ? `;--z-whole:${stacked[c]}px` : ''}` },
      children: [],
    });
    for (const { heads, rows } of group) {
      const own = needs({ heads, rows });
      const mine = widths.slice();
      widths.forEach((width, c) => {
        let over = width ? own[c] - width : 0;
        if (over <= 0) return;
        const taken = [];
        for (let d = count - 1; d >= 0 && over > 0; d -= 1) {
          const spare = d === c || !widths[d] ? 0 : Math.min(over, mine[d] - own[d]);
          if (spare <= 0) continue;
          taken.push([d, spare]);
          over -= spare;
        }
        if (over > 0) {
          for (const cells of rows) if (cells[c]) removeAttr(cells[c], 'data-name');
          return;
        }
        mine[c] = own[c];
        for (const [d, spare] of taken) mine[d] -= spare;
      });
      mine.forEach((width, c) => {
        if (width < own[c]) return;
        for (const cells of rows) if (cells[c]) whole.add(cells[c]);
      });
      mine.forEach((width, c) => {
        const cells = rows.map((row) => row[c]).filter(Boolean);
        if (!width) {
          // A single column of text takes all the rest, also where its own lines are short; and a short line in a
          // column of text wraps like the others, so no table of the group is wider than the rest
          if (text === 1) setAttr(heads[c], 'data-rest', '');
          // But where several columns of text share the rest, each table splits it its own way anyway: a table that
          // holds nothing here but single short words (a dash for "none") has no text to give the room to, so its
          // column takes what they need and the column beside it gets the rest
          if (text > 1 && onlyWords(cells)) return;
          for (const cell of cells) {
            removeAttr(cell, 'data-short');
            removeAttr(cell, 'data-wide');
          }
          return;
        }
        heads[c].children = [...(heads[c].children || []), line(c, width)];
        for (const cell of cells) setAttr(cell, 'data-measured', '');
      });
    }
    for (const { table, heads, rows } of following) {
      const last = heads.length - 1;
      // Only where its last column and every column it lacks are measured ones: a column of text has no line to keep
      if (widths.slice(last).some((width) => !width)) continue;
      const own = needs({ heads, rows });
      setAttr(table, 'data-follows', '');
      heads.forEach((head, c) => {
        const cells = rows.map((row) => row[c]).filter(Boolean);
        if (!widths[c]) {
          if (text === 1) setAttr(head, 'data-rest', '');
          if (text > 1 && onlyWords(cells)) return;
          for (const cell of cells) {
            removeAttr(cell, 'data-short');
            removeAttr(cell, 'data-wide');
          }
          return;
        }
        const width = widths[c];
        head.children = [...(head.children || []), line(c, width)];
        for (const cell of cells) {
          setAttr(cell, 'data-measured', '');
          if (width >= own[c]) whole.add(cell);
        }
      });
    }
  }
  // In a table of two columns the names of the first keep their one piece where the longest of them leaves the second
  // column half of the text at least
  for (const table of tables) {
    if (getAttr(table, 'data-cols') !== '2' || OWN_FORM.some((name) => getAttr(table, name) !== undefined)) continue;
    const names = elements(table, 'tbody')
      .flatMap((body) => elements(body, 'tr'))
      .map((row) => elements(row, 'td', 'th')[0])
      .filter((cell) => cell && getAttr(cell, 'data-name') !== undefined);
    if (!names.length) continue;
    const need = Math.max(...names.map((cell) => widthOf(textOf(cell).trim(), hasCode(cell), true)));
    if (need + BETWEEN <= TEXT_WIDTH / 2) names.forEach((cell) => whole.add(cell));
  }
  // A table of three columns or more that shares its lines with no other keeps its names in one piece where that
  // leaves every column of text the room to be read
  for (const table of tables) {
    if (!roomy.get(table) || Number(getAttr(table, 'data-cols')) < 3) continue;
    if (OWN_FORM.some((name) => getAttr(table, name) !== undefined)) continue;
    const cells = elements(table, 'tbody')
      .flatMap((body) => elements(body, 'tr'))
      .flatMap((row) => elements(row, 'td', 'th'));
    if (cells.some((cell) => getAttr(cell, 'data-measured') !== undefined)) continue;
    cells.filter((cell) => getAttr(cell, 'data-name') !== undefined).forEach((cell) => whole.add(cell));
  }
  // Everywhere else a long name gives way at its dots and dashes, as its column has only what the text leaves it
  for (const table of tables) {
    let names = false;
    for (const body of elements(table, 'tbody')) {
      for (const row of elements(body, 'tr')) {
        for (const cell of elements(row, 'td', 'th')) {
          if (!whole.has(cell)) removeAttr(cell, 'data-name');
          if (getAttr(cell, 'data-name') !== undefined || getAttr(cell, 'data-holds') !== undefined) names = true;
        }
      }
    }
    if (names && narrow.get(table)) setAttr(table, 'data-roomy', '');
    // Every other table whose names stay whole would leave its text too little room where the text is narrow: its
    // rows stack there, and every part keeps saying what it is
    const named = elements(table, 'tbody')
      .flatMap((body) => elements(body, 'tr'))
      .flatMap((row) => elements(row, 'td', 'th'))
      .some((cell) => getAttr(cell, 'data-name') !== undefined);
    if (!named || !plainRows.get(table) || getAttr(table, 'data-roomy') !== undefined) continue;
    if (OWN_FORM.some((name) => getAttr(table, name) !== undefined)) continue;
    setAttr(table, 'data-narrow', 'stacked');
    setRoles(table);
  }
  shareForm(tables);
}

function normalizeClassName(className) {
  if (!className) {
    return [];
  }
  if (Array.isArray(className)) {
    return className.flatMap((value) => String(value).split(/\s+/));
  }
  return String(className).split(/\s+/);
}

function isWrappedTableParent(parent) {
  if (tagOf(parent) !== 'div') {
    return false;
  }

  const classes = normalizeClassName(getAttr(parent, 'className'));
  return classes.includes('table-scroll-wrapper');
}

function wrapTables(node, tables) {
  if (!node?.children?.length) {
    return;
  }

  for (let index = 0; index < node.children.length; index += 1) {
    const child = node.children[index];
    wrapTables(child, tables);

    if (tagOf(child) !== 'table') {
      continue;
    }

    labelCells(child);
    tables.push(child);

    if (isWrappedTableParent(node)) {
      continue;
    }

    node.children[index] = {
      type: 'element',
      tagName: 'div',
      properties: {
        className: ['table-scroll-wrapper'],
      },
      children: [child],
    };
    // The lists of a table of lists stand right after its box, for the styles to show where the table is not: the
    // box says that it has them (z-table-box--lists), so that one of the two is taken out at every width
    const lists = getAttr(child, 'data-lists') !== undefined ? listsOf(child) : null;
    if (lists) {
      node.children[index].properties.className.push('z-table-box--lists');
      node.children.splice(index + 1, 0, lists);
      index += 1;
    }
  }
}

module.exports = function rehypeWrapTables() {
  return (tree) => {
    const tables = [];
    wrapTables(tree, tables);
    alignColumns(tables);
  };
};
