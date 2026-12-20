import React, { useEffect, useId, useState } from 'react';
import { Check } from '@medusajs/icons';
import { Chevron, Face, Icon } from './parts';
import { CHANGES, MATES, PROJECT, RELEASE, ROLLBACK } from './fixture.cjs';
import s from './delivery.module.css';

const next = RELEASE.next;
const previous = ROLLBACK.to;
const steps = [
  ['Build', 'Building', 'Built'],
  ['Deploy', 'Deploying', 'Deployed'],
  ['Check it runs', 'Checking it runs', 'Runs'],
  ['Live in production', 'Live in production', 'Live in production'],
];
const firstSteps = [
  ['Set up Production', 'Setting up Production', 'Production set up'],
  ...steps.slice(0, 3),
  ['Live at its own address', 'Live', 'Live'],
];

// Only the user starts playback. The last check and the Live marker finish together.
export function useRollout(first = false) {
  const [at, setAt] = useState(-1);
  const items = first ? firstSteps : steps;
  const live = at === items.length - 1;
  useEffect(() => {
    if (at < 0 || live) {
      return;
    }
    const id = window.setTimeout(() => setAt(at + 1), 900);
    return () => window.clearTimeout(id);
  }, [at, live]);
  return {
    items,
    at,
    live,
    started: at >= 0,
    start: () => setAt(0),
    reset: () => setAt(-1),
  };
}

export function Practice({ reset }: { reset: () => void }) {
  return (
    <div className={s.practice}>
      Demo · No changes to your project
      <button type="button" onClick={reset}>
        Reset demo
      </button>
    </div>
  );
}

export function ProductionTarget() {
  return (
    <div className={s.target}>
      Production <span className={s.tag}>{PROJECT.service}</span>
    </div>
  );
}

export function Timeline({
  rollout: { items, at, live, started },
  from,
  to,
  rollback,
}: {
  rollout: ReturnType<typeof useRollout>;
  from?: string;
  to?: string;
  rollback?: boolean;
}) {
  return (
    <div className={s.steps} role="status">
      {started && from && (
        <div className={s.step} data-state="done">
          <span className={s.point}>
            <Check viewBox="0 0 20 20" />
          </span>
          {rollback ? 'Roll back started' : 'Release started'}{' '}
          <span className={s.muted}>You</span>
        </div>
      )}
      {items.map(([future, running, done], index) => {
        const complete = live || index < at;
        const current = !live && index === at;
        return (
          <div
            className={s.step}
            data-state={complete ? 'done' : current ? 'current' : 'ahead'}
            key={future}
          >
            <span className={s.point} aria-hidden="true">
              {complete && <Check viewBox="0 0 20 20" />}
            </span>
            {complete ? done : current ? running : future}
            {future === 'Set up Production' && (
              <span className={s.services}>
                <span className={s.tag}>db</span>
                <span className={s.tag}>web</span>
              </span>
            )}
            {future === 'Deploy' && started && from && (
              <span className={s.replace}>
                {from} → {to}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

function Fold({
  heading,
  count,
  children,
  initiallyOpen = false,
}: {
  heading: string;
  count: number;
  children: React.ReactNode;
  initiallyOpen?: boolean;
}) {
  const [expanded, setExpanded] = useState(initiallyOpen);
  return (
    <div className={s.changes}>
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}
      >
        <Chevron /> {heading} <span className={s.tag}>{count}</span>
      </button>
      {expanded && children}
    </div>
  );
}

export function Changes({
  heading,
  changes,
}: {
  heading: string;
  changes: { number: number; mate: string }[];
}) {
  return (
    <Fold heading={heading} count={changes.length} initiallyOpen>
      {changes.map(({ number, mate }) => (
        <div className={s.change} key={number}>
          <span className={s.tag}>#{number}</span>
          <Face size={15} shape={MATES[mate].shape} tint={MATES[mate].tint} />
          <span className={s.muted}>{MATES[mate].name}</span>
          <b>{CHANGES[number].title}</b>
        </div>
      ))}
    </Fold>
  );
}

function Slide({
  label,
  confirm,
  disabled,
}: {
  label: string;
  confirm: () => void;
  disabled: boolean;
}) {
  const [value, setValue] = useState(0);
  return (
    <div className={s.slide}>
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        disabled={disabled}
        aria-label={label + ' in the demo'}
        aria-valuetext={value + '% · Slide to the end or press End'}
        onChange={(event) => {
          const position = event.target.valueAsNumber;
          if (position >= 98) {
            confirm();
          } else {
            setValue(position);
          }
        }}
        onPointerUp={() => setValue(0)}
        onPointerCancel={() => setValue(0)}
        onBlur={() => setValue(0)}
      />
      <span className={s.track} aria-hidden="true">
        <span className={s.handle} style={{ left: value + '%' }}>
          <Icon name="slide" size={18} />
        </span>
      </span>
      <span>{label}</span>
      <span className={s.dots} />
      <Icon name="globe" />
    </div>
  );
}

// This independent example starts with v0.1.0 in Production.
function versionError(version: string) {
  if (!version) {
    return 'Enter a version.';
  }
  if (!/^(?:0|[1-9]\d*)(?:\.(?:0|[1-9]\d*)){2}$/.test(version)) {
    return 'Use major.minor.patch, for example 1.0.0.';
  }
  if (version.localeCompare(previous.slice(1), 'en', { numeric: true }) <= 0) {
    return 'Choose a version newer than ' + previous + '.';
  }
  return '';
}

export default function ReleaseSheet({
  rollback = false,
}: {
  rollback?: boolean;
}) {
  const rollout = useRollout();
  const [input, setInput] = useState<string>(next.tag.slice(1));
  const [editing, setEditing] = useState(false);
  const hint = useId();
  const version = input.trim().replace(/^v/, '');
  const error = versionError(version);
  const from = rollback ? next.tag : previous;
  const to = rollback ? previous : error ? next.tag : 'v' + version;
  const verb = rollback
    ? rollout.live
      ? 'Rolled back to'
      : 'Roll back to'
    : 'Release';
  const heading = rollback
    ? rollout.live
      ? 'Left production'
      : ROLLBACK.leaves
    : rollout.live
      ? 'What went out'
      : 'What goes out';
  function reset() {
    setEditing(false);
    setInput(next.tag.slice(1));
    rollout.reset();
  }

  return (
    <div className={s.demo}>
      <Practice reset={reset} />
      <div className={s.sheet} role="group" aria-label={verb + ' ' + to}>
        <div className={s.project}>
          {PROJECT.name}
          <Icon name="right" size={12} />
        </div>
        <div className={s.title}>
          <span className={s.tag}>{from}</span>
          <Icon name="arrow" size={13} />
          <b>
            {verb} <span className={s.version}>{to}</span>
          </b>
        </div>
        {rollback || rollout.live ? (
          <ProductionTarget />
        ) : (
          <div className={s.target}>Stage</div>
        )}
        <Timeline rollout={rollout} from={from} to={to} rollback={rollback} />
        {!rollout.started && (
          <>
            <Slide
              key={to}
              label={
                rollback
                  ? 'slide to roll back to ' + to
                  : 'slide to release ' + to
              }
              confirm={rollout.start}
              disabled={!!error}
            />
            {!rollback &&
              (editing ? (
                <div className={s.field}>
                  <input
                    aria-label="Version"
                    aria-describedby={hint}
                    aria-invalid={!!error}
                    autoComplete="off"
                    spellCheck={false}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                  />
                  <span id={hint}>
                    {error || 'Must be newer than every release.'}
                  </span>
                </div>
              ) : (
                <button
                  type="button"
                  className={s.edit}
                  onClick={() => setEditing(true)}
                >
                  Change version number
                </button>
              ))}
          </>
        )}
        {!rollback && !rollout.started && (
          <div className={s.effect}>{next.effects.join(' ')}</div>
        )}
        {rollout.live && (
          <div className={s.outcome}>
            {rollback
              ? ROLLBACK.savedAs
              : 'Visitors now see West gate and the map.'}
          </div>
        )}
        <Changes heading={heading} changes={next.changes} />
        {rollback && !rollout.started && (
          <Fold heading="Code" count={1}>
            <div className={s.commit}>
              <b>{PROJECT.service}</b> goes back to{' '}
              <span className={s.tag}>ade12f5</span>
            </div>
          </Fold>
        )}
      </div>
    </div>
  );
}
