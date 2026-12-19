import React from 'react';
import styles from './kit.module.css';
import tokens from './tokens.module.css';
import { Chevron, Face, Icon, Initial, StopGlyph } from './parts';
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

/** The slide that releases: nothing goes out before it reaches its end. */
function Slide({ tag }: { tag: string }) {
  return (
    <div className={styles.slide}>
      <span className={styles.slideKnob}>
        <Icon name="slide" size={15} />
      </span>
      <span className={styles.slideWords}>{RELEASE.next.slide(tag)}</span>
      <span aria-hidden="true" className={styles.slideDots}>
        ······
      </span>
      <Icon name="globe" size={15} />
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
        <Slide tag={words.tag} />
        <p className={styles.relFoot}>
          {words.all} <Icon name="arrow" size={13} />
        </p>
      </div>
    </div>
  );
}

/** A sheet's head: the project it belongs to, its title and its close. */
function SheetHead({ title }: { title: string }) {
  return (
    <>
      <p className={styles.trail}>
        {PROJECT.name} <Icon name="right" size={13} />
      </p>
      <p className={styles.sheetHead}>
        <span className={styles.sheetTitle}>{title}</span>
        <Icon name="close" size={16} />
      </p>
    </>
  );
}

/** The steps the platform takes after your press, each a ring still ahead. */
function StepsAhead({ steps, tag }: { steps: string[]; tag: string }) {
  return (
    <ol className={styles.process}>
      {steps.map((step) => (
        <li className={styles.processStep} key={step}>
          <span aria-hidden="true" className={styles.ring} />
          <span>{step}</span>
          {step === 'Set up Production' ? <span className={styles.partTag}>{PROJECT.service}</span> : null}
          {step === 'Deploy' ? (
            <>
              <span className={styles.spring} />
              <code className={styles.stepTag}>{tag}</code>
            </>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

/** What goes out at a sheet's foot: its count, then each change with the service it changes. */
function SheetGoesOut({ words, changes }: { words: string; changes: number[] }) {
  return (
    <div className={styles.sheetGoes}>
      <p className={styles.sheetGoesHead}>
        <Chevron />
        <b>{words}</b>
        <span className={styles.countTag}>{changes.length}</span>
      </p>
      {changes.map((number) => (
        <p className={styles.sheetGoesRow} key={number}>
          <span className={styles.number}>#{number}</span>
          <span className={styles.changeTitle}>{CHANGES[number].title}</span>
          <span className={styles.spring} />
          <span className={styles.partTag}>{PROJECT.service}</span>
        </p>
      ))}
    </div>
  );
}

/** The Put it live sheet: who it is for, your press, the steps that set up Production, what goes out. */
function PutItLive() {
  const words = RELEASE.first;
  return (
    <div className={styles.sheet}>
      <SheetHead title={words.title} />
      <div className={styles.askStep}>
        <p className={styles.askHead}>
          <span aria-hidden="true" className={styles.askDot} />
          <b>{words.ask}</b>
        </p>
        <div className={styles.choices}>
          {words.choices.map((choice: { title: string; figures: string }) => (
            <span className={styles.choice} key={choice.title}>
              <b>{choice.title}</b>
              <span className={styles.muted}>{choice.figures}</span>
            </span>
          ))}
        </div>
      </div>
      <div className={styles.yourStep}>
        <Initial letter={PEOPLE.you.initial} size={24} />
        <span className={styles.held}>{words.title}</span>
      </div>
      <StepsAhead steps={words.steps} tag={words.tag} />
      <SheetGoesOut changes={words.changes} words={words.whatGoesOut} />
    </div>
  );
}

/** The sheet the words Next release open: Release vN, your slide, the steps after it, what goes out. */
function ReleaseVersion() {
  const words = RELEASE.sheet;
  return (
    <div className={styles.sheet}>
      <SheetHead title={words.title(words.tag)} />
      <div className={styles.yourStep}>
        <Initial letter={PEOPLE.you.initial} size={24} />
        <span className={styles.yourSlide}>
          <Slide tag={words.tag} />
          <span className={styles.another}>{words.another}</span>
        </span>
      </div>
      <StepsAhead steps={words.steps} tag={words.tag} />
      <SheetGoesOut changes={words.changes} words={words.whatGoesOut} />
    </div>
  );
}

/**
 * A release, three ways: `kind="next"`, the card the Release button opens
 * (What goes out, then slide to release vN); `kind="sheet"`, the sheet the
 * words Next release open, titled Release vN; `kind="first"`, the Put it live
 * sheet that sets up Production (Who is it for?). Its text twin is
 * convertReleaseSheetToMarkdown.
 */
export default function ReleaseSheet({ kind = 'next' }: { kind?: string }) {
  const label =
    kind === 'first' ? 'The Put it live sheet' : kind === 'sheet' ? 'The release sheet' : 'The release card';
  return (
    <figure aria-label={label} className={`${tokens.kit} ${styles.stage} ${styles.relStage}`}>
      {kind === 'first' ? <PutItLive /> : kind === 'sheet' ? <ReleaseVersion /> : <NextRelease />}
    </figure>
  );
}
