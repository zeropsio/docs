import React from 'react';
import s from './cues.module.css';

/** The same page as the animation. In comparisons, show the result of the click. */
export default function NightScene({
  gate,
  showMap = false,
  children,
}: {
  gate: string;
  showMap?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div className={s.night} data-compare={!children}>
      <span className={s.title}>Night Walk</span>
      {children}
      <span
        className={s.gate}
        data-map={showMap}
        role={children ? 'status' : undefined}
      >
        {gate}
      </span>
      {showMap && gate && (
        <svg
          className={s.route}
          aria-hidden="true"
          viewBox="0 0 540 130"
          fill="currentColor"
        >
          <path
            d="M112 100C192 90 147 54 245 67S331 87 365 66Q392 49 421 58"
            stroke="currentColor"
            strokeWidth="5"
            strokeDasharray="6 10"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="421" cy="58" r="6" />
          <g transform="translate(112 100)">
            <path d="M0 0C-8 -11 -21 -24 -21 -39A21 21 0 1 1 21 -39C21 -24 8 -11 0 0Z" />
            <circle cy="-38" r="8" fill="#1a2450" />
          </g>
        </svg>
      )}
    </div>
  );
}
