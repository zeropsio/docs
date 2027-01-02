'use strict';

// First release dialog (PlaceConfirms.tsx) and plan choices (putLiveShapes).
const PUT_LIVE = {
    title: 'Put live',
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

// One clock for the film, transcript and Markdown export.
// Durations are screen seconds. Each cue names the matching first frame
// on the drawing timeline, so a change in pace keeps chapter links in sync.
const TOUR = [
    {
        id: 'start', duration: 8, intro: 3, cue: 0, title: 'Start a project with Zerops Mate',
        caption: 'Your Mate is a workspace with a cloud computer in your Zerops organization, where your coding agents work. You can try changes, review the code and decide what goes live. In this example, you name your Mate Fen and your project Night Walk.',
    },
    {
        id: 'connect', duration: 7, cue: 7.23, title: 'Connect your coding agents',
        guide: { label: 'Switch coding agents', to: '/mate/working-with-your-mate#agents' },
        caption: 'Connect any combination of supported coding agents with your own subscriptions or API keys. Here you sign in to Claude Code and use Opus. In your Mate’s settings, go to Agents → Sign in another agent to connect Codex too. You can switch agents for a second opinion.',
    },
    {
        id: 'request', duration: 7, cue: 13.93, title: 'Describe the first version',
        request: 'Build a website for our Night Walk. Add a button that shows where we meet — East gate.',
        caption: 'Expand Working to see Fen check the project and start the web service.',
    },
    {
        id: 'infrastructure', duration: 9, cue: 22, title: 'Inspect your development services',
        caption: 'Fen starts a real web service and saves the code in private Git. Choose Fen → Services to see the Draft pool beside Fen’s computer. Each Draft runs in its own container with a Git branch and a dev server. Several can run in parallel and share a development database.',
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
        id: 'publish', duration: 10, cue: 76.54, title: 'Put live',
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
        caption: 'Open the shared project from the sidebar. You work with Fen and Dana works with Rook. Each Mate has its own development project. Both contribute to the same app through private Git.',
    },
    {
        id: 'task', duration: 7, cue: 121.92, title: 'Post a task for the team',
        request: 'Move the meeting point to West gate. Show the route on a map.',
        guide: { label: 'Choose who takes a task', to: '/mate/automated-mates#assign' },
        caption: 'In Task Board, select Add task to backlog. Choose Put on board. Here the task waits in Backlog for a teammate. An automated Mate could pick it up instead.',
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
        guide: { label: 'Open the merged app', to: '/mate/which-address#main-preview' },
        caption: 'Both changes have joined main. Check them together in an up-to-date merged app. Visitors still see the booking page without the map or the shop.',
    },
    {
        id: 'release', duration: 8, cue: 145.5, title: 'Release both changes together',
        guide: { label: 'Release an update', to: '/mate/release#next' },
        caption: 'Check the shop and the map under “What goes out”. Slide to release v0.1.1. Zerops builds, deploys and checks the update.',
    },
    {
        id: 'domain', duration: 12, cue: 153.85, title: 'Use your own domain',
        guide: { label: 'Connect a domain', to: '/mate/domains' },
        caption: 'The site is already live. In Projects & Mates, open the project menu and choose Put it on your domain. Enter a domain you own. Copy the records Mate shows you to your DNS provider, then choose Check now. Once Mate confirms DNS and HTTPS, open the new address. This example uses go.matewalk.com.',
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
        guide: { label: 'Set up a Stage', to: '/mate/stages#need-stage' },
        caption: 'For a stable demo address, choose Add a Stage… on the project page. Name it Demo and open More options. Build from main, choose Only manually and use sample data. The Stage runs in a separate Zerops project and incurs its own charges.',
    },
    {
        id: 'recap', duration: 5, cue: 190, title: 'Keep building after release',
        caption: 'Three Mates now contribute to one repository. Your team can try changes in Previews and show a stable demo on Stage. Visitors keep using the last release in Production until you publish the next one.',
    },
];

module.exports = { PUT_LIVE, TOUR };
