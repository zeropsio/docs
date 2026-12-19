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
    you: { name: 'Kit', initial: 'K', org: 'Lantern', role: 'Owner', balance: '$25' },
    teammate: { name: 'Dana', initial: 'D' },
    ada: { name: 'Ada', initial: 'A' },
    sam: { name: 'Sam', initial: 'S' },
};

// Mates: Pip is yours; Rook is Dana's, in the same project. A face is a tint and a shape.
const MATES = {
    pip: { name: MATE, tint: 'violet', shape: 'gem', owner: 'you' },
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

// Pip's tasks, the panel its app bar button opens.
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
        { name: 'Ready to merge', rows: [{ number: 8, press: 'Merge' }, { number: 10, note: 'Waits for #8' }] },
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
        settings: 'Release settings',
        version: 'Version number',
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
    // The merged and live card folds to one line (z3 ChangeWorkCard.tsx MergedLiveLine).
    merged: (number) => 'Merged #' + number,
    liveIn: 'Live in',
    mergedLive: (number, tag) => 'Merged #' + number + ' \u00b7 Live in ' + tag,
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
    version: 'Draft #8',
    shows: 'West gate',
    versions: 'The switch lists every copy you can open here, such as Draft #8 and, after Accept, Preview #8.',
};

// One clock for the film, chapter menu, transcript and Markdown export.
// Durations are seconds of screen time, not deployment estimates.
const TOUR = [
    {
        id: 'start', duration: 8, title: 'Start a project',
        caption: 'Name the app Night Walk. Pip, your AI developer, gets a cloud computer in a separate Zerops project you control.',
    },
    {
        id: 'site', duration: 8, title: 'Ask for a working page',
        request: 'Build a site for Night Walk. We meet at East gate.',
        caption: 'Pip writes the code, sets up a web service and runs a working copy called a Draft.',
    },
    {
        id: 'signup', duration: 9, title: 'Add reservations',
        request: 'Let 12 walkers reserve spots. Save bookings in PostgreSQL.',
        caption: 'Pip adds a database, connects the form to it and updates the Draft. The page now has 12 bookable spots.',
    },
    {
        id: 'inspect', duration: 9, title: 'Open your cloud services',
        caption: 'Select web in Pip’s Services to inspect the running server in Zerops. With Full access you can also open a terminal on Pip’s computer.',
    },
    {
        id: 'accept', duration: 9, title: 'Check the code before merging',
        caption: 'Choose Accept. Mate builds the saved version of your code, called a commit, together with the shared branch, main. Then you can try the Preview.',
    },
    {
        id: 'booking', duration: 10, title: 'See where the booking goes',
        caption: 'Book one test spot in the Preview. Open Data to see the saved row in the development database. Reload the page. Eleven spots remain.',
    },
    {
        id: 'merge', duration: 7, title: 'Merge the reviewed change',
        caption: 'Merge adds the reviewed code to main in your private Git repository. The app is ready to release.',
    },
    {
        id: 'deploy', duration: 10, title: 'Publish the first version',
        caption: 'Choose Put it live. Zerops creates a separate Production project with its own database. All 12 spots are available.',
    },
    {
        id: 'visitor', duration: 8, title: 'Stop development for the night',
        caption: 'Stop Pip to pause development. Production keeps running. A visitor books a spot, leaving 11 available.',
    },
    {
        id: 'change', duration: 11, title: 'Update the app while it’s live',
        request: 'Move the meeting point to West gate.',
        caption: 'Start Pip again. Try the new location, check the Preview and merge. Visitors still see East gate.',
    },
    {
        id: 'release', duration: 10, title: 'Release the update',
        caption: 'Release v0.1.1 and check the public site. Visitors now see West gate. The original booking is still there.',
    },
];

// Where things are on Mate's screen (Build your first app): the conversation with your message, #1's card
// and its service, the message box, and the side browser beside it (z3 MateBrowser.tsx, Composer).
const ORIENTATION = {
    message: 'Build a single web page called Night Walk with a night sky background. Add a button labeled Meeting point. When someone clicks it, reveal the words East gate. Try it in your browser and tell me what you saw.',
    reply: 'The page is ready. I tried the button and saw East gate.',
    number: 1,
    title: 'Night Walk page',
    box: WORDS.composer,
    mode: WORDS.mode,
    version: 'Draft #1',
    button: 'Meeting point',
    shows: 'East gate',
};

// Night Walk's example registration form uses a database in each environment.
const LAYERS = [
    { title: 'Pip', mate: 'pip', purpose: 'Your development services', data: 'Pip’s database',
        example: 'A registration in your Draft can appear in another Preview on Pip if both use the same database.' },
    { title: 'Rook', mate: 'rook', purpose: 'Dana’s development services', data: 'Rook’s database',
        example: 'Dana can change the form and test a registration without adding a record to Pip’s database.' },
    { title: 'Stage', purpose: 'Shared testing', data: 'Test database',
        example: 'The team can test registration together. Deploying the code to Production leaves these test entries here.' },
    { title: 'Production', purpose: 'The live website', data: 'Live database',
        example: 'Visitors register here. Releasing another version of the form does not copy registrations to development.' },
];

// Working copy and public site at the same moment.
const TWO_ANSWERS = {
    change: 8,
    title: 'West gate',
    mate: { head: 'You in Mate', line: 'Draft #8', address: 'Draft #8 \u00b7 web', shows: 'West gate' },
    visitors: { head: 'Your visitors', line: 'Production', address: PROJECT.address, shows: 'East gate', tag: 'v0.1.0' },
};

// Points in the same row are parallel paths or alternatives.
const CHANGE_LIFE = {
    one: [
        [{ phase: 0, title: 'Draft #8', detail: 'Pip edits a branch. You try West gate in the Draft.' }],
        [{ phase: 1, title: 'Accept → Preview #8', detail: 'Test the branch together with main. The shared code still says East gate.' }],
        [{ phase: 2, title: 'Merge → main', detail: 'The shared code now says West gate. Visitors still see East gate.' }],
        [{ phase: 3, title: 'Release → Production', detail: 'After deployment, visitors see West gate in v0.1.1.' }],
    ],
    team: [
        [
            { mate: 'pip', title: 'You and Pip', detail: '#8 changes the meeting point.' },
            { mate: 'rook', title: 'Dana and Rook', detail: '#9 adds a map.' },
        ],
        [{ phase: 2, title: 'Both changes on main', detail: 'Check the location on the page against the map pin.' }],
        [{ phase: 3, title: 'One release · v0.1.1', detail: 'Visitors get the new location and the map.' }],
    ],
    crew: [
        [{ title: 'Lead', detail: 'Plan one task to let walkers sign up for Night Walk.' }],
        [
            { title: 'Form builder', detail: 'Collect an email address and show a confirmation.' },
            { title: 'API builder', detail: 'Save the address and handle duplicate sign-ups.' },
        ],
        [{ mate: 'pip', title: 'One Draft on Pip', detail: 'Submit the form twice. Check that the database has just one registration.' }],
    ],
    automation: [
        [{ title: 'Monday schedule', detail: 'A new task appears on the Night Walk Task Board.' }],
        [{ title: 'Automated Mate', detail: 'Check the Production page and report what the button shows.' }],
        [
            { title: 'Button works', detail: 'Read the report on the task. No code changed.' },
            { title: 'Button broken', detail: 'Read the report and file a separate task for the fix.' },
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
    PRODUCTION, VAULT_ASK, NEW_PROJECT, CONTEXT, WAKE, ACCESS, MERGING, CHANGE_LIFE, TWO_ANSWERS, MAIN_PREVIEW_POP, PLACES_NOW, SHARED_PREVIEW, PUT_LIVE, RELEASE_RESULT, ROLLBACK, SIDE_BROWSER, LAYERS, ORIENTATION,
};
