import React, { useState } from 'react';
import {
  ArrowPath,
  Calendar,
  CheckCircleSolid,
  CircleStack,
  Envelope,
  ExclamationCircle,
  GlobeEurope,
} from '@medusajs/icons';
import NightScene from './NightScene';
import { Face, StopGlyph } from './parts';
import { CHANGE_LIFE, MATES, TWO_ANSWERS } from './fixture.cjs';
import s from './gates.module.css';

const { mate, visitors } = TWO_ANSWERS;

// The inputs are two independent changes on the team page, or two
// pieces of one change on the crew page. Each produces a single result.
const testResults = [
  [],
  ['The form confirms the booking.', 'Saved one booking for Alex.'],
  [
    'The form says “Already booked.”',
    'Found the same email. Still one booking.',
  ],
];

function Contributions({
  attempts,
  joined = true,
}: {
  attempts?: number;
  joined?: boolean;
}) {
  const people =
    attempts !== undefined ? CHANGE_LIFE.crew[1] : CHANGE_LIFE.team[0];
  return (
    <div className={s.contributions}>
      {people.map(({ title, detail, mate: name }, i) => (
        <div className={s.person} key={title}>
          {attempts !== undefined ? (
            i === 0 ? (
              <Envelope />
            ) : (
              <CircleStack />
            )
          ) : (
            <Face {...MATES[name]} size={23} />
          )}
          <div>
            <strong>{title}</strong>
            {testResults[attempts ?? 0][i] ?? detail}
          </div>
        </div>
      ))}
      {joined && (
        <svg viewBox="0 0 42 100" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M1 1 C25 1 11 50 36 50 M1 99 C25 99 11 50 36 50 M31 45 l5 5 -5 5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      )}
    </div>
  );
}

function Team() {
  const [live, setLive] = useState(false);
  return (
    <>
      <div className={s.heading}>
        <strong>Night Walk</strong>
        <span className={s.state}>
          <StopGlyph stop={live ? 3 : 2} />
          {live ? 'Live · v0.1.1' : '2 changes merged'}
        </span>
      </div>
      <div className={s.split}>
        <div>
          <strong>On main</strong>
          <Contributions joined={live} />
        </div>
        <div className={s.destination} key={String(live)}>
          <div className={s.label}>
            <GlobeEurope />
            Production · {live ? 'v0.1.1' : visitors.tag}
          </div>
          <div className={s.frame}>
            <NightScene
              gate={live ? mate.shows : visitors.shows}
              showMap={live}
            />
          </div>
        </div>
      </div>
      <div className={s.decision}>
        <div role="status" aria-atomic="true">
          <strong>
            {live
              ? 'Both changes went live together.'
              : 'One release will publish both changes.'}
          </strong>
          {live
            ? 'Walkers see the new meeting point and the map.'
            : 'Walkers still see East gate without a map.'}
        </div>
        <button type="button" onClick={() => setLive(!live)}>
          {live ? (
            <>
              <ArrowPath />
              Start again
            </>
          ) : (
            'Release v0.1.1'
          )}
        </button>
      </div>
    </>
  );
}

function Crew() {
  const [attempts, setAttempts] = useState(0);
  return (
    <>
      <div className={s.heading}>
        <Face size={22} />
        <strong>Fen’s crew</strong>
        <span className={s.state}>One booking task</span>
      </div>
      <div className={s.split}>
        <div>
          <strong>
            {attempts
              ? 'Two pieces working together'
              : 'The lead assigns two pieces'}
          </strong>
          <Contributions attempts={attempts} />
        </div>
        <div className={s.destination}>
          <div className={s.label}>
            <StopGlyph stop={0} />
            One combined Draft
          </div>
          <div className={s.booking}>
            <strong>Night Walk</strong>
            <span>alex@example.com</span>
            <button
              type="button"
              onClick={() => setAttempts(Math.min(attempts + 1, 2))}
            >
              Reserve a spot
            </button>
            <div role="status" aria-atomic="true">
              {attempts > 0 && (
                <span>
                  {attempts === 1 ? 'Spot reserved.' : 'Already booked.'}{' '}
                </span>
              )}
              {attempts ? 11 : 12} spots left
            </div>
          </div>
        </div>
      </div>
      <div className={s.foot}>
        <strong>Try the same email twice.</strong> The form should explain what
        happened. The API should save one booking.
      </div>
    </>
  );
}

function Automation() {
  const [, , [success, failure]] = CHANGE_LIFE.automation;
  return (
    <>
      <div className={s.heading}>
        <Calendar width={20} height={20} viewBox="0 0 20 20" />
        <strong>Task sources</strong>
        <span className={s.state}>Schedule</span>
      </div>
      <div className={s.schedule}>
        <div>
          <strong>Repeats</strong>Every week
        </div>
        <div>
          <strong>On</strong>Monday
        </div>
        <div>
          <strong>At</strong>09:00
        </div>
        <div>
          <strong>Time zone</strong>Europe/Prague
        </div>
      </div>
      <div className={s.brief}>
        <strong>Check the Night Walk meeting point</strong>
        Each Monday, the schedule posts a task unless the previous one is still active. An available automated Mate
        opens the public site, tries the button and reports back.
      </div>
      <div className={s.reports}>
        <strong>Example reports in Description</strong>
        <div className={s.person}>
          <CheckCircleSolid className={s.good} />
          <div>
            <strong>“The button shows West gate.”</strong>
            {success.detail}
          </div>
        </div>
        <div className={s.person}>
          <ExclamationCircle className={s.warning} />
          <div>
            <strong>“I clicked the button. No location appeared.”</strong>
            {failure.detail}
          </div>
        </div>
      </div>
    </>
  );
}

function MainMoves() {
  const [updated, setUpdated] = useState(false);
  const [once, follow] = CHANGE_LIFE['main-moves'][2];
  return (
    <>
      <div className={s.heading}>
        <Face {...MATES.rook} size={22} />
        <strong>Dana merges #9</strong>
        <span className={s.state}>Preview #8</span>
      </div>
      <div className={s.policy}>
        {[once, follow].map(({ title }, i) => {
          const map = i === 1 || updated;
          return (
            <div key={title} className={s.option}>
              <strong>{title}</strong>
              <span className={s.note}>
                {i === 0
                  ? updated
                    ? 'Manual rebuild'
                    : 'Original build'
                  : 'Automatic rebuild'}
              </span>
              <div className={s.frame} key={String(map)}>
                <NightScene gate={mate.shows} showMap={map} />
              </div>
              <span>{map ? '#8 with the map' : '#8 alone'}</span>
            </div>
          );
        })}
      </div>
      <div className={s.decision}>
        <div role="status" aria-atomic="true">
          <strong>
            {updated
              ? 'Both builds include the map.'
              : 'Only one Preview has Dana’s map.'}
          </strong>
          {updated
            ? 'Check that both maps point to West gate before you merge.'
            : 'Build once keeps the original Preview. Choose Update Preview to include #9.'}
        </div>
        <button type="button" onClick={() => setUpdated(!updated)}>
          {updated ? (
            <>
              <ArrowPath />
              Start again
            </>
          ) : (
            'Update Preview'
          )}
        </button>
      </div>
    </>
  );
}

const views = {
  team: Team,
  crew: Crew,
  automation: Automation,
  'main-moves': MainMoves,
};

export default function ChangeLife({
  variant,
}: {
  variant: keyof typeof views;
}) {
  const View = views[variant];
  return (
    <div className={s.sheet} data-diagram={variant}>
      <View />
    </div>
  );
}
