import React from 'react';
import styles from './figures.module.css';
import WorkCard from './WorkCard';
import Browser from './Browser';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { TWO_ANSWERS } = require('./fixture.cjs');

/**
 * The first page's picture: two answers at the same moment. In Mate, change #8 runs as a Draft you
 * can try; at the visitors' address, Production still runs the release they had. Side by side at
 * 560 px of frame and above, stacked below. Its text twin is convertTwoAnswersToMarkdown.
 */
export default function TwoAnswers() {
  const t = TWO_ANSWERS;
  return (
    <div className={styles.two}>
      <div className={styles.side}>
        <span className={styles.sideHead}>
          {t.mate.head}
          <span className={styles.sideLine}>{t.mate.line}</span>
        </span>
        <WorkCard bare number={t.change} state="draft" title={t.title} />
        <Browser address={t.mate.address} shows={t.mate.shows} />
      </div>
      <div className={styles.side}>
        <span className={styles.sideHead}>
          {t.visitors.head}
          <span className={styles.sideLine}>{t.visitors.line}</span>
        </span>
        <Browser address={t.visitors.address} shows={t.visitors.shows} tag={t.visitors.tag} />
      </div>
    </div>
  );
}
