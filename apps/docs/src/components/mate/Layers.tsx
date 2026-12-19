import React, { useState } from 'react';
import { Face } from './parts';
import styles from './figures.module.css';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { LAYERS, MATES, PROJECT } = require('./fixture.cjs');

type Environment = {
  title: string;
  mate?: 'pip' | 'rook';
  purpose: string;
  data: string;
  example: string;
};

export default function Layers() {
  const [selected, setSelected] = useState(0);
  const target: Environment = LAYERS[selected];
  return (
    <div className={styles.layers}>
      <strong>{PROJECT.name} · Shared Git repositories</strong>
      <div
        className={styles.environments}
        role="group"
        aria-label="Select a Zerops project"
      >
        {LAYERS.map(
          ({ title, purpose, mate, data }: Environment, i: number) => (
            <button
              type="button"
              aria-pressed={i === selected}
              key={title}
              onClick={() => setSelected(i)}
            >
              <strong>
                {mate ? (
                  <Face
                    tint={MATES[mate].tint}
                    shape={MATES[mate].shape}
                    size={18}
                  />
                ) : null}
                {title}
              </strong>
              <span>{purpose}</span>
              <span className={styles.database}>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <ellipse cx="10" cy="5" rx="7" ry="3" />
                  <path d="M3 5v10a7 3 0 0 0 14 0V5M3 10a7 3 0 0 0 14 0" />
                </svg>
                {data}
              </span>
            </button>
          )
        )}
      </div>
      <div className={styles.answer} aria-live="polite" aria-atomic="true">
        <strong>{target.title}</strong> · {target.example}
      </div>
    </div>
  );
}
