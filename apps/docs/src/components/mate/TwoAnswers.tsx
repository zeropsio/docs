import React, { useState } from 'react';
import { GlobeEurope, ComputerDesktop } from '@medusajs/icons';
import { CHANGE_LIFE, TWO_ANSWERS, STOPS } from './fixture.cjs';
import s from './gates.module.css';

/** Spatial and textual comparison of one site at two addresses. */
export function GateMap({ west }: { west: boolean }) {
  return (
    <div className={s.route} data-west={west}>
      <svg viewBox="0 0 300 88" aria-hidden="true">
        <path
          d="M8 24 Q53 0 115 18 T236 14 Q297 4 293 48 T220 79 Q176 69 102 81 T8 24"
          fill="#bddcc9"
        />
        <path
          d="M145 -5 Q122 18 153 38 T129 94"
          fill="none"
          stroke="#85bbdc"
          strokeWidth="14"
        />
        <path
          d="M44 56 Q96 11 126 36 T197 52 Q217 36 256 56"
          stroke="white"
          fill="none"
          strokeWidth="10"
        />
        <path
          d="M44 56 Q96 11 126 36 T197 52 Q217 36 256 56"
          stroke="#526d76"
          strokeDasharray="3 5"
          fill="none"
          strokeWidth="2"
        />
        {[
          [72, 66],
          [104, 17],
          [202, 24],
          [227, 67],
          [185, 30],
          [87, 58],
        ].map(([x, y]) => (
          <path
            key={x}
            transform={'translate(' + x + ' ' + y + ')'}
            d="M0 -9 L-6 2 H-3 L-8 9 H8 L3 2 H6Z"
            fill="#428374"
          />
        ))}
        <circle
          cx={west ? 256 : 44}
          cy="56"
          r="5"
          fill="#fff"
          stroke="#78978f"
          strokeWidth="2"
        />
        <g
          transform={'translate(' + (west ? 44 : 256) + ' 56)'}
          fill="currentColor"
        >
          <ellipse rx="12" ry="4" opacity=".35" />
          <path
            d="M0 0C-4 -5 -17 -16 -17 -27A17 17 0 1 1 17 -27C17 -16 4 -5 0 0Z"
            stroke="white"
            strokeWidth="2"
          />
          <circle cy="-27" r="6" fill="white" />
        </g>
      </svg>
    </div>
  );
}

export default function TwoAnswers() {
  const [step, setStep] = useState(0);
  const { mate, visitors } = TWO_ANSWERS;
  const live = step === 3;
  return (
    <div className={s.trial}>
      <div className={s.timeline}>
        {STOPS.map((name, i) => (
          <span
            key={name}
            data-complete={i <= step}
            aria-current={step === i ? 'step' : undefined}
          >
            {name}
          </span>
        ))}
      </div>
      <div className={s.compare}>
        {[mate, visitors].map((version, i) => {
          const west = i === 0 || live;
          return (
            <div className={s.half} key={version.head}>
              <div className={s.reader}>
                {i === 0 ? <ComputerDesktop /> : <GlobeEurope />}
                {version.head}
              </div>
              <span>
                {i === 0
                  ? [mate.line, 'Preview #8', 'Main preview', 'Main preview'][
                      step
                    ]
                  : live
                    ? 'Production · v0.1.1'
                    : 'Production · ' + visitors.tag}
              </span>
              <GateMap west={west} />
              <strong>
                {west ? '← ' + mate.shows : visitors.shows + ' →'}
              </strong>
            </div>
          );
        })}
      </div>
      <div className={s.trialAction}>
        <div role="status">{CHANGE_LIFE.one[step][0].detail}</div>
        <button type="button" onClick={() => setStep((step + 1) % 4)}>
          {['Accept →', 'Merge →', 'Release →', 'Start again'][step]}
        </button>
      </div>
    </div>
  );
}
