import React from 'react';
import styles from './kit.module.css';
import tokens from './tokens.module.css';
import { MenuBody } from './MateSidebar';
import { Composer, Messages } from './ChatThread';
import { ProjectBody } from './ProjectPage';
import { TasksBody, TasksButton } from './TasksPanel';
import { Face, Icon, Mark } from './parts';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { FRAME, MATES, PROJECT, WORDS } = require('./fixture.cjs');

/** The marks a frame shows, numbered in reading order. */
export function frameMarks(main: string, tasks: boolean): string[] {
  return main === 'project' ? ['menu', 'project'] : tasks ? ['menu', 'conversation', 'bar'] : ['menu', 'conversation', 'card', 'bar'];
}

/** The menu a frame shows: Pip alone for the first project's conversations, else the whole roster. */
export function frameMenu(thread: string): string {
  return thread === 'first' || thread === 'hero' ? 'first' : 'rows';
}

/**
 * The whole Mate screen as a newcomer meets it: the menu on the left
 * (projects, Mates, a group, a crew), the app bar, and the main area with
 * Pip's conversation (`main="chat"`) or the project page (`main="project"`).
 * `tasks="open"` opens Pip's tasks over it; `marks="true"` numbers where
 * things are and lists them under the picture. Its text twin is
 * convertAppFrameToMarkdown.
 */
export default function AppFrame({
  main = 'chat',
  thread = 'change-8',
  card,
  moment = 'merged-8',
  stage,
  tasks,
  marks,
}: {
  main?: string;
  thread?: string;
  card?: string;
  moment?: string;
  stage?: string;
  tasks?: string;
  marks?: string;
}) {
  const open = tasks === 'open';
  const order = marks === 'true' ? frameMarks(main, open) : [];
  const n = (key: string) => (order.includes(key) ? order.indexOf(key) + 1 : undefined);
  const pip = MATES.pip;
  const menu = frameMenu(main === 'chat' ? thread : '');
  return (
    <figure aria-label={FRAME.caption} className={`${tokens.kit} ${styles.frame}`}>
      <div className={`${styles.window} ${main === 'project' ? '' : styles.windowChat} ${main === 'chat' && thread === 'hero' ? styles.windowWhole : ''}`}>
        <nav className={styles.side}>
          <MenuBody mark={n('menu')} menu={menu} />
        </nav>
        <div className={styles.main}>
          <div className={styles.bar}>
            <span className={styles.barMenu}>
              {n('menu') ? <Mark className={styles.markBarMenu} n={n('menu') as number} /> : null}
              <Icon name="menu" size={18} />
            </span>
            <span className={styles.pill}>
              <span className={`${styles.pillPart} ${main === 'chat' ? styles.wide : ''}`}>
                <Icon name="folder" size={15} />
                {PROJECT.name}
              </span>
              <span className={`${styles.pillPart} ${main === 'chat' ? styles.pillOn : ''}`}>
                <Face shape={pip.shape} size={16} tint={pip.tint} />
                {main === 'chat' ? <>{pip.name} ▾</> : null}
              </span>
            </span>
            <span className={styles.spring} />
            {main === 'chat' ? (
              <TasksButton count={menu === 'first' ? 1 : 3} mark={n('bar')} />
            ) : (
              <span className={`${styles.secondary} ${styles.barButton}`}>
                <Icon name="board" size={15} />
                {WORDS.taskBoard}
              </span>
            )}
            <span className={`${styles.secondary} ${styles.barButton} ${styles.wide}`}>{WORDS.release} ▾</span>
          </div>
          {main === 'project' ? (
            <div className={styles.mainScroll}>
              <ProjectBody mark={n('project')} moment={moment} stage={stage === 'true'} />
            </div>
          ) : (
            <div className={styles.mainChat}>
              <Messages card={card} marks={{ conversation: n('conversation'), card: n('card') }} thread={thread} />
              <Composer />
            </div>
          )}
          {open ? (
            <div className={styles.overlay}>
              <TasksBody />
            </div>
          ) : null}
        </div>
      </div>
      {order.length > 0 ? (
        <ol className={styles.legend}>
          {order.map((key) => (
            <li key={key}>{FRAME.marks[key === 'menu' && menu === 'first' ? 'menuFirst' : key]}</li>
          ))}
        </ol>
      ) : null}
    </figure>
  );
}
