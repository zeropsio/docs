import React from 'react';
import { Check, ChevronDownMini } from '@medusajs/icons';
import { Face } from './parts';
import { ASSIGN } from './fixture.cjs';
import s from './choices.module.css';

export default function TaskAssignment() {
  return (
    <div className={s.sheet}>
      <strong>
        {ASSIGN.mode} <ChevronDownMini />
      </strong>
      <div className={s.menu}>
        <b>For</b>
        {ASSIGN.options.map((name, i) => (
          <div className={s.row} key={name} data-on={name === ASSIGN.selected}>
            {!!i && (
              <Face
                size={18}
                shape={i === 2 ? 'square' : 'gem'}
                tint={i === 2 ? 'blue' : 'violet'}
              />
            )}
            {name}
            {name === ASSIGN.selected && <Check />}
          </div>
        ))}
      </div>
      <div className={s.composer}>
        {ASSIGN.title}
        <span>Put on board</span>
      </div>
    </div>
  );
}
