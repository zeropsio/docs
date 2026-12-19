'use strict';

// The one fixture behind every Zerops Mate picture in the docs: the Night Walk
// project, its Mates, people, changes and releases, and the words each screen
// shows. The React components in this folder draw it and the markdown
// converters (src/plugins/markdown-source/converters.js) write the same as
// text, so a page and its .md twin say one thing. When Mate's screens change,
// change the words here and the look in tokens.module.css; the pages follow.
// Bold words on screen are the Mate web's own (z3, apps/web).

const MATE = 'Pip';

const STOPS = ['In progress', 'In review', 'Merged', 'Live'];

// People: you, one teammate with a Mate of their own, and two more with access to the project.
const PEOPLE = {
    you: { name: 'Karlos', initial: 'K', org: 'Lantern', role: 'Owner', balance: '$25' },
    teammate: { name: 'Dana', initial: 'D' },
    ada: { name: 'Ada', initial: 'A' },
    sam: { name: 'Sam', initial: 'S' },
};

// Mates: Pip is yours; Rook is Dana's, in the same project. A face is a tint and a shape.
const MATES = {
    pip: { name: MATE, tint: 'violet', shape: 'gem', owner: 'you' },
    rook: { name: 'Rook', tint: 'blue', shape: 'square', owner: 'teammate' },
};

// Pip's crew: helpers Pip works with, drawn as small faces after its name.
const CREW = {
    of: 'pip',
    name: MATE + "'s crew",
    mates: [
        { name: 'Moss', tint: 'green', shape: 'round' },
        { name: 'Fern', tint: 'amber', shape: 'square' },
    ],
};

const PROJECT = {
    name: 'Night Walk',
    service: 'web',
    address: 'web-4b2c.prg1.zerops.app',
    stageAddress: 'web-9d1e.prg1.zerops.app',
    spend: { whole: '$0', cents: '.42', words: 'last 30 days' },
};

// The changes, by number. "shows" is what Show meeting point reveals on a copy that has it.
const CHANGES = {
    1: { number: 1, title: 'Night Walk page', shows: 'East gate' },
    8: { number: 8, title: 'West gate', shows: 'West gate' },
    9: { number: 9, title: 'Map of the walk', from: 'main' },
    10: { number: 10, title: 'Directions', builtOn: 8 },
    11: { number: 11, title: 'Photo gallery', from: 'main' },
};

const RELEASES = {
    'v0.1.0': { tag: 'v0.1.0', carries: [1], shows: 'East gate', since: 'Dec 18' },
    'v0.1.1': { tag: 'v0.1.1', carries: [8], shows: 'West gate', since: 'Dec 19' },
};

// The moments of the worked example (design §8): what the project page shows.
const MOMENTS = {
    'first-done': { name: 'First project done', live: null, next: [1], shows: 'East gate', put: 'v0.1.0' },
    'v0.1.0': { name: 'First release, v0.1.0', live: 'v0.1.0', next: [], shows: 'East gate' },
    'merged-8': { name: '#8 merged', live: 'v0.1.0', next: [8], shows: 'West gate', release: 'v0.1.1' },
    'v0.1.1': { name: 'v0.1.1 released', live: 'v0.1.1', next: [], shows: 'West gate' },
};

// The words of the screens, as the Mate web writes them.
const WORDS = {
    composer: 'Describe what you want to build or change…',
    mode: 'Chat',
    tasks: (mate) => mate + "'s tasks",
    release: 'Release',
    taskBoard: 'Task Board',
    production: 'Production',
    stage: 'Stage',
    dev: 'Dev',
    nextRelease: 'Next release',
    notLive: 'Not live yet',
    putLive: 'Put it live',
    live: 'Live',
    sameAsLive: 'Same as live',
    since: (when) => 'since ' + when,
    brought: (tag) => tag + ' brought:',
    behindMain: 'Behind main',
    addStage: 'Add stage',
    sites: 'Sites',
    vault: 'Vault',
    running: 'Running',
    mates: 'Mates',
    yours: 'Yours',
    toReview: (count) => count + (count === 1 ? ' change to review' : ' changes to review'),
    addMate: 'Add a Mate',
    addMateLine: 'Its own workspace and preview',
    spend: 'Spend',
    noMate: 'No Mate yet',
    productionAndStage: 'Production and stage',
};

// Pip's conversation: what you sent, what Pip answered, the work card it left.
const THREADS = {
    first: [
        { you: 'Build a one-page site called Night Walk. A button labeled Meeting point reveals the text East gate. Text and one button only. Try it in your browser and tell me what you saw.' },
        { mate: 'pip', meta: 'worked 3m 12s · 1 page checked in the browser', text: 'Night Walk is ready as Draft #1. In the browser, Meeting point reveals East gate.' },
        { card: { state: 'draft', number: 1 } },
    ],
    // The first page's picture: a plain request, and Pip's answer in its three parts
    // (what it made, what to try, what it chose for you).
    hero: [
        { you: 'Build a page for Night Walk, our evening walk. One button, Meeting point, shows where we meet: East gate.' },
        {
            mate: 'pip',
            meta: 'worked 3m 12s · 1 page checked in the browser',
            text: 'Night Walk is ready as Draft #1: one page with a Meeting point button.',
            parts: [
                { head: 'What to try', text: 'Open web on the card and press Meeting point. It reveals East gate.' },
                { head: 'What I chose for you', text: 'A dark page with large text, since you named no design.' },
            ],
        },
        { card: { state: 'draft', number: 1 } },
    ],
    'change-8': [
        { you: 'Change the meeting point to West gate.' },
        { mate: 'pip', meta: 'worked 1m 40s · 1 page checked in the browser', text: 'Draft #8 is ready. Show meeting point now reveals West gate.' },
        { card: { state: 'draft', number: 8 } },
    ],
};

// The left menu: projects, a project with two Mates shown as a group, Pip's crew.
// "first" is the menu of the first project, Pip alone.
const MENU = {
    first: [
        { kind: 'mate', mate: 'pip', project: 'Night Walk', count: 1, waits: true, line: 'Draft #1 is ready to try.', current: true },
    ],
    rows: [
        { kind: 'group', project: 'Night Walk', mates: ['pip', 'rook'], time: '2m', line: { who: MATE, text: 'Draft #8 is ready to try.' } },
        { kind: 'mate', mate: 'pip', crew: true, count: 3, waits: true, time: '2m', line: 'Draft #8 is ready to try.', current: true, kid: true },
        { kind: 'mate', mate: 'rook', time: '1h', line: 'Dana: Make the photos load faster', kid: true },
        { kind: 'project', project: 'Postcards', line: 'No Mate yet' },
    ],
};

// Pip's tasks, the panel its app bar button opens.
const TASKS = {
    title: 'Tasks to review',
    way: [
        { name: MATE, kind: 'mate' },
        { name: 'Drafts', count: 2 },
        { name: 'PRs', count: 1 },
        { name: 'Merged', kind: 'main' },
        { name: 'Live', kind: 'live' },
    ],
    groups: [
        { name: 'Drafts to approve', rows: [{ number: 11, press: 'Accept' }, { number: 10, press: 'Accept', note: 'Built on #8' }] },
        { name: 'Ready to merge', rows: [{ number: 8, press: 'Merge' }] },
    ],
};

// The release card that Release in a conversation's top bar opens (z3 components/zerops/review/ReleaseCard.tsx
// RELEASE_CARD_WORDS; effects as phaseWords.ts creationSaid; steps as phaseWords.ts: next, now, done).
const RELEASE = {
    next: {
        title: 'Release to production',
        releasing: 'Releasing to production',
        goes: '2 changes from 2 mates go live',
        changes: [{ number: 8, mate: 'pip' }, { number: 9, mate: 'rook' }],
        effects: ['Production gets maps.'],
        slide: 'slide to release v0.1.1',
        all: 'Show all releases',
        tag: 'v0.1.1',
        steps: [['Build', 'Building', 'Built'], ['Deploy', 'Deploying', 'Deployed'], ['Check it runs', 'Checking it runs', 'Runs'], ['Live', 'Live', 'Live']],
        services: [{ name: 'web', at: 1 }, { name: 'maps', at: 0 }],
    },
};

// The Put it live sheet (z3 apps/web/src/zerops/putLive.logic.ts putLiveShapes, PutLiveSheet.tsx).
const PUT_LIVE = {
    title: 'Put it live',
    ask: 'Who is it for?',
    choices: [
        { title: 'Trying it out', figures: '1 copy \u00b7 free' },
        { title: 'For real customers', figures: '2 copies \u00b7 paid' },
    ],
    whatGoesOut: 'What goes out',
    count: 1,
};

// Production's page: its version, Releases, Addresses, Services, Vault.
const PRODUCTION = {
    back: 'Night Walk',
    title: 'Production',
    live: 'Live',
    platform: 'Open in Platform',
    at: 'Dec 19 10:42 AM',
    releases: [
        { tag: 'v0.1.1', title: 'West gate', live: true, line: '1 change · released by Karlos', at: 'Dec 19 10:41 AM' },
        { tag: 'v0.1.0', title: 'Night Walk page', line: '1 change · released by Karlos', at: 'Dec 18 4:05 PM', rollBack: true },
    ],
    rollBack: (tag) => 'Roll back to ' + tag,
    open: 'Open',
    services: [{ name: 'web', containers: '1 container', cost: '$0.25' }],
    noValues: 'No values yet.',
    sections: { releases: 'Releases', addresses: 'Addresses', services: 'Services', vault: 'Vault' },
};

// A value only you have, asked for on a card in the conversation, for Production (z3
// components/zerops/vault/vaultRequest.logic.ts, readerRestarts.ts, VaultAsk.tsx).
const VAULT_ASK = {
    key: 'STRIPE_KEY',
    title: 'Add STRIPE_KEY',
    why: 'Checkout needs your Stripe secret key to take payments.',
    note: 'Goes to Production, not the chat',
    save: 'Save and restart web and api',
    restarts: ['web', 'api'],
    failed: "It's saved in Production, but api didn't restart: the container did not start",
    left: 'api runs the previous value until it restarts',
    again: 'Try again',
    finish: 'Finish without restart',
};

// A release where one service failed (z3 phaseWords.ts step words, releaseSheet.logic.ts).
const RELEASE_RESULT = {
    title: 'Release v0.1.1',
    services: [
        { name: 'web', steps: ['Built', 'Deployed', 'Runs', 'Live'] },
        { name: 'api', steps: ['Built', 'Deploy failed'], failed: true },
    ],
    runAgain: 'Run again',
    line: "Production's release v0.1.1 failed at api.",
    ask: 'Ask Pip to fix it',
};

// The roll back sheet (z3 releaseSheet.logic.ts leaves, comesBack; stopped by rollback to vX).
const ROLLBACK = {
    title: 'Roll back to v0.1.0',
    to: 'v0.1.0',
    leaves: 'Leaves production',
    left: [8, 9],
    comesBack: 'Comes back',
    back: 'Night Walk page',
    stops: ['maps'],
    stopped: 'stopped by rollback to v0.1.0',
    savedAs: 'Saved as v0.1.2. #8 and #9 go out again with the next release.',
};

// The New project form, as it says what stops it.
const NEW_PROJECT = {
    name: 'Night Walk',
    start: 'Start a project',
    rights: 'Ask an Owner or Admin to let you create projects.',
    limit: "This Zerops organization isn't verified, so Zerops lets it hold only 3 projects. It holds 3, so Zerops will refuse this one. Verify it by buying $10 in credits, which also adds $50 in promo credits.",
    credit: 'Add credit in HQ',
};

// The ring at the composer's foot and the popover it opens.
const CONTEXT = {
    share: 0.76,
    percent: '76%',
    head: 'Context used',
    tokens: '152k of 200k tokens',
    compact: 'Compact context',
    fresh: 'Archive and start fresh',
};

// A copy that sleeps: its tile on the card, and the pane that wakes it.
const WAKE = {
    service: 'web',
    asleep: 'Asleep',
    waking: 'Waking…',
    line: (service) => service + ' was asleep. It opens here once it runs.',
};

// Who has access to the project, as Manage access groups people by their Zerops role.
const ACCESS = {
    manage: 'Manage access',
    title: 'Who has access',
    byRole: 'By role',
    invite: 'Invite a person…',
    you: 'You',
    changeRole: 'Change role…',
    groups: [
        { name: 'Owners and Admins', line: 'Change everything here and who reaches it', people: ['you'] },
        { name: 'Works on every project', line: 'Change places and Mates, not access', people: ['teammate', 'ada'] },
        { name: 'Reads every project', line: 'Read places and Mates here', people: ['sam'] },
    ],
    merging: { title: 'Who merges and releases', line: 'Everyone working here can merge and release', press: 'Change…' },
    grant: { title: 'By a grant', rule: 'Developers reach only what they are given here', press: 'Give access…', none: 'No grants.' },
};

// Manage merging: who can merge and release, and where new work starts while a change waits.
const MERGING = {
    manage: 'Manage merging',
    title: 'Who can merge and release',
    line: 'Merging adds a change to the project, and releasing puts it live. Limit this when not everyone working here should decide what goes live.',
    choices: ['Everyone working on this project', 'Only the Owner, Admins and people you pick'],
    save: 'Save',
    newWork: { title: 'New work while a change waits to be merged', choices: ['Ask me', 'Build on the newest', 'Start from main'] },
};

// The places a project runs in, left to right as work moves.
const PLACES = [
    { id: 'dev', name: 'Dev', note: 'Each Mate works here, in a Zerops project of its own', runs: 'Drafts and Previews', who: 'Pip and Rook change it' },
    { id: 'stage', name: 'Stage', optional: true, note: 'Optional. A shared test place that follows main', runs: 'main', who: 'Follows each merge', add: 'Add a Stage', addLine: 'Another copy of Production, on its own address' },
    { id: 'production', name: 'Production', note: 'What your visitors use', runs: 'v0.1.1', who: 'A release changes it' },
];

// Where things are on the screen, as numbered marks over the frame.
const FRAME = {
    caption: 'The Mate screen, with Pip open in the Night Walk project',
    marks: {
        menuFirst: 'The menu: your projects and Mates. Night Walk has one Mate so far, Pip. On a phone the menu opens from \u2630.',
        menu: 'The menu: your projects and Mates. Night Walk holds two Mates, so it shows both faces; under it are Pip, with its crew after its name, and Rook, Dana\u2019s Mate. On a phone the menu opens from \u2630.',
        conversation: 'The conversation with Pip. You write at the bottom; Pip answers here.',
        card: 'The work card: the number of the change, its step, the service to open and the presses that are yours.',
        bar: 'Pip\u2019s tasks lists the work that waits for you; Release opens what goes out next.',
        project: 'The project page, opened by the project\u2019s name: Production, Next release and the Mates.',
    },
};

// A change's work card in the conversation, in the states the pages walk through. The words are
// the Mate web's own (z3 packages/client-runtime/src/zerops/work/changeCard.ts, phaseWords.ts).
const CARD = {
    number: 1,
    title: 'Night Walk page',
    service: 'web',
    running: 'Running',
    ask: 'Ask ' + MATE + ' to change it',
    howFar: (number) => 'How far #' + number + ' goes',
    accepts: [
        { label: 'Accept', tip: 'Checks that this version builds and works' },
        { label: 'Accept and merge', tip: 'Checks it, then adds it to the code by itself' },
    ],
    making: { line: MATE + ' is making it.', next: 'Its Draft comes next.' },
    building: 'Building the Preview',
    putLive: 'Put it live',
    reviewRelease: 'Review release',
    // at: the stop it stands at; waits: the next press is yours (the amber dot); service: the tile it shows.
    states: {
        asked: { at: 0, line: 'making', presses: [] },
        draft: { at: 0, waits: true, service: 'running', presses: ['Accept ▾', 'ASK'] },
        accept: { at: 0, waits: true, crop: true, presses: ['Accept ▾', 'ASK'], menu: true },
        'review-building': { at: 1, service: 'building', presses: [] },
        'review-passed': { at: 1, waits: true, service: 'running', presses: ['Merge'] },
        review: { at: 1, waits: true, service: 'running', presses: ['Merge'] },
        merged: { at: 2, waits: true, presses: ['Put it live'] },
        'merged-next': { at: 2, presses: ['Review release'] },
        waits: { at: 1, line: 'waits', presses: [] },
        failed: { at: 1, line: 'failed', presses: [] },
        live: { at: 3, line: 'live', presses: [] },
    },
    liveIn: 'Live in',
    builtOn: 'Built on',
    waitsOn: (number) => ({ line: 'It passed its check, and can be merged once #' + number + ' is', word: 'Waits for #' + number }),
    failed: { cause: 'The check failed', fixing: MATE + ' is fixing it' },
};

// A Mate's main preview, as the Main preview door on its card on the project page opens it
// (z3 packages/client-runtime/src/zerops/mainPreview.ts MAIN_PREVIEW_WORDS, place/MateMainPreview.tsx).
const MAIN_PREVIEW_POP = {
    door: 'Main preview',
    title: MATE + "'s main preview",
    is: MATE + "'s copy of the app, with everything merged so far.",
    current: 'Up to date',
    behind: 'Behind main',
    update: 'Update',
    updating: 'Updating',
    tasks: MATE + "'s tasks",
};

// Every copy at one moment, just after #8's Merge (Places and addresses). Words on screen: Up to date
// (MAIN_PREVIEW_WORDS), Add stage (StageMissing.tsx), Opens in a new tab (MateBrowser.tsx), Anyone with
// the link can open it (AddressesZerops.tsx).
const PLACES_NOW = {
    rows: [
        { kind: 'draft', name: 'Draft #9', title: 'Map of the walk', stop: 0, stopWord: 'In progress', where: 'Dana\u2019s work, in her Mate Rook\u2019s project', open: 'its card' },
        { kind: 'main', name: MATE + '\u2019s main preview', status: 'Up to date', shows: 'West gate', runs: 'Everything merged, #8 included', open: 'Main preview on ' + MATE + '\u2019s card' },
        { kind: 'stage', name: 'Stage', add: 'Add stage', line: 'Optional: a shared copy with its own services and data that follows main.' },
        { kind: 'production', name: 'Production', tag: 'v0.1.0', shows: 'East gate', runs: 'The last release', open: 'Production, then Addresses', newTab: 'Opens in a new tab' },
    ],
    anyone: 'Anyone with the link can open it',
    visitors: 'Your visitors\u2019 address',
};

// What a Preview reaches (Places and addresses): changed parts run as the change's own, every
// other part at its main preview in the same Mate's project (mate-hq spec/changes.md Preview builds).
const SHARED_PREVIEW = {
    mate: {
        head: MATE + '\u2019s project',
        previews: [{ name: 'web', line: 'Preview #8' }, { name: 'web', line: 'Preview #11' }],
        main: [{ name: 'api', line: 'main preview' }, { name: 'test sign-ups', line: 'main preview\u2019s data', data: true }],
    },
    production: {
        head: 'Production',
        parts: [{ name: 'web', line: 'v0.1.0' }, { name: 'api', line: 'v0.1.0' }],
        data: [{ name: 'sign-ups', line: 'your visitors\u2019 data', data: true }],
    },
    calls: '\u2193 calls',
};

// Mate's side browser (z3 components/zerops/mateBrowser/MateBrowser.tsx; a version's name is its
// tab's, as appAddresses.ts siteTab names it: Draft #8, Preview #8).
const SIDE_BROWSER = {
    version: 'Draft #8',
    shows: 'West gate',
    versions: 'The switch lists every copy you can open here, such as Draft #8 and, after Accept, Preview #8.',
};

// What runs behind one project (Under the hood): the layers, and who writes to each Zerops project.
const LAYERS = {
    bands: [
        { head: 'You and your team', line: 'Signed in with your Zerops accounts' },
        { head: 'Mate', line: 'Conversations, the Board, reviews and releases, in your browser' },
    ],
    mate: { head: MATE + '\u2019s computer', line: 'An AI agent with ZCP, a browser and full control of its own project' },
    service: { head: 'Mate\u2019s shared service', line: 'The code and main, the numbered changes, who may do what, every release' },
    zerops: 'Zerops, in your organization',
    targets: [
        { name: MATE + '\u2019s project', writes: [MATE + ' builds and runs Drafts, Previews and its main preview'] },
        { name: 'Stage', optional: 'optional', writes: ['Mate\u2019s shared service deploys main'], reads: MATE + ' reads' },
        { name: 'Production', writes: ['Mate\u2019s shared service deploys, on a person\u2019s release', 'A person\u2019s Vault save, written at once'], reads: MATE + ' reads' },
    ],
};

// The first page's picture: what you try in Mate and what your visitors use, at the same moment.
const TWO_ANSWERS = {
    change: 8,
    title: 'West gate',
    mate: { head: 'You, in Mate', line: MATE + '\u2019s Draft of change #8', address: 'Draft #8 \u00b7 web', shows: 'West gate' },
    visitors: { head: 'Your visitors', line: 'Production', address: PROJECT.address, shows: 'East gate', tag: 'v0.1.0' },
};

// One change's life, the picture on How Mate works: three lanes, one per question a reader
// asks (what am I changing, what is the shared code, what do visitors use), time running down.
// Each row says what shows in each lane; a note says what to take from it. The words on presses,
// copies and steps are the Mate web's own: STOPS, Draft and Preview, Accept, Merge, Release,
// Building, Passed, the release's steps Build, Deploy, Check it runs, then Live.
const MAIN_PREVIEW = MATE + '\u2019s main preview';

const CHANGE_LIFE = {
    lanes: {
        work: { head: '#8', line: 'what you change' },
        main: { head: 'main', line: 'the shared code' },
        visitors: { head: 'Visitors', line: 'Production' },
        work2: { head: '#9', line: 'Dana\u2019s change' },
    },
    // the lanes of a variant, where it has other ones than these three
    lanesOf: { team: ['work', 'work2', 'main', 'visitors'] },
    variants: {
        one: [
            { id: 'ask', work: [{ say: 'Meet at West gate' }], main: [{ commit: '#1 merged' }], visitors: [{ shows: 'East gate', tag: 'v0.1.0' }] },
            {
                id: 'draft',
                work: [{ stop: 0 }, { copy: 'Draft', number: 8, shows: 'West gate' }, { loop: CARD.ask }],
                note: { lane: 'work', text: 'A running copy in ' + MATE + '\u2019s project. Anyone with the link can open it.' },
            },
            {
                id: 'accept',
                work: [{ press: 'Accept', by: 'its author' }, { stop: 1 }, { build: ['Building', 'Passed'] }],
                note: { lane: 'work', text: 'Built onto main as it is now, the way Production builds.' },
            },
            { id: 'preview', work: [{ copy: 'Preview', number: 8, shows: 'West gate' }], note: { lane: 'work', text: 'You try the checked version.' } },
            { id: 'merge', work: [{ press: 'Merge', by: 'anyone allowed', to: 'main' }, { stop: 2 }], main: [{ commit: '#8 merged' }] },
            {
                id: 'main-preview',
                feed: true,
                work: [{ copy: MAIN_PREVIEW, shows: 'West gate', hint: 'Try it here, from ' + MATE + '\u2019s card' }, { closed: 'Preview #8 closes after Merge' }],
                note: { lane: 'work', text: 'It redeploys from main by itself, and so does Stage if you have one.' },
            },
            { id: 'wait', gap: 'You choose when' },
            {
                id: 'release',
                main: [{ press: 'Release', by: 'anyone allowed', to: 'visitors' }],
                visitors: [{ steps: { before: ['Build', 'Deploy', 'Check it runs'], still: 'East gate' } }],
            },
            { id: 'live', work: [{ stop: 3 }], visitors: [{ live: { step: 'Live', then: 'West gate', tag: 'v0.1.1' } }] },
            { id: 'again', back: { problem: 'A visitor reports a problem', request: 'A new request' } },
        ],
    },
};

// Review and merge: Dana's #9 reaches main after #8 passed its check and before #8's Merge. What
// happens next is the project's After Accept setting (z3 apps/web/src/zerops/follow.logic.ts).
CHANGE_LIFE.variants['main-moves'] = [
    ...CHANGE_LIFE.variants.one.filter((row) => ['ask', 'draft', 'accept', 'preview'].includes(row.id)),
    { id: 'dana', main: [{ commit: '#9 merged' }], note: { lane: 'main', text: 'Dana merges #9. #8 was checked on main without it.' } },
    {
        id: 'after-accept',
        fork: [
            { head: 'Build once', tag: 'default', text: 'Nothing builds again by itself. When main changes, the passing Preview still counts for Merge.' },
            { head: 'Follow main', text: 'The Preview builds again each time main changes. Merge waits until it passes.' },
        ],
    },
    { id: 'merge', work: [{ press: 'Merge', by: 'anyone allowed', to: 'main' }, { stop: 2 }], main: [{ commit: '#8 merged' }] },
];

// Work as a team: Pip's #8 and Dana's #9 side by side, each from its own Mate's project, both merged into
// the one main; one release takes both.
CHANGE_LIFE.variants.team = [
    {
        id: 'ask',
        work: [{ say: 'Meet at West gate' }],
        work2: [{ say: 'Add a map', who: 'teammate' }],
        main: [{ commit: '#1 merged' }],
        visitors: [{ shows: 'East gate', tag: 'v0.1.0' }],
    },
    {
        id: 'drafts',
        work: [{ stop: 0 }, { copy: 'Draft', number: 8, shows: 'West gate' }],
        work2: [{ stop: 0 }, { copy: 'Draft', number: 9, shows: 'Map' }],
        note: { lane: 'work2', text: 'Each Draft runs in its own Mate\u2019s project: #8 in Pip\u2019s, #9 in Rook\u2019s.' },
    },
    { id: 'accept', work: [{ stop: 1 }, { build: ['Building', 'Passed'] }], work2: [{ stop: 1 }, { build: ['Building', 'Passed'] }] },
    { id: 'merge-9', work2: [{ press: 'Merge', by: 'Dana', to: 'main' }, { stop: 2 }], main: [{ commit: '#9 merged' }] },
    {
        id: 'merge-8',
        work: [{ press: 'Merge', by: 'you', to: 'main' }, { stop: 2 }],
        main: [{ commit: '#8 merged' }],
        note: { lane: 'main', text: 'Both meet in the one shared code.' },
    },
    { id: 'wait', gap: 'Someone allowed chooses when' },
    {
        id: 'release',
        main: [{ press: 'Release', by: 'anyone allowed', goes: 'What goes out: #8, #9', to: 'visitors' }],
        visitors: [{ steps: { before: ['Build', 'Deploy', 'Check it runs'], still: 'East gate' } }],
    },
    { id: 'live', work: [{ stop: 3 }], work2: [{ stop: 3 }], visitors: [{ live: { step: 'Live', then: 'West gate', tag: 'v0.1.1' } }] },
];

// Change a live app: the same life, with Dana's #9 already in main, so the release carries both.
CHANGE_LIFE.variants.live = CHANGE_LIFE.variants.one.map((row) => {
    if (row.id === 'ask') return { ...row, main: [{ commit: '#9 merged' }], note: { lane: 'main', text: 'Dana merged #9 yesterday. It waits in main for the next release.' } };
    if (row.id === 'release') return { ...row, main: [{ press: 'Release', by: 'anyone allowed', goes: 'What goes out: #8, #9', to: 'visitors' }] };
    return row;
});

// The release that took a change live, by the change's number.
const releaseOf = (number) => Object.values(RELEASES).find((release) => release.carries.includes(number));

// A change's title by its number, the card's default where none is given.
const titleOf = (number) => (CHANGES[number] ? CHANGES[number].title : CARD.title);

module.exports = {
    MATE, STOPS, PEOPLE, MATES, CREW, PROJECT, CHANGES, RELEASES, MOMENTS, WORDS,
    THREADS, MENU, TASKS, RELEASE, PLACES, FRAME, CARD, titleOf, releaseOf,
    PRODUCTION, VAULT_ASK, NEW_PROJECT, CONTEXT, WAKE, ACCESS, MERGING, CHANGE_LIFE, TWO_ANSWERS, MAIN_PREVIEW_POP, PLACES_NOW, SHARED_PREVIEW, PUT_LIVE, RELEASE_RESULT, ROLLBACK, SIDE_BROWSER, LAYERS,
};
