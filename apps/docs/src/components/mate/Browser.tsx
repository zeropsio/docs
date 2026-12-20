import React, { useId, useRef, useState } from 'react';
import { Check } from '@medusajs/icons';
import { MATE } from './fixture.cjs';
import NightScene from './NightScene';
import { Chevron, StopGlyph } from './parts';
import styles from './figures.module.css';
import s from './cues.module.css';
import v from './browserVersions.module.css';

// The Draft is still open. Fen's main preview runs the earlier, merged code.
function VersionSwitch({
  draft,
  mainHost,
  main,
  choose,
}: {
  draft: string;
  mainHost?: string;
  main: boolean;
  choose: (next: boolean) => void;
}) {
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const list = useId();
  const merged = 'Merged · ' + MATE;
  const title = main ? merged : draft;

  function close() {
    setOpen(false);
    opener.current?.focus();
  }

  return (
    <div
      className={v.switch}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setOpen(false);
        }
      }}
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          event.preventDefault();
          close();
        }
      }}
    >
      <button
        type="button"
        ref={opener}
        className={v.trigger}
        aria-expanded={open}
        aria-controls={open ? list : undefined}
        onClick={(event) => {
          event.currentTarget.focus();
          setOpen(!open);
        }}
      >
        <StopGlyph stop={main ? 2 : 0} size={13} />
        {title}
        <Chevron />
      </button>
      {open && (
        <div
          className={v.options}
          id={list}
          role="group"
          aria-label="Switch version"
        >
          {[false, true].map((isMain) => (
            <button
              type="button"
              key={String(isMain)}
              aria-pressed={main === isMain}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => {
                if (main !== isMain) {
                  choose(isMain);
                }
                close();
              }}
            >
              <StopGlyph stop={isMain ? 2 : 0} size={13} />
              <span>
                {isMain ? merged : draft}
                {isMain && mainHost && (
                  <span className={v.host}>{mainHost}</span>
                )}
              </span>
              {main === isMain && (
                <Check width={15} height={15} aria-hidden="true" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/** A local copy of the tutorial page inside Mate's browser. */
export default function Browser({
  version,
  shows,
  button = 'Show meeting point',
  preview = false,
  mainPreview,
  showMap,
  booking = false,
  actionRef,
}: {
  version: string;
  shows: string;
  button?: string;
  preview?: boolean;
  mainPreview?: { host?: string; shows: string };
  showMap?: boolean;
  booking?: boolean;
  actionRef?: React.Ref<HTMLButtonElement>;
}) {
  const [reveal, setReveal] = useState(false);
  const [main, setMain] = useState(false);
  // Only the side-browser exercise offers a second address.
  const alternative = preview ? undefined : mainPreview;
  const gate = main && alternative ? alternative.shows : shows;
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
      <div
        className={
          alternative ? styles.browserBar + ' ' + v.bar : styles.browserBar
        }
      >
        {alternative ? (
          <VersionSwitch
            draft={version}
            mainHost={alternative.host}
            main={main}
            choose={(next) => {
              setMain(next);
              setReveal(false);
            }}
          />
        ) : (
          <span className={s.version}>
            <StopGlyph stop={preview ? 1 : 0} size={13} />
            {version}
          </span>
        )}
        <button
          type="button"
          className={s.reload}
          data-label="true"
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
          Reload
        </button>
      </div>
      <NightScene gate={reveal ? gate : ''} showMap={showMap}>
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
