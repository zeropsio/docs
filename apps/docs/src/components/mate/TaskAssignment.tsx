import React, { useId, useState } from 'react';
import { ChevronDownMini } from '@medusajs/icons';
import { Face } from './parts';
import { ASSIGN, MATES, PEOPLE } from './fixture.cjs';
import s from './workflows.module.css';

/** A local example of the For switch in the manual task menu. */
export default function TaskAssignment() {
  const [selected, setSelected] = useState(ASSIGN.selected);
  const group = useId();
  const owner = selected === MATES.rook.name ? PEOPLE.teammate.name : 'You';
  const mate = Object.values(MATES).find((m) => m.name === selected);
  return (
    <div className={s.assignment}>
      <div className={s.task}>
        <strong>{ASSIGN.title}</strong>
        <span>Open the public page and report where the walk starts.</span>
        <div className={s.mode}>
          {ASSIGN.mode}
          {mate && <Face size={18} shape={mate.shape} tint={mate.tint} />}
          <ChevronDownMini aria-hidden="true" />
        </div>
      </div>
      <fieldset className={s.takers}>
        <legend>For</legend>
        <div>
          {ASSIGN.options.map((name: string) => (
            <label key={name}>
              <input
                type="radio"
                name={group}
                value={name}
                checked={name === selected}
                onChange={() => setSelected(name)}
              />
              <span>{name}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className={s.result} role="status">
        {mate ? (
          <>
            <b>Reserved for {selected}.</b> {owner} can choose Take in Backlog.
            Other Mates cannot take this task.
          </>
        ) : (
          <>
            <b>Open to any eligible Mate.</b> An automated Mate can start as
            soon as you post it.
          </>
        )}
      </div>
    </div>
  );
}
