import React, { useRef, useState } from 'react';
import Link from '@docusaurus/Link';
import delivery from './delivery.module.css';
import sample from './firstAction.module.css';
import tokens from './tokens.module.css';
import styles from './figures.module.css';
import s from './cues.module.css';
import Browser from './Browser';
import { Chevron, Face, Icon, StopGlyph, WaitsOnYou } from './parts';
import {
  CARD,
  STOPS,
  CHANGES,
  MATES,
  titleOf,
  releaseOf,
  TWO_ANSWERS,
} from './fixture.cjs';

/** The dot belongs to the current step. The badge is at the other end of the row. */
export function StepRow({
  at,
  waits = false,
}: {
  at: number;
  waits?: boolean;
}) {
  return (
    <span className={s.track}>
      {STOPS.map((name: string, index: number) => {
        const glyph = (
          <StopGlyph
            size={13}
            stop={index < at ? 2 : index}
            tone={index < at ? 'passed' : index === at ? 'own' : 'ahead'}
          />
        );
        return (
          <span
            aria-current={index === at ? 'step' : undefined}
            className={styles.stopItem}
            key={name}
          >
            {index === at && waits ? <WaitsOnYou>{glyph}</WaitsOnYou> : glyph}
            {name}
          </span>
        );
      })}
    </span>
  );
}

type Decision = 'accept' | 'auto' | 'merge' | 'revised' | 'rechecked';

function AcceptMenu({
  number,
  choose,
}: {
  number: number;
  choose: (decision: Decision) => void;
}) {
  return (
    <div className={`${styles.menu} ${s.menu}`}>
      <div className={styles.menuHead}>{CARD.howFar(number)}</div>
      {CARD.accepts.map((choice: { label: string; tip: string }, i: number) => (
        <button
          type="button"
          className={styles.menuItem}
          key={choice.label}
          onClick={() => choose(i === 0 ? 'accept' : 'auto')}
        >
          <span className={s.choice}>
            <span className={styles.menuLabel}>{choice.label}</span>
            <span aria-hidden="true" className={s.trail}>
              {STOPS.map((name: string, step: number) => (
                <StopGlyph
                  key={name}
                  stop={step}
                  size={12}
                  tone={step <= i + 1 ? 'own' : 'ahead'}
                />
              ))}
            </span>
          </span>
          <span className={styles.menuTip}>{choice.tip}</span>
        </button>
      ))}
    </div>
  );
}

/** In review examples, opening web runs only this local copy. */
export default function WorkCard({
  state = 'draft',
  number = CARD.number,
  title,
  onAsk,
  onOpen,
}: {
  state?: string;
  number?: number;
  title?: string;
  onAsk?: () => void;
  onOpen?: () => void;
}) {
  const [decision, setDecision] = useState<Decision | null>(null);
  const [composing, setComposing] = useState(false);
  const draft = decision === 'revised';
  const changed = draft || decision === 'rechecked';
  const active = !decision || changed;
  const facts = CARD.states[draft ? 'draft' : state] ?? CARD.states.draft;
  const name = title ?? titleOf(number);
  const change = CHANGES[number];
  const base = change?.builtOn ?? 8;
  const failed = facts.line === 'failed';
  const review =
    facts.at === 1 && facts.service === 'running' && Boolean(change?.shows);
  const canTry = review || draft;
  const place = review ? 'Preview' : 'Draft';
  const booking = canTry && number === 1;
  // null means the local browser hasn't opened yet. Closing and reopening keeps its sample data.
  const [preview, setPreview] = useState<boolean | null>(null);
  const [menu, setMenu] = useState(false);
  const result = useRef<HTMLDivElement>(null);
  const ask = useRef<HTMLButtonElement>(null);
  const send = useRef<HTMLButtonElement>(null);
  const exercise =
    facts.menu || review || (facts.at === 0 && facts.service === 'running');
  const merged = decision === 'auto' || decision === 'merge';
  const at = merged ? 2 : decision === 'accept' ? 1 : facts.at;
  const waits = active && facts.waits;
  const previewId = `preview-${number}`;

  // Targeting a change leaves it in review. Only sending withdraws Accept.
  function compose(open: boolean) {
    setComposing(open);
    requestAnimationFrame(() => (open ? send : ask).current?.focus());
  }

  function choose(action: Decision | null) {
    setMenu(false);
    setPreview(null);
    setComposing(false);
    setDecision(action === 'accept' && draft ? 'rechecked' : action);
    if (action) {
      requestAnimationFrame(() => result.current?.focus());
    }
  }
  const service = (
    <>
      <span aria-hidden="true" className={styles.okDot} />
      <span>
        <b>{CARD.service}</b> ·{' '}
        {booking
          ? 'Night Walk with reservations'
          : number === 1
            ? 'Night Walk page with the meeting point button'
            : name}
      </span>
      {!exercise && <Icon name="open" size={15} />}
    </>
  );

  return (
    <div
      id={state === 'review-passed' ? previewId : undefined}
      style={{ scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)' }}
      data-diagram={exercise ? 'work' : undefined}
      className={exercise ? delivery.demo : undefined}
    >
      {exercise && (
        <div className={delivery.practice}>
          <span>Interactive example</span>
          <button type="button" onClick={() => choose(null)}>
            Reset
          </button>
        </div>
      )}
      <div className={`${tokens.kit} ${s.work}`}>
        <div
          aria-label={`Work card #${number}, ${STOPS[at]}`}
          className={`${styles.card} ${s.card}`}
          role="group"
        >
          <div className={styles.cardHead}>
            <span className={`${styles.number} ${s.number}`}>#{number}</span>
            <span className={styles.cardTitle}>{name}</span>
          </div>
          <div className={s.status}>
            <StepRow at={at} waits={waits} />
            {waits && <span className={s.badge}>Needs you</span>}
          </div>

          {decision && (
            <div className={s.outcome} ref={result} tabIndex={-1} role="status">
              <strong>
                {merged
                  ? `#${number} is now on main.`
                  : draft
                    ? `Fen updated Draft #${number}.`
                    : `Preview #${number} is ready.`}
              </strong>
              {decision === 'accept' && (
                <span>
                  The build passed.{' '}
                  <Link to={`#${previewId}`}>Try Preview #{number}</Link> before
                  deciding whether to merge.
                </span>
              )}
              {draft &&
                'Open web and try Show gate and time. Accept builds a new Preview.'}
              {decision === 'rechecked' &&
                'The new build passed. Open web to check the start time before merging.'}
              {merged && (
                <span>
                  {decision === 'auto'
                    ? 'Checks passed and all approvals were in, so Mate merged automatically.'
                    : 'The Preview closed.'}{' '}
                  {number === 1
                    ? 'The site is still unpublished.'
                    : 'In this example visitors still see East gate until you release.'}
                </span>
              )}
            </div>
          )}
          {facts.line === 'making' && (
            <p className={styles.cardLine}>
              <Face shape={MATES.fen.shape} size={14} tint={MATES.fen.tint} />
              {CARD.making.line} {CARD.making.next}
            </p>
          )}
          {active && !facts.menu && facts.service === 'running' && (
            <div className={styles.cardRow}>
              {canTry || onOpen ? (
                <button
                  type="button"
                  className={s.site}
                  aria-label={`${preview ? 'Close' : 'Open'} ${CARD.service} in ${place} #${number}`}
                  aria-expanded={canTry ? Boolean(preview) : undefined}
                  onClick={onOpen ?? (() => setPreview(!preview))}
                >
                  {service}
                  {canTry && (
                    <span className={s.hint}>
                      {preview
                        ? `${place}\u00a0#${number}`
                        : `Try\u00a0the\u00a0${place}`}
                    </span>
                  )}
                </button>
              ) : (
                <span className={s.site}>{service}</span>
              )}
            </div>
          )}
          {facts.service === 'building' && (
            <span className={s.site}>
              <span aria-hidden="true" className={styles.busyDot} />
              {CARD.service}
            </span>
          )}
          {failed && (
            <span className={s.site}>
              <span className={s.cross}>
                <Icon name="close" size={14} />
              </span>
              <b>{CARD.service}</b>
              <span className={styles.muted}>{CARD.failed.cause}</span>
            </span>
          )}
          {facts.line === 'live' && (
            <p className={styles.cardLine}>
              {CARD.merged(number)} · {CARD.liveIn}{' '}
              <code className={styles.tag}>{releaseOf(number)?.tag}</code>
            </p>
          )}
          {facts.line === 'waits' && (
            <>
              <p className={styles.cardLine}>{CARD.waitsOn(base).line}</p>
              <p className={styles.cardLine}>
                {CARD.builtOn} <span className={styles.number}>#{base}</span>{' '}
                {titleOf(base)}
              </p>
              <div className={styles.cardRow}>
                <span className={styles.pressOff}>
                  {CARD.waitsOn(base).word}
                </span>
              </div>
            </>
          )}
          {active &&
            !composing &&
            (facts.presses.length > 0 ||
              failed ||
              facts.service === 'building') && (
              <div className={styles.cardRow}>
                {failed && <span className={styles.pressOff}>Merge</span>}
                {facts.presses.map((press: string) => {
                  if (press === 'Accept ▾') {
                    return (
                      <span
                        className={`${styles.press} ${s.accept}`}
                        key={press}
                      >
                        <button
                          type="button"
                          className={s.primary}
                          onClick={() => choose('accept')}
                        >
                          Accept
                        </button>
                        <button
                          type="button"
                          className={s.arrow}
                          aria-label={CARD.howFar(number)}
                          aria-expanded={menu}
                          onClick={() => setMenu(!menu)}
                        >
                          <Chevron />
                        </button>
                      </span>
                    );
                  }
                  if (press === 'Merge' && review) {
                    return (
                      <button
                        type="button"
                        key={press}
                        className={s.primary}
                        onClick={() => choose('merge')}
                      >
                        Merge
                      </button>
                    );
                  }
                  if (press === 'ASK') {
                    return onAsk || (review && !changed) ? (
                      <button
                        ref={ask}
                        key={press}
                        className={s.ask}
                        type="button"
                        onClick={onAsk ?? (() => compose(true))}
                      >
                        {CARD.ask}
                      </button>
                    ) : null;
                  }
                  return (
                    <span key={press} className={styles.pressQuiet}>
                      {press}
                    </span>
                  );
                })}
                {facts.service === 'building' && (
                  <span className={styles.cardLine}>{CARD.building}</span>
                )}
                {failed && (
                  <span className={styles.cardLine}>
                    <Face
                      shape={MATES.fen.shape}
                      size={14}
                      tint={MATES.fen.tint}
                    />
                    {CARD.failed.fixing}
                  </span>
                )}
              </div>
            )}
        </div>
        {menu && <AcceptMenu number={number} choose={choose} />}
        {composing && (
          <div
            className={sample.composer}
            role="group"
            aria-label="Sample feedback"
          >
            <span className={sample.target}>
              On&nbsp;#{number} <strong>{name}</strong>
              <button
                type="button"
                aria-label="Cancel sample request"
                title="Cancel"
                onClick={() => compose(false)}
              >
                <Icon name="close" />
              </button>
            </span>
            Rename the button “Show gate and time” and show 7 pm next to{' '}
            {change.shows}.
            <span className={sample.sendRow}>
              Sample request
              <button
                ref={send}
                className={sample.send}
                type="button"
                onClick={() => choose('revised')}
              >
                Send <Icon name="send" size={16} />
              </button>
            </span>
          </div>
        )}
        {canTry && preview !== null && (
          <div hidden={!preview}>
            <Browser
              version={`#${number} ${name}`}
              button={changed ? 'Show gate and time' : undefined}
              shows={changed ? `${change.shows} · 7 pm` : change.shows}
              showMap={number === TWO_ANSWERS.change}
              booking={booking}
              preview={review}
            />
          </div>
        )}
      </div>
    </div>
  );
}
