import React from 'react';
import styles from './kit.module.css';
import tokens from './tokens.module.css';
import { Icon } from './parts';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { MERGING } = require('./fixture.cjs');

function Radios({ choices }: { choices: string[] }) {
  return (
    <span className={styles.radios}>
      {choices.map((choice, index) => (
        <span className={styles.radioRow} key={choice}>
          <span aria-hidden="true" className={`${styles.radio} ${index === 0 ? styles.radioOn : ''}`} />
          {choice}
        </span>
      ))}
    </span>
  );
}

/**
 * The dialog Manage merging opens on the project page: who can merge and
 * release, everyone working on the project or the people picked, and where
 * new work starts while a change waits to be merged. The first choice of each
 * is the one set. Its text twin is convertMergingDialogToMarkdown.
 */
export default function MergingDialog() {
  return (
    <figure aria-label={MERGING.title} className={`${tokens.kit} ${styles.stage}`}>
      <div className={`${styles.sheet} ${styles.dialog}`}>
        <p className={styles.sheetHead}>
          <span className={styles.sheetTitle}>{MERGING.title}</span>
          <Icon name="close" size={16} />
        </p>
        <p className={styles.muted}>{MERGING.line}</p>
        <Radios choices={MERGING.choices} />
        <p>
          <span className={styles.secondary}>{MERGING.save}</span>
        </p>
        <span aria-hidden="true" className={styles.dialogRule} />
        <p>
          <b>{MERGING.newWork.title}</b>
        </p>
        <Radios choices={MERGING.newWork.choices} />
      </div>
    </figure>
  );
}
