import React from 'react';
import styles from './mate.module.css';
import tokens from './tokens.module.css';
import { Chevron, Face, StopGlyph, WaitsOnYou } from './parts';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { CARD, STOPS, CHANGES, MATES, titleOf, releaseOf } = require('./fixture.cjs');

type CardState = 'draft' | 'accept' | 'review' | 'merged' | 'waits' | 'failed' | 'live';

/** A row of the four stops, as a work card draws it. */
export function StepRow({ at, waits, reach }: { at: number; waits?: boolean; reach?: number }) {
  return (
    <span className={styles.stepRow}>
      {STOPS.map((name: string, index: number) => {
        const tone = index < at ? 'passed' : index === at ? 'own' : 'ahead';
        const glyph = <StopGlyph size={14} stop={index} tone={reach !== undefined && index <= reach ? 'own' : tone} />;
        return (
          <React.Fragment key={name}>
            {index === 0 ? null : <span aria-hidden="true" className={index <= at ? styles.trackWalked : styles.track} />}
            <span aria-label={reach === undefined ? undefined : name} className={styles.stop} data-here={index === at ? '' : undefined}>
              {index === at && waits ? <WaitsOnYou>{glyph}</WaitsOnYou> : glyph}
              {reach === undefined ? (
                <span className={index === at ? styles.stopHere : styles.stopName}>{name}</span>
              ) : null}
            </span>
          </React.Fragment>
        );
      })}
    </span>
  );
}

function AcceptMenu({ number }: { number: number }) {
  return (
    <div className={styles.menu} role="presentation">
      <div className={styles.menuHead}>{CARD.howFar(number)}</div>
      {CARD.accepts.map((choice: { label: string; tip: string; reach: number }) => (
        <div className={styles.menuItem} key={choice.label}>
          <span className={styles.menuWords}>
            <span className={styles.menuLabel}>{choice.label}</span>
            <span className={styles.menuTip}>{choice.tip}</span>
          </span>
          <span aria-hidden="true" className={styles.menuReach}>
            <StepRow at={0} reach={choice.reach} />
          </span>
        </div>
      ))}
    </div>
  );
}

/**
 * A work card as it stands in Pip's conversation, in one of the states the
 * pages walk through; `inline` draws it inside another picture (ChatThread),
 * without its own ground. Its text twin is convertWorkCardToMarkdown.
 */
export default function WorkCard({
  state = 'draft',
  number = CARD.number,
  title,
  inline = false,
}: {
  state?: CardState;
  number?: number;
  title?: string;
  inline?: boolean;
}) {
  const facts = CARD.states[state];
  title = title ?? titleOf(number);
  return (
    <div className={inline ? styles.cardInline : `${tokens.kit} ${styles.cardStage}`}>
      <div aria-label={`Work card #${number}, ${STOPS[facts.at]}`} className={styles.card} role="group">
        <div className={styles.cardHead}>
          <span className={styles.number}>#{number}</span>
          <span className={styles.cardTitle}>{title}</span>
          <span aria-hidden="true" className={styles.cardTools}>
            <svg fill="none" height="14" stroke="currentColor" strokeLinecap="round" strokeWidth={2} viewBox="0 0 24 24" width="14">
              <path d="m7 20 5-5 5 5M7 4l5 5 5-5" />
            </svg>
            <svg fill="currentColor" height="14" viewBox="0 0 24 24" width="14">
              <circle cx="5" cy="12" r="1.6" />
              <circle cx="12" cy="12" r="1.6" />
              <circle cx="19" cy="12" r="1.6" />
            </svg>
          </span>
        </div>
        {facts.crop ? null : (
          <div className={styles.cardSteps}>
            <StepRow at={facts.at} waits={facts.waits} />
            {facts.waits ? <span className={styles.needsYou}>{CARD.needsYou}</span> : null}
          </div>
        )}
        {facts.service ? (
          <div className={styles.cardDraft}>
            <span className={styles.cardMeta}>{CARD.owner}</span>
            <span className={styles.serviceChip}>
              <span aria-hidden="true" className={styles.okDot} />
              <span className={styles.serviceName}>{CARD.service}</span>
              <span className={styles.serviceState}>{CARD.serviceState}</span>
            </span>
          </div>
        ) : null}
        {facts.tile ? (
          <div className={styles.cardDraft}>
            <span className={styles.serviceChip}>
              <span aria-hidden="true" className={styles.okDot} />
              <span className={styles.serviceName}>{CARD.service}</span>
              <span className={styles.serviceState}>{CARD.serviceState}</span>
            </span>
          </div>
        ) : null}
        {facts.line === 'merged' ? <p className={styles.cardLine}>{CARD.merged}</p> : null}
        {facts.line === 'live' ? (
          <p className={styles.cardLine}>
            {CARD.liveIn} <code className={styles.cardVersion}>{releaseOf(number)?.tag}</code>
          </p>
        ) : null}
        {facts.line === 'failed' ? (
          <p className={styles.cardCause}>
            <span className={styles.causeWords}>{CARD.failed.cause}</span>
            <Face shape={MATES.pip.shape} size={16} tint={MATES.pip.tint} />
            <span>{CARD.failed.fixing(MATES.pip.name)}</span>
          </p>
        ) : null}
        {facts.line === 'waits' ? (
          <>
            <p className={styles.cardLine}>{CARD.waitsOn(CHANGES[number]?.builtOn ?? 8).line}</p>
            <p className={styles.relation}>
              <span className={styles.relationWord}>{CARD.builtOn}</span>
              <span className={styles.number}>#{CHANGES[number]?.builtOn ?? 8}</span>
              <span>{titleOf(CHANGES[number]?.builtOn ?? 8)}</span>
            </p>
            <div className={styles.cardPresses}>
              <span className={styles.waitsWord}>{CARD.waitsOn(CHANGES[number]?.builtOn ?? 8).word}</span>
            </div>
          </>
        ) : null}
        {facts.presses.length > 0 ? (
          <div className={styles.cardPresses}>
            {facts.presses.includes('Accept ▾') ? (
              <span className={styles.split}>
                <span className={styles.splitMain}>Accept</span>
                <span className={`${styles.splitMore} ${facts.menu ? styles.splitOpen : ''}`}>
                  <Chevron />
                </span>
              </span>
            ) : null}
            {facts.presses.includes('Merge') ? <span className={styles.primary}>Merge</span> : null}
            {facts.presses.includes('Put it live') ? <span className={styles.secondary}>{CARD.putLive}</span> : null}
            {facts.presses.includes('ASK') ? (
              <span className={styles.ask}>{CARD.ask}</span>
            ) : null}
          </div>
        ) : null}
        {facts.menu ? <AcceptMenu number={number} /> : null}
      </div>
    </div>
  );
}
