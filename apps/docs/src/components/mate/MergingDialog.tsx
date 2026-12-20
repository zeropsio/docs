import React from 'react';
import { Check } from '@medusajs/icons';
import { MERGING as m, PEOPLE } from './fixture.cjs';
import s from './choices.module.css';

export default function MergingDialog() {
  return (
    <div className={s.sheet}>
      <strong>{m.title}</strong>
      {m.choices.map((choice, i) => (
        <div key={choice} className={s.row}>
          <span className={s.radio} data-on={i === 1} />
          {choice}
        </div>
      ))}
      <div className={s.menu}>
        {m.reviewers.map(({ who, role, allowed }) => (
          <div className={s.row} key={who}>
            <span className={s.checkbox} data-on={allowed}>
              {allowed && <Check />}
            </span>
            <b>{PEOPLE[who].name}</b>
            <small>{role}</small>
          </div>
        ))}
      </div>
      <div className={s.save}>{m.save}</div>
    </div>
  );
}
