import React, { useState } from 'react';
import { Check } from '@medusajs/icons';
import {
  Changes,
  Practice,
  ProductionTarget,
  Timeline,
  useRollout,
} from './ReleaseSheet';
import { Icon, Initial } from './parts';
import { PEOPLE, PROJECT, PUT_LIVE, ROLLBACK } from './fixture.cjs';
import s from './delivery.module.css';

export default function PutLiveSheet() {
  const [selected, setSelected] = useState(0);
  const rollout = useRollout(true);
  const title = rollout.live
    ? ROLLBACK.to + ' is live'
    : rollout.started
      ? 'Putting it live'
      : PUT_LIVE.title;

  return (
    <div className={s.demo}>
      <Practice
        reset={() => {
          setSelected(0);
          rollout.reset();
        }}
      />
      <div className={s.sheet} role="group" aria-label={title}>
        <div className={s.project}>
          {PROJECT.name}
          <Icon name="right" size={12} />
        </div>
        <div className={s.title}>
          <b>{title}</b>
        </div>
        {rollout.live && <ProductionTarget />}
        {!rollout.started && (
          <div className={s.optional}>
            Stage <span className={s.muted}>· Optional</span>
          </div>
        )}
        <div className={s.step} data-state="done">
          <span className={s.point} aria-hidden="true">
            <Check viewBox="0 0 20 20" />
          </span>
          {PUT_LIVE.ask}
        </div>
        <div className={s.plans} role="group" aria-label={PUT_LIVE.ask}>
          {PUT_LIVE.choices.map(
            (
              { title, figures }: { title: string; figures: string },
              index: number
            ) => (
              <button
                type="button"
                key={title}
                aria-pressed={selected === index}
                disabled={rollout.started}
                onClick={() => setSelected(index)}
              >
                <b>{title}</b>
                <span className={s.muted}>{figures}</span>
              </button>
            )
          )}
        </div>
        {!rollout.started && (
          <div className={s.action}>
            <Initial letter={PEOPLE.you.initial} />
            <button type="button" onClick={rollout.start}>
              {PUT_LIVE.title}
            </button>
          </div>
        )}
        {rollout.live && <div className={s.address}>{PROJECT.address}</div>}
        <Timeline rollout={rollout} />
        {!rollout.live && (
          <Changes
            heading={PUT_LIVE.whatGoesOut}
            changes={[{ number: 1, mate: 'pip' }]}
          />
        )}
      </div>
    </div>
  );
}
