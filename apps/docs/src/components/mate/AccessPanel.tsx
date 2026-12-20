import React from 'react';
import { ACCESS, PEOPLE } from './fixture.cjs';
import { Icon, Initial } from './parts';
import s from './workflows.module.css';

/** The By role section of Manage access. Mate opens the groups for small teams. */
export default function AccessPanel() {
  const count = ACCESS.groups.reduce(
    (sum, group) => sum + group.people.length,
    0
  );
  return (
    <div
      data-diagram="roles"
      className={s.panel}
      role="group"
      aria-label={ACCESS.title}
    >
      <div className={s.heading}>
        <strong>{ACCESS.byRole}</strong>
        <span className={s.count}>{count}</span>
      </div>
      {ACCESS.groups.map(({ name, line, people }) => (
        <details key={name} open className={s.role}>
          <summary>
            <span>
              <b>{name}</b>
              <span className={s.detail}>{line}</span>
            </span>
            <span className={s.stack}>
              {people.map((id) => (
                <Initial key={id} letter={PEOPLE[id].initial} size={22} />
              ))}
            </span>
            <Icon name="up" />
          </summary>
          {people.map((id) => (
            <div className={s.person} key={id}>
              <Initial letter={PEOPLE[id].initial} size={24} />
              {PEOPLE[id].name}
              {id === 'you' && <span className={s.count}>{ACCESS.you}</span>}
            </div>
          ))}
        </details>
      ))}
    </div>
  );
}
