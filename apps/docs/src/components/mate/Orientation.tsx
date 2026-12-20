import React, { useRef, useState } from 'react';
import { Check } from '@medusajs/icons';
import { ORIENTATION as draft, MATES, PROJECT } from './fixture.cjs';
import NightScene from './NightScene';
import { Chevron, Face, Icon, StopGlyph } from './parts';
import delivery from './delivery.module.css';
import cues from './cues.module.css';
import styles from './firstAction.module.css';

const request =
  'Add a booking form for 12 walkers. One spot per email. Keep East gate.';

type Step = 'draft' | 'compose' | 'reopen' | 'updated';

function Reply({
  changed,
  expanded,
  toggle,
}: {
  changed: boolean;
  expanded: boolean;
  toggle: () => void;
}) {
  const { fen } = MATES;
  return (
    <div className={styles.reply}>
      <button
        type="button"
        className={styles.activity}
        aria-expanded={expanded}
        onClick={toggle}
      >
        <Face shape={fen.shape} size={19} tint={fen.tint} />
        <strong>{fen.name}</strong>
        {changed ? 'updated Draft #1' : 'worked 2m 55s'}
        <Chevron />
      </button>
      {expanded && (
        <div className={styles.tasks}>
          <span>
            <Icon name="cube" />{' '}
            {changed ? 'Added PostgreSQL' : 'Started the web service'}
          </span>
          <span>
            <Icon name="globe" />{' '}
            {changed ? 'Checked the form' : 'Checked the button in the browser'}
          </span>
        </div>
      )}
      {changed
        ? 'I added the form to Draft #1. The meeting point still works.'
        : draft.reply}
    </div>
  );
}

/** Local practice. Follow one #N through feedback and the revised service link. */
export default function Orientation() {
  const [step, setStep] = useState<Step>('draft');
  const [meeting, setMeeting] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [booked, setBooked] = useState(false);
  const changed = step === 'reopen' || step === 'updated';
  const next = useRef<HTMLButtonElement>(null);

  function move(to: Step) {
    setStep(to);
    setExpanded(to === 'reopen');
    if (to === 'reopen') {
      setMeeting(false);
    }
    requestAnimationFrame(() => next.current?.focus());
  }

  function reset() {
    setStep('draft');
    setExpanded(false);
    setBooked(false);
    setMeeting(false);
  }

  return (
    <div
      data-diagram="draft"
      className={delivery.demo}
      role="group"
      aria-label="Try editing Draft #1"
    >
      <div className={delivery.practice}>
        <span>Interactive example</span>
        <button type="button" onClick={reset}>
          Reset
        </button>
      </div>
      <div className={styles.screen}>
        <div className={styles.chat}>
          {step !== 'compose' && (
            <div className={styles.request} data-updated={step === 'updated'}>
              {changed
                ? request
                : 'Build Night Walk. Reveal East gate when I press a button.'}
            </div>
          )}
          <Reply
            changed={changed}
            expanded={expanded}
            toggle={() => setExpanded(!expanded)}
          />
          {step === 'compose' ? (
            <div className={styles.composer}>
              <span className={styles.target}>
                On&nbsp;#{draft.number} <strong>{draft.title}</strong>
                <button
                  type="button"
                  aria-label="Cancel sample request"
                  onClick={() => move('draft')}
                >
                  <Icon name="close" />
                </button>
              </span>
              {request}
              <span className={styles.sendRow}>
                Sample request
                <button
                  ref={next}
                  className={styles.send}
                  type="button"
                  onClick={() => move('reopen')}
                >
                  Send <Icon name="send" size={16} />
                </button>
              </span>
            </div>
          ) : (
            <div className={styles.change}>
              <strong>
                #{draft.number} {draft.title}
              </strong>
              <span className={styles.status}>
                <StopGlyph stop={0} size={14} /> In progress
              </span>
              {step === 'draft' && (
                <button
                  ref={next}
                  className={styles.ask}
                  type="button"
                  onClick={() => move('compose')}
                >
                  Ask {MATES.fen.name} to change it
                </button>
              )}
              {changed && (
                <button
                  ref={step === 'reopen' ? next : undefined}
                  className={styles.web}
                  type="button"
                  onClick={() => move('updated')}
                >
                  <span className={styles.liveDot} />
                  <span>
                    <b>{PROJECT.service}</b> · Booking form
                  </span>
                  <Icon name="arrow" size={16} />
                </button>
              )}
            </div>
          )}
        </div>

        <div className={styles.browser}>
          <div className={styles.address}>
            <StopGlyph stop={0} size={15} /> Draft #{draft.number}
            {step !== 'reopen' && (
              <span className={styles.service}>
                <span className={styles.liveDot} /> {PROJECT.service}
              </span>
            )}
          </div>
          {step === 'reopen' ? (
            <div className={styles.ready} role="status">
              <Icon name="globe" size={29} />
              <strong>Draft #{draft.number} changed</strong>
              Open web on the card to try it.
            </div>
          ) : (
            <NightScene gate={meeting ? draft.shows : ''}>
              <button
                type="button"
                ref={step === 'updated' ? next : undefined}
                className={cues.meeting}
                aria-expanded={meeting}
                onClick={() => setMeeting(!meeting)}
              >
                {draft.button}
              </button>
            </NightScene>
          )}
          {step === 'updated' && (
            <div className={styles.booking}>
              <strong role="status">
                {booked ? '11 of 12 spots left' : '12 of 12 spots left'}
              </strong>
              <span>draft@example.com</span>
              <button
                type="button"
                onClick={() => {
                  setBooked(true);
                  setMeeting(true);
                }}
                disabled={booked}
              >
                {booked ? (
                  <>
                    <Check aria-hidden="true" /> Reserved
                  </>
                ) : (
                  'Reserve a spot'
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
