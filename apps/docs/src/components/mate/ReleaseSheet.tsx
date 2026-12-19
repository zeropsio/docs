import React from 'react';
import tokens from './tokens.module.css';
import styles from './figures.module.css';
import cues from './cues.module.css';
import { Face, Icon } from './parts';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { RELEASE, CHANGES, MATES } = require('./fixture.cjs');

/** One step of a release on one service, as it stands: done, running now, or still ahead. */
function Step({
  word,
  state,
}: {
  word: string;
  state: 'done' | 'now' | 'ahead';
}) {
  return (
    <span className={cues.step} data-state={state}>
      <span aria-hidden="true" className={cues.marker} />
      {word}
    </span>
  );
}

/**
 * The release card that Release in a conversation's top bar opens, at the docs scale: what goes
 * live (every merged change, whoever made it), what the release does to Production besides its
 * deploys, and the slide (`kind="next"`); or the same release on its way, its steps per service
 * (`kind="releasing"`). Its text twin is convertReleaseSheetToMarkdown.
 */
export default function ReleaseSheet({
  kind = 'next',
}: {
  kind?: 'next' | 'releasing';
}) {
  const r = RELEASE.next;
  const going = kind === 'releasing';
  return (
    <div
      className={`${tokens.kit} ${styles.card}`}
      role="group"
      aria-label={going ? r.releasing : r.title}
    >
      <div className={styles.cardHead}>
        <span className={styles.cardTitle}>
          {going ? r.releasing : r.title}
        </span>
        {going ? null : (
          <span
            aria-label={r.settings}
            className={styles.cardTool}
            role="img"
            title={r.settings}
          >
            <Icon name="settings" size={14} />
          </span>
        )}
      </div>
      <div className={styles.sheetPart}>
        <span className={styles.sheetHeading}>{r.goes}</span>
        {r.changes.map((change: { number: number; mate: string }) => (
          <span className={styles.goesRow} key={change.number}>
            <span className={styles.number}>#{change.number}</span>
            <span>{CHANGES[change.number].title}</span>
            <Face
              shape={MATES[change.mate].shape}
              size={14}
              tint={MATES[change.mate].tint}
            />
            <span className={styles.muted}>{MATES[change.mate].name}</span>
          </span>
        ))}
      </div>
      {r.effects.map((words: string) => (
        <p className={styles.cardLine} key={words}>
          {words}
        </p>
      ))}
      {going ? (
        <div className={cues.progress}>
          {r.services.map((service: { name: string; at: number }) => (
            <span className={cues.service} key={service.name}>
              <b>{service.name}</b>
              {r.steps.map((step: string[], index: number) => (
                <Step
                  key={step[0]}
                  state={
                    index < service.at
                      ? 'done'
                      : index === service.at
                        ? 'now'
                        : 'ahead'
                  }
                  word={
                    index < service.at
                      ? step[2]
                      : index === service.at
                        ? step[1]
                        : step[0]
                  }
                />
              ))}
            </span>
          ))}
        </div>
      ) : (
        <div className={styles.slide}>
          <span className={styles.slideKnob}>
            <Icon name="slide" size={13} />
          </span>
          <span>{r.slide}</span>
        </div>
      )}
      <div className={styles.popRow}>
        <span>{r.all}</span>
        <Icon name="arrow" size={12} />
      </div>
    </div>
  );
}
