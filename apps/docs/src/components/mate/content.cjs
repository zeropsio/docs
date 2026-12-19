'use strict';

// What Zerops Mate's pictures say, in one place: the React components draw it
// and the markdown converter (src/plugins/markdown-source/converters.js) writes
// it as text, so the page and its .md twin carry the same meaning.
// The words in bold on screen are the Mate web's own (z3, apps/web).

const MATE = 'Pip';

// The four steps on every work card, for one code change, #8. `seen` and
// `seenNot` are the card's short words; the text twin says the whole of
// `does` and `doesNot`.
const FLOW = {
    number: 8,
    title: 'Show meeting point',
    caption: 'One code change, #8, from your request to Production',
    regions: {
        mate: {
            name: `${MATE}'s own Zerops project`,
            note: `${MATE} works here`,
        },
        zerops: {
            name: 'Separate Zerops projects',
            note: `${MATE} reads them, people change them`,
        },
    },
    stage: { name: 'Stage', note: 'Optional. A shared test place that follows main.' },
    steps: [
        {
            stop: 'In progress',
            region: 'mate',
            press: 'You ask in Chat',
            pressKind: 'chat',
            who: 'You',
            does: `${MATE} makes a Draft and runs a copy you can try.`,
            doesNot: 'Nothing joins main.',
            seen: `${MATE} makes a Draft and runs a copy you can try.`,
            seenNot: 'Nothing joins main.',
            place: 'Draft #8',
            look: 'the numbered card, then its service',
        },
        {
            stop: 'In review',
            region: 'mate',
            press: 'Accept',
            who: "The change's author",
            does: "Builds #8 with today's main, the way Production is built. A pass gives the Preview.",
            doesNot: 'Merges nothing. Proves it builds and serves, not that it behaves.',
            seen: "Builds #8 with today's main, the way Production is built.",
            seenNot: 'Merges nothing. Proves it builds, not that it behaves.',
            place: 'Preview',
            look: 'the same number, after the build passes',
        },
        {
            stop: 'Merged',
            region: 'mate',
            press: 'Merge',
            who: 'A person allowed to merge',
            does: 'Adds #8 to main.',
            doesNot: 'Releases nothing and creates no Production. Visitors see no change.',
            seen: 'Adds #8 to main.',
            seenNot: 'Releases nothing. Visitors see no change.',
            place: 'Next release',
            look: 'the project name, then the service beside **Next release**',
        },
        {
            stop: 'Live',
            region: 'zerops',
            press: 'Release',
            who: 'A person allowed to release',
            first: 'Put it live',
            firstNote: 'which also needs the right to create Zerops projects',
            does: 'Production runs a new version, v0.1.1, with everything merged.',
            doesNot: 'Leaves open changes out. Does not prove the app works.',
            seen: 'Production runs v0.1.1, with everything merged.',
            seenNot: 'Open changes stay out.',
            place: 'Production',
            look: '**Production**, then **Addresses** and **Releases**',
        },
    ],
};

// A work card in the conversation, in the states the tutorial walks through.
const CARD = {
    number: 1,
    title: 'Night Walk page',
    service: 'web',
    serviceState: 'Running',
    owner: `Draft · ${MATE}’s work`,
    needsYou: 'Needs you',
    ask: `Ask ${MATE} to change it`,
    howFar: (number) => `How far #${number} goes`,
    accepts: [
        { label: 'Accept', tip: 'Checks that this version builds and works', reach: 1 },
        { label: 'Accept and merge', tip: 'Checks it, then adds it to the code by itself', reach: 2 },
    ],
    merged: 'In the next release',
    putLive: 'Put it live',
    states: {
        draft: { at: 0, waits: true, service: true, presses: ['Accept ▾', 'ASK'] },
        accept: { at: 0, waits: true, service: true, presses: ['Accept ▾', 'ASK'], menu: true },
        review: { at: 1, waits: true, presses: ['Merge'] },
        merged: { at: 2, waits: false, line: 'merged', presses: ['Put it live'] },
    },
};

const STOPS = ['In progress', 'In review', 'Merged', 'Live'];

module.exports = { MATE, FLOW, CARD, STOPS };
