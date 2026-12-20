import React, { useState } from 'react';
import { Chevron, Icon, StopGlyph } from './parts';
import styles from './figures.module.css';
import s from './cues.module.css';

/** A local copy of the tutorial page inside Mate's browser. */
export default function Browser({
  version,
  shows,
  button = 'Show meeting point',
  preview = false,
  actionRef,
}: {
  version: string;
  shows: string;
  button?: string;
  preview?: boolean;
  actionRef?: React.Ref<HTMLButtonElement>;
}) {
  const [reveal, setReveal] = useState(false);
  return (
    <div className={styles.browser}>
      <div className={styles.browserBar}>
        <span className={s.version}>
          <StopGlyph stop={preview ? 1 : 0} size={13} />
          {version}
          <Chevron />
        </span>
        <button
          type="button"
          className={s.reload}
          aria-label="Reload"
          title="Reload"
          onClick={() => setReveal(false)}
        >
          <svg
            aria-hidden="true"
            fill="none"
            height="14"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth={2}
            viewBox="0 0 24 24"
            width="14"
          >
            <path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5" />
          </svg>
        </button>
        <span aria-hidden="true" className={s.tools}>
          <svg
            width="14"
            height="14"
            stroke="currentColor"
            strokeWidth="1.7"
            fill="none"
            viewBox="0 0 24 24"
          >
            <rect x="8" y="8" rx="2" width="13" height="13" />
            <path d="M5 16a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2" />
          </svg>
          <Icon name="open" />
        </span>
      </div>
      <div className={s.night}>
        <svg
          aria-hidden="true"
          className={s.hills}
          viewBox="0 0 300 78"
          preserveAspectRatio="none"
        >
          <path
            fill="#0c1535"
            d="M0 39Q27 20 61 36T131 32T204 23T260 14T300 17V78H0Z"
          />
          <path
            fill="#070d24"
            d="M0 62Q20 51 46 62T120 61T198 50T261 56T300 51V78H0Z"
          />
        </svg>
        <span className={s.title}>Night Walk</span>
        <em>An evening walk under the stars</em>
        <button
          ref={actionRef}
          type="button"
          className={s.meeting}
          aria-expanded={reveal}
          onClick={() => setReveal(!reveal)}
        >
          {button}
        </button>
        <span role="status" className={s.gate}>
          {reveal ? shows : ''}
        </span>
      </div>
    </div>
  );
}
