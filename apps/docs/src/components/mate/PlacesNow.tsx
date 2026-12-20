import React, { useState } from 'react';
import Link from '@docusaurus/Link';
import { ArrowRightMini, GlobeEurope, Window } from '@medusajs/icons';
import { PLACES_NOW } from './fixture.cjs';
import NightScene from './NightScene';
import { StopGlyph } from './parts';
import s from './gates.module.css';

const [draft, main, stage, production] = PLACES_NOW.rows;
const copies = [
  {
    row: draft,
    source: 'Change card → web',
    detail: 'Map and photo gallery',
    mark: <StopGlyph stop={0} />,
  },
  {
    row: main,
    source: 'Fen → Main preview → web',
    detail: '#8 and #9 merged',
    mark: <Window />,
  },
  {
    row: production,
    source: 'Production → Domains and addresses',
    detail: 'Public site · ' + production.tag,
    mark: <GlobeEurope />,
  },
];

// A point in time. Choosing a different address never advances the release.
export default function PlacesNow() {
  const [selected, setSelected] = useState(2);
  const { row, source } = copies[selected];
  const gallery = row.kind === 'draft';
  const live = row.kind === 'production';
  return (
    <div className={s.sheet} data-diagram="addresses">
      <div className={s.split}>
        <div
          className={s.choices}
          role="group"
          aria-label="View a running copy of Night Walk"
        >
          <strong>Open a copy</strong>
          {copies.map(({ row: copy, detail, mark }, i) => (
            <button
              type="button"
              key={copy.kind}
              aria-pressed={i === selected}
              onClick={() => setSelected(i)}
            >
              {mark}
              <span>
                <strong>{copy.name}</strong>
                {detail}
              </span>
              <ArrowRightMini aria-hidden />
            </button>
          ))}
        </div>
        <div className={s.destination} role="status" aria-atomic="true">
          <div className={s.note}>{source}</div>
          <div key={row.kind} className={s.frame}>
            <NightScene
              gate={live ? production.shows : main.shows}
              showMap={!live}
            />
            {gallery && (
              <div
                className={s.gallery}
                role="img"
                aria-label="Photo gallery from previous walks"
              >
                <i />
                <i />
                <i />
              </div>
            )}
          </div>
        </div>
      </div>
      <div className={s.foot}>
        Need a stable demo address? <Link to="#need-stage">Set up a {stage.name}</Link>.
      </div>
    </div>
  );
}
