import React from 'react';
import styles from './kit.module.css';
import tokens from './tokens.module.css';
import { Face, Icon, Initial } from './parts';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { MATES, PEOPLE, WORDS } = require('./fixture.cjs');

/** The project's Mates, as cards: whose each is and what waits; `add` ends them with the offer of one more. */
export function MateCards({ add = false }: { add?: boolean }) {
  return (
    <div className={`${styles.mateCards} ${add ? styles.mateCardsAdd : ''}`}>
      {Object.keys(MATES).map((id) => {
        const mate = MATES[id];
        const yours = mate.owner === 'you';
        return (
          <div className={styles.mateCard} key={id}>
            <Face shape={mate.shape} size={34} tint={mate.tint} />
            <span className={styles.sideWords}>
              <span className={styles.sideFirst}>
                <b>{mate.name}</b>
                {yours ? (
                  <span className={styles.muted}>{WORDS.yours}</span>
                ) : (
                  <>
                    <Initial letter={PEOPLE[mate.owner].initial} size={16} />
                    <span className={styles.muted}>{PEOPLE[mate.owner].name}’s</span>
                  </>
                )}
              </span>
              {yours ? <span className={styles.toReview}>{WORDS.toReview(2)}</span> : <span className={styles.muted}>{WORDS.running}</span>}
            </span>
          </div>
        );
      })}
      {add ? (
        <div className={`${styles.mateCard} ${styles.mateAdd}`}>
          <span className={styles.mateAddPlus}>
            <Icon name="plus" size={16} />
          </span>
          <span className={styles.sideWords}>
            <b>{WORDS.addMate}</b>
            <span className={styles.muted}>{WORDS.addMateLine}</span>
          </span>
        </div>
      ) : null}
    </div>
  );
}

/**
 * The project page's Mates: whose each is and what waits, then the offer of one more. Its text twin
 * is convertProjectPageToMarkdown.
 */
export default function ProjectPage() {
  return (
    <figure aria-label="The Mates of the Night Walk project" className={`${tokens.kit} ${styles.stage}`}>
      <p className={`${styles.projHead} ${styles.projHeadFirst}`}>{WORDS.mates}</p>
      <MateCards add />
    </figure>
  );
}
