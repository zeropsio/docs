import React, { useState } from 'react';
import { RocketLaunch } from '@medusajs/icons';
import Link from '@docusaurus/Link';
import { Face, Icon } from './parts';
import { CHANGES, MATE, TASKS, WORDS } from './fixture.cjs';
import WorkCard from './WorkCard';
import s from './delivery.module.css';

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

// Fixed-size labels over a flexible line keep the branch readable on a phone.
function TaskWay({ active }: { active: number | null }) {
  const [, drafts, prs, merged, live] = TASKS.way;
  const activeGroup = TASKS.groups.findIndex(({ rows }: TaskGroup) =>
    rows.some(({ number }) => number === active)
  );
  return (
    <div className={s.way}>
      <svg
        className={s.route}
        aria-hidden="true"
        viewBox="0 0 380 120"
        preserveAspectRatio="none"
      >
        <path d="M33 78H349 M190 41H212 Q227 41 235 59 Q243 78 267 78" />
        <path d="M78 78V60Q78 41 98 41H190" strokeDasharray="4 4" />
      </svg>
      <span className={s.agent}>
        <Face size={19} />
        {MATE}
      </span>
      <span className={s.branch}>
        <Branch />
        {active && '#' + active}
      </span>
      <span className={s.draft} data-lit={activeGroup === 0}>
        {drafts.name}
        <b>{drafts.count}</b>
      </span>
      <span className={s.pr} data-lit={activeGroup === 1}>
        {prs.name}
        <b>{prs.count}</b>
      </span>
      <span className={s.main}>
        <b>
          <Branch />
          main
        </b>
        {merged.name}
      </span>
      <span className={s.live}>
        <b>
          <RocketLaunch />
        </b>
        {live.name}
      </span>
    </div>
  );
}

type TaskGroup = {
  name: string;
  rows: { number: number; press?: string; note?: string }[];
};

export default function TasksPanel() {
  const [open, setOpen] = useState(true);
  const [pointed, setPointed] = useState<number | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  return (
    <div className={s.demo}>
      <div className={s.practice}>
        Demo · Open a change
        <button
          type="button"
          className={s.tasksButton}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <Icon name="board" />
          {WORDS.tasks(MATE)}{' '}
          <span className={s.tag}>
            {TASKS.way[1].count + TASKS.way[2].count}
          </span>
        </button>
      </div>
      {open && (
        <div className={s.sheet} role="group" aria-label={TASKS.title}>
          <div className={s.taskHead}>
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
          <TaskWay active={pointed ?? selected} />
          {TASKS.groups.map(({ name, rows }: TaskGroup) => (
            <div className={s.tasks} key={name}>
              <b>{name}</b>
              {rows.map(({ number, note, press }) => {
                const expanded = number === selected;
                return (
                  <React.Fragment key={number}>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => setSelected(expanded ? null : number)}
                      onPointerEnter={() => setPointed(number)}
                      onPointerLeave={() => setPointed(null)}
                      onFocus={() => setPointed(number)}
                      onBlur={() => setPointed(null)}
                    >
                      <span className={s.tag}>#{number}</span>
                      <span>{CHANGES[number].title}</span>
                      <span className={s.muted}>{note ?? press}</span>
                      <Icon name="right" size={15} />
                    </button>
                    {expanded && (
                      <WorkCard
                        number={number}
                        state={
                          note
                            ? 'waits'
                            : press === 'Accept'
                              ? 'draft'
                              : 'review-passed'
                        }
                      />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
