import React from 'react';
import tokens from './tokens.module.css';
import styles from './figures.module.css';
import cues from './cues.module.css';
import { Chevron, Face, Icon, StopGlyph } from './parts';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const fixture = require('./fixture.cjs');
const { CARD, STOPS, CHANGES, MATES, titleOf, releaseOf } = fixture;

/** The four stops as a work card draws them: behind, here (with the amber dot when the next press is yours), ahead. */
export function StepRow({
  at,
  waits = false,
}: {
  at: number;
  waits?: boolean;
}) {
  return (
    <span className={styles.stops}>
      {STOPS.map((name: string, index: number) => (
        <span
          className={`${styles.stopItem} ${index === at ? styles.stopHere : ''}`}
          key={name}
        >
          <StopGlyph
            size={12}
            stop={index}
            tone={index < at ? 'passed' : index === at ? 'own' : 'ahead'}
          />
          {name}
          {index === at && waits ? (
            <span aria-label="waits on you" className={styles.waitsDot} />
          ) : null}
        </span>
      ))}
    </span>
  );
}

/** A service tile on the card: the copy to open, or what it does while there is nothing to open. */
function Service({ kind }: { kind: 'running' | 'building' }) {
  return kind === 'building' ? (
    <span className={styles.service}>
      <span aria-hidden="true" className={styles.busyDot} />
      <span className={styles.muted}>{CARD.building}</span>
    </span>
  ) : (
    <span className={`${styles.service} ${cues.target}`}>
      <span aria-hidden="true" className={styles.okDot} />
      <b>{CARD.service}</b>
      <span className={styles.muted}>{CARD.running}</span>
      <Icon name="open" size={12} />
    </span>
  );
}

function AcceptMenu({ number }: { number: number }) {
  return (
    <div className={styles.menu}>
      <div className={styles.menuHead}>{CARD.howFar(number)}</div>
      {CARD.accepts.map((choice: { label: string; tip: string }) => (
        <div className={styles.menuItem} key={choice.label}>
          <span className={styles.menuLabel}>{choice.label}</span>
          <span className={styles.menuTip}>{choice.tip}</span>
        </div>
      ))}
    </div>
  );
}

/**
 * A change's work card as it stands in the conversation, at the docs scale, in one of the states
 * the guides walk through (CARD.states in fixture.cjs). It sits in a Figure. Its text twin is
 * convertWorkCardToMarkdown.
 */
export default function WorkCard({
  state = 'draft',
  number = CARD.number,
  title,
  bare = false,
}: {
  state?: string;
  number?: number;
  title?: string;
  /** without its presses, where a picture shows only how far it is and what it runs */
  bare?: boolean;
}) {
  const facts = CARD.states[state] ?? CARD.states.draft;
  const name = title ?? titleOf(number);
  const base = CHANGES[number]?.builtOn ?? 8;
  return (
    <div
      aria-label={`Work card #${number}, ${STOPS[facts.at]}`}
      className={`${tokens.kit} ${styles.card}`}
      role="group"
    >
      <div className={styles.cardHead}>
        <span className={styles.number}>#{number}</span>
        <span className={styles.cardTitle}>{name}</span>
      </div>
      {facts.crop ? null : <StepRow at={facts.at} waits={facts.waits} />}
      {facts.line === 'making' ? (
        <p className={styles.cardLine}>
          <Face shape={MATES.pip.shape} size={14} tint={MATES.pip.tint} />{' '}
          {CARD.making.line} {CARD.making.next}
        </p>
      ) : null}
      {facts.service ? (
        <div className={styles.cardRow}>
          <Service kind={facts.service} />
          {facts.service === 'running' && (
            <span className={cues.hint}>
              {facts.at === 1 ? 'Try the Preview first' : 'Open the Draft'}
            </span>
          )}
        </div>
      ) : null}
      {facts.line === 'live' ? (
        <p className={styles.cardLine}>
          {CARD.merged(number)} · {CARD.liveIn}{' '}
          <code className={styles.tag}>{releaseOf(number)?.tag}</code>
        </p>
      ) : null}
      {facts.line === 'failed' ? (
        <p className={styles.cardLine}>
          <b className={styles.risk}>{CARD.failed.cause}</b>{' '}
          <Face shape={MATES.pip.shape} size={14} tint={MATES.pip.tint} />{' '}
          {CARD.failed.fixing}
        </p>
      ) : null}
      {facts.line === 'waits' ? (
        <>
          <p className={styles.cardLine}>{CARD.waitsOn(base).line}</p>
          <p className={styles.cardLine}>
            {CARD.builtOn} <span className={styles.number}>#{base}</span>{' '}
            {titleOf(base)}
          </p>
          <div className={styles.cardRow}>
            <span className={styles.pressOff}>{CARD.waitsOn(base).word}</span>
          </div>
        </>
      ) : null}
      {facts.presses.length > 0 && !bare ? (
        <div className={styles.cardRow}>
          {facts.presses.map((press: string) => {
            return press === 'Accept ▾' ? (
              <span className={styles.press} key={press}>
                Accept
                <Chevron />
              </span>
            ) : press === 'ASK' ? (
              <span className={styles.pressQuiet} key={press}>
                {CARD.ask}
              </span>
            ) : (
              <span
                className={press === 'Merge' ? styles.press : styles.pressQuiet}
                key={press}
              >
                {press}
              </span>
            );
          })}
        </div>
      ) : null}
      {facts.menu ? <AcceptMenu number={number} /> : null}
    </div>
  );
}
