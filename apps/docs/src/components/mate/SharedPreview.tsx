import React from 'react';
import styles from './figures.module.css';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { SHARED_PREVIEW } = require('./fixture.cjs');

type Part = { name: string; line: string; data?: boolean };

function Parts({ parts }: { parts: Part[] }) {
  return (
    <div className={styles.partRow}>
      {parts.map((part) => (
        <span className={`${styles.part} ${part.data ? styles.data : ''}`} key={part.name + part.line}>
          {part.name}
          <span>{part.line}</span>
        </span>
      ))}
    </div>
  );
}

/**
 * What a Preview reaches: two changes' website Previews in Pip's project both call Pip's main
 * preview of the API and its test data; Production is another project, with its own API and data,
 * and nothing points into it. Its text twin is convertSharedPreviewToMarkdown.
 */
export default function SharedPreview() {
  const s = SHARED_PREVIEW;
  return (
    <div className={styles.projects}>
      <div className={styles.project}>
        <span className={styles.projectHead}>{s.mate.head}</span>
        <Parts parts={s.mate.previews} />
        <span className={styles.calls}>{s.calls}</span>
        <Parts parts={s.mate.main} />
      </div>
      <div className={styles.project}>
        <span className={styles.projectHead}>{s.production.head}</span>
        <Parts parts={s.production.parts} />
        <span className={styles.calls}>{s.calls}</span>
        <Parts parts={s.production.data} />
      </div>
    </div>
  );
}
