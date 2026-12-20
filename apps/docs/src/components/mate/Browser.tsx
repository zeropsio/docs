import React, { useState } from 'react';
import { Sky } from './NightWalk';
import styles from './figures.module.css';
import cues from './cues.module.css';
import { Chevron, Icon } from './parts';

/**
 * A browser window at the docs scale: its address, then the Night Walk page with its one button and
 * what the button reveals there. `tag` names the version a copy runs, where it matters. `version`
 * draws Mate's side browser instead: its version switch, reload and Open in new tab in place of the
 * address. Its text twin is the picture's own (Orientation, SideBrowser).
 */
export default function Browser({
  address,
  shows,
  tag,
  version,
  button = 'Show meeting point',
}: {
  address?: string;
  shows: string;
  tag?: string;
  version?: string;
  button?: string;
}) {
  const [reveal, setReveal] = useState(false);
  return (
    <div className={styles.browser}>
      <div className={styles.browserBar}>
        {version ? (
          <>
            <span className={`${styles.switch} ${cues.target}`}>
              {version}
              <Chevron />
            </span>
            <span className={cues.hint}>Version</span>
            <span aria-label="Reload" className={styles.barIcon}>
              <svg
                aria-hidden="true"
                fill="none"
                height="12"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth={2}
                viewBox="0 0 24 24"
                width="12"
              >
                <path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5" />
              </svg>
            </span>
            <span aria-label="Open in new tab" className={styles.barIcon}>
              <Icon name="open" size={13} />
            </span>
          </>
        ) : (
          <>
            <span aria-hidden="true" className={styles.dots}>
              <i />
              <i />
              <i />
            </span>
            <span className={styles.address}>{address}</span>
          </>
        )}
        {tag ? <code className={styles.tag}>{tag}</code> : null}
      </div>
      <div className={styles.page}>
        <div className={styles.pageTitle}>
          <Sky />
          <span>Night Walk</span>
        </div>
        <button
          type="button"
          className={styles.pageButton}
          aria-expanded={reveal}
          onClick={() => setReveal(!reveal)}
        >
          {button}
        </button>
        <span role="status" className={styles.pageShows}>
          {reveal ? shows : ''}
        </span>
      </div>
    </div>
  );
}
