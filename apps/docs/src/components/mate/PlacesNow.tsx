import React from 'react';
import styles from './figures.module.css';
import { Icon, StopGlyph } from './parts';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { PLACES_NOW } = require('./fixture.cjs');

type Row = {
  kind: 'draft' | 'main' | 'stage' | 'production';
  name: string;
  title?: string;
  stop?: number;
  stopWord?: string;
  status?: string;
  tag?: string;
  shows?: string;
  where?: string;
  runs?: string;
  open?: string;
  line?: string;
  add?: string;
  newTab?: string;
};

/**
 * Every copy of Night Walk at one moment, just after #8's Merge, from your work down to your
 * visitors: what each is, what it runs, where you open it and that anyone with its link can open
 * it. Its text twin is convertPlacesNowToMarkdown.
 */
export default function PlacesNow() {
  const rows: Row[] = PLACES_NOW.rows;
  return (
    <div className={styles.places}>
      {rows.map((row) => {
        if (row.kind === 'stage')
          return (
            <div className={`${styles.place} ${styles.placeAbsent}`} key={row.name}>
              <span className={styles.placeName}>{row.name}</span>
              <span className={styles.placeSide}>
                <span className={styles.pressQuiet}>
                  <Icon name="plus" size={12} />
                  {row.add}
                </span>
              </span>
              <span className={styles.placeFacts}>{row.line}</span>
            </div>
          );
        return (
          <div className={`${styles.place} ${row.kind === 'production' ? styles.placeVisitors : ''}`} key={row.name}>
            <span className={styles.placeName}>
              {row.name}
              {row.title ? <span className={styles.muted}>{row.title}</span> : null}
              {row.tag ? <code className={styles.tag}>{row.tag}</code> : null}
            </span>
            <span className={styles.placeSide}>{row.shows ? <span className={styles.shows}>{row.shows}</span> : null}</span>
            <span className={styles.placeFacts}>
              {row.stop !== undefined ? (
                <span className={styles.badge}>
                  <StopGlyph size={11} stop={row.stop} />
                  {row.stopWord}
                </span>
              ) : null}
              {row.status ? (
                <span className={styles.badge}>
                  <span aria-hidden="true" className={styles.okDot} />
                  {row.status}
                </span>
              ) : null}
              {row.runs ? <span>{row.runs}</span> : null}
              {row.where ? <span>{row.where}</span> : null}
              {row.open ? (
                <span>
                  Open: <b>{row.open}</b>
                </span>
              ) : null}
              {row.newTab ? <span>{row.newTab}</span> : null}
              <span>{row.kind === 'production' ? PLACES_NOW.visitors : PLACES_NOW.anyone}</span>
            </span>
          </div>
        );
      })}
    </div>
  );
}
