import React, { useState } from 'react';
import { ArrowPath, CircleStack, GlobeEurope, Users } from '@medusajs/icons';
import { Face } from './parts';
import styles from './data.module.css';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { LAYERS, MATES, PROJECT, WORDS } = require('./fixture.cjs');

type Environment = {
  title: string;
  mate?: 'pip' | 'rook';
  purpose: string;
  data: string;
  example: string;
};

const places: Environment[] = LAYERS;
const capacity = 12;
const empty = places.map(() => 0);

/** Local demo. Switching projects preserves the bookings in each database. */
export default function Layers() {
  const [selected, setSelected] = useState(0);
  const [bookings, setBookings] = useState(empty);
  const target = places[selected];
  const remaining = capacity - bookings[selected];

  function reserve() {
    setBookings((counts) =>
      counts.map((n, i) => {
        return i === selected && n < capacity ? n + 1 : n;
      })
    );
  }

  return (
    <div className={styles.demo}>
      <div className={styles.heading}>
        <strong>{PROJECT.name} · Booking demo</strong>
        <button
          type="button"
          className={styles.reset}
          disabled={!bookings.some(Boolean)}
          onClick={() => setBookings(empty)}
        >
          <ArrowPath aria-hidden="true" />
          Reset
        </button>
      </div>
      <div
        className={styles.environments}
        role="group"
        aria-label="Select a Zerops project"
      >
        {places.map(({ title, purpose, mate, data }, i) => (
          <button
            type="button"
            aria-pressed={i === selected}
            key={title}
            onClick={() => setSelected(i)}
          >
            <strong className={styles.choice}>
              {mate ? (
                <Face
                  tint={MATES[mate].tint}
                  shape={MATES[mate].shape}
                  size={18}
                />
              ) : title === WORDS.production ? (
                <GlobeEurope aria-hidden="true" />
              ) : (
                <Users aria-hidden="true" />
              )}
              {title}
            </strong>
            <span className={styles.purpose}>{purpose}</span>
            <span className={styles.database}>
              <CircleStack aria-hidden="true" />
              {data}
            </span>
            <span className={styles.slots} aria-hidden="true">
              {Array.from({ length: capacity }, (_, slot) => (
                <span key={slot} data-booked={slot < bookings[i]} />
              ))}
            </span>
            <span className={styles.count}>
              <b key={bookings[i]}>{bookings[i]}</b> of {capacity} booked
            </span>
          </button>
        ))}
      </div>
      <div className={styles.action}>
        <button type="button" onClick={reserve} disabled={!remaining}>
          {remaining ? 'Reserve a spot' : 'Fully booked'}
        </button>
        <span role="status" aria-atomic="true">
          <strong>{target.title}</strong>
          <span>
            {' '}
            {remaining} {remaining === 1 ? 'spot' : 'spots'} left
          </span>
        </span>
      </div>
      <div className={styles.explanation}>{target.example}</div>
    </div>
  );
}
