import React from 'react';
import { Icon } from './parts';
import tokens from './tokens.module.css';
import styles from './figures.module.css';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { ROLLBACK, CHANGES } = require('./fixture.cjs');

/**
 * The roll back sheet at the docs scale: what leaves production, what comes back, and the confirmation slider. Its text twin is
 * convertRollbackSheetToMarkdown.
 */
export default function RollbackSheet() {
  const r = ROLLBACK;
  return (
    <div
      className={`${tokens.kit} ${styles.card}`}
      role="group"
      aria-label={r.title}
    >
      <div className={styles.cardHead}>
        <span className={styles.cardTitle}>{r.title}</span>
      </div>
      <div className={styles.sheetPart}>
        <span className={styles.sheetHeading}>{r.leaves}</span>
        {r.left.map((number: number) => (
          <span className={styles.goesRow} key={number}>
            <span className={styles.number}>#{number}</span>
            <span>{CHANGES[number].title}</span>
          </span>
        ))}
      </div>
      <div className={styles.sheetPart}>
        <span className={styles.sheetHeading}>{r.comesBack}</span>
        <span className={styles.goesRow}>
          <code className={styles.tag}>{r.to}</code>
          <span>{r.back}</span>
        </span>
      </div>
      <div className={styles.slide}>
        <span className={styles.slideKnob}>
          <Icon name="slide" size={13} />
        </span>
        <span>slide to roll back to {r.to}</span>
      </div>
    </div>
  );
}
