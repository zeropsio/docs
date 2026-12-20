import React, { useRef, useState } from 'react';
import styles from './figures.module.css';
import s from './cues.module.css';
import Browser from './Browser';
import WorkCard from './WorkCard';
import { Chevron, Face, Icon } from './parts';
import { ORIENTATION as o, MATES, PROJECT } from './fixture.cjs';

/** Try a Draft and attach feedback to the same change. Input stays in the page. */
export default function Orientation() {
  const fen = MATES.fen;
  const meeting = useRef<HTMLButtonElement>(null);
  const composer = useRef<HTMLTextAreaElement>(null);
  const [attached, setAttached] = useState(false);
  const [expanded, setExpanded] = useState(false);

  function attachChange(attach: boolean) {
    setAttached(attach);
    composer.current?.focus();
  }

  return (
    <div className={styles.orient}>
      <div className={styles.pane}>
        <div className={styles.paneHead}>
          <Icon name="folder" />
          <strong>{PROJECT.name}</strong>
          <Face shape={fen.shape} size={16} tint={fen.tint} />
          {fen.name}
          <Chevron />
        </div>
        <span className={styles.orientBubble}>{o.message}</span>
        <div className={s.reply}>
          <button
            className={s.fold}
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}
          >
            <Face shape={fen.shape} size={15} tint={fen.tint} />
            <b>{fen.name}</b> worked 2m 55s · 1 page checked
            <Chevron />
          </button>
          {expanded && (
            <div className={s.log}>
              <span>
                <Icon name="cube" size={14} /> Dev server running on webpool-1
              </span>
              <span>
                <Icon name="globe" size={14} /> Checking the home page in the
                browser
              </span>
              <span aria-hidden="true" className={s.thumbnail}>
                Night Walk
              </span>
            </div>
          )}
          {o.reply}
        </div>
        <WorkCard
          number={o.number}
          state="draft"
          title={o.title}
          onOpen={() => meeting.current?.focus()}
          onAsk={() => attachChange(true)}
        />
        <div className={s.composer}>
          {attached && (
            <span className={s.chip}>
              On #{o.number} {o.title}
              <button
                type="button"
                aria-label="Detach feedback from this change"
                onClick={() => attachChange(false)}
              >
                <Icon name="close" size={14} />
              </button>
            </span>
          )}
          <textarea
            ref={composer}
            aria-label={
              attached
                ? `Practice feedback on #${o.number}`
                : 'Practice a request'
            }
            autoComplete="off"
            rows={2}
            placeholder={o.box}
          />
          <span className={s.mode}>
            Nothing is sent
            <span>
              {o.mode}
              <Chevron />
            </span>
          </span>
        </div>
      </div>
      <div className={styles.result}>
        <Browser
          actionRef={meeting}
          button={o.button}
          shows={o.shows}
          version={o.version}
        />
      </div>
    </div>
  );
}
