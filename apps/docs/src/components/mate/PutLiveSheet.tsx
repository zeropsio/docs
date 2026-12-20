import React from 'react';
import tokens from './tokens.module.css';
import styles from './figures.module.css';
import { Chevron, Face } from './parts';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { PUT_LIVE, CHANGES, MATE } = require('./fixture.cjs');

/**
 * The Put it live sheet at the docs scale: Who is it for? with its two answers, each with how many
 * copies Production runs and whether they are paid, What goes out open, and the press that
 * creates Production and makes its first release. Its text twin is convertPutLiveSheetToMarkdown.
 */
export default function PutLiveSheet() {
  const p = PUT_LIVE;
  return (
    <div
      className={`${tokens.kit} ${styles.card}`}
      role="group"
      aria-label={p.title}
    >
      <div className={styles.cardHead}>
        <span className={styles.cardTitle}>{p.title}</span>
      </div>
      <span className={styles.sheetHeading}>{p.ask}</span>
      <div className={styles.choices}>
        {p.choices.map(
          (choice: { title: string; figures: string }, index: number) => (
            <span
              className={`${styles.choice} ${index === 0 ? styles.choiceOn : ''}`}
              key={choice.title}
            >
              <span aria-hidden="true" className={styles.radio} />
              <span>
                <b>{choice.title}</b>
                <span className={styles.muted}>{choice.figures}</span>
              </span>
            </span>
          )
        )}
      </div>
      <span className={styles.fold}>
        {p.whatGoesOut} <span className={styles.number}>{p.count}</span>
        <Chevron />
      </span>
      <div className={styles.goesRow}>
        <span className={styles.number}>#1</span>
        <Face size={16} />
        <span>{MATE}</span>
        <b>{CHANGES[1].title}</b>
      </div>
      <div className={styles.cardRow}>
        <span className={styles.press}>{p.title}</span>
      </div>
    </div>
  );
}
