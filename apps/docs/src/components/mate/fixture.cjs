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

// People: you, and one teammate with a Mate of their own.
const PEOPLE = {
    you: { name: 'Karlos', initial: 'K', org: 'Lantern', role: 'Owner', balance: '$25' },
    teammate: { name: 'Dana', initial: 'D' },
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
        { name: 'Drafts to approve', rows: [{ number: 9, press: 'Accept' }, { number: 10, press: 'Accept', note: 'Built on #8' }] },
        { name: 'Ready to merge', rows: [{ number: 8, press: 'Merge' }] },
    ],
};

// The release, from the Release button (next) or the first time, Put it live (first).
const RELEASE = {
    next: {
        title: 'Release to production',
        goes: (count) => count + (count === 1 ? ' change goes live' : ' changes go live'),
        whatGoesOut: 'What goes out',
        slide: (tag) => 'slide to release ' + tag,
        all: 'Show all releases',
        changes: [8],
        tag: 'v0.1.1',
    },
    first: {
        title: 'Put it live',
        ask: 'Who is it for?',
        choices: [
            { title: 'Trying it out', figures: '1 copy · free' },
            { title: 'For real customers', figures: '2 copies · paid' },
        ],
        steps: ['Set up Production', 'Build', 'Deploy', 'Check it runs', 'Live at its own address'],
        whatGoesOut: 'What goes out',
        changes: [1],
        tag: 'v0.1.0',
    },
    // The sheet the words Next release open: titled by the version it makes.
    sheet: {
        title: (tag) => 'Release ' + tag,
        steps: ['Build', 'Deploy', 'Check it runs', 'Live at its own address'],
        another: 'Change version number',
        whatGoesOut: 'What goes out',
        changes: [8],
        tag: 'v0.1.1',
    },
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

// A value only you have, asked for on a card in the conversation (here for Production).
const VAULT_ASK = {
    key: 'STRIPE_KEY',
    title: (key) => 'Add ' + key,
    where: 'In production on every app.',
    why: 'Checkout needs your Stripe secret key to take payments.',
    note: 'Goes to Production, not the chat',
    save: 'Save to Production',
    later: 'Not now',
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

// The four steps of one change, the picture on the overview.
const FLOW = {
    number: 8,
    title: 'Show meeting point',
    caption: 'One code change, #8, from your request to Production',
    regions: {
        mate: { name: MATE + "'s own Zerops project", note: MATE + ' works here' },
        zerops: { name: 'Separate Zerops projects', note: MATE + ' reads them, people change them' },
    },
    stage: { name: 'Stage', chip: 'Stage, optional', note: 'Optional. A shared test place that follows main.' },
    steps: [
        { stop: 'In progress', region: 'mate', press: 'You ask in Chat', pressKind: 'chat', who: 'You', does: MATE + ' makes a Draft and runs a copy you can try.', doesNot: 'Nothing joins main.', place: 'Draft #8', look: 'the numbered card, then its service' },
        { stop: 'In review', region: 'mate', press: 'Accept', who: "The change's author", does: "Builds #8 with today's main, the way Production is built. A pass gives the Preview.", doesNot: 'Merges nothing. Proves it builds and serves, not that it behaves.', place: 'Preview', look: 'the same number, after the build passes' },
        { stop: 'Merged', region: 'mate', press: 'Merge', who: 'A person allowed to merge', does: 'Adds #8 to main.', doesNot: 'Releases nothing and creates no Production. Visitors see no change.', place: 'Next release', look: 'the project name, then the service beside **Next release**' },
        { stop: 'Live', region: 'zerops', press: 'Release', who: 'A person allowed to release', first: 'Put it live', firstNote: 'which also needs the right to create Zerops projects', does: 'Production runs a new version, v0.1.1, with everything merged.', doesNot: 'Leaves open changes out. Does not prove the app works.', place: 'Production', look: '**Production**, then **Addresses** and **Releases**' },
    ],
};

// A work card in the conversation, in the states the pages walk through.
const CARD = {
    number: 1,
    title: 'Night Walk page',
    service: 'web',
    serviceState: 'Running',
    owner: 'Draft · ' + MATE + '\u2019s work',
    needsYou: 'Needs you',
    ask: 'Ask ' + MATE + ' to change it',
    howFar: (number) => 'How far #' + number + ' goes',
    accepts: [
        { label: 'Accept', tip: 'Checks that this version builds and works', reach: 1 },
        { label: 'Accept and merge', tip: 'Checks it, then adds it to the code by itself', reach: 2 },
    ],
    merged: 'In the next release',
    putLive: 'Put it live',
    states: {
        draft: { at: 0, waits: true, service: true, presses: ['Accept ▾', 'ASK'] },
        accept: { at: 0, waits: true, crop: true, presses: ['Accept ▾', 'ASK'], menu: true },
        review: { at: 1, waits: true, presses: ['Merge'] },
        merged: { at: 2, waits: false, line: 'merged', presses: ['Put it live'] },
        waits: { at: 1, waits: false, line: 'waits', presses: [] },
        failed: { at: 0, waits: false, line: 'failed', presses: [] },
    },
    // A change built on another, that passed its check: it waits for that one to merge.
    builtOn: 'Built on',
    waitsOn: (number) => ({ line: 'It passed its check, and can be merged once #' + number + ' is', word: 'Waits for #' + number }),
    // Its Accept's check failed, and Pip works on it again.
    failed: { cause: 'The check failed', fixing: (mate) => mate + ' is fixing it' },
};

// A change's title by its number, the card's default where none is given.
const titleOf = (number) => (CHANGES[number] ? CHANGES[number].title : CARD.title);

module.exports = {
    MATE, STOPS, PEOPLE, MATES, CREW, PROJECT, CHANGES, RELEASES, MOMENTS, WORDS,
    THREADS, MENU, TASKS, RELEASE, PLACES, FRAME, FLOW, CARD, titleOf,
    PRODUCTION, VAULT_ASK, NEW_PROJECT, CONTEXT, WAKE,
};
