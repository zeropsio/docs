import React from 'react';
import tokens from './tokens.module.css';
import styles from './figures.module.css';
import { Icon } from './parts';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { MAIN_PREVIEW_POP, CARD } = require('./fixture.cjs');

/**
 * The pop that the Main preview door on a Mate's card opens, on the project page: its title, how
 * it stands (Up to date, or Behind main with Update), what it is, its tile, and the Mate's tasks.
 * Its text twin is convertMainPreviewPopToMarkdown.
 */
export default function MainPreviewPop({
  status = 'current',
}: {
  status?: 'current' | 'behind' | 'updating';
}) {
  const w = MAIN_PREVIEW_POP;
  return (
    <div
      className={`${tokens.kit} ${styles.card}`}
      role="group"
      aria-label={w.title}
    >
      <div className={styles.cardHead}>
        <span className={styles.cardTitle}>{w.title}</span>
      </div>
      <div className={styles.cardRow}>
        {status === 'current' ? (
          <span className={styles.badge}>
            <span aria-hidden="true" className={styles.okDot} />
            {w.current}
          </span>
        ) : (
          <>
            <span className={styles.badge}>
              <span aria-hidden="true" className={styles.warnDot} />
              {w.behind}
            </span>
            <span
              className={
                status === 'updating' ? styles.pressOff : styles.pressQuiet
              }
            >
              {status === 'updating' ? w.updating : w.update}
            </span>
          </>
        )}
      </div>
      <p className={styles.cardLine}>
        {status === 'current' ? w.is : w.earlier}
      </p>
      <div className={styles.cardRow}>
        <span className={styles.service}>
          <span aria-hidden="true" className={styles.okDot} />
          <b>{CARD.service}</b>
          <span className={styles.muted}>{CARD.running}</span>
          <Icon name="open" size={12} />
        </span>
      </div>
      <div className={styles.popRow}>
        <Icon name="board" size={13} />
        <span>{w.tasks}</span>
        <Icon name="right" size={12} />
      </div>
    </div>
  );
}
