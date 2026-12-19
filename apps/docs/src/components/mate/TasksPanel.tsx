import React from 'react';
import styles from './kit.module.css';
import tokens from './tokens.module.css';
import { Face, Icon, Mark } from './parts';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { TASKS, CHANGES, MATES, WORDS, MATE } = require('./fixture.cjs');

/** The app bar's button that opens the panel: the Mate's tasks, how many, the dot of what waits. */
export function TasksButton({ count = 3, mark }: { count?: number; mark?: number }) {
  return (
    <span className={`${styles.secondary} ${styles.barButton}`}>
      {mark ? <Mark className={styles.markBar} n={mark} /> : null}
      <span className={styles.waitsIcon}>
        <Icon name="board" size={15} />
        <span aria-hidden="true" className={styles.countDot} />
      </span>
      {WORDS.tasks(MATE)}
      <span className={styles.countTag}>{count}</span>
    </span>
  );
}

/** The panel: the way a task goes with counts, then the tasks by step, each with its press. */
export function TasksBody() {
  const pip = MATES.pip;
  return (
    <div className={styles.tasks}>
      <div className={styles.tasksHead}>
        <b>{TASKS.title}</b>
        <span className={styles.spring} />
        <span className={styles.secondary}>
          <Icon name="board" size={14} />
          {WORDS.taskBoard}
        </span>
        <Icon name="close" size={15} />
      </div>
      <ol aria-label="The way a task goes" className={styles.way}>
        {TASKS.way.map((step: { name: string; kind?: string; count?: number }) => (
          <li className={styles.wayStep} key={step.name}>
            {step.kind === 'mate' ? (
              <Face shape={pip.shape} size={18} tint={pip.tint} />
            ) : (
              <span className={step.count === undefined ? styles.wayDot : styles.wayCount}>{step.count ?? ''}</span>
            )}
            <span className={styles.wayName}>{step.name}</span>
          </li>
        ))}
      </ol>
      {TASKS.groups.map((group: { name: string; rows: { number: number; press?: string; note?: string }[] }) => (
        <div className={styles.taskGroup} key={group.name}>
          <p className={styles.taskGroupName}>{group.name}</p>
          {group.rows.map((row) => (
            <p className={styles.taskRow} key={row.number}>
              <span className={styles.number}>#{row.number}</span>
              <span className={styles.changeTitle}>{CHANGES[row.number].title}</span>
              {row.note ? <span className={styles.builtOn}>{row.note}</span> : null}
              <span className={styles.spring} />
              {row.press ? <span className={styles.secondary}>{row.press}</span> : null}
              <Icon name="right" size={14} />
            </p>
          ))}
        </div>
      ))}
    </div>
  );
}

/**
 * Pip's tasks: the app bar's button and the panel it opens, Tasks to review,
 * with Drafts to approve and Ready to merge. Its text twin is
 * convertTasksPanelToMarkdown.
 */
export default function TasksPanel() {
  return (
    <figure aria-label={`${WORDS.tasks(MATE)}`} className={`${tokens.kit} ${styles.stage} ${styles.tasksStage}`}>
      <TasksButton />
      <TasksBody />
    </figure>
  );
}
