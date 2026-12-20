import React, { useEffect, useId, useState } from 'react';
import { Check } from '@medusajs/icons';
import { Chevron, Face, Icon } from './parts';
import { CHANGES, MATES, PROJECT, RELEASE, ROLLBACK } from './fixture.cjs';
import NightScene from './NightScene';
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
  const [at, setAt] = useState<number | 'sliding'>(-1);
  const items = first ? firstSteps : steps;
  const live = at === items.length - 1;
  useEffect(() => {
    if (at === -1 || live) {
      return;
    }
    const id = window.setTimeout(
      () => setAt(at === 'sliding' ? 0 : at + 1),
      850
    );
    return () => window.clearTimeout(id);
  }, [at, live]);
  return {
    items,
    at: at === 'sliding' ? -1 : at,
    live,
    started: at !== 'sliding' && at >= 0,
    playing: at === 'sliding',
    play: () => setAt('sliding'),
    start: () => setAt(0),
    reset: () => setAt(-1),
  };
}

// The guide shows what a visitor can see alongside the controls in Mate.
export function Practice({
  reset,
  title,
  children,
  publicView,
  play,
}: {
  reset: () => void;
  title: string;
  children: React.ReactNode;
  publicView: React.ReactNode;
  play?: () => void;
}) {
  // Remount the folds too, so Reset restores the full exercise.
  const [attempt, setAttempt] = useState(0);
  return (
    <div className={s.demo} data-diagram="release">
      <div className={s.practice}>
        <span>
          Interactive <span className={s.longLabel}>example</span>
        </span>
        {play && (
          <button type="button" onClick={play}>
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M2 1L11 6 2 11Z" />
            </svg>
            Play demo
          </button>
        )}
        <button
          type="button"
          onClick={() => {
            reset();
            setAttempt((value) => value + 1);
          }}
        >
          Reset
        </button>
      </div>
      <div className={s.split}>
        <div className={s.sheet} key={attempt} role="group" aria-label={title}>
          <div className={s.project}>
            {PROJECT.name}
            <Icon name="right" size={12} />
          </div>
          {children}
        </div>
        <div className={s.public} role="status">
          {publicView}
        </div>
      </div>
    </div>
  );
}

export function PublicSite({
  version,
  west = false,
  map = false,
  places = 11,
  children,
}: {
  version?: string;
  west?: boolean;
  map?: boolean;
  places?: number;
  children: React.ReactNode;
}) {
  return (
    <>
      <div className={s.head}>
        What visitors see{version && <span className={s.tag}>{version}</span>}
      </div>
      <div className={s.browser}>
        <div className={s.address}>
          <Icon name="globe" size={14} />
          {PROJECT.address}
        </div>
        <div className={s.scene}>
          <NightScene gate={CHANGES[west ? 8 : 1].shows} showMap={map} />
          <div className={s.places}>{places} of 12 spots left</div>
        </div>
      </div>
      <div className={s.explain}>{children}</div>
    </>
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
      {started && (
        <div className={s.step} data-state="done">
          <span className={s.point}>
            <Check viewBox="0 0 20 20" />
          </span>
          {!from
            ? 'Started'
            : rollback
              ? 'Roll back started'
              : 'Release started'}{' '}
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
            {future === 'Deploy' && started && to && (
              <span className={s.replace}>
                {from && from + ' → '}
                {to}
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
  initiallyOpen = true,
}: {
  heading: string;
  initiallyOpen?: boolean;
  changes: { number: number; mate: string }[];
}) {
  return (
    <Fold
      heading={heading}
      count={changes.length}
      initiallyOpen={initiallyOpen}
    >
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
  playing,
}: {
  label: string;
  confirm: () => void;
  disabled: boolean;
  playing: boolean;
}) {
  const [value, setValue] = useState(0);
  const position = playing ? 100 : value;
  return (
    <div className={s.slide} data-playing={playing}>
      <input
        type="range"
        min={0}
        max={100}
        value={position}
        disabled={disabled || playing}
        aria-label={label + ' in the demo'}
        aria-valuetext={position + '% · Drag the handle or press Enter'}
        onKeyDown={(event) => {
          const moves: Record<string, number> = {
            Enter: 100,
            ' ': 100,
            End: 100,
            Home: 0,
            ArrowRight: value + 25,
            ArrowUp: value + 25,
            PageUp: value + 25,
            ArrowLeft: value - 25,
            ArrowDown: value - 25,
            PageDown: value - 25,
          };
          const move = moves[event.key];
          if (move === undefined) {
            return;
          }
          event.preventDefault();
          if (move >= 100) {
            confirm();
          } else {
            setValue(Math.max(0, move));
          }
        }}
        onChange={(event) => {
          const position = event.target.valueAsNumber;
          if (position === 100) {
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
        <span className={s.handle} style={{ left: position + '%' }}>
          <Icon name="slide" size={18} />
        </span>
      </span>
      <span style={{ opacity: Math.max(0, 1 - position / 55) }}>{label}</span>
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
  const { playing } = rollout;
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

  const hasMap = rollback ? !rollout.live : rollout.live;
  return (
    <Practice
      reset={reset}
      title={verb + ' ' + to}
      play={rollout.started || playing || error ? undefined : rollout.play}
      publicView={
        <PublicSite
          version={rollout.live ? (rollback ? 'v0.1.2' : to) : from}
          west={hasMap}
          map={hasMap}
        >
          {rollout.live ? (
            rollback ? (
              <>
                <b>East gate is back.</b> The map is gone. The original booking
                stays in the database.
              </>
            ) : (
              <>
                <b>Both changes are live.</b> The address and the original
                booking stay the same.
              </>
            )
          ) : rollback ? (
            <>
              <b>West gate and the map are live.</b> Rolling back will remove
              both changes from this site.
            </>
          ) : (
            <>
              <b>The old meeting point is live.</b> The release includes the new
              location in #8 and the map in #9.
            </>
          )}
        </PublicSite>
      }
    >
      <div className={s.title}>
        <span className={s.tag}>{from}</span>
        <Icon name="arrow" size={13} />
        <b>
          {verb} <span className={s.version}>{to}</span>
        </b>
      </div>
      {(rollback || rollout.started) && <ProductionTarget />}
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
            playing={playing}
            confirm={rollout.start}
            disabled={!!error}
          />
          {!rollback &&
            (editing ? (
              <div className={s.field}>
                <input
                  aria-label="Version"
                  disabled={playing}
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
                disabled={playing}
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
      {rollback && rollout.live && (
        <div className={s.outcome}>{ROLLBACK.savedAs}</div>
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
    </Practice>
  );
}
