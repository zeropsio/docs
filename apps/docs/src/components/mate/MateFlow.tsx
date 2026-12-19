import React from 'react';
import styles from './mate.module.css';
import { MateFace, OpenArrow, PersonAvatar, ProjectIcon, StopGlyph } from './parts';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { FLOW } = require('./content.cjs');

type Step = {
  stop: string;
  region: 'mate' | 'zerops';
  press: string;
  pressKind?: 'chat';
  who: string;
  first?: string;
  firstNote?: string;
  seen: string;
  seenNot: string;
  place: string;
};

function StepCard({ step, index, reach }: { step: Step; index: number; reach: 'none' | 'near' | 'far' }) {
  return (
    <li className={styles.step} data-reach={reach}>
      <div className={styles.stepHead}>
        <StopGlyph stop={index} />
        <span className={styles.stepName}>{step.stop}</span>
      </div>
      <div className={styles.press}>
        {step.pressKind === 'chat' ? (
          <span className={styles.pressChat}>
            <PersonAvatar size={16} />
            {step.press}
          </span>
        ) : (
          <>
            <span className={styles.pressButton}>{step.press}</span>
            <span className={styles.who}>
              <PersonAvatar size={16} />
              <span>{step.who}</span>
            </span>
          </>
        )}
        {step.first === undefined ? null : (
          <span className={styles.first}>
            First time: <strong>{step.first}</strong>, {step.firstNote}
          </span>
        )}
      </div>
      <p className={styles.does}>
        {index === 0 ? (
          <span className={styles.inlineFace}>
            <MateFace size={16} />
          </span>
        ) : null}
        {step.seen}
      </p>
      <p className={styles.doesNot}>{step.seenNot}</p>
      <span className={styles.placeChip}>
        <span aria-hidden="true" className={styles.okDot} />
        <span className={styles.placeName}>{step.place}</span>
        <OpenArrow />
      </span>
    </li>
  );
}

/**
 * How one code change moves in Zerops Mate: the four steps of a work card, the
 * press that takes it to each and who presses it, what runs there, and which
 * Zerops project it runs in. Its text twin is convertMateFlowToMarkdown.
 */
export default function MateFlow() {
  const steps: Step[] = FLOW.steps;
  const mate = steps.filter((step) => step.region === 'mate');
  const zerops = steps.filter((step) => step.region === 'zerops');
  return (
    <figure aria-label={FLOW.caption} className={styles.flow}>
      <figcaption className={styles.flowHead}>
        <span className={styles.number}>#{FLOW.number}</span>
        <span className={styles.flowTitle}>{FLOW.title}</span>
        <span className={styles.flowCaption}>{FLOW.caption}</span>
      </figcaption>
      <div className={styles.regions}>
        <section className={`${styles.region} ${styles.regionMate}`}>
          <header className={styles.regionHead}>
            <MateFace size={18} />
            <span className={styles.regionName}>{FLOW.regions.mate.name}</span>
            <span className={styles.regionNote}>{FLOW.regions.mate.note}</span>
          </header>
          <ol className={`${styles.steps} ${styles.stepsMate}`}>
            {mate.map((step, index) => (
              <StepCard index={index} key={step.stop} reach={index === 0 ? 'none' : 'near'} step={step} />
            ))}
          </ol>
        </section>
        <section className={`${styles.region} ${styles.regionZerops}`}>
          <header className={styles.regionHead}>
            <span className={styles.regionIcon}>
              <ProjectIcon />
            </span>
            <span className={styles.regionName}>{FLOW.regions.zerops.name}</span>
            <span className={styles.regionNote}>{FLOW.regions.zerops.note}</span>
          </header>
          <div className={styles.zeropsBody}>
            <div className={styles.stage}>
              <span className={styles.stageName}>{FLOW.stage.name}</span>
              <span>{FLOW.stage.note}</span>
            </div>
            <ol className={styles.steps} start={mate.length + 1}>
              {zerops.map((step, index) => (
                <StepCard index={mate.length + index} key={step.stop} reach="far" step={step} />
              ))}
            </ol>
          </div>
        </section>
      </div>
    </figure>
  );
}
