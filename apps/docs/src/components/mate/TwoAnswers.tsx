import React, { useState } from 'react';
import { GlobeEurope, ComputerDesktop } from '@medusajs/icons';
import NightScene from './NightScene';
import { StopGlyph } from './parts';
import { CHANGE_LIFE, TWO_ANSWERS, STOPS } from './fixture.cjs';
import s from './gates.module.css';

export default function TwoAnswers() {
  const [step, setStep] = useState(0);
  const { mate, visitors, change } = TWO_ANSWERS;
  const live = step === 3;
  const workingCopy = [mate.line, `Preview #${change}`][step] ?? 'Main preview';
  const production = 'Production · ' + (live ? 'v0.1.1' : visitors.tag);
  return (
    <div className={s.trial} data-diagram="release">
      <div className={s.timeline} data-step={step}>
        {STOPS.map((name, i) => (
          <span
            key={name}
            data-complete={i <= step}
            aria-current={step === i ? 'step' : undefined}
          >
            <StopGlyph
              size={16}
              stop={i < step ? 2 : i}
              tone={i < step ? 'passed' : i === step ? 'own' : 'ahead'}
            />
            {name}
          </span>
        ))}
      </div>
      <div className={s.compare}>
        {[mate, visitors].map((version, i) => {
          const west = i === 0 || live;
          const label = i === 0 ? workingCopy : production;
          return (
            <div className={s.half} key={version.head}>
              <div className={s.reader}>
                {i === 0 ? (
                  <ComputerDesktop viewBox="0 0 20 20" />
                ) : (
                  <GlobeEurope viewBox="0 0 20 20" />
                )}
                {version.head}
              </div>
              <span className={s.version} key={label}>
                {label}
              </span>
              <NightScene
                gate={west ? mate.shows : visitors.shows}
                showMap={west}
              />
            </div>
          );
        })}
      </div>
      <div className={s.trialAction}>
        <div role="status">{CHANGE_LIFE.one[step][0].detail}</div>
        <button type="button" onClick={() => setStep((step + 1) % 4)}>
          {['Accept →', 'Merge →', 'Release →', 'Start again'][step]}
        </button>
      </div>
    </div>
  );
}
