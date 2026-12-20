import React, { useState } from 'react';
import { ArrowPath, RocketLaunch } from '@medusajs/icons';
import Link from '@docusaurus/Link';
import { Face, Icon, StopGlyph } from './parts';
import { CHANGES, MATE, TASKS, WORDS } from './fixture.cjs';
import way from './delivery.module.css';
import s from './workflows.module.css';

function Branch() {
  return (
    <svg
      aria-hidden="true"
      width="13"
      height="13"
      viewBox="0 0 16 16"
      stroke="currentColor"
      fill="none"
      strokeWidth="1.5"
    >
      <path d="M4 2v10 M4 11C4 6 12 10 12 4" />
      <circle cx="4" cy="13" r="2" />
      <circle cx="12" cy="3" r="2" />
    </svg>
  );
}

type Action = { number: number; to: 'review' | 'main' };

// Mate's app bar counts open work on this Mate, including changes waiting on another.
function TaskWay({
  active,
  drafts,
  prs,
  last,
}: {
  active: number | null;
  drafts: number[];
  prs: number[];
  last: Action | null;
}) {
  const [, draft, pr, merged, live] = TASKS.way;
  return (
    <div className={way.way}>
      <svg
        className={way.route}
        aria-hidden="true"
        viewBox="0 0 380 120"
        preserveAspectRatio="none"
      >
        <path d="M33 78H349 M190 41H212 Q227 41 235 59 Q243 78 267 78H281" />
        <path d="M87 78V60Q87 41 107 41H190" strokeDasharray="4 4" />
        {last && (
          <path
            className={s.flight}
            key={last.number + last.to}
            pathLength="1"
            d={
              last.to === 'review'
                ? 'M118 41H190'
                : 'M190 41H212Q227 41 235 59Q243 78 267 78H281'
            }
          />
        )}
      </svg>
      <span className={way.agent}>
        <Face size={19} />
        {MATE}
      </span>
      <span className={way.branch}>
        <Branch />
        {active && '#' + active}
      </span>
      <span className={way.draft} data-lit={active && drafts.includes(active)}>
        {draft.name}
        <b>{drafts.length}</b>
      </span>
      <span className={way.pr} data-lit={active && prs.includes(active)}>
        {pr.name}
        <b>{prs.length}</b>
      </span>
      <span className={way.main}>
        <b>
          <Branch />
          main
        </b>
        {merged.name}
      </span>
      <span className={way.live}>
        <b>
          <RocketLaunch />
        </b>
        {live.name}
      </span>
    </div>
  );
}

function explanation(number: number, draft: boolean, waiting: boolean) {
  if (draft) {
    return 'The gallery is still a Draft. Accept starts a Preview build for review.';
  }
  if (waiting) {
    return 'The directions use the new meeting point in #8. Merge #8 first.';
  }
  if (number === 10) {
    return 'West gate is on main. The directions passed their check and can now merge.';
  }
  if (number === 8) {
    return 'The meeting point moves to West gate. Merging this change lets you review the directions on top of it.';
  }
  return 'The gallery passed its build. Test the Preview before merging.';
}

const numbers = TASKS.groups.map(({ rows }) =>
  rows.map(({ number }) => number)
);

export default function TasksPanel() {
  const [open, setOpen] = useState(true);
  const [pointed, setPointed] = useState<number | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [drafts, setDrafts] = useState(numbers[0]);
  const [prs, setPrs] = useState(numbers[1]);
  const [last, setLast] = useState<Action | null>(null);
  const count = drafts.length + prs.length;

  // This rehearsal follows successful builds and a manual release on Zerops.
  function move(number: number, draft: boolean) {
    if (draft) {
      setDrafts(drafts.filter((id) => id !== number));
      setPrs([...prs, number]);
    } else {
      setPrs(prs.filter((id) => id !== number));
    }
    setLast({ number, to: draft ? 'review' : 'main' });
    setPointed(null);
    setSelected(null);
  }

  function reset() {
    setOpen(true);
    setDrafts(numbers[0]);
    setPrs(numbers[1]);
    setPointed(null);
    setSelected(null);
    setLast(null);
  }

  return (
    <div data-diagram="tasks" className={s.panel}>
      <div className={s.topBar}>
        <button
          type="button"
          className={s.secondary}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <Icon name="board" />
          {WORDS.tasks(MATE)}
          {count > 0 && <span className={s.count}>{count}</span>}
        </button>
        {last && (
          <button type="button" className={s.reset} onClick={reset}>
            <ArrowPath aria-hidden="true" />
            Reset
          </button>
        )}
      </div>
      {open && (
        <div className={s.tasks} role="group" aria-label={TASKS.title}>
          <div className={way.taskHead}>
            <b>{TASKS.title}</b>
            <Link to="/mate/automated-mates" title="Read the Task Board guide">
              <Icon name="board" size={14} />
              {WORDS.taskBoard}
              <Icon name="open" size={12} />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close tasks"
            >
              <Icon name="close" />
            </button>
          </div>
          <TaskWay
            active={pointed ?? selected}
            drafts={drafts}
            prs={prs}
            last={last}
          />
          {[drafts, prs].map(
            (rows, i) =>
              rows.length > 0 && (
                <div className={s.group} key={i}>
                  <b>{TASKS.groups[i].name}</b>
                  {rows.map((number) => {
                    const { title, builtOn } = CHANGES[number];
                    const waiting = Boolean(builtOn && prs.includes(builtOn));
                    const expanded = number === selected;
                    const action = i === 0 ? 'Accept' : 'Merge';
                    return (
                      <div
                        className={s.row}
                        key={number}
                        onPointerEnter={() => setPointed(number)}
                        onPointerLeave={() => setPointed(null)}
                        onFocus={() => setPointed(number)}
                        onBlur={() => setPointed(null)}
                      >
                        <button
                          className={s.name}
                          type="button"
                          aria-expanded={expanded}
                          onClick={() => setSelected(expanded ? null : number)}
                        >
                          <span className={s.ref} data-review={i === 1}>
                            <StopGlyph stop={i} size={15} />#{number}
                          </span>
                          <span>{title}</span>
                          <Icon name="right" size={14} />
                        </button>
                        {waiting ? (
                          <span className={s.wait}>Waits for #{builtOn}</span>
                        ) : (
                          <button
                            type="button"
                            className={s.secondary}
                            aria-label={action + ' #' + number + ' ' + title}
                            onClick={() => move(number, i === 0)}
                          >
                            {action}
                          </button>
                        )}
                        {expanded && (
                          <div className={s.why}>
                            {explanation(number, i === 0, waiting)}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )
          )}
          {!count && <b>Nothing to review</b>}
        </div>
      )}
      <div role="status">
        {last && (
          <div className={s.result} key={last.number + last.to}>
            <StopGlyph stop={last.to === 'main' ? 2 : 1} />
            <span>
              <strong>
                #{last.number} {CHANGES[last.number].title}{' '}
                {last.to === 'main'
                  ? 'merged into main.'
                  : 'passed its Preview build.'}
              </strong>
              <span className={s.detail}>
                {last.number === 8
                  ? '#10 can now merge. Visitors still see East gate.'
                  : last.to === 'main'
                    ? 'Visitors will see it after a release.'
                    : 'Review the gallery before merging.'}
              </span>
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
