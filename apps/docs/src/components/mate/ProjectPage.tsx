import React, { useState } from 'react';
import Link from '@docusaurus/Link';
import {
  CHANGES,
  MATES,
  PEOPLE,
  PROJECT,
  WORDS,
  MAIN_PREVIEW_POP,
} from './fixture.cjs';
import { Face, Icon, Initial, StopGlyph } from './parts';
import NightScene from './NightScene';
import s from './kit.module.css';
import kit from './workflows.module.css';

// The two conversations belong to the same project before either change merges.
const work = [
  {
    mate: MATES.fen,
    change: CHANGES[8],
    person: 'You',
    message: 'Move the meeting point to West gate.',
    reply: 'It now says West gate.',
  },
  {
    mate: MATES.rook,
    change: CHANGES[9],
    person: PEOPLE.teammate.name,
    message: 'Add a map of the walk.',
    reply: 'I added the map.',
  },
];

export default function ProjectPage() {
  const [open, setOpen] = useState('');
  function toggle(key: string) {
    return {
      'aria-expanded': open === key,
      onClick: () => setOpen(open === key ? '' : key),
    };
  }

  return (
    <div
      className={kit.panel}
      data-diagram="project"
      role="group"
      aria-label="Explore a sample project"
    >
      <div className={kit.heading}>
        <Icon name="folder" size={18} />
        <strong>{PROJECT.name}</strong>
      </div>
      <div className={s.mateCards}>
        <b>{WORDS.mates}</b>
        {work.map(({ mate, change, person, message, reply }) => {
          const preview = mate.name + '-main';
          return (
            <div className={s.mateCard} key={mate.name}>
              <div className={s.mateRow}>
                <button
                  className={s.mateName}
                  type="button"
                  aria-label={mate.name + ' · ' + person + ' · conversation'}
                  {...toggle(mate.name)}
                >
                  <span className={s.mateFace}>
                    <Face {...mate} size={34} />
                    {mate.owner !== 'you' && (
                      <Initial letter={person[0]} size={16} />
                    )}
                  </span>
                  <span>
                    <b>{mate.name}</b>
                    <span className={kit.detail}>{reply}</span>
                  </span>
                </button>
                <button
                  className={kit.secondary}
                  type="button"
                  aria-label={mate.name + '’s main preview'}
                  {...toggle(preview)}
                >
                  <Icon name="globe" size={15} />
                  {MAIN_PREVIEW_POP.door}
                </button>
              </div>
              {open === mate.name && (
                <div className={s.mateChat}>
                  <span className={s.prompt}>
                    <b>{person}</b> {message}
                  </span>
                  <span className={kit.person}>
                    <Face {...mate} />
                    {reply}
                  </span>
                  <strong className={kit.person}>
                    <StopGlyph stop={1} size={14} />#{change.number}{' '}
                    {change.title}
                    <span className={kit.detail}>In review</span>
                  </strong>
                </div>
              )}
              {open === preview && (
                <div className={s.matePreview}>
                  <div>
                    <strong>{mate.name}’s main preview</strong>
                    <span className={kit.detail}>
                      Changes #8 and #9 are in review. Both Mates’ main previews
                      still show {CHANGES[1].shows}.
                    </span>
                  </div>
                  <div className={s.mateSite}>
                    <NightScene gate={CHANGES[1].shows} />
                  </div>
                </div>
              )}
            </div>
          );
        })}
        <button type="button" className={s.mateAdd} {...toggle('add')}>
          <Icon name="plus" />
          {WORDS.addMate}
        </button>
        {open === 'add' && (
          <div className={s.mateTypes}>
            <Link to="/mate/team#mates">
              <strong>A Mate</strong>
              <span className={kit.detail}>
                Its own workspace and preview, for you to work with
              </span>
            </Link>
            <Link to="/mate/automated-mates#setup">
              <strong>An automated Mate</strong>
              <span className={kit.detail}>
                Takes tasks from the Board by itself
              </span>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
