import React from 'react';
import styles from './figures.module.css';

/**
 * A plain browser window at the docs scale: its address, then the Night Walk page with its one
 * button and what the button reveals there. `tag` names the version a copy runs, where it matters.
 */
export default function Browser({ address, shows, tag, button = 'Show meeting point' }: { address: string; shows: string; tag?: string; button?: string }) {
  return (
    <div className={styles.browser}>
      <div className={styles.browserBar}>
        <span aria-hidden="true" className={styles.dots}>
          <i />
          <i />
          <i />
        </span>
        <span className={styles.address}>{address}</span>
        {tag ? <code className={styles.tag}>{tag}</code> : null}
      </div>
      <div className={styles.page}>
        <span className={styles.pageTitle}>Night Walk</span>
        <span className={styles.pageButton}>{button}</span>
        <span className={styles.pageShows}>{shows}</span>
      </div>
    </div>
  );
}
