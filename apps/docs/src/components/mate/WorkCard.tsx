import React, { useRef, useState } from 'react';
import delivery from './delivery.module.css';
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

type Decision = 'accept' | 'auto' | 'merge' | 'feedback';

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
  const facts = CARD.states[state] ?? CARD.states.draft;
  const name = title ?? titleOf(number);
  const change = CHANGES[number];
  const base = change?.builtOn ?? 8;
  const failed = facts.line === 'failed';
  const review =
    facts.at === 1 && facts.service === 'running' && Boolean(change?.shows);
  const booking = review && number === 1;
  // null means the local browser hasn't opened yet. Closing and reopening keeps its sample data.
  const [preview, setPreview] = useState<boolean | null>(null);
  const [menu, setMenu] = useState(false);
  const [decision, setDecision] = useState<Decision | null>(null);
  const result = useRef<HTMLDivElement>(null);
  const exercise =
    facts.menu || review || (facts.at === 0 && facts.service === 'running');
  const merged = decision === 'auto' || decision === 'merge';
  const at = merged ? 2 : decision === 'accept' ? 1 : facts.at;
  const waits = !decision && facts.waits;

  function choose(action: Decision | null) {
    setMenu(false);
    setPreview(null);
    setDecision(action);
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
                  : decision === 'feedback'
                    ? `On #${number} ${name}`
                    : `Preview #${number} is ready.`}
              </strong>
              {decision === 'accept' &&
                'The build passed. Try the Preview below before deciding whether to merge.'}
              {decision === 'feedback' &&
                'Sending feedback to Fen on this change returns it to In progress.'}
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
          {!decision && !facts.menu && facts.service === 'running' && (
            <div className={styles.cardRow}>
              {review || onOpen ? (
                <button
                  type="button"
                  className={s.site}
                  aria-label={`${preview ? 'Close' : 'Open'} ${CARD.service} in ${review ? 'Preview' : 'Draft'} #${number}`}
                  aria-expanded={review ? Boolean(preview) : undefined}
                  onClick={onOpen ?? (() => setPreview(!preview))}
                >
                  {service}
                </button>
              ) : (
                <span className={s.site}>{service}</span>
              )}
              {review && (
                <span className={s.hint}>
                  {preview ? `Preview #${number}` : 'Try the Preview'}
                </span>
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
          {!decision &&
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
                    return onAsk || review ? (
                      <button
                        key={press}
                        className={s.ask}
                        type="button"
                        onClick={onAsk ?? (() => choose('feedback'))}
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
        {review && preview !== null && (
          <div hidden={!preview}>
            <Browser
              version={`Preview #${number} · ${name}`}
              shows={change.shows}
              showMap={number === TWO_ANSWERS.change}
              booking={booking}
              preview
            />
          </div>
        )}
      </div>
    </div>
  );
}
