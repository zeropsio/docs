import React from 'react';
import { Face, StopGlyph } from './parts';
import styles from './docs.module.css';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { CHANGE_LIFE, MATES } = require('./fixture.cjs');

type Point = {
  title: string;
  detail: string;
  mate?: 'pip' | 'rook';
  phase?: number;
};

/** Read each row together, then follow the line to the next event. */
export default function ChangeLife({
  variant,
}: {
  variant: 'team' | 'main-moves' | 'crew' | 'automation';
}) {
  const rows: Point[][] = CHANGE_LIFE[variant];
  return (
    <div className={styles.flow} data-kind={variant}>
      {rows.map((row, i) => (
        <React.Fragment key={row[0].title}>
          {i > 0 && (
            <svg
              className={styles.connector}
              aria-hidden="true"
              viewBox="0 0 100 24"
              preserveAspectRatio="none"
            >
              <path
                d={
                  row.length === 2
                    ? 'M50 0V12H25V24M50 12H75V24'
                    : rows[i - 1].length === 2
                      ? 'M25 0V12H75V0M50 12V24'
                      : 'M50 0V24'
                }
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          )}
          <div className={styles.junction}>
            {row.map(({ title, detail, mate, phase }) => (
              <div
                key={title}
                className={styles.point}
                data-phase={phase}
                data-mate={mate}
              >
                <strong>
                  {mate && (
                    <Face
                      shape={MATES[mate].shape}
                      tint={MATES[mate].tint}
                      size={19}
                    />
                  )}
                  {phase !== undefined && <StopGlyph stop={phase} size={17} />}
                  {title}
                </strong>
                <span>{detail}</span>
              </div>
            ))}
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}
