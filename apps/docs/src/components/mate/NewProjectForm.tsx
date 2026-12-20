import React from 'react';
import { NEW_PROJECT } from './fixture.cjs';
import { Icon } from './parts';
import styles from './firstAction.module.css';

/** Match the exact message to the person or setting that can clear it. */
export default function NewProjectForm() {
  return (
    <div
      data-diagram=""
      className={styles.blockers}
      role="group"
      aria-label="The New project form when something stops it"
    >
      <div className={styles.issue}>
        <div>
          <strong>
            <Icon name="key" size={18} /> Your permissions
          </strong>
          The form is missing.
        </div>
        <div className={styles.message}>{NEW_PROJECT.rights}</div>
      </div>
      <div className={styles.issue}>
        <div>
          <strong>
            <Icon name="folder" size={18} /> Project limit
          </strong>
          {NEW_PROJECT.start} is disabled.
        </div>
        <div className={styles.message}>
          {NEW_PROJECT.limit} <strong>{NEW_PROJECT.credit}</strong>
        </div>
      </div>
    </div>
  );
}
