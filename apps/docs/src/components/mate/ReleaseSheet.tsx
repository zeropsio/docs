import React from 'react';
import styles from './kit.module.css';
import tokens from './tokens.module.css';
import { Face, Icon, Initial, StopGlyph } from './parts';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { RELEASE, CHANGES, PROJECT, MATES, PEOPLE } = require('./fixture.cjs');

function GoesOut({ words, changes }: { words: string; changes: number[] }) {
  const pip = MATES.pip;
  return (
    <div className={styles.goesOut}>
      <p className={styles.goesHead}>
        {words} <span className={styles.countTag}>{changes.length}</span>
      </p>
      {changes.map((number) => (
        <p className={styles.goesRow} key={number}>
          <StopGlyph size={14} stop={2} />
          <span className={styles.goesNumber}>#{number}</span>
          <span className={styles.changeTitle}>{CHANGES[number].title}</span>
          <Face shape={pip.shape} size={16} tint={pip.tint} />
        </p>
      ))}
    </div>
  );
}

/** The release card the Release button opens: what goes out and the slide. */
function NextRelease() {
  const words = RELEASE.next;
  return (
    <div className={styles.relAnchor}>
      <span className={`${styles.secondary} ${styles.relButton}`}>
        Release <Icon name="up" size={13} />
      </span>
      <div className={styles.relCard}>
        <p className={styles.relTitle}>{words.title}</p>
        <p className={styles.relHost}>
          <span aria-hidden="true" className={styles.okDot} />
          {PROJECT.address}
        </p>
        <GoesOut changes={words.changes} words={words.whatGoesOut} />
        <div className={styles.slide}>
          <span className={styles.slideKnob}>
            <Icon name="slide" size={15} />
          </span>
          <span className={styles.slideWords}>{words.slide(words.tag)}</span>
          <span aria-hidden="true" className={styles.slideDots}>
            ······
          </span>
          <Icon name="globe" size={15} />
        </div>
        <p className={styles.relFoot}>
          {words.all} <Icon name="arrow" size={13} />
        </p>
      </div>
    </div>
  );
}

/** The Put it live sheet: who it is for, its steps, what goes out. */
function PutItLive() {
  const words = RELEASE.first;
  return (
    <div className={styles.sheet}>
      <p className={styles.trail}>
        {PROJECT.name} <Icon name="right" size={13} />
      </p>
      <p className={styles.sheetTitle}>{words.title}</p>
      <p className={styles.ask}>{words.ask}</p>
      <div className={styles.choices}>
        {words.choices.map((choice: { title: string; figures: string; chosen?: boolean }) => (
          <span className={`${styles.choice} ${choice.chosen ? styles.chosen : ''}`} key={choice.title}>
            <span aria-hidden="true" className={styles.radio} />
            <span className={styles.sideWords}>
              <b>{choice.title}</b>
              <span className={styles.muted}>{choice.figures}</span>
            </span>
          </span>
        ))}
      </div>
      <ol className={styles.process}>
        {words.steps.map((step: string, index: number) => (
          <li className={styles.processStep} key={step}>
            <span aria-hidden="true" className={index === 0 ? styles.ringOn : styles.ring} />
            {index === 0 ? (
              <>
                <span className={styles.primary}>{step}</span>
                <Initial letter={PEOPLE.you.initial} size={18} />
              </>
            ) : (
              <span className={styles.muted}>{step === 'Deploy' ? `${step} ${words.tag}` : step}</span>
            )}
          </li>
        ))}
      </ol>
      <GoesOut changes={words.changes} words={words.whatGoesOut} />
    </div>
  );
}

/**
 * A release, two ways: `kind="next"`, the card the Release button opens
 * (What goes out, then slide to release vN); `kind="first"`, the Put it live
 * sheet that sets up Production (Who is it for?). Its text twin is
 * convertReleaseSheetToMarkdown.
 */
export default function ReleaseSheet({ kind = 'next' }: { kind?: string }) {
  return (
    <figure
      aria-label={kind === 'first' ? 'The Put it live sheet' : 'The release card'}
      className={`${tokens.kit} ${styles.stage} ${styles.relStage}`}
    >
      {kind === 'first' ? <PutItLive /> : <NextRelease />}
    </figure>
  );
}
