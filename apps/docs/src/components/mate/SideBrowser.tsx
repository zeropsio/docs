import React from 'react';
import styles from './figures.module.css';
import Browser from './Browser';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { SIDE_BROWSER } = require('./fixture.cjs');

/**
 * Mate's side browser beside the conversation, cropped to its bar and the page: the version switch
 * names the copy open (Draft #8), and Open in new tab opens the same address on its own. Its text
 * twin is convertSideBrowserToMarkdown.
 */
export default function SideBrowser() {
  const s = SIDE_BROWSER;
  return (
    <div className={styles.side}>
      <Browser shows={s.shows} version={s.version} />
      <span className={styles.cardLine}>{s.versions}</span>
    </div>
  );
}
