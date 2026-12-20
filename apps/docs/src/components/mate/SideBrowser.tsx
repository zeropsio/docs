import React from 'react';
import styles from './figures.module.css';
import Browser from './Browser';
import { CHANGES, SIDE_BROWSER } from './fixture.cjs';

/** Same Draft as the work card, cropped to its browser and version bar. */
export default function SideBrowser() {
  const s = SIDE_BROWSER;
  return (
    <div className={styles.side}>
      <Browser
        shows={s.shows}
        version={s.version}
        mainPreview={{ host: s.mainHost, shows: CHANGES[1].shows }}
      />
      <span className={styles.cardLine}>{s.versions}</span>
    </div>
  );
}
