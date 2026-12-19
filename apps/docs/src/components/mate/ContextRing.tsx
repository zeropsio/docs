import React from 'react';
import styles from './kit.module.css';
import tokens from './tokens.module.css';
import { Icon } from './parts';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { CONTEXT, WORDS } = require('./fixture.cjs');

/** The ring: a circle, filled as a wedge by how much of the conversation's room is used. */
function Pie({ share }: { share: number }) {
  const wedge = 2 * Math.PI * 4.5;
  return (
    <svg aria-hidden="true" className={styles.pie} height="16" viewBox="0 0 24 24" width="16">
      <circle cx="12" cy="12" fill="none" r="9" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.5" />
      <circle
        cx="12"
        cy="12"
        fill="none"
        r="4.5"
        stroke="currentColor"
        strokeDasharray={`${wedge * share} ${wedge}`}
        strokeOpacity="0.75"
        strokeWidth="9"
        transform="rotate(-90 12 12)"
      />
    </svg>
  );
}

/**
 * The composer's foot with the ring that shows how full the conversation is,
 * and the popover it opens: Context used, the tokens, a meter, and the ways to
 * make room. Its text twin is convertContextRingToMarkdown.
 */
export default function ContextRing() {
  return (
    <figure aria-label={CONTEXT.head} className={`${tokens.kit} ${styles.stage} ${styles.ringStage}`}>
      <div className={styles.ringPop}>
        <p className={styles.ringHead}>
          <b>{CONTEXT.head}</b>
          <span className={styles.muted}>{CONTEXT.tokens}</span>
        </p>
        <p className={styles.ringMeter}>
          <span className={styles.meterTrack}>
            <span className={styles.meterFill} style={{ width: `${CONTEXT.share * 100}%` }} />
          </span>
          <span className={styles.muted}>{CONTEXT.percent}</span>
        </p>
        <span className={styles.secondary}>
          <Icon name="compact" size={14} />
          {CONTEXT.compact}
        </span>
        <span className={styles.ringGhost}>
          <Icon name="archive" size={14} />
          {CONTEXT.fresh}
        </span>
      </div>
      <div className={styles.composerFoot}>
        <span className={styles.composerMode}>{WORDS.mode} ▾</span>
        <span className={styles.spring} />
        <Icon name="clip" size={15} />
        <span className={styles.ringButton}>
          {CONTEXT.percent}
          <Pie share={CONTEXT.share} />
        </span>
        <span className={styles.composerSend}>
          <Icon name="send" size={14} />
        </span>
      </div>
    </figure>
  );
}
