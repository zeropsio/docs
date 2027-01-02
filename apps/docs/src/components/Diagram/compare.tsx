import React from 'react';
import clsx from 'clsx';

// The drawings of the comparison pages: /cloud/comparison, /mate/comparison and /zbox/comparison.
// Zerops is drawn in its own colour and every other product in one grey, so the colour says whose page it is, not who wins.

type Life = { name: string; ours?: boolean; runs: number; keeps?: number; end?: boolean; state: string; what: string; set: string };

/** Where the moments of the timeline stand, in per cent of its width. It is not to scale, and says so. */
const MOMENTS = [['Start', 0], ['5 min', 24], ['1 hour', 52], ['Next day', 100]] as const;

const LIVES: Life[] = [
  { name: 'Zerops Box', ours: true, runs: 100, state: 'Still running', what: 'Files, memory and programs, as you left them.', set: 'Set an idle time and it parks with its memory, then wakes on the next call.' },
  { name: 'E2B', runs: 24, end: true, state: 'Deleted', what: 'With its files.', set: 'You can have it pause with its memory instead. It runs at most 1 or 24 hours between pauses, by plan.' },
  { name: 'Daytona', runs: 24, end: true, state: 'Deleted', what: 'With its files.', set: 'Create it as persistent and it pauses with its memory instead. It runs at most 24 or 48 hours at a time, by plan.' },
  { name: 'boat.dev', runs: 52, keeps: 100, state: 'Stopped', what: 'Files are there, programs and memory aren’t.', set: 'A paid plan can turn the stop off.' },
];

export function Boxlife() {
  return (
    <div className="z-lives">
      <div className="z-lives__scale" aria-hidden="true">
        {MOMENTS.map(([name, at]) => <span key={name} style={{ left: `${at}%` }}>{name}</span>)}
      </div>
      {LIVES.map(({ name, ours, runs, keeps, end, state, what, set }) => (
        <section key={name} className={clsx('z-life', ours && 'z-life--ours')}>
          <b className="z-life__name">{name}</b>
          <div className="z-life__track" aria-hidden="true">
            {MOMENTS.slice(1, 3).map(([moment, at]) => <i key={moment} style={{ left: `${at}%` }} />)}
            {keeps && <s className="z-life__keeps" style={{ left: `${runs}%`, width: `${keeps - runs}%` }} />}
            <s className="z-life__runs" style={{ width: `${runs}%` }} />
            {end && <svg style={{ left: `${runs}%` }} viewBox="0 0 12 12" fill="none"><path d="M2.5 2.5L9.5 9.5M9.5 2.5L2.5 9.5" strokeWidth="2" strokeLinecap="round" /></svg>}
          </div>
          <div className="z-life__end"><b>{state}</b><p>{what}</p></div>
          <p className="z-life__set">{set}</p>
        </section>
      ))}
    </div>
  );
}

type Cost = { name: string; cost?: number; says?: string; note: string; ours?: boolean; more?: number };

/** Prices side by side, one bar for each product. The sums are on the page, in its section "How we counted". */
function Bars({ rows }: { rows: Cost[] }) {
  const most = Math.max(...rows.map(({ cost = 0, more = 0 }) => Math.max(cost, more)));
  return (
    <ul className="z-costs">
      {rows.map(({ name, cost, says = `$${cost}`, note, ours, more }) => (
        <li key={name} className={clsx(ours && 'z-costs__ours')}>
          <b>{name}</b>
          <div className="z-costs__bars">
            {cost && <span><i style={{ width: `${(cost / most) * 100}%` }} aria-hidden="true" /><strong>{says}</strong></span>}
            {more && <span className="z-costs__more"><i style={{ width: `${(more / most) * 100}%` }} aria-hidden="true" /><strong>${more}</strong></span>}
          </div>
          <p>{note}</p>
        </li>
      ))}
    </ul>
  );
}

/** What one sandbox with 2 vCPU and 4 GB costs for an hour, in cents. */
export function Boxhour() {
  return (
    <Bars
      rows={[
        { name: 'Zerops Box', cost: 2, says: '2 cents', note: 'In a full workspace, with 10 GB of disk for each sandbox.', ours: true },
        { name: 'boat.dev', cost: 1.8, says: '1.8 cents', note: 'With 51 GB of disk.' },
        { name: 'E2B', cost: 16.6, says: '16.6 cents', note: 'With 10 or 20 GB of disk, by plan.' },
        { name: 'Daytona', cost: 16.6, says: '16.6 cents', note: 'On its cheapest processor. Stored data is extra.' },
      ]}
    />
  );
}

/** One day of one app, drawn for every platform alike: how much of a server it needs in each hour, from 0 to 1. */
const NEED = [0.1, 0.08, 0.07, 0.07, 0.09, 0.14, 0.24, 0.4, 0.58, 0.7, 0.74, 0.7, 0.62, 0.6, 0.64, 0.7, 0.72, 0.68, 0.74, 0.86, 0.9, 0.74, 0.46, 0.22, 0.1];
const steps = (count: number, room: number) => NEED.map((need) => Math.ceil((need + room) * count) / count);

const DAYS = [
  { name: 'Zerops', ours: true, pays: steps(10, 0.04), head: 'Grows and shrinks by itself', what: 'First the container gets bigger, then more of them start. On every project.' },
  { name: 'Railway', pays: NEED, head: 'Billed for what it uses', what: 'A server grows by itself up to the limit of the plan. More servers you add by hand.' },
  { name: 'Render', pays: NEED.map(() => 1), head: 'The size you picked', what: 'A bigger one is a new deploy. More servers start by themselves from the $25 plan.' },
  { name: 'Heroku', pays: NEED.map(() => 1), head: 'The size you picked', what: 'More servers start by themselves only from the size that costs $250 a month each.' },
  { name: 'Fly.io', pays: steps(3, 0), head: 'Whole machines', what: 'They start and stop with traffic, among the ones you created. Their size you change by hand.' },
];

const area = (levels: number[], stepped: boolean) => levels.reduce((path, level, hour) => {
  const x = (hour / (levels.length - 1)) * 100;
  const y = 100 - level * 94;
  return path + (stepped && hour ? `H${x}V${y}` : `L${x} ${y}`);
}, 'M0 100') + 'L100 100Z';

export function Cloudday() {
  return (
    <>
      <div className="z-days">
        {DAYS.map(({ name, ours, pays, head, what }) => (
          <section key={name} className={clsx('z-day', ours && 'z-day--ours')}>
            <b className="z-day__name">{name}</b>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path className="z-day__pays" d={area(pays, pays !== NEED)} />
              <path className="z-day__uses" d={area(NEED, false)} />
            </svg>
            <div><b>{head}</b><p>{what}</p></div>
          </section>
        ))}
      </div>
      <p className="z-keys"><span><i className="z-keys__uses" />What your app uses</span><span><i className="z-keys__pays" />What you pay for</span><span>One day, drawn to explain, not measured</span></p>
    </>
  );
}

/** What the same app costs for 30 days: its plain database, and one that survives a failed server. */
const COSTS: Cost[] = [
  { name: 'Zerops', cost: 16, more: 43, note: '$32 on dedicated cores. The second price includes the core for production.', ours: true },
  { name: 'Railway', cost: 54, more: 104, note: 'If the app uses all of its memory. The second price is at least that.' },
  { name: 'Fly.io', more: 93, note: 'Its database always has a second server.' },
  { name: 'Render', cost: 110, more: 156, note: 'Servers have 2 GB, there is no size with 1 GB.' },
  { name: 'Heroku', cost: 150, more: 300, note: 'The database has 4 GB, its smallest server of its own.' },
];

export function Cloudprice() {
  return (
    <>
      <Bars rows={COSTS} />
      <p className="z-keys"><span><i className="z-keys__one" />With one database server</span><span><i className="z-keys__two" />With a database that survives a failed server</span></p>
    </>
  );
}

/** The two questions that sort the tools which put an agent to work: whose agent it is, and where the app lives. */
const SORTS = [
  { agent: 'Your own agent', cells: [
    { names: ['T3 Code', 'Orca', 'Conductor'], what: 'The work ends in a pull request. The databases and the host are up to you.' },
    { names: ['Mate', 'Northflank', 'Railway'], what: 'Your agent works next to the databases, on the platform that runs the live app.' },
  ] },
  { agent: 'Their agent', cells: [
    { names: ['Devin'], what: 'You hand over a task and get a pull request back.' },
    { names: ['Replit', 'Lovable'], what: 'The agent, the database and the hosting come in one subscription.' },
  ] },
];
const PLACES = ['Your app lives somewhere else', 'Your app lives there too'];

export function Matesort() {
  return (
    <div className="z-sort">
      {PLACES.map((place) => <b key={place} className="z-sort__place">{place}</b>)}
      {SORTS.map(({ agent, cells }) => (
        <React.Fragment key={agent}>
          <b className="z-sort__agent">{agent}</b>
          {cells.map(({ names, what }, at) => (
            <div key={names[0]} className={clsx('z-sort__cell', names[0] === 'Mate' && 'z-sort__cell--ours')}>
              <span className="z-sort__where">{PLACES[at]}</span>
              <p className="z-sort__names">{names.map((name) => <b key={name}>{name}</b>)}</p>
              <p>{what}</p>
            </div>
          ))}
        </React.Fragment>
      ))}
    </div>
  );
}

/**
 * What a change goes through in each product, from the agent to the release, step by step down the page.
 * 2: the product has it. 1: only a part of it, or only after you set it up. 0: it isn't part of it, or its pages don't say.
 */
const WAY = [
  'Your own agent does the work',
  'The app is built on the cloud it goes live on',
  'You can open it and try it',
  'It runs with the services the app needs',
  'It is built with the code your team merged',
  'Everything merged runs together',
  'A person releases it, and the agent can’t',
];
const WAYS: { name: string; what: string; ours?: boolean; steps: [0 | 1 | 2, string][] }[] = [
  { name: 'Mate', what: 'Your agents, on the cloud your app goes live on', ours: true, steps: [[2, 'Claude Code, Codex and others'], [2, 'Zerops'], [2, 'Draft'], [2, 'Databases, cache, queues, files'], [2, 'Preview'], [2, 'Merged app, or a Stage'], [2, 'Numbered release']] },
  { name: 'T3 Code', what: 'An app for your agents, on your computer', steps: [[2, 'Claude Code, Codex and others'], [0, 'On your computer'], [2, 'Built-in browser'], [1, 'If you set them up'], [0, 'Outside T3 Code'], [0, 'Outside T3 Code'], [0, 'Outside T3 Code']] },
  { name: 'Northflank', what: 'A cloud platform that also runs agents', steps: [[2, 'Each in a terminal'], [2, 'Northflank'], [2, 'Public link'], [1, 'Once you define them'], [0, 'Its pages don’t say'], [1, 'Staging you set up'], [1, 'If you add an approval']] },
  { name: 'Replit', what: 'An app builder with its own agent', steps: [[0, 'Replit’s own agent'], [2, 'Replit'], [2, 'Live preview'], [1, 'PostgreSQL and files'], [1, 'After you apply it'], [2, 'Main version'], [2, 'You press Publish']] },
];
const MARKS = ['Not part of it, or its pages don’t say', 'Only a part, or after you set it up', 'It’s there'];

export function Mateway() {
  return (
    <>
      <div className="z-way">
        <div className="z-way__head" aria-hidden="true">{WAY.map((step) => <b key={step}>{step}</b>)}</div>
        {WAYS.map(({ name, what, ours, steps }) => (
          <section key={name} className={clsx('z-way__col', ours && 'z-way__col--ours')}>
            <div className="z-way__name"><b>{name}</b><p>{what}</p></div>
            <ul>
              {steps.map(([mark, says], at) => (
                <li key={WAY[at]} className={`z-way__step z-way__step--${mark}`}>
                  <i role="img" aria-label={MARKS[mark]} />
                  <b>{WAY[at]}</b>
                  <p>{says}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="z-keys z-way__keys">{[2, 1, 0].map((mark) => <span key={mark} className={`z-way__step--${mark}`}><i />{MARKS[mark]}</span>)}</p>
    </>
  );
}
