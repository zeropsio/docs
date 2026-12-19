import React from 'react';
import styles from './mate.module.css';
import tokens from './tokens.module.css';
import { MateFace, PersonAvatar, ProjectIcon, StopGlyph } from './parts';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { FLOW } = require('./fixture.cjs');

type Step = {
  stop: string;
  region: 'mate' | 'zerops';
  press: string;
  pressKind?: 'chat';
  who: string;
  place: string;
};

const PLACE_INK = [styles.dotProgress, styles.dotReview, styles.dotMerged, styles.dotLive];

function StepCard({ step, index }: { step: Step; index: number }) {
  return (
    <li className={styles.step}>
      <div className={styles.stepHead}>
        <StopGlyph stop={index} />
        <span className={styles.stepName}>{step.stop}</span>
      </div>
      {step.pressKind === 'chat' ? (
        <span className={styles.pressChat}>{step.press}</span>
      ) : (
        <div className={styles.press}>
          <span className={styles.pressButton}>{step.press}</span>
          <span className={styles.who}>
            <PersonAvatar size={16} />
            <span>{step.who}</span>
          </span>
        </div>
      )}
      <span className={styles.placeChip}>
        <span aria-hidden="true" className={`${styles.placeDot} ${PLACE_INK[index]}`} />
        <span className={styles.placeName}>{step.place}</span>
      </span>
    </li>
  );
}

/**
 * How one code change moves in Zerops Mate: the four steps of a work card in
 * one row, the press that takes it to each and who presses it, the place it
 * runs, over two bands: Pip's own Zerops project and the separate ones.
 * Its text twin is convertMateFlowToMarkdown.
 */
export default function MateFlow() {
  const steps: Step[] = FLOW.steps;
  const mate = steps.filter((step) => step.region === 'mate');
  const zerops = steps.filter((step) => step.region === 'zerops');
  return (
    <figure aria-label={FLOW.caption} className={`${tokens.kit} ${styles.flow}`}>
      <div className={styles.regions}>
        <span aria-hidden="true" className={`${styles.band} ${styles.bandMate}`} />
        <span aria-hidden="true" className={`${styles.band} ${styles.bandZerops}`} />
        <section className={`${styles.region} ${styles.regionMate}`}>
          <header className={styles.regionHead}>
            <MateFace size={18} />
            <span className={styles.regionName}>{FLOW.regions.mate.name}</span>
          </header>
          <ol className={styles.steps}>
            {mate.map((step, index) => (
              <StepCard index={index} key={step.stop} step={step} />
            ))}
          </ol>
        </section>
        <section className={`${styles.region} ${styles.regionZerops}`}>
          <header className={styles.regionHead}>
            <span className={styles.regionIcon}>
              <ProjectIcon />
            </span>
            <span className={styles.regionName}>{FLOW.regions.zerops.name}</span>
          </header>
          <span className={styles.stage}>{FLOW.stage.chip}</span>
          <ol className={`${styles.steps} ${styles.stepsZerops}`} start={mate.length + 1}>
            {zerops.map((step, index) => (
              <StepCard index={mate.length + index} key={step.stop} step={step} />
            ))}
          </ol>
        </section>
      </div>
    </figure>
  );
}
