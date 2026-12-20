import React, { useState } from 'react';
import NightScene from './NightScene';
import { Chevron, Icon, StopGlyph } from './parts';
import styles from './figures.module.css';
import s from './cues.module.css';

/** A local copy of the tutorial page inside Mate's browser. */
export default function Browser({
  version,
  shows,
  button = 'Show meeting point',
  preview = false,
  showMap,
  booking = false,
  actionRef,
}: {
  version: string;
  shows: string;
  button?: string;
  preview?: boolean;
  showMap?: boolean;
  booking?: boolean;
  actionRef?: React.Ref<HTMLButtonElement>;
}) {
  const [reveal, setReveal] = useState(false);
  // Reload clears the page, while the example database retains its row.
  const [booked, setBooked] = useState(false);
  const [notice, setNotice] = useState('');
  function reserve() {
    setNotice(
      booked
        ? 'This email address already has a spot.'
        : 'Your spot is reserved.'
    );
    setBooked(true);
    setReveal(true);
  }
  return (
    <div className={styles.browser}>
      <div className={styles.browserBar}>
        <span className={s.version}>
          <StopGlyph stop={preview ? 1 : 0} size={13} />
          {version}
          {!preview && <Chevron />}
        </span>
        <button
          type="button"
          className={s.reload}
          data-label={preview}
          aria-label="Reload"
          title="Reload"
          onClick={() => {
            setReveal(false);
            setNotice('');
          }}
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
          {preview && 'Reload'}
        </button>
        {!preview && (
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
        )}
      </div>
      <NightScene gate={reveal ? shows : ''} showMap={showMap}>
        <button
          ref={actionRef}
          type="button"
          className={s.meeting}
          aria-expanded={reveal}
          onClick={() => setReveal(!reveal)}
        >
          {button}
        </button>
      </NightScene>
      {booking && (
        <div className={s.booking}>
          <div role="status">
            <strong>{booked ? 11 : 12} of 12 spots left</strong>
            <span>
              {notice ||
                (booked
                  ? 'Same booking after reload.'
                  : 'Try a sample booking.')}
            </span>
          </div>
          <div className={s.reserve}>
            <span>alex@example.com</span>
            <button type="button" onClick={reserve}>
              Reserve a spot
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
