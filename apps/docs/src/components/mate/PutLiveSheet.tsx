import React, { useState } from 'react';
import { Check } from '@medusajs/icons';
import {
  Changes,
  Practice,
  PublicSite,
  Timeline,
  useRollout,
} from './ReleaseSheet';
import { Initial } from './parts';
import { PEOPLE, PUT_LIVE, ROLLBACK } from './fixture.cjs';
import s from './delivery.module.css';

// The larger setup preserves the HA option in this example's PostgreSQL configuration.
function Plan({
  selected,
  started,
}: {
  selected: number | null;
  started: boolean;
}) {
  const plan = selected === null ? null : PUT_LIVE.choices[selected];
  return (
    <>
      <div className={s.head}>
        {started ? 'Setting up Production' : (plan?.core ?? 'Production setup')}
      </div>
      <dl className={s.inventory}>
        <div>
          <dt>Web server</dt>
          <dd>{plan?.web ?? 'web'}</dd>
        </div>
        <div>
          <dt>PostgreSQL</dt>
          <dd>{plan?.db ?? 'db'}</dd>
        </div>
      </dl>
      <div className={s.explain}>
        {plan ? (
          <>
            <b>{plan.title}</b> {plan.summary}
          </>
        ) : (
          'Choose who the site is for to see how Zerops will run these services.'
        )}
      </div>
      <div className={s.explain}>
        Zerops bills service usage on either plan.
      </div>
    </>
  );
}

export default function PutLiveSheet() {
  const [selected, setSelected] = useState<number | null>(null);
  const rollout = useRollout(true);
  const title = rollout.live
    ? ROLLBACK.to + ' is live'
    : rollout.started
      ? 'Putting it live'
      : PUT_LIVE.title;

  return (
    <Practice
      title={title}
      publicView={
        rollout.live ? (
          <PublicSite version={ROLLBACK.to} places={12}>
            <b>All 12 places are available.</b> Production has its own database.
            The test booking stayed in development.
          </PublicSite>
        ) : (
          <Plan selected={selected} started={rollout.started} />
        )
      }
      reset={() => {
        setSelected(null);
        rollout.reset();
      }}
    >
      <div className={s.title}>
        <b>{title}</b>
      </div>
      {!rollout.started && (
        <div className={s.optional}>
          Stage <span className={s.muted}>· Optional</span>
        </div>
      )}
      <div className={s.step} data-state={selected === null ? 'ahead' : 'done'}>
        <span className={s.point} aria-hidden="true">
          {selected !== null && <Check viewBox="0 0 20 20" />}
        </span>
        {PUT_LIVE.ask}
      </div>
      <div className={s.plans} role="group" aria-label={PUT_LIVE.ask}>
        {PUT_LIVE.choices.map(
          ({ title, core }: { title: string; core: string }, index: number) => (
            <button
              type="button"
              key={title}
              aria-pressed={selected === index}
              disabled={rollout.started}
              onClick={() => setSelected(index)}
            >
              <b>{title}</b>
              <span className={s.muted}>{core}</span>
            </button>
          )
        )}
      </div>
      <div className={s.firstRelease}>
        {!rollout.started && (
          <div className={s.action}>
            <Initial letter={PEOPLE.you.initial} />
            <button
              type="button"
              disabled={selected === null}
              onClick={rollout.start}
            >
              {PUT_LIVE.title}
            </button>
          </div>
        )}
        <Timeline rollout={rollout} to={ROLLBACK.to} />
        {!rollout.live && (
          <Changes
            heading={PUT_LIVE.whatGoesOut}
            changes={[{ number: 1, mate: 'fen' }]}
          />
        )}
      </div>
    </Practice>
  );
}
