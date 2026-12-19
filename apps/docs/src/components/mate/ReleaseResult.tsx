import React from 'react';
import tokens from './tokens.module.css';
import styles from './figures.module.css';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { RELEASE_RESULT } = require('./fixture.cjs');

type Service = { name: string; steps: string[]; failed?: boolean };

/**
 * A release where one service failed, at the docs scale: each service's steps, web live and api
 * stopped at its deploy with Run again, and the line that says where it failed. Its text twin is
 * convertReleaseResultToMarkdown.
 */
export default function ReleaseResult() {
  const r = RELEASE_RESULT;
  return (
    <div className={`${tokens.kit} ${styles.card}`} role="group" aria-label={r.title}>
      <div className={styles.cardHead}>
        <span className={styles.cardTitle}>{r.title}</span>
      </div>
      {r.services.map((service: Service) => (
        <span className={styles.serviceSteps} key={service.name}>
          <b>{service.name}</b>
          {service.steps.map((step, index) => {
            const failed = service.failed && index === service.steps.length - 1;
            return (
              <span className={`${styles.stopItem} ${failed ? styles.risk : ''}`} key={step}>
                <span aria-hidden="true" className={failed ? styles.failDot : styles.okDot} />
                {step}
              </span>
            );
          })}
          {service.failed ? <span className={styles.pressQuiet}>{r.runAgain}</span> : null}
        </span>
      ))}
      <p className={styles.cardLine}>{r.line}</p>
      <div className={styles.cardRow}>
        <span className={styles.press}>{r.ask}</span>
      </div>
    </div>
  );
}
