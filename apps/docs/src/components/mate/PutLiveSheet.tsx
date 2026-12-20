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

// The totals are specific to Night Walk’s two services and its HA database setting.
function Plan({
  customers,
  started,
}: {
  customers: boolean;
  started: boolean;
}) {
  const services = [
    { name: 'Web server', count: customers ? 2 : 1 },
    { name: 'PostgreSQL', count: customers ? 3 : 1 },
  ];
  return (
    <>
      <div className={s.head}>
        {started ? 'Setting up Production' : 'Planned for Production'}
      </div>
      <div className={s.inventory}>
        {services.map(({ name, count }) => (
          <div key={name}>
            <div className={s.inventoryName}>{name}</div>
            <div className={s.copies}>
              {Array.from({ length: count }, (_, index) => (
                <span key={index} aria-hidden="true">
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {name === 'PostgreSQL' ? (
                      <>
                        <ellipse cx="12" cy="5.5" rx="8" ry="3.5" />
                        <path d="M4 5.5v13c0 4.7 16 4.7 16 0v-13M4 12c0 4.7 16 4.7 16 0" />
                      </>
                    ) : (
                      <>
                        <rect x="2" y="4" width="20" height="16" rx="3" />
                        <path d="M2 9h20M6 6.5h.2M9 6.5h.2M10 12l-2 2 2 2M14 12l2 2-2 2" />
                      </>
                    )}
                  </svg>
                </span>
              ))}
              <b>{count === 1 ? '1 copy' : count + ' copies'}</b>
            </div>
          </div>
        ))}
      </div>
      <div className={s.explain}>
        <b>
          {customers ? 'Serious Core is paid.' : 'Lightweight Core is free.'}
        </b>{' '}
        Zerops bills the resources these services use on either plan.
      </div>
    </>
  );
}

export default function PutLiveSheet() {
  const [selected, setSelected] = useState(0);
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
          <Plan customers={selected === 1} started={rollout.started} />
        )
      }
      reset={() => {
        setSelected(0);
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
      <Timeline rollout={rollout} to={ROLLBACK.to} />
      {!rollout.live && (
        <Changes
          heading={PUT_LIVE.whatGoesOut}
          changes={[{ number: 1, mate: 'fen' }]}
        />
      )}
    </Practice>
  );
}
