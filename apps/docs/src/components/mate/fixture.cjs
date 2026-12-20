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
    addMate: 'Add a Mate',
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

// First release dialog (PlaceConfirms.tsx) and plan choices (putLiveShapes).
const PUT_LIVE = {
    title: 'Put it live',
    ask: 'Who is it for?',
    choices: [
        {
            title: 'Trying it out', core: 'Lightweight Core',
            web: 'Single container', db: 'Single node',
            summary: 'uses free Lightweight Core for a small test setup.',
        },
        {
            title: 'For real customers', core: 'Serious Core',
            web: 'Redundant runtime', db: 'High availability (HA)',
            summary: 'uses paid Serious Core for a redundant web service. Night Walk’s Production configuration already specifies high availability (HA) for PostgreSQL.',
        },
    ],
    whatGoesOut: 'Goes out',
    count: 1,
};

// Production's page: its version, Releases, Domains and addresses, Services, Vault.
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
    sections: { releases: 'Releases', addresses: 'Domains and addresses', services: 'Services', vault: 'Vault' },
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
    you: 'You',
    groups: [
        { name: 'Owners and Admins', line: 'Change everything here and who reaches it', people: ['you'] },
        { name: 'Works on every project', line: 'Change places and Mates, not access', people: ['teammate', 'ada'] },
        { name: 'Reads every project', line: 'Read places and Mates here', people: ['sam'] },
    ],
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
        accept: { at: 0, waits: true, presses: ['Accept ▾'], menu: true },
        'review-building': { at: 1, service: 'building', presses: [] },
        'review-passed': { at: 1, waits: true, service: 'running', presses: ['Merge', 'ASK'] },
        review: { at: 1, waits: true, service: 'running', presses: ['Merge', 'ASK'] },
        merged: { at: 2, waits: true, presses: ['Put it live'] },
        'merged-next': { at: 2, presses: ['Review release'] },
        waits: { at: 1, line: 'waits', presses: [] },
        failed: { at: 1, line: 'failed', waits: true, presses: [] },
        live: { at: 3, line: 'live', presses: [] },
    },
    // The merged and live card folds to one line (z3 ChangeWorkCard.tsx MergedLiveLine).
    merged: (number) => 'Merged #' + number,
    liveIn: 'Live in',
    mergedLive: (number, tag) => 'Merged #' + number + ' \u00b7 Live in ' + tag,
    builtOn: 'Built on',
    waitsOn: (number) => ({ line: 'Checks passed. Merge #' + number + ' first.', word: 'Waits for #' + number }),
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
        { kind: 'stage', name: 'Stage', add: 'Add a Stage…', line: 'Optional: a shared test environment with its own services and data.' },
        { kind: 'production', name: 'Production', tag: 'v0.1.0', shows: 'East gate', runs: 'The last release', open: 'Production, then Domains and addresses', newTab: 'Opens in a new tab' },
    ],
    anyone: 'Anyone with the link can open it',
    visitors: 'Your visitors\u2019 address',
};

// What a Preview reaches (Places and addresses): changed parts run as the change's own, every
// other part at its main preview in the same Mate's project (mate-hq spec/changes.md Preview builds).
const SHARED_PREVIEW = {
    mate: {
        head: MATE + '\u2019s project',
        previews: [{ name: 'web', line: 'Preview #11' }, { name: 'web', line: 'Preview #12' }],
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
    mainHost: 'webstage-4b2c.prg1.zerops.app',
    versions: 'Switching copies changes what you’re testing. Your message still targets the change above the message box.',
};

// One clock for the film, transcript and Markdown export.
// Durations are screen seconds. Each cue names the matching first frame
// on the drawing timeline, so a change in pace keeps chapter links in sync.
const TOUR = [
    {
        id: 'start', duration: 8, intro: 3, cue: 0, title: 'Start a project with Zerops Mate',
        caption: 'Your Mate is an AI developer with a cloud computer in your Zerops organization. You can try changes, review the code and decide what goes live. In this example, you name your Mate Fen and your project Night Walk.',
    },
    {
        id: 'connect', duration: 7, cue: 7.23, title: 'Connect your coding agents',
        guide: { label: 'Switch coding agents', to: '/mate/working-with-your-mate#agents' },
        caption: 'Connect your own coding agents with a supported subscription or API key. Here you sign in to Claude Code and use Opus. In your Mate’s settings, go to Agents → Sign in another agent to connect Codex too. You can switch agents for a second opinion.',
    },
    {
        id: 'request', duration: 7, cue: 13.93, title: 'Describe the first version',
        request: 'Build a website for our Night Walk. Add a button that shows where we meet — East gate.',
        caption: 'Expand Working to see Fen check the project and start the web service.',
    },
    {
        id: 'infrastructure', duration: 9, cue: 22, title: 'Inspect your development services',
        caption: 'Fen starts a real web service and saves the code in private Git. Choose Fen → Services to see the Draft pool beside Fen’s computer. Each Draft runs in its own sandbox with a Git branch and a dev server. Several can run in parallel and share a development database.',
    },
    {
        id: 'draft', duration: 9, cue: 30.77, title: 'Try and refine the Draft',
        request: 'Let 12 people reserve a spot. Save bookings in PostgreSQL.',
        caption: 'Open web and try the button. Keep typing in the same chat to add bookings to Draft #1.',
    },
    {
        id: 'booking', duration: 5, cue: 41.65, title: 'Add a database',
        caption: 'Fen connects the form to PostgreSQL in the development project. You can inspect the database in Data.',
    },
    {
        id: 'devices', duration: 6, cue: 49.2, title: 'Check the phone layout',
        guide: { label: 'Check different screen sizes', to: '/mate/workspace#browser' },
        caption: 'Choose Maximize panel in Browser. Switch from Desktop to Phone to check that the form fits below the meeting point. Choose Restore panel size to return to the conversation.',
    },
    {
        id: 'review', duration: 9, cue: 54.1, title: 'Accept the change for review',
        guide: { label: 'How a Preview builds', to: '/mate/under-the-hood#accept-traced' },
        caption: 'The project has its own private Git repository. Fen saved the page and the form as commits on one branch. Accept starts a build. Preview combines the commits on your branch with the latest code on main. Test the pull request while main stays unchanged.',
    },
    {
        id: 'preview', duration: 10, cue: 59.74, title: 'Test before merging',
        caption: 'Book one test spot in the Preview. With Full access, choose Fen → Data, open db and select reservations to see the new row. You or a teammate can review the result.',
    },
    {
        id: 'merge', duration: 6, cue: 69.65, title: 'Merge the tested code',
        guide: { label: 'Connect GitHub', to: '/mate/git#github' },
        caption: 'Merge brings the page and the booking form onto main. Your team can build on them. You can also connect the repository to keep main in sync with GitHub’s default branch. You choose when to release on Zerops.',
    },
    {
        id: 'publish', duration: 10, cue: 76.54, title: 'Put it live',
        caption: 'Choose Trying it out for this example and confirm. Lightweight Core is free. Zerops still charges for running services. Production gets its own web service and database. Test bookings stay in development.',
    },
    {
        id: 'visitor', duration: 9, cue: 86.87, title: 'Check that production data is separate',
        caption: 'The public site starts with 12 spots. A visitor books one. The two Zerops projects each have their own PostgreSQL database. The test booking stays in development. Only the visitor’s booking counts in Production. With permission, Fen can read Production logs.',
    },
    {
        id: 'prints', duration: 9, cue: 95.67, title: 'Update an app while it’s live',
        request: 'Add a shop for these six prints at €20 each. Let people order online and pay at the walk.',
        guide: { label: 'Attach files', to: '/mate/working-with-your-mate#attachments' },
        caption: 'Drop six photos into the conversation and send your request. Fen starts a second change while visitors can still book a spot.',
    },
    {
        id: 'cart', duration: 11, cue: 105.93, title: 'Test a change and let it merge automatically',
        caption: 'Open web, choose a print, add it to the cart and place a test order. When you see the correct price and pickup details, open the arrow beside Accept. Choose Accept and merge so #2 joins main automatically once all checks and merge requirements pass.',
    },
    {
        id: 'projects', duration: 7, cue: 116.75, title: 'Find the team’s project',
        caption: 'Open the shared project in Overview. You work with Fen and Dana works with Rook. Each Mate has its own development project. Both contribute to the same app through private Git.',
    },
    {
        id: 'task', duration: 7, cue: 121.92, title: 'Post a task for the team',
        request: 'Move the meeting point to West gate. Show the route on a map.',
        guide: { label: 'Choose who takes a task', to: '/mate/automated-mates#assign' },
        caption: 'In Task Board, select New task. Choose Put on board. Here the task waits in Backlog for a teammate. An automated Mate could pick it up instead.',
    },
    {
        id: 'board', duration: 7, cue: 128.2, title: 'Work on two changes in parallel',
        caption: 'Dana takes the task with Rook and accepts the map for review. Two changes are now in review. The shop can merge automatically. The map needs your review.',
    },
    {
        id: 'review-team', duration: 9, cue: 133.7, title: 'Check a teammate’s change',
        caption: 'When the checks pass, Mate merges the shop. Open #3 and try Show meeting point in its Preview. The pin matches West gate. You have permission to merge, so choose Merge.',
    },
    {
        id: 'together', duration: 5, cue: 142.87, title: 'See what’s ready to release',
        guide: { label: 'Open Main preview', to: '/mate/which-address#main-preview' },
        caption: 'Both changes have joined main. Check them together in an up-to-date Main preview. Visitors still see the booking page without the map or the shop.',
    },
    {
        id: 'release', duration: 8, cue: 145.5, title: 'Release both changes together',
        guide: { label: 'Release an update', to: '/mate/release#next' },
        caption: 'Check the shop and the map under “What goes out”. Slide to release v0.1.1. Zerops builds, deploys and checks the update.',
    },
    {
        id: 'domain', duration: 12, cue: 153.85, title: 'Use your own domain',
        guide: { label: 'Connect a domain', to: '/mate/running-your-app#domain' },
        caption: 'The site is already live. In Overview, open the project menu and choose Put it on your domain. Enter a domain you own. Copy the records Mate shows you to your DNS provider, then choose Check now. Once Mate confirms DNS and HTTPS, open the new address. This example uses go.matewalk.com.',
    },
    {
        id: 'verify', duration: 9, cue: 165.85, title: 'Verify the update',
        caption: 'The new address opens the same site, now with the West gate map and all six prints. There are still 11 spots left because the original booking stayed in Production. A visitor orders a Base camp print for €20 and will pay at pickup.',
    },
    {
        id: 'parallel', duration: 9, cue: 174, title: 'Try several ideas in parallel',
        guide: { label: 'Work in parallel', to: '/mate/team#mates' },
        caption: 'Kit, Dana and Jo each work with a Mate on a different change. Each accepted change gets its own Preview when its build passes. A reviewer can try each one while the public site keeps taking bookings.',
    },
    {
        id: 'demo', duration: 7, cue: 183, title: 'Keep a demo ready',
        guide: { label: 'Set up a Stage', to: '/mate/which-address#need-stage' },
        caption: 'For a stable demo address, choose Add a Stage… on the project page. Open Options and name it Demo. Build from main, choose Only manually and use sample data. The Stage runs in a separate Zerops project and incurs its own charges.',
    },
    {
        id: 'recap', duration: 5, cue: 190, title: 'Keep building after release',
        caption: 'Three Mates now contribute to one repository. Your team can try changes in Previews and show a stable demo on Stage. Visitors keep using the last release in Production until you publish the next one.',
    },
];

// The two requests in the first-project rehearsal both target Draft #1.
const ORIENTATION = {
    message: 'Build Night Walk. Reveal East gate when I press a button.',
    followup: 'Add a booking form for 12 walkers. One spot per email. Keep East gate.',
    reply: 'I opened the Draft and clicked Show meeting point. It revealed East gate.',
    number: 1,
    title: 'Night Walk page',
    button: 'Show meeting point',
    shows: 'East gate',
};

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
        [{ phase: 0, title: 'Draft #2', detail: 'Fen adds the West gate map on a separate branch in private Git. Visitors still see East gate on v0.1.0.' }],
        [{ phase: 1, title: 'Accept → Preview #2', detail: 'Mate builds #2 with main. Test the pull request in Preview and check the pin on the map.' }],
        [{ phase: 2, title: 'Merge → main', detail: 'The main preview now shows West gate. Visitors still see East gate.' }],
        [{ phase: 3, title: 'Release v0.1.1 → Production', detail: 'Visitors now see the West gate map at the same address.' }],
    ],
    team: [
        [
            { mate: 'fen', title: 'You and Fen', detail: '#8 moves the meeting point to West gate.' },
            { mate: 'rook', title: 'Dana and Rook', detail: '#9 adds a map.' },
        ],
        [{ phase: 2, title: 'Both changes on main', detail: 'Check the button and map together in the main preview. Visitors still see East gate on v0.1.0.' }],
        [{ phase: 3, title: 'One release · v0.1.1', detail: 'Visitors get the new location and the map.' }],
    ],
    crew: [
        [{ title: 'Lead', detail: 'Split the sign-up task into two pieces.' }],
        [
            { title: 'Form builder', detail: 'Collect an email address and show a confirmation.' },
            { title: 'API builder', detail: 'Save the address and handle duplicate sign-ups.' },
        ],
        [{ mate: 'fen', title: 'One Draft on Fen', detail: 'The first booking leaves 11 spots. The same email a second time returns “Already booked.” The API keeps one booking and 11 spots remain.' }],
    ],
    automation: [
        [{ title: 'Monday schedule', detail: 'At 09:00 Europe/Prague, a new task appears on the Night Walk Task Board.' }],
        [{ title: 'Automated Mate', detail: 'An available Mate checks the button on the public site. Look in Description for one of these reports.' }],
        [
            { title: '“The button shows West gate.”', detail: 'Read the report on the task. No code changed.' },
            { title: '“I clicked the button. No location appeared.”', detail: 'Decide whether to file a separate task for the fix.' },
        ],
    ],
    'main-moves': [
        [{ phase: 1, title: 'Preview #8 passes', detail: 'West gate is ready for review. The map is still on a separate branch.' }],
        [{ phase: 2, title: 'Dana merges #9', detail: 'The map is now on main. What happens to Preview #8?' }],
        [
            { title: 'Build once', detail: 'The Preview still has no map. Choose Update Preview to include #9.' },
            { title: 'Follow main', detail: 'Mate rebuilds the Preview with the map. Merge waits for the build.' },
        ],
        [{ title: 'Before merging', detail: 'Check that the pin and the button both point to West gate.' }],
    ],
};

// The release that took a change live, by the change's number.
const releaseOf = (number) => Object.values(RELEASES).find((release) => release.carries.includes(number));

// A change's title by its number, the card's default where none is given.
const titleOf = (number) => (CHANGES[number] ? CHANGES[number].title : CARD.title);

module.exports = {
    MATE, STOPS, PEOPLE, MATES, PROJECT, CHANGES, RELEASES, WORDS, TOUR,
    TASKS, RELEASE, CARD, titleOf, releaseOf,
    PRODUCTION, VAULT_ASK, NEW_PROJECT, CONTEXT, WAKE, ACCESS, MERGING, ASSIGN, CHANGE_LIFE, TWO_ANSWERS, MAIN_PREVIEW_POP, PLACES_NOW, SHARED_PREVIEW, PUT_LIVE, RELEASE_RESULT, ROLLBACK, SIDE_BROWSER, ORIENTATION,
};
