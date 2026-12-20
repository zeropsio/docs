import React, { useId, useState } from 'react';
import { ArrowPath } from '@medusajs/icons';
import { Face, Icon, StopGlyph } from './parts';
import { ASSIGN, MATES, PEOPLE, WORDS } from './fixture.cjs';
import s from './workflows.module.css';

function focusAction(button: HTMLButtonElement | null) {
  button?.focus();
}

// A local task, first in the conversation and then on the recipient's Board.
export default function TaskAssignment() {
  const [selected, setSelected] = useState(ASSIGN.options[0]);
  const [step, setStep] = useState<'compose' | 'backlog' | 'taken'>('compose');
  const group = useId();
  const mate = Object.values(MATES).find((m) => m.name === selected);
  const owner = selected === MATES.rook.name ? PEOPLE.teammate.name : 'You';
  const name = mate?.name ?? 'An automated Mate';
  const composing = step === 'compose';
  const taken = step === 'taken';
  const face = (
    <Face
      size={23}
      shape={mate?.shape ?? 'round'}
      tint={mate?.tint ?? 'violet'}
    />
  );

  return (
    <div
      data-diagram="assignment"
      className={s.panel}
      role="group"
      aria-label="Assign a sample task"
    >
      <div className={s.heading}>
        <Icon name="board" size={18} />
        <strong>{composing ? ASSIGN.mode : WORDS.taskBoard}</strong>
        {!composing && (
          <button
            ref={taken ? focusAction : undefined}
            type="button"
            className={s.reset}
            onClick={() => {
              setSelected(ASSIGN.options[0]);
              setStep('compose');
            }}
          >
            <ArrowPath aria-hidden="true" />
            Try again
          </button>
        )}
      </div>
      <div className={s.compose}>
        {composing ? (
          <>
            <div className={s.brief}>
              <b>{ASSIGN.title}</b>
              <span className={s.detail}>
                Open the public page and report where the walk starts.
              </span>
            </div>
            <fieldset className={s.takers}>
              <legend>For</legend>
              <div>
                {ASSIGN.options.map((option) => (
                  <label key={option}>
                    <input
                      type="radio"
                      name={group}
                      value={option}
                      checked={option === selected}
                      onChange={() => setSelected(option)}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </>
        ) : (
          <div className={s.board} key={step}>
            <div className={s.lane}>
              <StopGlyph stop={0} tone={taken ? 'own' : 'ahead'} size={15} />
              <strong>{taken ? 'In progress' : 'Backlog'}</strong>
              <span className={s.detail}>
                {owner === 'You' ? 'Your view' : owner + '’s view'}
              </span>
            </div>
            <div className={s.boardRow}>
              {ASSIGN.title}
              {!taken && (
                <button
                  ref={focusAction}
                  type="button"
                  className={s.secondary}
                  onClick={() => setStep('taken')}
                >
                  Take
                </button>
              )}
            </div>
          </div>
        )}
      </div>
      <div className={s.result}>
        {(taken || mate) && face}
        <span role="status">
          {taken ? (
            <>
              <b>{name} is checking the site.</b>
              <span className={s.detail}>
                {mate
                  ? 'Follow the task on the Board or open the conversation.'
                  : 'In this example an automated Mate was free. Otherwise the task waits in Backlog.'}
              </span>
            </>
          ) : !mate ? (
            <>
              <b>Any eligible Mate</b>
              <span className={s.detail}>
                An automated Mate could start immediately.
              </span>
            </>
          ) : (
            <>
              <b>
                {name} · {owner === 'You' ? 'Your Mate' : owner + '’s Mate'}
              </b>
              <span className={s.detail}>
                {composing
                  ? 'Only ' + name + ' can take this task.'
                  : 'Choosing Take starts the check with ' + name + '.'}
              </span>
            </>
          )}
        </span>
        {composing && (
          <button
            type="button"
            className={s.press}
            onClick={() => setStep(mate ? 'backlog' : 'taken')}
          >
            Put on board
          </button>
        )}
      </div>
    </div>
  );
}
