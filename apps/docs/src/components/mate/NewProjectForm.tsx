import React from 'react';
import styles from './kit.module.css';
import tokens from './tokens.module.css';
import { Face, Icon } from './parts';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { NEW_PROJECT, MATES } = require('./fixture.cjs');

/** Fen's face as the form shows it, large, with the pencil that renames it. */
function FormFace() {
  const fen = MATES.fen;
  return (
    <span className={styles.formFace}>
      <Face shape={fen.shape} size={40} tint={fen.tint} />
      <span className={styles.formPencil}>
        <Icon name="pencil" size={11} />
      </span>
    </span>
  );
}

/**
 * The New project form as it says what stops it, two ways side by side:
 * someone without the right to create projects sees the reason in the
 * form's place; an organization at Zerops' project limit sees the line under
 * Start a project, which waits. Its text twin is convertNewProjectFormToMarkdown.
 */
export default function NewProjectForm() {
  return (
    <figure
      aria-label="The New project form when something stops it"
      className={`${tokens.kit} ${styles.stage}`}
    >
      <div className={styles.formPair}>
        <div className={styles.formPane}>
          <FormFace />
          <p className={styles.formClosed}>{NEW_PROJECT.rights}</p>
        </div>
        <div className={styles.formPane}>
          <FormFace />
          <span className={styles.formField}>{NEW_PROJECT.name}</span>
          <span className={styles.formStart}>{NEW_PROJECT.start}</span>
          <p className={styles.formLimit}>
            {NEW_PROJECT.limit}{' '}
            <span className={styles.formLink}>{NEW_PROJECT.credit}</span>
          </p>
        </div>
      </div>
    </figure>
  );
}
