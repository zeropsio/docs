import React from 'react';
import tokens from './tokens.module.css';
import styles from './figures.module.css';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { ROLLBACK, CHANGES } = require('./fixture.cjs');

/**
 * The roll back sheet at the docs scale: what leaves production, what comes back, a service the
 * earlier release does not have, stopped and not deleted, and the press. Its text twin is
 * convertRollbackSheetToMarkdown.
 */
export default function RollbackSheet() {
  const r = ROLLBACK;
  return (
    <div className={`${tokens.kit} ${styles.card}`} role="group" aria-label={r.title}>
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
      {r.stops.map((service: string) => (
        <span className={styles.serviceSteps} key={service}>
          <b>{service}</b>
          <span className={styles.stopItem}>
            <span aria-hidden="true" className={styles.offDot} />
            {r.stopped}
          </span>
        </span>
      ))}
      <div className={styles.cardRow}>
        <span className={styles.press}>{r.title}</span>
      </div>
    </div>
  );
}
