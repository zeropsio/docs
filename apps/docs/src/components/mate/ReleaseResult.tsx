import React, { useState } from 'react';
import { Check } from '@medusajs/icons';
import { Face, Icon } from './parts';
import { Practice, PublicSite, Timeline, useRollout } from './ReleaseSheet';
import { PROJECT, RELEASE_RESULT } from './fixture.cjs';
import s from './delivery.module.css';

type Service = { name: string; steps: string[]; failed?: boolean };

/** A later service can fail after the website has already updated. */
export default function ReleaseResult() {
  const { title, services, ask, runAgain, line } = RELEASE_RESULT;
  const [asked, setAsked] = useState(false);
  const retry = useRollout();
  return (
    <Practice
      title={title}
      reset={() => {
        setAsked(false);
        retry.reset();
      }}
      publicView={
        <PublicSite west map={retry.live}>
          {retry.live ? (
            <>
              <b>The map now loads.</b> Only the maps service needed another
              deployment.
            </>
          ) : retry.started ? (
            <>
              <b>Retrying maps.</b> Mate builds and deploys the same commit
              again.
            </>
          ) : (
            <>
              <b>The meeting point changed, but the map is missing.</b> The web
              service is already live.
            </>
          )}
        </PublicSite>
      }
    >
      <div className={s.title}>
        <b>{title}</b>
      </div>
      {services.map(({ name, steps, failed }: Service) => (
        <div className={s.service} key={name}>
          <div className={s.serviceName}>
            <Icon
              name={name === PROJECT.service ? 'globe' : 'cube'}
              size={15}
            />
            <b>{name}</b>
          </div>
          {failed && retry.started ? (
            <Timeline rollout={retry} />
          ) : (
            <div className={s.trackSteps}>
              {steps.map((step, index) => {
                const stopped = failed && index === steps.length - 1;
                return (
                  <span key={step} data-failed={!!stopped}>
                    {stopped ? (
                      <Icon name="close" size={14} />
                    ) : (
                      <Check
                        width={14}
                        height={14}
                        viewBox="0 0 20 20"
                        aria-hidden="true"
                      />
                    )}
                    {step}
                  </span>
                );
              })}
            </div>
          )}
          {failed && !retry.started && (
            <div className={s.actions}>
              <button
                type="button"
                onClick={() => {
                  setAsked(false);
                  retry.start();
                }}
              >
                {runAgain}
              </button>
              <button
                type="button"
                aria-expanded={asked}
                onClick={() => setAsked(!asked)}
              >
                {ask}
              </button>
            </div>
          )}
        </div>
      ))}
      {asked && (
        <div className={s.request}>
          <b>
            <Face size={18} /> What Fen would receive
          </b>
          {line} Find out why, fix it, and release again.
        </div>
      )}
    </Practice>
  );
}
