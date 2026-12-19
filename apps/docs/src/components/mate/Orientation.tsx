import React from 'react';
import styles from './figures.module.css';
import Browser from './Browser';
import WorkCard from './WorkCard';
import { Face } from './parts';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { ORIENTATION: o, MATES, PROJECT } = require('./fixture.cjs');

/** Simplified conversation and side browser. Keep convertOrientationToMarkdown in sync. */
export default function Orientation() {
  const pip = MATES.pip;
  return (
    <div className={styles.orient}>
      <div className={styles.pane}>
        <div className={styles.paneHead}>
          <Face shape={pip.shape} size={20} tint={pip.tint} />
          <strong>{PROJECT.name}</strong> · {pip.name}
        </div>
        <span className={styles.orientBubble}>{o.message}</span>
        <div className={styles.reply}>
          <Face shape={pip.shape} size={16} tint={pip.tint} />
          <span>{o.reply}</span>
        </div>
        <WorkCard number={o.number} state="draft" title={o.title} />
        <span className={styles.orientBox}>
          <span className={styles.muted}>{o.box}</span>
          <span className={styles.orientMode}>{o.mode}</span>
        </span>
      </div>
      <div className={styles.result}>
        <Browser button={o.button} shows={o.shows} version={o.version} />
      </div>
    </div>
  );
}
