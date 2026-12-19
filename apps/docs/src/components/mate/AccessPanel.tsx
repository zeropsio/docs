import React from 'react';
import styles from './kit.module.css';
import tokens from './tokens.module.css';
import { Icon, Initial } from './parts';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { ACCESS, PEOPLE } = require('./fixture.cjs');

type Group = { name: string; line: string; people: string[] };

/**
 * Who has access to the project, as Manage access shows it: people grouped by
 * their Zerops role with what each group may do, then who merges and
 * releases, then access given by a grant. Its text twin is
 * convertAccessPanelToMarkdown.
 */
export default function AccessPanel() {
  const count = ACCESS.groups.reduce((sum: number, group: Group) => sum + group.people.length, 0);
  return (
    <figure aria-label={ACCESS.title} className={`${tokens.kit} ${styles.stage}`}>
      <div className={styles.access}>
        <p className={styles.accessHead}>
          <b>{ACCESS.byRole}</b>
          <span className={styles.muted}>{count}</span>
          <span className={styles.spring} />
          <span className={styles.secondary}>{ACCESS.invite}</span>
        </p>
        <div className={styles.projCard}>
          {ACCESS.groups.map((group: Group) => (
            <div className={styles.accessGroup} key={group.name}>
              <p className={styles.accessGroupHead}>
                <span className={styles.sideWords}>
                  <b>{group.name}</b>
                  <span className={styles.accessLine}>{group.line}</span>
                </span>
                <span className={styles.muted}>
                  <Icon name="up" size={15} />
                </span>
              </p>
              {group.people.map((id) => (
                <p className={styles.accessPerson} key={id}>
                  <Initial letter={PEOPLE[id].initial} size={16} />
                  <span>{PEOPLE[id].name}</span>
                  {id === 'you' ? <span className={styles.countTag}>{ACCESS.you}</span> : null}
                  <span className={styles.spring} />
                  {id === 'you' ? null : <span className={`${styles.secondary} ${styles.wide}`}>{ACCESS.changeRole}</span>}
                </p>
              ))}
            </div>
          ))}
        </div>
        <p className={styles.accessHead}>
          <b>{ACCESS.merging.title}</b>
        </p>
        <div className={styles.projCard}>
          <div className={styles.projRow}>
            <b>{ACCESS.merging.line}</b>
            <span className={styles.spring} />
            <span className={styles.secondary}>{ACCESS.merging.press}</span>
          </div>
        </div>
        <p className={styles.accessHead}>
          <span className={styles.sideWords}>
            <b>{ACCESS.grant.title}</b>
            <span className={styles.accessLine}>{ACCESS.grant.rule}</span>
          </span>
          <span className={styles.secondary}>{ACCESS.grant.press}</span>
        </p>
        <div className={styles.projCard}>
          <div className={`${styles.projRow} ${styles.muted}`}>{ACCESS.grant.none}</div>
        </div>
      </div>
    </figure>
  );
}
