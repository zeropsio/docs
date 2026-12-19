import React, { useState } from 'react';
import { Face, StopGlyph } from './parts';
import tokens from './tokens.module.css';
import styles from './tour.module.css';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { TOUR, PROJECT, MATES, CHANGES } = require('./fixture.cjs');

/** An illustrated sample app. The trail marker changes sides with the selected version. */
function Walk({ west }: { west: boolean }) {
  return (
    <div className={styles.walk}>
      <svg
        aria-hidden="true"
        className={styles.hills}
        preserveAspectRatio="none"
        viewBox="0 0 320 136"
      >
        <path
          d="M0 39 36 13 61 34 71 30 99 53 131 43 159 56 216 29 241 33 283 4 320 30V136H0Z"
          fill="#666787"
        />
        <path
          d="m0 29 25 6 36 24 31-4 63 18 42-19 19 2 52-31 31 16 21-17v112H0Z"
          fill="#394e71"
        />
        <path
          d="M0 49Q57 54 88 71T175 78Q229 78 320 40V136H0Z"
          fill="#1b3853"
        />
        <path d="M0 74Q68 63 148 96T320 72V136H0Z" fill="#10263e" />
        <path d="M0 94Q54 86 136 109T320 84V136H0Z" fill="#0c1e31" />
        <path
          d="M53 82Q83 81 102 95T154 107T195 100T260 81"
          stroke="#ffdbaa"
          strokeDasharray="3 5"
          strokeLinecap="round"
          strokeWidth="1.5"
          fill="none"
        />
        {[0, 15, 25, 115, 214, 287, 307, 319].map((x, i) => (
          <path
            d="M0 0 -7 18 -4 17 -11 31 -6 30 -14 46 14 46 6 30 11 31 4 17 7 18Z"
            fill="#0c1e31"
            key={x}
            transform={
              'translate(' +
              x +
              ' ' +
              [27, 47, 68, 87, 81, 64, 34, 18][i] +
              ') scale(' +
              [1.7, 1.1, 0.7, 0.5, 0.55, 0.7, 1.45, 1.9][i] +
              ')'
            }
          />
        ))}
      </svg>
      <span className={styles.moon} />
      <span className={styles.appName}>{PROJECT.name}</span>
      <span className={styles.meet}>Meeting point</span>
      <strong className={styles.gate} aria-live="polite">
        {west ? CHANGES[TOUR.number].shows : CHANGES[1].shows}
      </strong>
      <span aria-hidden="true" className={styles.pin} data-west={west} />
    </div>
  );
}

export default function ChangeTour() {
  const [index, setIndex] = useState(0);
  const [publicView, setPublicView] = useState(false);
  const step = TOUR.steps[index];
  const last = index === TOUR.steps.length - 1;
  const pip = MATES.pip;
  const live = step.release;
  const select = (i: number) => {
    setIndex(i);
    setPublicView(i === TOUR.steps.length - 1);
  };

  return (
    <section
      aria-label="Interactive example of a change in Mate"
      className={tokens.kit + ' ' + styles.tour}
    >
      <div className={styles.rail} role="group" aria-label="Jump to a step">
        {TOUR.steps.map(({ label }: { label: string }, i: number) => (
          <button
            type="button"
            aria-current={i === index ? 'step' : undefined}
            key={label}
            onClick={() => select(i)}
          >
            <StopGlyph
              stop={i}
              size={16}
              tone={i === index ? 'own' : i < index ? 'passed' : 'ahead'}
            />
            {label}
          </button>
        ))}
      </div>
      <div className={styles.stage}>
        <div className={styles.story}>
          <div className={styles.top}>
            <Face shape={pip.shape} size={22} tint={pip.tint} />
            <strong>{pip.name}</strong> · {PROJECT.name}{' '}
            <span>#{TOUR.number}</span>
          </div>
          <div className={styles.bubble}>{TOUR.request}</div>
          <div aria-live="polite" aria-atomic="true">
            <div className={styles.note} key={step.label}>
              <strong>{step.heading}</strong>
              {step.message}
            </div>
          </div>
        </div>
        <div className={styles.window}>
          <div
            className={styles.selector}
            role="group"
            aria-label="Compare versions"
          >
            <button
              type="button"
              aria-pressed={!publicView}
              onClick={() => setPublicView(false)}
            >
              {step.copy}
            </button>
            <button
              type="button"
              aria-pressed={publicView}
              onClick={() => setPublicView(true)}
            >
              Production
            </button>
          </div>
          <Walk
            west={!publicView || live.shows === CHANGES[TOUR.number].shows}
          />
          <div className={styles.live} aria-live="polite" aria-atomic="true">
            <span>
              Main branch<strong key={step.main}>{step.main}</strong>
            </span>
            <span>
              Visitors · {live.tag}
              <strong key={live.tag}>{live.shows}</strong>
            </span>
          </div>
        </div>
      </div>
      <div className={styles.foot}>
        <span>{step.effect}</span>
        <button type="button" onClick={() => select(last ? 0 : index + 1)}>
          {step.action}
          <span aria-hidden="true">{last ? '↺' : '→'}</span>
        </button>
      </div>
    </section>
  );
}
