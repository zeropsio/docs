import React from 'react';
import { ArrowPath, ArrowUturnLeft, Check, GlobeEurope } from '@medusajs/icons';
import { MATE, PROJECT } from './fixture.cjs';
import { Face, StopGlyph } from './parts';
import s from './data.module.css';

const sample = 'alex@example.com';

/** Night Walk's booking form and an optional second browser reading the same table. */
export function BookingPreview({
  title = 'Preview',
  booked,
  onBook,
  onReload,
}: {
  title?: string;
  booked: boolean;
  onBook?: () => void;
  onReload?: () => void;
}) {
  return (
    <div className={s.preview}>
      <div className={s.bar}>
        <StopGlyph stop={1} size={14} />
        {title}
        {!onBook && (
          <button
            type="button"
            onClick={onReload}
            disabled={!onReload}
            aria-label={'Reload ' + title}
            className={s.reload}
          >
            <ArrowPath aria-hidden="true" /> Reload
          </button>
        )}
      </div>
      <div className={s.app}>
        <strong className={s.name}>{PROJECT.name}</strong>
        <span className={s.count} role="status" aria-atomic="true">
          <span className={s.sr}>{title} · </span>
          {booked ? (
            <strong>
              <span aria-hidden="true">12 → </span>11 spots left
            </strong>
          ) : (
            '12 spots left'
          )}
        </span>
        {onBook && (
          <div className={s.form}>
            <span>{sample}</span>
            <button type="button" onClick={onBook} disabled={booked}>
              {booked ? (
                <>
                  <Check aria-hidden="true" /> Reserved
                </>
              ) : (
                'Reserve a spot'
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/** The two relevant columns from Fen → Data. */
function Reservations({
  booked,
  message,
}: {
  booked: boolean;
  message: string;
}) {
  return (
    <div className={s.data}>
      <div className={s.bar}>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          aria-hidden="true"
        >
          <ellipse cx="12" cy="5.5" rx="8" ry="3.5" />
          <path d="M4 5.5v13c0 4.7 16 4.7 16 0v-13M4 12c0 4.7 16 4.7 16 0" />
        </svg>
        Data
        <span>PostgreSQL</span>
      </div>
      <div className={s.table}>
        <div className={s.path}>
          db <span>/</span> reservations
        </div>
        <table aria-label="Development reservations">
          <colgroup>
            <col className={s.id} />
            <col />
          </colgroup>
          <thead>
            <tr>
              <th scope="col">id</th>
              <th scope="col">email_key</th>
            </tr>
          </thead>
          <tbody>
            {booked ? (
              <tr className={s.written}>
                <td>1</td>
                <td>{sample}</td>
              </tr>
            ) : (
              <tr>
                <td colSpan={2}>No bookings yet</td>
              </tr>
            )}
          </tbody>
        </table>
        <div className={s.context} role="status" aria-atomic="true">
          {booked && <Check aria-hidden="true" />}
          {message}
        </div>
      </div>
    </div>
  );
}

export default function ProjectDiagram({
  shared = false,
  message,
  booked,
  onReset,
  children,
}: {
  shared?: boolean;
  message: string;
  booked: boolean;
  onReset: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className={s.demo} data-diagram={shared ? 'shared' : 'separate'}>
      <div className={s.development}>
        <div className={s.header}>
          <Face size={21} />
          Development · {MATE}
          <button
            className={s.reset}
            disabled={!booked}
            type="button"
            onClick={onReset}
          >
            <ArrowUturnLeft aria-hidden="true" /> Reset
          </button>
        </div>
        <div className={s.workspace}>
          {children}
          <Reservations booked={booked} message={message} />
        </div>
      </div>
      <div className={s.production} role="status" aria-atomic="true">
        <strong>
          <GlobeEurope aria-hidden="true" /> Production
        </strong>
        <span>
          {shared
            ? 'No bookings · 12 spots left'
            : '1 visitor booking · 11 spots left'}
        </span>
        {booked && <span className={s.unchanged}>Unchanged</span>}
      </div>
    </div>
  );
}
