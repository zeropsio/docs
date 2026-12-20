import React from 'react';
import tokens from './tokens.module.css';
import styles from './figures.module.css';
import { Face, Icon } from './parts';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { VAULT_ASK, MATES } = require('./fixture.cjs');

/**
 * Fen's card that asks for a value only you have, for Production, at the docs scale: the value's
 * name, why, where it goes, the hidden field and the press that saves it and restarts the services
 * that read it. `failed` draws it after the save, with one service that did not restart. Its
 * text twin is convertVaultAskToMarkdown.
 */
export default function VaultAsk({ failed = false }: { failed?: boolean }) {
  const v = VAULT_ASK;
  return (
    <div
      className={`${tokens.kit} ${styles.card}`}
      role="group"
      aria-label={v.title}
    >
      <div className={styles.cardHead}>
        <Face shape={MATES.fen.shape} size={14} tint={MATES.fen.tint} />
        <span className={styles.cardTitle}>{v.title}</span>
      </div>
      <p className={styles.cardLine}>{v.why}</p>
      {failed ? (
        <>
          <p className={`${styles.cardLine} ${styles.risk}`}>{v.failed}</p>
          <p className={styles.cardLine}>{v.left}</p>
          <div className={styles.cardRow}>
            <span className={styles.press}>{v.again}</span>
            <span className={styles.pressQuiet}>{v.finish}</span>
          </div>
        </>
      ) : (
        <>
          <span className={styles.field}>
            <Icon name="key" size={12} />
            <span className={styles.muted}>••••••••••••</span>
          </span>
          <p className={styles.cardLine}>{v.note}</p>
          <div className={styles.cardRow}>
            <span className={styles.pressRisk}>{v.save}</span>
          </div>
        </>
      )}
    </div>
  );
}
