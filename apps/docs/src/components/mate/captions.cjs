// Seconds on the night-walk.mp3 timeline, grouped by chapter.
/** @type {Array<[number, number, string]>} */
const CAPTIONS = [
    [0.39, 3.04, 'Zerops Mate helps you build and run an app,'],
    [3.04, 6.17, 'from the first draft to every update after launch.'],

    [8.35, 10.26, 'Bring your own subscriptions.'],
    [10.26, 12.12, 'You can build with Claude Code,'],
    [12.12, 14.23, 'then have Codex review the work.'],

    [15.32, 17.29, 'Take Night Walk, for example.'],
    [17.29, 19.57, 'We’ll ask Fen, our AI developer,'],
    [19.57, 21.5, 'to show visitors where to meet.'],

    [22.44, 25.72, 'Fen has a cloud computer in your Zerops account.'],
    [25.72, 27.7, 'That’s where the first draft runs,'],
    [27.7, 30.05, 'on a web server you can inspect.'],

    [32, 33.96, 'You can try the draft right away.'],
    [33.96, 35.35, 'Want to add bookings?'],
    [35.35, 37.31, 'Just keep talking to your Mate.'],

    [40.46, 42.11, 'Fen adds a database.'],
    [42.11, 44.01, 'You can inspect it yourself.'],

    [45.62, 48.86, 'Before you share a change, try it on a phone screen.'],

    [51.37, 54.53, 'Every project has a private Git repository.'],
    [54.53, 55.69, 'When you accept,'],
    [55.69, 59.02, 'Mate builds a preview of your branch combined with main.'],

    [60.7, 63.26, 'You can test the whole feature in a preview.'],
    [63.26, 67.06, 'Here, we can even check that the database saved our booking.'],

    [70.5, 72.51, 'Merging puts your code on main.'],
    [72.51, 74.9, 'Going live is a separate decision.'],

    [76.97, 78.19, 'When you go live,'],
    [78.19, 81.1, 'Zerops creates a separate project for production,'],
    [81.1, 83.66, 'with its own web server and database.'],

    [86.53, 88.89, 'Test data stays in development.'],
    [88.89, 91.66, 'All twelve spots are available on the live site'],
    [91.66, 93.86, 'until the first visitor books one.'],

    [95.69, 98.53, 'Once your app is live, you can keep building.'],
    [98.53, 100.49, 'Let’s add a shop from six photos'],
    [100.49, 102.23, 'while visitors keep booking.'],

    [104.67, 106.72, 'Try the checkout in a new draft.'],
    [106.72, 108.1, 'If you’re happy with it,'],
    [108.1, 111.53, 'you can let Mate merge the change once all the checks pass.'],

    [115.46, 117.04, 'Dana joins the team.'],
    [117.04, 120.97, 'Her Mate, Rook, works separately, in the same repository.'],

    [122.64, 125.48, 'Use the task board to share work with your team.'],
    [125.48, 126.9, 'We need a new map.'],

    [129.58, 131.23, 'Dana picks up the task.'],
    [131.23, 134.76, 'While one change is in review, Rook can work on another.'],

    [136.83, 139.15, 'A map can pass every automated check'],
    [139.15, 141.51, 'and still send people to the wrong gate.'],
    [141.51, 143.6, 'That’s worth checking yourself.'],

    [145.37, 148.94, 'The main preview lets you test both changes together.'],

    [150.66, 153.04, 'Visitors still see the current version.'],
    [153.04, 156.67, 'When you’re ready, one release delivers both changes.'],

    [159.04, 161.74, 'A live app comes with a Zerops address.'],
    [161.74, 165.85, 'To use your own domain, add the records at your DNS provider.'],
    [165.85, 168.35, 'Zerops handles the certificate.'],

    [170.64, 173.01, 'The new address opens the same app.'],
    [173.01, 175.1, 'The original booking is still there,'],
    [175.1, 177.51, 'and now the visitor can order a print.'],

    [179.65, 183.6, 'As your team grows, you can review more changes in parallel.'],
    [183.6, 186.75, 'Each gets its own preview when the build passes.'],

    [188.59, 190.1, 'Need a stable demo?'],
    [190.1, 193.56, 'Give it a stage of its own, and update it when you choose.'],

    [195.67, 197.21, 'Your team keeps building.'],
    [197.21, 199.12, 'You decide what goes live.'],
];

module.exports = { CAPTIONS };
