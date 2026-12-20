import React, { useId, useState } from 'react';
import { MERGING as m, PEOPLE } from './fixture.cjs';
import { Initial } from './parts';
import s from './workflows.module.css';

type Reviewer = (typeof m.reviewers)[number]['who'];

// This project has no extra grants. Sam only has read access, even if picked.
const eligible = m.reviewers.filter(({ who }) => who !== 'sam');
const initial = m.reviewers
  .filter(({ allowed }) => allowed)
  .map(({ who }) => who);

export default function MergingDialog() {
  const group = useId();
  const [limited, setLimited] = useState(true);
  const [picked, setPicked] = useState(initial);
  const [saved, setSaved] = useState<Reviewer[] | null>(null);
  const changed = limited
    ? saved === null ||
      picked.length !== saved.length ||
      picked.some((id) => !saved.includes(id))
    : saved !== null;
  const canMerge = eligible.filter(
    ({ who }) => !limited || picked.includes(who)
  );
  const names = canMerge.map(({ who }) => PEOPLE[who].name);
  const list =
    names.length > 1
      ? names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1]
      : names[0];

  return (
    <div
      data-diagram="merging"
      className={s.panel}
      role="group"
      aria-label={m.title}
    >
      <div className={s.heading}>
        <strong>{m.title}</strong>
      </div>
      <div className={s.choices}>
        {m.choices.map((choice, i) => (
          <label key={choice}>
            <input
              type="radio"
              name={group}
              checked={limited === (i === 1)}
              onChange={() => setLimited(i === 1)}
            />
            {choice}
          </label>
        ))}
        {limited && (
          <div className={s.checklist}>
            {m.reviewers.map(({ who, role }) => (
              <label key={who}>
                <input
                  type="checkbox"
                  checked={picked.includes(who)}
                  disabled={who === 'you'}
                  onChange={(e) =>
                    setPicked(
                      e.target.checked
                        ? [...picked, who]
                        : picked.filter((id) => id !== who)
                    )
                  }
                />
                <b>{PEOPLE[who].name}</b>
                <span className={s.detail}>{role}</span>
              </label>
            ))}
          </div>
        )}
        <button
          type="button"
          className={s.press}
          disabled={!changed}
          onClick={() => setSaved(limited ? picked : null)}
        >
          {m.save}
        </button>
      </div>
      <div role="status" className={s.result}>
        <span className={s.faces} aria-hidden="true">
          {canMerge.map(({ who }) => (
            <Initial key={who} letter={PEOPLE[who].initial} size={28} />
          ))}
        </span>
        <span>
          <strong>
            {list} {changed ? 'will be able to merge.' : 'can merge.'}
          </strong>
          <span className={s.detail}>
            {limited && picked.includes('sam')
              ? 'Sam still needs developer access to merge.'
              : changed
                ? 'Save to apply this rule in the example.'
                : limited && !picked.includes('ada')
                  ? 'Ada can still prepare a Draft and request a merge.'
                  : 'Sam can follow a review with read access.'}
          </span>
        </span>
      </div>
    </div>
  );
}
