'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const C = require('../converters');

// ---------- Note --------------------------------------------------------

test('convertNoteToMarkdown: tip with title -> :::tip[title]', () => {
    const input = '<Note type="tip" title="Hello World">Body text here</Note>';
    const out = C.convertNoteToMarkdown(input).trim();
    assert.equal(out, ':::tip[Hello World]\n\nBody text here\n\n:::');
});

test('convertNoteToMarkdown: warning without title -> :::warning', () => {
    const input = '<Note type="warning">Be careful</Note>';
    const out = C.convertNoteToMarkdown(input).trim();
    assert.equal(out, ':::warning\n\nBe careful\n\n:::');
});

test('convertNoteToMarkdown: error type -> :::danger', () => {
    const input = '<Note type="error">Something failed</Note>';
    const out = C.convertNoteToMarkdown(input).trim();
    assert.match(out, /^:::danger/);
});

test('convertNoteToMarkdown: success type -> :::tip', () => {
    const input = '<Note type="success">Worked</Note>';
    const out = C.convertNoteToMarkdown(input).trim();
    assert.match(out, /^:::tip/);
});

test('convertNoteToMarkdown: no type -> :::note', () => {
    const input = '<Note title="Heads up">Just a note</Note>';
    const out = C.convertNoteToMarkdown(input).trim();
    assert.equal(out, ':::note[Heads up]\n\nJust a note\n\n:::');
});

test('convertNoteToMarkdown: multi-line body with markdown preserved', () => {
    const input = `<Note type="tip" title="Multi">
Line one
**bold** here

Another paragraph with \`code\`.
</Note>`;
    const out = C.convertNoteToMarkdown(input);
    assert.match(out, /:::tip\[Multi\]/);
    assert.match(out, /Line one/);
    assert.match(out, /\*\*bold\*\* here/);
    assert.match(out, /Another paragraph with `code`\./);
    assert.match(out, /:::\n$/);
});

test('convertNoteToMarkdown: multiple Notes in one document', () => {
    const input = `<Note type="tip" title="A">first</Note>
some text
<Note type="warning">second</Note>`;
    const out = C.convertNoteToMarkdown(input);
    assert.match(out, /:::tip\[A\]/);
    assert.match(out, /:::warning/);
    assert.match(out, /some text/);
});

// ---------- AsciiGraph -------------------------------------------------

test('convertAsciiGraphToMarkdown: unwraps JSX template literals into code fence', () => {
    const input = '<AsciiGraph ariaLabel="x">{`hello world`}</AsciiGraph>';
    const out = C.convertAsciiGraphToMarkdown(input).trim();
    assert.equal(out, '```text\nhello world\n```');
});

test('convertAsciiGraphToMarkdown: strips inline span highlights', () => {
    const input = '<AsciiGraph>{`foo `}<span className="ascii-graph__highlight">{`HL`}</span>{` bar`}</AsciiGraph>';
    const out = C.convertAsciiGraphToMarkdown(input).trim();
    assert.equal(out, '```text\nfoo HL bar\n```');
});

test('convertAsciiGraphToMarkdown: renders a named graph from graphs.js with its indentation', () => {
    const graphs = require('../../../components/AsciiGraph/graphs.js');
    for (const [name, graph] of Object.entries(graphs)) {
        const out = C.convertAsciiGraphToMarkdown(`before\n\n<AsciiGraph ariaLabel="x" name="${name}" />\n\nafter`);
        assert.ok(out.includes('```text\n' + graph.text + '\n```'), name);
        assert.doesNotMatch(out, /<AsciiGraph/);
    }
});

test('convertAsciiGraphToMarkdown: drops an unknown graph name without touching a later graph', () => {
    const input = '<AsciiGraph name="missing" />\n\ntext between\n\n<AsciiGraph>{`abc`}</AsciiGraph>';
    const out = C.convertAsciiGraphToMarkdown(input);
    assert.match(out, /^\n\ntext between\n\n/);
    assert.match(out, /```text\nabc\n```/);
});

test('convertAsciiGraphToMarkdown: preserves multi-line ASCII art', () => {
    const input = `<AsciiGraph ariaLabel="loop">{\`    \`}<span className="ascii-graph__highlight">{\`zcp\`}</span>{\`
             │
             ▼
    edit code\`}</AsciiGraph>`;
    const out = C.convertAsciiGraphToMarkdown(input);
    assert.match(out, /```text/);
    assert.match(out, /    zcp/);
    assert.match(out, /             │/);
    assert.match(out, /             ▼/);
    assert.match(out, /    edit code/);
    assert.doesNotMatch(out, /<span/);
    assert.doesNotMatch(out, /\{`/);
    assert.doesNotMatch(out, /`\}/);
});

test('convertAsciiGraphToMarkdown: handles ariaLabel attribute', () => {
    const input = '<AsciiGraph ariaLabel="Develop workflow loop">{`x`}</AsciiGraph>';
    const out = C.convertAsciiGraphToMarkdown(input);
    assert.doesNotMatch(out, /ariaLabel/);
});

test('convertAsciiGraphToMarkdown: handles two AsciiGraphs in same document', () => {
    const input = '<AsciiGraph>{`one`}</AsciiGraph>\nbetween\n<AsciiGraph>{`two`}</AsciiGraph>';
    const out = C.convertAsciiGraphToMarkdown(input);
    assert.match(out, /one/);
    assert.match(out, /between/);
    assert.match(out, /two/);
    assert.equal((out.match(/```text/g) || []).length, 2);
});

// ---------- DocCardList ------------------------------------------------

test('convertDocCardListToMarkdown: single self-closing item with description', () => {
    const input = `<DocCardList items={[
        { type: 'link', href: '/zcp/quickstart', label: 'Quickstart', customProps: { icon: Icons['rocket-launch'], description: 'AI Agent recipe and a real change in five minutes.' } },
    ]} />`;
    const out = C.convertDocCardListToMarkdown(input);
    assert.match(out, /- \[Quickstart\]\(\/zcp\/quickstart\) — AI Agent recipe and a real change in five minutes\./);
});

test('convertDocCardListToMarkdown: multiple items with Icons[...] inside', () => {
    const input = `<DocCardList items={[
        { type: 'link', href: '/a', label: 'A', customProps: { icon: Icons['rocket-launch'], description: 'desc A' } },
        { type: 'link', href: '/b', label: 'B', customProps: { icon: Icons['sparkles'], description: 'desc B' } },
        { type: 'link', href: '/c', label: 'C', customProps: { icon: Icons['globe-europe'], description: 'desc C' } },
    ]} />`;
    const out = C.convertDocCardListToMarkdown(input);
    assert.match(out, /- \[A\]\(\/a\) — desc A/);
    assert.match(out, /- \[B\]\(\/b\) — desc B/);
    assert.match(out, /- \[C\]\(\/c\) — desc C/);
});

test('convertDocCardListToMarkdown: item without description renders link only', () => {
    const input = `<DocCardList items={[{ type: 'link', href: '/x', label: 'X' }]} />`;
    const out = C.convertDocCardListToMarkdown(input);
    assert.match(out, /- \[X\]\(\/x\)\n/);
    assert.doesNotMatch(out, /—/);
});

test('convertDocCardListToMarkdown: surrounding text is preserved', () => {
    const input = `before
<DocCardList items={[{ href: '/x', label: 'X' }]} />
after`;
    const out = C.convertDocCardListToMarkdown(input);
    assert.match(out, /before/);
    assert.match(out, /after/);
    assert.match(out, /- \[X\]\(\/x\)/);
});

test('convertDocCardListToMarkdown: items with single-quoted strings containing ]', () => {
    // Critical regression test: `customProps: { icon: Icons['x'] }` contains `]`,
    // which would terminate a naive lazy regex match.
    const input = `<DocCardList items={[
        { type: 'link', href: '/p', label: 'P', customProps: { icon: Icons['close-bracket-test'], description: 'd' } }
    ]} />`;
    const out = C.convertDocCardListToMarkdown(input);
    assert.match(out, /- \[P\]\(\/p\) — d/);
});

// ---------- Badge ------------------------------------------------------

test('convertBadgeToMarkdown: optional -> *[Optional]*', () => {
    assert.equal(C.convertBadgeToMarkdown('<Badge type="optional" />'), '*[Optional]*');
});

test('convertBadgeToMarkdown: required -> *[Required]*', () => {
    assert.equal(C.convertBadgeToMarkdown('<Badge type="required" />'), '*[Required]*');
});

test('convertBadgeToMarkdown: required-some -> longer label', () => {
    assert.equal(
        C.convertBadgeToMarkdown('<Badge type="required-some"/>'),
        '*[Required for some runtimes]*'
    );
});

test('convertBadgeToMarkdown: custom with text', () => {
    assert.equal(
        C.convertBadgeToMarkdown('<Badge type="custom" text="Beta" />'),
        '*[Beta]*'
    );
});

test('convertBadgeToMarkdown: no attributes defaults to optional', () => {
    assert.equal(C.convertBadgeToMarkdown('<Badge />'), '*[Optional]*');
});

// ---------- Button -----------------------------------------------------

test('convertButtonToMarkdown: unwraps children', () => {
    const input = '<Button variant="secondary"><Link href="/x">click</Link></Button>';
    assert.equal(C.convertButtonToMarkdown(input), '<Link href="/x">click</Link>');
});

// ---------- Link -------------------------------------------------------

test('convertLinkToMarkdown: plain link', () => {
    assert.equal(
        C.convertLinkToMarkdown('<Link href="/features/infrastructure">Read more</Link>'),
        '[Read more](/features/infrastructure)'
    );
});

test('convertLinkToMarkdown: link with inline code', () => {
    assert.equal(
        C.convertLinkToMarkdown('<Link href="/x">use <code>zcli</code></Link>'),
        '[use `zcli`](/x)'
    );
});

test('convertLinkToMarkdown: no href returns children unchanged', () => {
    assert.equal(
        C.convertLinkToMarkdown('<Link>orphan</Link>'),
        'orphan'
    );
});

// ---------- CustomCard -------------------------------------------------

test('convertCustomCardToMarkdown: title + emoji -> ### emoji title', () => {
    const input = '<CustomCard title="No Fuss" emoji="🚀">body content</CustomCard>';
    const out = C.convertCustomCardToMarkdown(input).trim();
    assert.equal(out, '### 🚀 No Fuss\n\nbody content');
});

test('convertCustomCardToMarkdown: title only', () => {
    const input = '<CustomCard title="Just Title">stuff</CustomCard>';
    const out = C.convertCustomCardToMarkdown(input).trim();
    assert.equal(out, '### Just Title\n\nstuff');
});

// ---------- DeployButton -----------------------------------------------

test('convertDeployButtonToMarkdown: builds recipe URL', () => {
    assert.equal(
        C.convertDeployButtonToMarkdown('<DeployButton link="deno" badgeWidth="200" />'),
        '[Deploy "deno" recipe on Zerops](https://app.zerops.io/recipe/?lf=deno)'
    );
});

test('convertDeployButtonToMarkdown: missing link -> empty', () => {
    assert.equal(
        C.convertDeployButtonToMarkdown('<DeployButton badgeWidth="200" />'),
        ''
    );
});

// ---------- Dropdown ---------------------------------------------------

test('convertDropdownToMarkdown: single item -> #### heading + body', () => {
    const input = '<Dropdown><DropdownItem title="X">body here</DropdownItem></Dropdown>';
    const out = C.convertDropdownToMarkdown(input);
    assert.match(out, /#### X/);
    assert.match(out, /body here/);
});

test('convertDropdownToMarkdown: multiple items', () => {
    const input = `<Dropdown>
<DropdownItem title="One">first body</DropdownItem>
<DropdownItem title="Two">second body</DropdownItem>
</Dropdown>`;
    const out = C.convertDropdownToMarkdown(input);
    assert.match(out, /#### One/);
    assert.match(out, /first body/);
    assert.match(out, /#### Two/);
    assert.match(out, /second body/);
});

// ---------- Video ------------------------------------------------------

test('convertVideoToMarkdown: self-closing with src', () => {
    assert.equal(
        C.convertVideoToMarkdown('<Video src="/vids/golang.webm" type="video/webm" />'),
        '[Video: /vids/golang.webm](/vids/golang.webm)'
    );
});

test('convertVideoToMarkdown: no src -> empty', () => {
    assert.equal(C.convertVideoToMarkdown('<Video />'), '');
});

// ---------- CodingAgentsTopology ---------------------------------------

test('convertCodingAgentsTopologyToMarkdown: renders Remote + Local ASCII as code blocks', () => {
    const out = C.convertCodingAgentsTopologyToMarkdown('<CodingAgentsTopology />');
    // Both modes labelled
    assert.match(out, /\*\*Remote \(zcp service\)\*\*/);
    assert.match(out, /\*\*Local \(zcli vpn up\)\*\*/);
    // Two fenced code blocks
    assert.equal((out.match(/```text/g) || []).length, 2);
    // Recognizable structural strings from the diagram
    assert.match(out, /Zerops development project/);
    assert.match(out, /appdev:3000/);
    assert.match(out, /appstage:3000/);
    assert.match(out, /db:5432/);
    assert.match(out, /cache:6379/);
    assert.match(out, /zcp service/);
    assert.match(out, /VPN tunnel/);
    assert.match(out, /zcli vpn up/);
});

test('convertCodingAgentsTopologyToMarkdown: no-op when component not present', () => {
    assert.equal(C.convertCodingAgentsTopologyToMarkdown('plain text'), 'plain text');
});

test('convertIntroAgentVisualToMarkdown: agents stacked vertically in the box, recipes wrapped', () => {
    const out = C.convertIntroAgentVisualToMarkdown('<IntroAgentVisual />');
    // Structural ASCII present
    assert.match(out, /```text/);
    assert.match(out, /ZCP MCP/);
    assert.match(out, /recipes for any stack/);
    assert.match(out, /complex project/);
    assert.match(out, /simple project/);
    // All agent names land in the diagram
    assert.match(out, /Claude Code/);
    assert.match(out, /Codex/);
    assert.match(out, /Gemini CLI/);
    assert.match(out, /opencode/);
    // Recipes wrapped inside their box (commas indicate the wrapped-list form)
    assert.match(out, /Bun, Deno/);
    assert.match(out, /Laravel/);
    assert.match(out, /Next\.js/);
    assert.match(out, /Nest\.js/);
    // No leftover JSX, no leftover "Supported coding agents:" header
    // (replaced by in-box placement)
    assert.doesNotMatch(out, /<IntroAgentVisual/);
});

test('wrapCommaList helper: greedy line packing', () => {
    // Internal helper isn't directly exported; we test via the public converter
    // by checking that line lengths stay within bounds via the rendered ASCII.
    // This minimal smoke test ensures the converter renders without throwing
    // and stays under the box's inner width.
    const out = C.convertIntroAgentVisualToMarkdown('<IntroAgentVisual />');
    const fence = out.match(/```text\n([\s\S]*?)\n```/);
    assert.ok(fence, 'fenced ASCII block present');
    for (const line of fence[1].split('\n')) {
        // The grid is W=86 wide, so each rendered line cannot exceed 86 chars
        assert.ok(line.length <= 86, `line too wide: ${line.length}`);
    }
});

test('convertIntroAgentVisualToMarkdown: no-op when component not present', () => {
    assert.equal(C.convertIntroAgentVisualToMarkdown('plain text'), 'plain text');
});

// ---------- SectionLandscape -------------------------------------------

test('convertSectionLandscapeToMarkdown: extracts heading, examples, body', () => {
    const input = `<section className="zcp-landscape-section">
  <header>
    <h4>Local coding agents</h4>
    <div className="zcp-landscape-section__logos"></div>
    <p className="zcp-landscape-section__examples">Cursor · Zed · Aider</p>
  </header>
  <p>The agent runs on your machine.</p>
</section>`;
    const out = C.convertSectionLandscapeToMarkdown(input);
    assert.match(out, /#### Local coding agents/);
    assert.match(out, /_Cursor · Zed · Aider_/);
    assert.match(out, /The agent runs on your machine\./);
});

test('convertSectionLandscapeToMarkdown: leaves unrelated sections alone', () => {
    const input = '<section className="other-class"><h4>X</h4></section>';
    assert.equal(C.convertSectionLandscapeToMarkdown(input), input);
});

// ---------- ExpandableTable --------------------------------------------

test('convertExpandableTableToMarkdown: unwraps inner table', () => {
    const input = '<ExpandableTable><table><tr><td>cell</td></tr></table></ExpandableTable>';
    const out = C.convertExpandableTableToMarkdown(input);
    assert.equal(out, '<table><tr><td>cell</td></tr></table>');
});

// ---------- UnorderedCodeList (standalone) -----------------------------

test('convertUnorderedCodeListStandalone: resolves data path to bullet list', () => {
    const getData = () => ({ alpine: { base: ['3.18', '3.19', '3.20'] } });
    const input = '<UnorderedCodeList data={data.alpine.base} />';
    const out = C.convertUnorderedCodeListStandalone(input, getData, null);
    assert.match(out, /- `3\.18`/);
    assert.match(out, /- `3\.19`/);
    assert.match(out, /- `3\.20`/);
});

test('convertUnorderedCodeListStandalone: handles "value (comment)" pattern', () => {
    const getData = () => ({ x: { y: ['nodejs@20 (LTS)', 'nodejs@22 (current)'] } });
    const input = '<UnorderedCodeList data={data.x.y} />';
    const out = C.convertUnorderedCodeListStandalone(input, getData, null);
    assert.match(out, /- `nodejs@20` \(LTS\)/);
    assert.match(out, /- `nodejs@22` \(current\)/);
});

test('convertUnorderedCodeListStandalone: missing path -> unchanged', () => {
    const getData = () => ({});
    const input = '<UnorderedCodeList data={data.nope} />';
    const out = C.convertUnorderedCodeListStandalone(input, getData, null);
    assert.equal(out, input);
});

// ---------- dropSilentComponents ---------------------------------------

test('dropSilentComponents: removes self-closing PricingCalculator', () => {
    assert.equal(C.dropSilentComponents('before <PricingCalculator /> after'), 'before  after');
});

test('dropSilentComponents: removes wrapping form with content', () => {
    assert.equal(
        C.dropSilentComponents('x <TechCard>inside</TechCard> y'),
        'x  y'
    );
});

test('dropSilentComponents: removes self-closing with JSX object props (Icons[X])', () => {
    const input = '<GroupCards heading="X" items={[{name: "A", link: "/a"}]} />';
    const out = C.dropSilentComponents(input);
    assert.equal(out, '');
});

test('dropSilentComponents: leaves unrelated tags alone', () => {
    const input = '<MyComponent foo="bar" />';
    assert.equal(C.dropSilentComponents(input), input);
});

test('dropSilentComponents: GroupCards with `>` inside JSX expression (e.g. arrow fn)', () => {
    // Defensive: jsx attribute could in theory contain `>` inside an arrow fn
    // (`items={(x) => x > 0}`). The brace-aware scanner must not treat that as
    // the tag close.
    const input = '<GroupCards filter={(x) => x > 0} heading="X" />';
    const out = C.dropSilentComponents(input);
    assert.equal(out, '');
});

// ---------- helpers ----------------------------------------------------

test('findMatchingBrace: simple', () => {
    assert.equal(C.findMatchingBrace('{abc}', 0), 4);
});

test('findMatchingBrace: nested', () => {
    assert.equal(C.findMatchingBrace('{{x}}', 0), 4);
});

test('findMatchingBrace: ignores braces inside strings', () => {
    assert.equal(C.findMatchingBrace(`{"}"}`, 0), 4);
    assert.equal(C.findMatchingBrace(`{'}'}`, 0), 4);
});

test('findMatchingBrace: ignores braces inside backticks', () => {
    assert.equal(C.findMatchingBrace('{`}`}', 0), 4);
});

test('splitTopLevelObjects: array of object literals', () => {
    const out = C.splitTopLevelObjects(`{a: 1}, {b: 2}, {c: {d: 3}}`);
    assert.deepEqual(out, ['a: 1', 'b: 2', 'c: {d: 3}']);
});

// ---------- end-to-end pipeline approximation --------------------------

test('end-to-end: coding-agents.mdx-like snippet round-trips cleanly', () => {
    const input = `
<Note type="tip" title="Platform-first">
Some intro text with **bold** and \`code\`.
</Note>

<CodingAgentsTopology />

<AsciiGraph ariaLabel="loop">{\`    \`}<span className="ascii-graph__highlight">{\`zcp\`}</span>{\`
   topology
\`}</AsciiGraph>

<section className="zcp-landscape-section">
  <header>
    <h4>Local agents</h4>
    <p className="zcp-landscape-section__examples">Cursor · Zed</p>
  </header>
  <p>Body text.</p>
</section>

<DocCardList items={[
  { type: 'link', href: '/q', label: 'Q', customProps: { icon: Icons['rocket'], description: 'desc' } },
]} />
`;
    let out = input;
    out = C.convertNoteToMarkdown(out);
    out = C.convertAsciiGraphToMarkdown(out);
    out = C.convertDocCardListToMarkdown(out);
    out = C.convertCustomCardToMarkdown(out);
    out = C.convertDropdownToMarkdown(out);
    out = C.convertSectionLandscapeToMarkdown(out);
    out = C.convertCodingAgentsTopologyToMarkdown(out);
    out = C.convertDeployButtonToMarkdown(out);
    out = C.convertVideoToMarkdown(out);
    out = C.convertBadgeToMarkdown(out);
    out = C.convertButtonToMarkdown(out);
    out = C.convertLinkToMarkdown(out);
    out = C.dropSilentComponents(out);

    assert.match(out, /:::tip\[Platform-first\]/, 'Note converted to admonition');
    assert.match(out, /Zerops development project/, 'CodingAgentsTopology rendered as ASCII');
    assert.match(out, /```text/, 'AsciiGraph fenced as code');
    assert.match(out, /   topology/, 'AsciiGraph content preserved');
    assert.match(out, /#### Local agents/, 'Section h4 -> ####');
    assert.match(out, /_Cursor · Zed_/, 'Section examples italicized');
    assert.match(out, /Body text\./, 'Section body preserved');
    assert.match(out, /- \[Q\]\(\/q\) — desc/, 'DocCardList -> bullet');
    assert.doesNotMatch(out, /<Note/);
    assert.doesNotMatch(out, /<AsciiGraph/);
    assert.doesNotMatch(out, /<DocCardList/);
    assert.doesNotMatch(out, /<section className/);
    assert.doesNotMatch(out, /<CodingAgentsTopology/);
    assert.doesNotMatch(out, /\{`/, 'No leftover JSX template-literal artifacts');
});

// ---------- Var components ----------------------------------------------

test('resolveVarComponents: Var reads every SetVar form', () => {
    const input = [
        '<SetVar name="plain" value="Node.js" />',
        '<SetVar name="fromData" value={data.os.default} />',
        "<SetVar name=\"joined\" value={['a', 'b'].join('\\n')} />",
        '<SetVar name="jsx" value={<><code>npm</code> and <strong>git</strong></>} />',
        '<SetVar name="children">',
        '',
        '```yaml',
        'run: {}',
        '```',
        '',
        '</SetVar>',
        '<Var name="plain" /> on <Var name="fromData" />. <Var name="joined" />. <Var name="jsx" />.',
        '<Var name="children" />',
    ].join('\n');
    const out = C.resolveVarComponents(input, { data: { os: { default: 'Alpine Linux' } } });
    assert.ok(!out.includes('SetVar'));
    assert.ok(out.includes('Node.js on Alpine Linux. a\nb. `npm` and **git**.'));
    assert.ok(out.includes('```yaml\nrun: {}\n```'));
});

test('resolveVarComponents: string containers in a fragment keep their literal text', () => {
    const input = [
        "<SetVar name=\"note\" value={<>{' '}Suppose your app</>} />",
        "<SetVar name=\"flag\" value={<>the <code>{'--verbosity <LEVEL>'}</code> option</>} />",
        "<SetVar name=\"apostrophe\" value={<>Don't use <code>x</code></>} />",
        'A<Var name="note" />. B <Var name="flag" />. C <Var name="apostrophe" />.',
    ].join('\n');
    const out = C.resolveVarComponents(input);
    assert.ok(out.includes('A Suppose your app.'));
    assert.ok(out.includes('B the `--verbosity <LEVEL>` option.'));
    assert.ok(out.includes("C Don't use `x`."));
    assert.ok(!out.includes('SetVar'));
});

test('resolveVarComponents: IfVar keeps its children only for a truthy value, also when nested', () => {
    const input = '<SetVar name="on" value={true} /><SetVar name="off" value="" />'
        + '<IfVar name="on">kept</IfVar>|<IfVar name="off">dropped</IfVar>|<IfVar name="missing">dropped</IfVar>|'
        + '<IfVar name="on">A<IfVar name="off">B</IfVar>C</IfVar>';
    assert.equal(C.resolveVarComponents(input).trim(), 'kept|||AC');
});

test('resolveVarComponents: VarCodeBlock with codeVar and languageVar fills in placeholders', () => {
    const input = [
        '<SetVar name="code" value={`run:\n  base: {{base}}\n  envVariables:\n    DB_PASS: \\${db_password}`} />',
        '<SetVar name="lang" value="yaml" />',
        '<SetVar name="base" value="nodejs@22" />',
        '<VarCodeBlock codeVar="code" languageVar="lang" />',
    ].join('\n');
    assert.ok(C.resolveVarComponents(input).includes('```yaml\nrun:\n  base: nodejs@22\n  envVariables:\n    DB_PASS: ${db_password}\n```'));
});

test('resolveVarComponents: VarCodeBlock reads code from a namespace-imported module', (t) => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'var-snippets-'));
    t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
    fs.mkdirSync(path.join(dir, 'src'));
    fs.writeFileSync(path.join(dir, 'src', 'snippets.js'),
        'export const header = `build:`;\nexport const sample = `${header}\n  base: {{base}}`;\n');
    const input = [
        "import * as snippets from '@site/src/snippets';",
        '<SetVar name="base" value="go@1" />',
        '<VarCodeBlock language="yaml" code={snippets.sample} />',
    ].join('\n');
    const out = C.resolveVarComponents(input, { siteDir: dir });
    assert.ok(out.includes('```yaml\nbuild:\n  base: go@1\n```'));
});

test('resolveVarComponents: VarReasons and VarLink become markdown', () => {
    const input = [
        "<SetVar name=\"reasons\" value={['<strong>Tools</strong>: <code>pm2</code>', 'Other']} />",
        '<SetVar name="path" value="nodejs" />',
        '<VarReasons name="reasons" />',
        '<VarLink name="path" path="/{{VAR}}/how-to/logs">build <Var name="path" /> log</VarLink>',
    ].join('\n');
    const out = C.resolveVarComponents(input);
    assert.ok(out.includes('- **Tools**: `pm2`\n- Other'));
    assert.ok(out.includes('[build nodejs log](/nodejs/how-to/logs)'));
});

// ---------- Tabs and lists ----------------------------------------------

test('convertTabsToMarkdown: keeps every tab, whatever the quotes and the attribute order', () => {
    const input = [
        '<Tabs>',
        '<TabItem value="module" label=\'"Cannot find module"\' default>',
        'First body',
        '</TabItem>',
        '<TabItem label="Second" value="db">',
        'Second body',
        '</TabItem>',
        '</Tabs>',
    ].join('\n');
    const out = C.convertTabsToMarkdown(input);
    assert.ok(out.includes('**"Cannot find module":**\n\nFirst body'));
    assert.ok(out.includes('**Second:**\n\nSecond body'));
});

test('convertTabsToMarkdown: code in a tab inside a list keeps its indentation', () => {
    const input = [
        '   <Tabs>',
        '   <TabItem value="branch" label="On a push">',
        '',
        '   ```yaml',
        '   on:',
        '     push:',
        '       branches:',
        '   ```',
        '',
        '   </TabItem>',
        '   </Tabs>',
    ].join('\n');
    const out = C.convertTabsToMarkdown(input);
    assert.ok(out.includes('```yaml\non:\n  push:\n    branches:\n```'));
});

test('convertUnorderedListToMarkdown: renders the data items, nested arrays as one item', () => {
    const getData = () => ({ java: { base: [['java@21', 'java@latest'], ['java@17']], readable: ['21', '17'] } });
    assert.equal(C.convertUnorderedListToMarkdown('<UnorderedList data={data.java.base} />', getData).trim(), '- java@21, java@latest\n- java@17');
    assert.equal(C.convertUnorderedListToMarkdown('<UnorderedList data={data.java.readable}/>', getData).trim(), '- 21\n- 17');
});

test('Mate animation keeps its timeline and exports the user actions and consequences in order', () => {
    const out = C.convertMateKitToMarkdown('<ChangeTour />');
    const steps = out.split('\n');
    const { TOUR } = require('../../../components/mate/fixture.cjs');
    assert.equal(steps.length, TOUR.length);
    assert.equal(TOUR.reduce((total, scene) => total + scene.duration, 0), 200);
    assert.match(out, /Maximize panel[\s\S]*Desktop to Phone[\s\S]*Restore panel size[\s\S]*Accept the change/);
    assert.match(out, /commits on your branch[\s\S]*main stays unchanged[\s\S]*two Zerops projects[\s\S]*test booking stays in development[\s\S]*Dana works with Rook[\s\S]*visitor orders a Base camp print/);
    assert.match(out, /sync with GitHub[\s\S]*Put it on your domain[\s\S]*Check now[\s\S]*go\.matewalk\.com[\s\S]*visitor orders[\s\S]*Only manually[\s\S]*Keep building after release/);
    for (const [i, scene] of TOUR.entries()) {
        if (scene.guide) assert.ok(steps[i].includes('[' + scene.guide.label + '](' + scene.guide.to + ')'));
    }
    assert.equal(TOUR[0].cue, 0);
    assert.ok(TOUR.every((scene, i) => scene.duration > 0 && (!i || scene.cue > TOUR[i - 1].cue)));
    assert.match(out, /test order[\s\S]*Accept and merge[\s\S]*Dana takes the task[\s\S]*choose Merge/);
    assert.ok(steps.every((step, i) => step.startsWith((i + 1) + '. ')));
    assert.match(out, /private Git[\s\S]*Draft[\s\S]*PostgreSQL[\s\S]*pull request[\s\S]*test spot[\s\S]*Merge[\s\S]*Put live[\s\S]*12 spots[\s\S]*visitor books[\s\S]*six photos[\s\S]*cart[\s\S]*Task Board[\s\S]*Dana takes the task with Rook[\s\S]*What goes out[\s\S]*West gate[\s\S]*original booking/);
});

test('Mate walkthrough links still reach their guide sections', () => {
    const { TOUR } = require('../../../components/mate/fixture.cjs');
    for (const { guide } of TOUR) {
        if (!guide) continue;
        const [route, anchor] = guide.to.split('#');
        const page = path.join(__dirname, '../../../../content', route + '.mdx');
        const content = fs.readFileSync(page, 'utf8');
        if (anchor) assert.ok(content.includes('{#' + anchor + '}'), guide.to);
    }
});

test('The row to Mate and Box becomes one line, pictures and marks leave no trace', () => {
    const page = 'Intro.\n\n<div className="z-where">\n\nUsing Mate or Box?\n\n- [<Mark name="mate" size={18} /> Secrets](/mate/secrets)\n- [<Mark name="box" size={18} /> Proxy](/zbox/secrets)\n\n</div>\n\n<Shot name="vpn" alt="VPN" />\n\nNext.';
    const out = C.convertWhereToMarkdown(page);
    assert.match(out, /Using Mate or Box\? \[Secrets\]\(\/mate\/secrets\), \[Proxy\]\(\/zbox\/secrets\)/);
    assert.doesNotMatch(out, /<|className/);
    assert.match(out, /Next\.$/);
});

test('A tick and a cross of the text become their words', () => {
    const page = "- <Yes /> The web terminal works.\n- <No /> Services can't SSH to each other.\n\n| `vpn` | <Yes /> | <No /> |\n| `project` | <No /> | <Yes /> All services |\n| `partner` | <Part /> | <Part /> With an add-on |";
    assert.equal(
        C.convertWhereToMarkdown(page),
        "- Yes: The web terminal works.\n- No: Services can't SSH to each other.\n\n| `vpn` | Yes | No |\n| `project` | No | Yes: All services |\n| `partner` | Partly | Partly: With an add-on |",
    );
});

test('A logo leaves no space at the start of a link, and a mark between two words leaves one', () => {
    assert.equal(C.convertWhereToMarkdown('- [<Logo icon="nodejs" /> Node.js](/nodejs/overview)'), '- [Node.js](/nodejs/overview)');
    assert.equal(C.convertWhereToMarkdown('Open <Mark name="mate" size={18} /> Mate.'), 'Open Mate.');
});

test('A list that the page keeps in code becomes a list of links', () => {
    const page = 'export const languages = [\n    { name: "Node.js", link: "/nodejs/overview" },\n    { name: ".NET", link: "/dotnet/overview" }\n]\n\nFor other languages:\n\n<GroupCards heading="Your language" items={languages} />\n';
    assert.equal(
        C.convertExportedListsToMarkdown(page),
        'For other languages:\n\n**Your language**\n\n- [Node.js](/nodejs/overview)\n- [.NET](/dotnet/overview)\n',
    );
});

test('The table of resources keeps the values of the page and the defaults', () => {
    const out = C.convertResourceTableToMarkdown('<ResourceTable resources={{\n  ram: {\n    min: \'0.25 GB\',\n  }\n}} />');
    assert.match(out, /^\| Resource \| Minimum \| Maximum \|$/m);
    assert.match(out, /^\| RAM \| 0\.25 GB \| 48 GB \|$/m);
    assert.match(out, /^\| CPU cores \| 1 \| 8 \|$/m);
});

test('What only lays a page out leaves its content and no tags', () => {
    const fold = 'Before.\n\n<Fold>\n\n#### Out of memory errors {#out-of-memory-errors}\n\nThe cause.\n\n</Fold>\n\nAfter.';
    assert.equal(C.convertLayoutToMarkdown(fold), 'Before.\n\n\n#### Out of memory errors {#out-of-memory-errors}\n\nThe cause.\n\n\nAfter.');

    const home = '<nav className="z-home__jump" aria-label="The four sections">\n  <a href="#mate"><b>Mate</b><span>Build an app</span></a>\n</nav>\n\n<Link className="z-home__head" to="/mate/overview">\n  <span className="z-home__name"><Mark name="mate" size={32} /> Zerops Mate</span>\n  <h2 id="say-what-you-want">Your coding agents, <br/><strong>with a whole cloud behind them.</strong></h2>\n</Link>\n\nFor anyone.';
    assert.equal(C.convertLayoutToMarkdown(home), '**[Zerops Mate](/mate/overview)**\n\n## Your coding agents, **with a whole cloud behind them.**\n\nFor anyone.');

    const split = '<div className="z-split">\n\n<div>\n\nIntro.\n\n</div>\n\n<div>\n\n## Start here\n\n</div>\n\n</div>\n';
    assert.equal(C.convertLayoutToMarkdown(split), 'Intro.\n\n## Start here\n\n');

    const blocks = '<h1><span>Build an app,</span> <span>or <b>run</b> one.</span></h1>\n\n<section id="mate">\n\n<div className="z-home__kind">Three products</div>\n\n<div>\n\nKept.\n\n</div>\n\n</section>\n';
    assert.equal(C.convertLayoutToMarkdown(blocks), 'Build an app, or run one.\n\n**Three products**\n\nKept.\n\n');
});

test('Every Mate page has a text equivalent for each embedded component', () => {
    const folder = path.resolve(__dirname, '../../../../content/mate');
    const docs = fs.readdirSync(folder).filter((file) => file.endsWith('.mdx'));
    assert.ok(docs.includes('overview.mdx'));
    for (const file of docs) {
        const content = fs.readFileSync(path.join(folder, file), 'utf8');
        // A list of cards is a list of links in the text, as on every other page (the Mate overview has one)
        const out = C.convertMateKitToMarkdown(C.convertDiagramToMarkdown(C.convertAsciiGraphToMarkdown(C.convertDocCardListToMarkdown(content))));
        assert.doesNotMatch(out, /<\/?[A-Z]\w*\b|className=\{styles\.|\bundefined\b|\[object Object\]/, file);
    }
});

test('Mate captions cover each spoken chapter verbatim and cannot overlap', () => {
    const { TOUR } = require('../../../components/mate/fixture.cjs');
    const { CAPTIONS } = require('../../../components/mate/captions.cjs');
    const transcript = fs.readFileSync(path.resolve(__dirname, '../../../../static/audio/mate/night-walk.txt'), 'utf8');
    const chapters = transcript.trim().split(/\r?\n\r?\n/).slice(1);
    assert.equal(chapters.length, TOUR.length);
    let elapsed = 0;
    let index = 0;
    for (const [i, scene] of TOUR.entries()) {
        const [heading, ...lines] = chapters[i].split(/\r?\n/);
        const endOfChapter = elapsed + scene.duration;
        const words = [];
        while (index < CAPTIONS.length && CAPTIONS[index][0] < endOfChapter) {
            const [start, end, text] = CAPTIONS[index];
            assert.ok(start >= elapsed && end > start && end <= endOfChapter, heading);
            assert.ok(index === 0 || start >= CAPTIONS[index - 1][1], heading);
            words.push(text);
            index++;
        }
        assert.equal(words.join(' '), lines.join(' '), heading);
        elapsed = endOfChapter;
    }
    assert.equal(index, CAPTIONS.length);
});

test('Mate screenshots have both sizes and export the same instructions without JSX', () => {
    const root = path.resolve(__dirname, '../../../..');
    const folder = path.join(root, 'content/mate');
    const tags = fs.readdirSync(folder).filter(file => file.endsWith('.mdx'))
        .flatMap(file => fs.readFileSync(path.join(folder, file), 'utf8').match(/<MateScreen\b[^>]+\/>/g) || []);
    assert.ok(tags.length);
    for (const tag of tags) {
        const [, name] = tag.match(/name="([\w-]+)"/);
        const [, alt] = tag.match(/alt="([^"]+)"/);
        for (const suffix of ['', '-small']) {
            const image = path.join(root, 'static/img/mate/screens', name + suffix + '.png');
            assert.ok(fs.statSync(image).size > 0, image);
        }
        assert.equal(C.convertMateKitToMarkdown(tag), '*' + alt + '*');
    }
});
