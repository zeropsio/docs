'use strict';

// The one fixture behind every Zerops Mate picture in the docs: the Night Walk
// project, its Mates, people, changes and releases, and the words each screen
// shows. The React components in this folder draw it and the markdown
// converters (src/plugins/markdown-source/converters.js) write the same as
// text, so a page and its .md twin say one thing. When Mate's screens change,
// change the words here and the look in tokens.module.css; the pages follow.
// Bold words on screen are the Mate web's own (z3, apps/web).

const MATE = 'Fen';

const STOPS = ['In progress', 'In review', 'Merged', 'Live'];

// People: you, one teammate with a Mate of their own, and two more with access to the project.
const PEOPLE = {
    you: { name: 'Kit', initial: 'K', org: 'Lantern', role: 'Owner', balance: '$25' },
    teammate: { name: 'Dana', initial: 'D' },
    ada: { name: 'Ada', initial: 'A' },
    sam: { name: 'Sam', initial: 'S' },
};

// Mates: Fen is yours; Rook is Dana's, in the same project. A face is a tint and a shape.
const MATES = {
    fen: { name: MATE, tint: 'coral', shape: 'pentagon', owner: 'you' },
    rook: { name: 'Rook', tint: 'blue', shape: 'square', owner: 'teammate' },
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
    2: { number: 2, title: 'West gate map', shows: 'West gate' },
    8: { number: 8, title: 'West gate', shows: 'West gate' },
    9: { number: 9, title: 'Map of the walk', from: 'main' },
    10: { number: 10, title: 'Directions', builtOn: 8 },
    11: { number: 11, title: 'Photo gallery', from: 'main' },
};

const RELEASES = {
    'v0.1.0': { tag: 'v0.1.0', carries: [1], shows: 'East gate', since: 'Dec 18' },
    'v0.1.1': { tag: 'v0.1.1', carries: [8, 9], shows: 'West gate', since: 'Dec 19' },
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

// Fen's tasks, the panel its app bar button opens.
const TASKS = {
    title: 'Tasks to review',
    way: [
        { name: MATE, kind: 'mate' },
        { name: 'Drafts', count: 1 },
        { name: 'PRs', count: 2 },
        { name: 'Merged', kind: 'main' },
        { name: 'Live', kind: 'live' },
    ],
    groups: [
        { name: 'Drafts to approve', rows: [{ number: 11, press: 'Accept' }] },
        { name: 'Ready to merge to main', rows: [{ number: 8, press: 'Merge' }, { number: 10, note: 'Waits for #8' }] },
    ],
};

// Review release from a Merged card. Two changes ship together in this example.
const RELEASE = {
    next: {
        changes: [{ number: 8, mate: 'fen' }, { number: 9, mate: 'rook' }],
        effects: ['Production gets maps.'],
        tag: 'v0.1.1',
    },
};

// The Put it live sheet (z3 apps/web/src/zerops/putLive.logic.ts putLiveShapes, PutLiveSheet.tsx).
const PUT_LIVE = {
    title: 'Put it live',
    ask: 'Who is it for?',
    choices: [
        { title: 'Trying it out', figures: '2 copies \u00b7 free' },
        { title: 'For real customers', figures: '5 copies \u00b7 paid' },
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
    releases: [
        { tag: 'v0.1.1', title: 'West gate', live: true, line: '2 changes · released by Kit', at: 'Dec 19 10:42 AM' },
        { tag: 'v0.1.0', title: 'Night Walk page', line: '1 change · released by Kit', at: 'Dec 18 4:05 PM', rollBack: true },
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
    key: 'MAPS_API_KEY',
    title: 'Add MAPS_API_KEY',
    why: 'The map needs the API key your maps provider issued.',
    note: 'Goes to Production, not the chat',
    save: 'Save and restart web and maps',
    restarts: ['web', 'maps'],
    failed: "It's saved in Production, but maps didn't restart: the container did not start",
    left: 'maps runs the previous value until it restarts',
    again: 'Try again',
    finish: 'Finish without restart',
};

// A release where one service failed (z3 phaseWords.ts step words, releaseSheet.logic.ts).
const RELEASE_RESULT = {
    title: 'Release v0.1.1',
    services: [
        { name: 'web', steps: ['Built', 'Deployed', 'Runs', 'Live'] },
        { name: 'maps', steps: ['Built', 'Deploy failed'], failed: true },
    ],
    runAgain: 'Run again',
    line: "Production's release v0.1.1 failed at maps.",
    ask: 'Ask Fen to fix it',
};

// Rolling back code keeps the release history.
const ROLLBACK = {
    title: 'Roll back to v0.1.0',
    to: 'v0.1.0',
    leaves: 'Leaves production',
    left: [8, 9],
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

// Manage merging: selected reviewers for the permissions example.
const MERGING = {
    manage: 'Manage merging',
    title: 'Who can merge and release',
    line: 'Merging adds a change to the project, and releasing puts it live. Limit this when not everyone working here should decide what goes live.',
    choices: ['Everyone working on this project', 'Only the Owner, Admins and people you pick'],
    save: 'Save',
    reviewers: [
        { who: 'you', role: 'Owner · always', allowed: true },
        { who: 'ada', role: 'Works on every project', allowed: false },
        { who: 'teammate', role: 'Works on every project', allowed: true },
        { who: 'sam', role: 'Sees every project', allowed: false },
    ],
};

const ASSIGN = {
    mode: 'Task · as written',
    title: 'Check the Night Walk meeting point',
    options: ['Any Mate', MATES.fen.name, MATES.rook.name],
    selected: MATES.rook.name,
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
        accept: { at: 0, waits: true, crop: false, service: 'running', presses: ['Accept ▾', 'ASK'], menu: true },
        'review-building': { at: 1, service: 'building', presses: [] },
        'review-passed': { at: 1, waits: true, service: 'running', presses: ['Merge', 'ASK'] },
        review: { at: 1, waits: true, service: 'running', presses: ['Merge', 'ASK'] },
        merged: { at: 2, waits: true, presses: ['Put it live'] },
        'merged-next': { at: 2, presses: ['Review release'] },
        waits: { at: 1, line: 'waits', presses: [] },
        failed: { at: 1, line: 'failed', waits: true, presses: ['ASK'] },
        live: { at: 3, line: 'live', presses: [] },
    },
    // The merged and live card folds to one line (z3 ChangeWorkCard.tsx MergedLiveLine).
    merged: (number) => 'Merged #' + number,
    liveIn: 'Live in',
    mergedLive: (number, tag) => 'Merged #' + number + ' \u00b7 Live in ' + tag,
    builtOn: 'Built on',
    waitsOn: (number) => ({ line: 'It passed its check, and can be merged once #' + number + ' is', word: 'Waits for #' + number }),
    failed: { cause: "Didn’t build", fixing: MATE + ' is fixing it' },
};

// A Mate's main preview, as the Main preview door on its card on the project page opens it
// (z3 packages/client-runtime/src/zerops/mainPreview.ts MAIN_PREVIEW_WORDS, place/MateMainPreview.tsx).
const MAIN_PREVIEW_POP = {
    door: 'Main preview',
    title: MATE + "'s main preview",
    is: MATE + "'s copy of the app, with everything merged so far.",
    earlier: MATE + "'s copy of the app, held at an earlier main.",
    current: 'Up to date',
    behind: 'Behind main',
    update: 'Update',
    updating: 'Updating',
    tasks: MATE + "'s tasks",
};

// Every copy at one moment, just after #8's Merge (Places and addresses). Words on screen: Up to date
// (MAIN_PREVIEW_WORDS), Add a Stage (StageMissing.tsx), Opens in a new tab (MateBrowser.tsx), Anyone with
// the link can open it (AddressesZerops.tsx).
const PLACES_NOW = {
    rows: [
        { kind: 'draft', name: 'Draft #11', title: 'Photo gallery', stop: 0, stopWord: 'In progress', where: MATE + '\u2019s work, in ' + MATE + '\u2019s project', open: 'its card' },
        { kind: 'main', name: MATE + '\u2019s main preview', status: 'Up to date', shows: 'West gate', runs: 'Everything merged, #8 and #9 included', open: 'Main preview on ' + MATE + '\u2019s card' },
        { kind: 'stage', name: 'Stage', add: 'Add a Stage', line: 'Optional: a shared test environment with its own services and data.' },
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
    version: '#8 West gate',
    shows: 'West gate',
    versions: 'Use the switch to check which copy you’re viewing. Look for the change number and title or the site’s hostname.',
};

// One clock for the film, chapter menu, transcript and Markdown export.
// Durations are seconds of screen time, not deployment estimates.
const TOUR = [
    {
        id: 'start', duration: 8, title: 'Meet Fen, your AI developer',
        caption: 'You name the project Night Walk. Fen gets a cloud computer in your Zerops organization.',
    },
    {
        id: 'connect', duration: 6, title: 'Connect a coding agent',
        caption: 'Use your own AI subscription or API key. Here we connect Claude Code and approve Fen.',
    },
    {
        id: 'request', duration: 8, title: 'Describe the first version',
        request: 'Build a site for our Night Walk. Add a button that shows where we meet — East gate.',
        caption: 'Watch Working expand as Fen checks the project and starts building the page.',
    },
    {
        id: 'infrastructure', duration: 9, title: 'See what runs behind the page',
        caption: 'Fen starts a real web service and saves the code in private Git. With Full access you can open the files, terminal and services.',
    },
    {
        id: 'draft', duration: 11, title: 'Try a running Draft',
        request: 'Let 12 people reserve a spot. Save bookings in PostgreSQL.',
        caption: 'Select web to try the button beside the conversation. Choose “Ask Fen to change it” to keep working on #1.',
    },
    {
        id: 'booking', duration: 9, title: 'Add a database',
        caption: 'Fen connects the form to PostgreSQL in the development project. You can inspect the database in Data.',
    },
    {
        id: 'review', duration: 9, title: 'Accept the change for review',
        caption: 'Accept starts a build. Mate combines your commit with the shared code on main so you can test the pull request in a Preview.',
    },
    {
        id: 'preview', duration: 10, title: 'Test before merging',
        caption: 'Open web on the review card. Book one test spot and check the new row in Data. You or a teammate can review the result.',
    },
    {
        id: 'merge', duration: 7, title: 'Merge the tested code',
        caption: 'Merge adds the change to main. You can keep working or publish this version now.',
    },
    {
        id: 'publish', duration: 10, title: 'Put it live',
        caption: 'Choose a Production setup and confirm. Zerops creates separate web and database services. The test booking stays in development.',
    },
    {
        id: 'visitor', duration: 8, title: 'Take the first real booking',
        caption: 'The public site starts with 12 spots. A visitor books one. With permission, Fen can read logs without direct access to the live database.',
    },
    {
        id: 'update', duration: 11, title: 'Update the site while people use it',
        request: 'Move the meeting point to West gate. Add a map and keep the existing bookings.',
        caption: 'Preview #2 has a map. Even after Merge, visitors still see East gate. Their booking stays in Production.',
    },
    {
        id: 'release', duration: 8, title: 'Choose when to release',
        caption: 'Check the changes under “What goes out”. Slide to release v0.1.1. Zerops builds, deploys and checks the update.',
    },
    {
        id: 'verify', duration: 6, title: 'Verify the update',
        caption: 'The same address now shows West gate. The original booking still counts.',
    },
];

// Where things are on Mate's screen (Build your first app): the conversation with your message, #1's card
// and its service, the message box, and the side browser beside it (z3 MateBrowser.tsx, Composer).
const ORIENTATION = {
    message: 'Build a single-page website called Night Walk for an evening walk. Use a dark night sky with stars and hills. Add a Show meeting point button that reveals East gate. Run it and test the button in your browser. Keep it in Draft for me to try.',
    reply: 'I opened the Draft and clicked Show meeting point. It revealed East gate.',
    number: 1,
    title: 'Night Walk page',
    box: WORDS.composer,
    mode: WORDS.mode,
    version: '#1 Night Walk page',
    button: 'Show meeting point',
    shows: 'East gate',
};

// Night Walk's example registration form uses a database in each environment.
const LAYERS = [
    { title: 'Fen', mate: 'fen', purpose: 'Your development services', data: 'Fen’s database',
        example: 'A registration in your Draft can appear in another Preview on Fen if both use the same database.' },
    { title: 'Rook', mate: 'rook', purpose: 'Dana’s development services', data: 'Rook’s database',
        example: 'Dana can change the form and test a registration without adding a record to Fen’s database.' },
    { title: 'Stage', purpose: 'Shared testing', data: 'Test database',
        example: 'The team can test registration together. Deploying the code to Production leaves these test entries here.' },
    { title: 'Production', purpose: 'The live website', data: 'Live database',
        example: 'Visitors register here. Releasing another version of the form does not copy registrations to development.' },
];

// Working copy and public site at the same moment.
const TWO_ANSWERS = {
    change: 2,
    title: 'West gate map',
    mate: { head: 'You in Mate', line: 'Draft #2', address: 'Draft #2 \u00b7 web', shows: 'West gate' },
    visitors: { head: 'Your visitors', line: 'Production', address: PROJECT.address, shows: 'East gate', tag: 'v0.1.0' },
};

// Points in the same row are parallel paths or alternatives.
const CHANGE_LIFE = {
    one: [
        [{ phase: 0, title: 'Draft #2', detail: 'Fen adds the West gate map to the Draft. Visitors still see East gate.' }],
        [{ phase: 1, title: 'Accept → Preview #2', detail: 'Try the map in a build that includes the latest code from main.' }],
        [{ phase: 2, title: 'Merge → main', detail: 'The shared code now says West gate. Visitors still see East gate.' }],
        [{ phase: 3, title: 'Release → Production', detail: 'Visitors now see the West gate map at the same address.' }],
    ],
    team: [
        [
            { mate: 'fen', title: 'You and Fen', detail: '#8 changes the meeting point.' },
            { mate: 'rook', title: 'Dana and Rook', detail: '#9 adds a map.' },
        ],
        [{ phase: 2, title: 'Both changes on main', detail: 'Check that the button and map agree on West gate.' }],
        [{ phase: 3, title: 'One release · v0.1.1', detail: 'Visitors get the new location and the map.' }],
    ],
    crew: [
        [{ title: 'Lead', detail: 'Split the sign-up task into two pieces.' }],
        [
            { title: 'Form builder', detail: 'Collect an email address and show a confirmation.' },
            { title: 'API builder', detail: 'Save the address and handle duplicate sign-ups.' },
        ],
        [{ mate: 'fen', title: 'One Draft on Fen', detail: 'Try the same email twice. Only one spot should be taken.' }],
    ],
    automation: [
        [{ title: 'Monday schedule', detail: 'A new task appears on the Night Walk Task Board.' }],
        [{ title: 'Automated Mate', detail: 'Check the Production page and report what the button shows.' }],
        [
            { title: 'Button works', detail: 'Read the report on the task. No code changed.' },
            { title: 'Button broken', detail: 'Decide whether to file a separate task for the fix.' },
        ],
    ],
    'main-moves': [
        [{ phase: 1, title: 'Preview #8 passes', detail: 'West gate is ready for review. The map is still on a separate branch.' }],
        [{ phase: 2, title: 'Dana merges #9', detail: 'The map is now on main. What happens to Preview #8?' }],
        [
            { title: 'Build once', detail: 'The Preview still has no map. Update it to try both changes.' },
            { title: 'Follow main', detail: 'Mate rebuilds the Preview with the map. Merge waits for the build.' },
        ],
    ],
};

// The release that took a change live, by the change's number.
const releaseOf = (number) => Object.values(RELEASES).find((release) => release.carries.includes(number));

// A change's title by its number, the card's default where none is given.
const titleOf = (number) => (CHANGES[number] ? CHANGES[number].title : CARD.title);

module.exports = {
    MATE, STOPS, PEOPLE, MATES, PROJECT, CHANGES, RELEASES, WORDS, TOUR,
    TASKS, RELEASE, CARD, titleOf, releaseOf,
    PRODUCTION, VAULT_ASK, NEW_PROJECT, CONTEXT, WAKE, ACCESS, MERGING, ASSIGN, CHANGE_LIFE, TWO_ANSWERS, MAIN_PREVIEW_POP, PLACES_NOW, SHARED_PREVIEW, PUT_LIVE, RELEASE_RESULT, ROLLBACK, SIDE_BROWSER, LAYERS, ORIENTATION,
};
