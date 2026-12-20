import React, { useId } from 'react';
import { ArrowPath, GlobeEurope } from '@medusajs/icons';
import { Face } from './parts';
import s from './boundary.module.css';

/** A service, drawn as the same stack that appears inside the project in the tour. */
export function Service({ storage = false }: { storage?: boolean }) {
  const gradient = useId();
  return (
    <svg viewBox="0 0 100 92" className={s.stack} aria-hidden="true">
      <defs>
        <linearGradient id={gradient} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#527999" />
          <stop offset="1" stopColor="#142c4a" />
        </linearGradient>
      </defs>
      {[22, 11, 0].map((dy) => (
        <g key={dy} transform={`translate(0 ${dy})`}>
          <path
            fill="#233f5c"
            d="M4 40v5q0 3 4 5l36 16q6 3 12 0l36-16q4-2 4-5v-5Z"
          />
          <path
            d="M45 20q5-2 10 0l37 16q8 4 0 8L55 60q-5 2-10 0L8 44q-8-4 0-8Z"
            stroke={dy ? '#688da7' : 'currentColor'}
            fill={`url(#${gradient})`}
          />
          <path
            d="M16 50l10 4.5"
            stroke="currentColor"
            strokeDasharray=".2 4.9"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      ))}
      <rect
        x="31"
        y="3"
        width="38"
        height="38"
        rx="11"
        fill="#162e4a"
        stroke="currentColor"
      />
      <g stroke="currentColor" strokeWidth="2" fill="none">
        {storage ? (
          <>
            <ellipse cx="50" cy="15" rx="10" ry="4" />
            <path d="M40 15v14a10 4 0 0 0 20 0V15M40 22a10 4 0 0 0 20 0" />
          </>
        ) : (
          <>
            <circle cx="50" cy="22" r="11" />
            <ellipse cx="50" cy="22" rx="5" ry="11" />
            <path d="M39 22h22" />
          </>
        )}
      </g>
    </svg>
  );
}

export function Environment({
  live = false,
  children,
}: {
  live?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={s.project} data-live={live}>
      <strong className={s.projectTitle}>
        {live ? (
          <GlobeEurope viewBox="0 0 20 20" aria-hidden="true" />
        ) : (
          <Face />
        )}
        {live ? 'Production' : 'Development'}
      </strong>
      {children}
    </div>
  );
}

export function Site({
  title,
  booked,
  changed = false,
}: {
  title: string;
  booked: boolean;
  changed?: boolean;
}) {
  return (
    <div className={s.site}>
      <Service />
      <span>{title}</span>
      <strong data-change={changed}>
        {changed && <span className={s.before}>12 → </span>}
        {booked ? 11 : 12} spots left
      </strong>
    </div>
  );
}

/** A local exercise in the guide, visually separate from Mate's own controls. */
export default function ProjectDiagram({
  shared = false,
  children,
  action,
  update,
  message,
}: {
  shared?: boolean;
  children: React.ReactNode;
  action?: string;
  update: () => void;
  message: string;
}) {
  return (
    <div className={s.demo} data-diagram={shared ? 'shared' : 'separate'}>
      <div className={s.projects} data-shared={shared}>
        {children}
      </div>
      <div className={s.experiment}>
        <button type="button" onClick={update}>
          {!action && <ArrowPath aria-hidden="true" />}
          {action || 'Reset demo'}
        </button>
        <div role="status">{message}</div>
      </div>
    </div>
  );
}
