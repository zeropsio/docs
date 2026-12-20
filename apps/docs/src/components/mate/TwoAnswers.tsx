import React, { useState } from 'react';
import { ArrowPath, GlobeEurope, Window } from '@medusajs/icons';
import NightScene from './NightScene';
import { Face, StopGlyph } from './parts';
import { TWO_ANSWERS, STOPS } from './fixture.cjs';
import s from './gates.module.css';

const { change, title, mate, visitors } = TWO_ANSWERS;
const moves = [
  {
    label: 'Accept',
    headline: 'Only Fen’s Draft has the map.',
    detail: 'Accept opens a pull request and builds a Preview with main.',
    branch: 'Separate branch',
  },
  {
    label: 'Merge',
    headline: 'Preview #2 passed its build.',
    detail: 'Check the pin. Merge will add #2 to the shared code.',
    branch: 'Pull request',
  },
  {
    label: 'Simulate release',
    headline: 'The map is on main. Visitors still see East gate.',
    detail: 'Release publishes the shared code to Production.',
    branch: '#2 is on main',
  },
  {
    label: 'Start again',
    headline: 'Visitors now see the West gate map.',
    detail: 'Their usual link now opens v0.1.1.',
    branch: '#2 is live',
  },
];

// A build for review tests a combination without moving the main branch.
// Only Merge joins the lines. A release tags the commit already on main.
function GitGraph({ step }: { step: number }) {
  const merged = step >= 2;
  const review = step === 1;
  return (
    <div className={s.git} data-state={step}>
      <strong>Private Git</strong>
      <svg viewBox="0 0 174 114" aria-hidden="true">
        <text x="1" y="101">
          main
        </text>
        <text x="67" y="20" className={s.branch}>
          #{change}
        </text>
        <g fill="none" strokeWidth="2.5" strokeLinecap="round">
          <path d="M4 78 H166" stroke="var(--m-track)" />
          <path d="M23 78 C51 78 39 36 70 36 H103" stroke="var(--branch)" />
          {merged && (
            <path
              d="M103 36 C133 36 118 78 150 78"
              pathLength="1"
              className={s.join}
              stroke="var(--branch)"
            />
          )}
        </g>
        <circle cx="23" cy="78" r="5" fill="var(--m-muted)" />
        <circle cx="103" cy="36" r="6" fill="var(--branch)" />
        {review && (
          <g className={s.newPoint}>
            <circle cx="103" cy="36" r="11" fill="var(--branch)" />
            <path
              d="m98 36 4 4 6-8"
              stroke="var(--m-card)"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </g>
        )}
        {merged && (
          <circle
            cx="150"
            cy="78"
            r="6"
            fill="var(--m-merged)"
            className={s.newPoint}
          />
        )}
        {step === 3 && (
          <text x="168" y="101" textAnchor="end" className={s.branch}>
            v0.1.1
          </text>
        )}
      </svg>
      <span className={s.note}>{moves[step].branch}</span>
    </div>
  );
}

export default function TwoAnswers() {
  const [step, setStep] = useState(0);
  const merged = step >= 2;
  const live = step === 3;
  const move = moves[step];
  return (
    <div className={s.sheet} data-diagram="release">
      <div className={s.heading}>
        <Face size={22} />
        <strong>
          <span className={s.number}>#{change}</span> {title}
        </strong>
        <span className={s.state}>
          <StopGlyph size={16} stop={step} />
          {STOPS[step]}
        </span>
      </div>
      <div className={s.copies}>
        <div className={s.copy} key={merged ? 'main' : step}>
          <strong>
            <Window />
            {merged
              ? 'Main preview'
              : step === 1
                ? 'Preview #' + change
                : mate.line}
          </strong>
          <div className={s.frame}>
            <NightScene gate={mate.shows} showMap />
          </div>
          <span className={s.note}>
            {merged
              ? 'Shared code'
              : step === 1
                ? '#2 built with main'
                : 'Fen’s edits'}
          </span>
        </div>
        <GitGraph step={step} />
        <div className={s.copy} key={live ? 'released' : 'online'}>
          <strong>
            <GlobeEurope />
            {visitors.line}
          </strong>
          <div className={s.frame}>
            <NightScene
              gate={live ? mate.shows : visitors.shows}
              showMap={live}
            />
          </div>
          <span className={s.note}>
            Public · {live ? 'v0.1.1' : visitors.tag}
          </span>
        </div>
      </div>
      <div className={s.decision}>
        <div role="status" aria-atomic="true">
          <strong>{move.headline}</strong>
          {move.detail}
        </div>
        <button
          type="button"
          onClick={() => setStep((step + 1) % moves.length)}
        >
          {live && <ArrowPath />}
          {move.label}
        </button>
      </div>
    </div>
  );
}
