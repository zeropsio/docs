import React from 'react';
import styles from './kit.module.css';
import tokens from './tokens.module.css';
import { Icon } from './parts';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { WAKE } = require('./fixture.cjs');

/** The filled moon a sleeping service wears. */
function Moon() {
  return (
    <svg aria-hidden="true" className={styles.moon} height="12" viewBox="0 0 24 24" width="12">
      <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" fill="currentColor" />
    </svg>
  );
}

/**
 * A copy nobody opened for an hour: its service tile reads Asleep before its
 * arrow, and pressing it in Mate opens a pane that says Waking… until the copy
 * runs. Its text twin is convertServiceWakeToMarkdown.
 */
export default function ServiceWake() {
  return (
    <figure aria-label="A sleeping service and the pane that wakes it" className={`${tokens.kit} ${styles.stage} ${styles.wakeStage}`}>
      <span className={styles.tile}>
        <Moon />
        <b>{WAKE.service}</b>
        <span className={styles.tileState}>{WAKE.asleep}</span>
        <Icon name="open" size={13} />
      </span>
      <span aria-hidden="true" className={styles.wakeArrow}>
        <Icon name="arrow" size={16} />
      </span>
      <div className={styles.wakePane}>
        <span aria-hidden="true" className={styles.spinner} />
        <b>{WAKE.waking}</b>
        <span className={styles.muted}>{WAKE.line(WAKE.service)}</span>
      </div>
    </figure>
  );
}
