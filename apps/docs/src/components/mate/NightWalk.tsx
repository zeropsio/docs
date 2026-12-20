import React, { memo, useId } from 'react';
import { MapPin, Check } from '@medusajs/icons';
import { GateMap } from './TwoAnswers';
import { PROJECT } from './fixture.cjs';
import s from './reel.module.css';

// A deterministic illustration for the sample app. The tree line, ridge
// silhouettes and reflections stay in place as the browser changes size.
function noise(i: number) {
  const n = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return n - Math.floor(n);
}
function shoreline(points: number[], seed: number) {
  return (
    Array.from({ length: 161 }, (_, i) => {
      const x = (i / 160) * (points.length - 1);
      const j = Math.floor(x);
      return (
        (i === 0 ? 'M' : 'L') +
        i * 4 +
        ' ' +
        Math.round(
          points[j] +
            ((points[j + 1] ?? points[j]) - points[j]) * (x - j) +
            noise(i + seed) * 4 +
            Math.sin(i * 0.65) * 2
        )
      );
    }).join('') + 'V336H0Z'
  );
}
const ridges = [
  shoreline(
    [
      143, 152, 145, 165, 183, 148, 142, 119, 155, 167, 136, 157, 184, 158, 174,
      113, 97,
    ],
    5
  ),
  shoreline(
    [
      119, 104, 144, 157, 158, 180, 167, 207, 181, 173, 150, 191, 177, 200, 163,
      156, 141,
    ],
    18
  ),
  shoreline(
    [
      155, 176, 168, 195, 210, 204, 217, 225, 230, 224, 208, 216, 191, 182, 155,
      135, 128,
    ],
    37
  ),
];
export const Sky = memo(function Sky() {
  const id = useId().replace(/:/g, '');
  const paint = (name: string) => 'url(#' + id + name + ')';
  return (
    <svg
      className={s.sky}
      viewBox="0 0 640 336"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id + 'sky'} x2="0" y2="1">
          <stop stopColor="#0d193c" />
          <stop offset=".23" stopColor="#33458d" />
          <stop offset=".45" stopColor="#a07dbc" />
          <stop offset=".58" stopColor="#ffa091" />
          <stop offset=".72" stopColor="#ffd483" />
        </linearGradient>
        <linearGradient id={id + 'lake'} x2=".14" y2="1">
          <stop stopColor="#ffba99" />
          <stop offset=".28" stopColor="#af81a7" />
          <stop offset=".8" stopColor="#55589a" />
          <stop offset="1" stopColor="#323773" />
        </linearGradient>
        <radialGradient id={id + 'halo'}>
          <stop stopColor="#ffdeaa" stopOpacity=".84" />
          <stop offset=".36" stopColor="#ffbd89" stopOpacity=".38" />
          <stop offset="1" stopColor="#f483b1" stopOpacity="0" />
        </radialGradient>
        <path
          id={id + 'pine'}
          d="M0 0L-2 12 -1 11 -4 21 -2 20 -6 30 -3 29 -8 42 -5 40 -10 54 -6 52 -12 64 -6 60 -14 77 -9 74 -16 88 -2 85 -1 100 1 100 2 85 16 88 8 74 14 77 6 60 12 64 6 52 10 54 5 40 8 42 3 29 6 30 2 20 4 21 1 11 2 12Z"
        />
      </defs>
      <path fill={paint('sky')} d="M0 0H640V336H0Z" />
      <circle cx="488" cy="111" r="151" fill={paint('halo')} />
      {Array.from({ length: 112 }, (_, i) => (
        <circle
          key={i}
          cx={noise(i) * 640}
          cy={noise(245 + i) * 156}
          r={noise(300 + i) * 1.25 + 0.35}
          opacity={0.28 + noise(500 + i) * 0.72}
          fill="white"
        />
      ))}
      <path
        d="M400 49l2 5 6 2-6 2-2 6-2-6-6-2 6-2zM104 116l1 4 5 1-5 2-1 5-2-5-4-2 4-1zM571 76l1 4 5 1-5 2-1 5-2-5-4-2 4-1z"
        fill="#fff5c9"
      />
      <circle cx="488" cy="111" r="38" fill="#fff6c1" />
      <path
        d="M180 87l92-45"
        stroke="#fff9de"
        strokeWidth="1.5"
        opacity=".58"
      />
      {ridges.map((d, i) => (
        <path key={d} d={d} fill={['#9b668f', '#58487d', '#30386a'][i]} />
      ))}
      <path d="M0 225H640V336H0Z" fill={paint('lake')} />
      {Array.from({ length: 60 }, (_, i) => (
        <rect
          key={i}
          x={338 + noise(i) * 200}
          y={225 + i * 1.7}
          width={noise(57 + i) * 73}
          height={1 + noise(68 + i) * 3}
          rx="2"
          fill="#ffe1a0"
          opacity={0.2 + 0.65 * noise(87 + i)}
        />
      ))}
      {[0, 1].map((side) => (
        <g
          key={side}
          fill="#101d40"
          transform={side ? 'translate(640 0) scale(-1 1)' : 'translate(0 41)'}
        >
          <path d="M0 148Q120 235 270 226L90 248 0 288Z" />
          {Array.from({ length: 70 }, (_, i) => {
            const x = 3.7 * i;
            const scale =
              (0.3 + noise(i + 73 * side)) * Math.pow(1 - i / 70, 2) * 0.62 +
              0.05;
            return (
              <use
                key={i}
                href={'#' + id + 'pine'}
                transform={
                  'translate(' +
                  x +
                  ' ' +
                  (228 - 68 * Math.pow(1 - i / 70, 2) - scale * 94) +
                  ')scale(' +
                  scale +
                  ')'
                }
              />
            );
          })}
        </g>
      ))}
      <g fill="#071729">
        <path d="M0 197L155 269L287 303L424 328L540 305L640 259V336H0Z" />
        {[0, 1].map((side) => (
          <g key={side} transform={side ? 'translate(640 14) scale(-1 1)' : ''}>
            {Array.from({ length: 30 }, (_, i) => {
              const x = i * 7.7;
              const scale =
                (0.27 + noise(50 * side + i)) * Math.pow(1 - i / 30, 2) * 1.82 +
                0.13;
              return (
                <use
                  key={i}
                  href={'#' + id + 'pine'}
                  transform={
                    'translate(' +
                    x +
                    ' ' +
                    (310 - 90 * Math.pow(1 - i / 30, 2) - scale * 92) +
                    ')scale(' +
                    scale +
                    ')'
                  }
                />
              );
            })}
          </g>
        ))}
      </g>
    </svg>
  );
});
export default function NightWalk({
  form,
  west,
  revealed,
  entering,
  booked,
  map = west,
  existing = false,
}: {
  existing?: boolean;
  map?: boolean;
  form: boolean;
  west: boolean;
  revealed: boolean;
  entering: boolean;
  booked: boolean;
}) {
  return (
    <div className={s.site}>
      <div className={s.cover}>
        <Sky />
        <div>{PROJECT.name}</div>
      </div>
      <div className={s.event}>
        {map && <GateMap west={west} />}
        <div className={s.location}>
          {revealed ? (
            <>
              <MapPin />
              {west ? 'West gate' : 'East gate'}
            </>
          ) : (
            <span data-aim="point">Show meeting point</span>
          )}
          {form && <small>{booked || existing ? '11' : '12'} spots left</small>}
        </div>
        {form &&
          (booked ? (
            <div className={s.saved}>
              <Check /> Your spot is reserved
            </div>
          ) : (
            <div className={s.form}>
              <span data-aim="email">
                {entering ? 'alex@example.com' : 'Email address'}
              </span>
              <b data-aim="reserve">Reserve a spot</b>
            </div>
          ))}
      </div>
    </div>
  );
}
