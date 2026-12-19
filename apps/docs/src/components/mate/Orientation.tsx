import React from 'react';
import styles from './figures.module.css';
import Browser from './Browser';
import WorkCard from './WorkCard';
import { Face } from './parts';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { ORIENTATION, MATES } = require('./fixture.cjs');

/**
 * Where things are on Mate's screen, before any one control: the conversation with your message,
 * the change's card and its service, the message box below, and the side browser that opens the
 * service beside them. Narrow, the side browser goes under the conversation. Its text twin is
 * convertOrientationToMarkdown.
 */
export default function Orientation() {
  const o = ORIENTATION;
  return (
    <div className={styles.orient}>
      <div className={styles.pane}>
        <span className={styles.paneHead}>
          <Face shape={MATES.pip.shape} size={14} tint={MATES.pip.tint} />
          {o.conversation}
        </span>
        <span className={styles.orientBubble}>{o.message}</span>
        <WorkCard number={o.number} state="draft" title={o.title} />
        <span className={styles.orientBox}>
          <span className={styles.muted}>{o.box}</span>
          <span className={styles.orientMode}>{o.mode}</span>
        </span>
      </div>
      <div className={styles.pane}>
        <span className={styles.paneHead}>{o.browser}</span>
        <Browser button={o.button} shows={o.shows} version={o.version} />
        <span className={styles.muted}>{o.opens}</span>
      </div>
    </div>
  );
}
