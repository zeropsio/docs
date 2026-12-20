import React from 'react';
import {
  ArrowPath,
  Calendar,
  Check,
  CircleStack,
  ComputerDesktop,
  DocumentText,
  ExclamationCircle,
  GlobeEurope,
  SquareTwoStack,
  Window,
} from '@medusajs/icons';
import { Face } from './parts';
import { CHANGE_LIFE, MATES } from './fixture.cjs';
import s from './workflows.module.css';

type Point = {
  title: string;
  detail: string;
  mate?: keyof typeof MATES;
  phase?: number;
};

// Keep the nodes in the same reading order as the text export. A row is
// either one step or two parallel paths that split or join at the next step.
const marks = {
  team: [[null, null], [SquareTwoStack], [GlobeEurope]],
  crew: [[DocumentText], [Window, CircleStack], [null]],
  automation: [[Calendar], [ComputerDesktop], [Check, ExclamationCircle]],
  'main-moves': [[Window], [SquareTwoStack], [Window, ArrowPath]],
};

type Variant = keyof typeof marks;

function Connection({ split, join }: { split: boolean; join: boolean }) {
  const paths = split
    ? ['M50 0 C50 26 25 6 25 32', 'M50 0 C50 26 75 6 75 32']
    : join
      ? ['M25 0 C25 25 50 7 50 32', 'M75 0 C75 25 50 7 50 32']
      : ['M50 0 V32'];
  return (
    <svg
      className={s.connector}
      aria-hidden="true"
      viewBox="0 0 100 32"
      preserveAspectRatio="none"
    >
      {paths.map((d) => (
        <path key={d} d={d} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}

export default function ChangeLife({ variant }: { variant: Variant }) {
  const rows = CHANGE_LIFE[variant] as Point[][];
  return (
    <div className={s.flow} data-diagram="" data-kind={variant}>
      {rows.map((row, i) => (
        <React.Fragment key={row[0].title}>
          {i > 0 && (
            <Connection
              split={row.length === 2}
              join={rows[i - 1].length === 2}
            />
          )}
          <div className={s.row}>
            {row.map(({ title, detail, mate, phase }, j) => {
              const Mark = marks[variant][i][j];
              return (
                <div key={title} className={s.step} data-phase={phase}>
                  <span className={s.symbol} aria-hidden="true">
                    {mate && (
                      <Face
                        shape={MATES[mate].shape}
                        tint={MATES[mate].tint}
                        size={29}
                      />
                    )}
                    {Mark && (
                      <Mark viewBox="0 0 20 20" width={23} height={23} />
                    )}
                  </span>
                  <strong>{title}</strong>
                  <span className={s.detail}>{detail}</span>
                </div>
              );
            })}
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}
