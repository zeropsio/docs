import React from 'react';
import styles from './figures.module.css';
import { Face } from './parts';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { LAYERS, MATES } = require('./fixture.cjs');

type Band = { head: string; line: string };
type Target = { name: string; optional?: string; writes: string[]; reads?: string };

/**
 * What runs behind one project, top to bottom: you and your team, Mate's screens, then Pip's
 * computer with ZCP beside Mate's shared service, then the Zerops projects. Each Zerops project
 * says who writes to it and who only reads it. Its text twin is convertLayersToMarkdown.
 */
export default function Layers() {
  const l = LAYERS;
  return (
    <div className={styles.layers}>
      {l.bands.map((band: Band) => (
        <div className={styles.band} key={band.head}>
          <span className={styles.bandHead}>{band.head}</span>
          <span className={styles.muted}>{band.line}</span>
        </div>
      ))}
      <div className={styles.split}>
        <div className={styles.band}>
          <span className={styles.bandHead}>
            <Face shape={MATES.pip.shape} size={14} tint={MATES.pip.tint} />
            {l.mate.head}
          </span>
          <span className={styles.muted}>{l.mate.line}</span>
        </div>
        <div className={styles.band}>
          <span className={styles.bandHead}>{l.service.head}</span>
          <span className={styles.muted}>{l.service.line}</span>
        </div>
      </div>
      <div className={`${styles.band} ${styles.zerops}`}>
        <span className={styles.bandHead}>{l.zerops}</span>
        <div className={styles.targets}>
          {l.targets.map((target: Target) => (
            <div className={styles.target} key={target.name}>
              <span className={styles.bandHead}>
                {target.name}
                {target.optional ? <span className={styles.forkTag}>({target.optional})</span> : null}
              </span>
              {target.writes.map((who) => (
                <span className={styles.writes} key={who}>
                  {'\u2193 '}
                  {who}
                </span>
              ))}
              {target.reads ? <span className={styles.reads}>{target.reads}</span> : null}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
