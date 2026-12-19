import React from 'react';
import styles from './kit.module.css';
import tokens from './tokens.module.css';
import { Face, Icon, Initial, Mark } from './parts';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { MENU, MATES, CREW, PEOPLE } = require('./fixture.cjs');

type Row = {
  kind: 'group' | 'mate' | 'project';
  project?: string;
  mate?: string;
  mates?: string[];
  crew?: boolean;
  count?: number;
  waits?: boolean;
  time?: string;
  line?: string | { who: string; text: string };
  current?: boolean;
  kid?: boolean;
};

function MateFaceOf({ id, size }: { id: string; size: number }) {
  const mate = MATES[id];
  return <Face shape={mate.shape} size={size} tint={mate.tint} />;
}

function Lead({ row }: { row: Row }) {
  if (row.kind === 'group')
    return (
      <span className={styles.sideCluster}>
        {(row.mates ?? []).map((id) => (
          <span className={styles.sideClusterFace} key={id}>
            <MateFaceOf id={id} size={20} />
          </span>
        ))}
      </span>
    );
  if (row.kind === 'mate') return <MateFaceOf id={row.mate as string} size={30} />;
  return (
    <span className={styles.sideCube}>
      <Icon name="cube" size={15} />
    </span>
  );
}

function Title({ row }: { row: Row }) {
  if (row.kind !== 'mate') return <span className={styles.sideName}>{row.project}</span>;
  const mate = MATES[row.mate as string];
  const owner = PEOPLE[mate.owner];
  return (
    <>
      {row.project ? (
        <span className={styles.sideName}>
          {row.project} <span className={styles.sideOf}>· {mate.name}</span>
        </span>
      ) : (
        <span className={styles.sideName}>{mate.name}</span>
      )}
      {row.crew ? (
        <span className={styles.sideCrew} title={CREW.name}>
          {CREW.mates.map((crewmate: { name: string; tint: string; shape: string }) => (
            <Face key={crewmate.name} shape={crewmate.shape} size={16} tint={crewmate.tint} />
          ))}
        </span>
      ) : null}
      {mate.owner === 'you' ? null : <Initial letter={owner.initial} size={16} />}
      {row.count ? (
        <span className={styles.sideCount}>
          {row.count}
          {row.waits ? <span aria-hidden="true" className={styles.sideWaits} /> : null}
        </span>
      ) : null}
    </>
  );
}

function Line({ line }: { line: Row['line'] }) {
  if (line === undefined) return null;
  if (typeof line === 'string') return <span className={styles.sideLine}>{line}</span>;
  return (
    <span className={styles.sideLine}>
      <span className={styles.sideWho}>{line.who}: </span>
      {line.text}
    </span>
  );
}

/**
 * The menu's rows: a project with two Mates as a group (its faces together),
 * its Mates under it (Pip with its crew after its name, Rook with Dana's
 * initial), a project with no Mate yet, and you at the foot.
 */
export function MenuBody({ mark, menu = 'rows' }: { mark?: number; menu?: string }) {
  const rows: Row[] = MENU[menu] ?? MENU.rows;
  const you = PEOPLE.you;
  return (
    <>
      <div className={styles.sideTop}>
        <Icon name="grid" size={18} />
        <span className={styles.sideTopEnd}>
          <Icon name="search" size={18} />
          <Icon name="plus" size={18} />
        </span>
      </div>
      <ul className={styles.sideRows}>
        {rows.map((row, index) => (
          <li
            className={`${styles.sideRow} ${row.kid ? styles.sideKid : ''} ${row.current ? styles.sideOn : ''}`}
            key={index}
          >
            {index === 0 && mark ? <Mark className={styles.markMenu} n={mark} /> : null}
            <Lead row={row} />
            <span className={styles.sideWords}>
              <span className={styles.sideFirst}>
                <Title row={row} />
                {row.time ? <span className={styles.sideTime}>{row.time}</span> : null}
              </span>
              <Line line={row.line} />
            </span>
          </li>
        ))}
      </ul>
      <div className={styles.sideFoot}>
        <Initial letter={you.initial} size={28} />
        <span className={styles.sideWords}>
          <span className={styles.sideName}>{you.name}</span>
          <span className={styles.sideLine}>
            {you.org} · {you.role}
          </span>
        </span>
        <span className={styles.sideWallet}>
          <Icon name="wallet" size={14} />
          {you.balance}
        </span>
      </div>
    </>
  );
}

/**
 * The Mate web's left menu on its own: projects, Mates, a group and a crew.
 * Its text twin is convertMateSidebarToMarkdown.
 */
export default function MateSidebar({ menu }: { menu?: string }) {
  return (
    <figure aria-label="The menu of projects and Mates" className={`${tokens.kit} ${styles.stage}`}>
      <nav className={`${styles.side} ${styles.sideAlone}`}>
        <MenuBody menu={menu} />
      </nav>
    </figure>
  );
}
