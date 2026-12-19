import React from 'react';
import styles from './kit.module.css';
import tokens from './tokens.module.css';
import { Icon } from './parts';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { VAULT_ASK } = require('./fixture.cjs');

/**
 * Pip asks for a value only you have, on a card in the conversation: its name
 * as the title, where it goes and Pip's why, a masked field, where the value
 * goes, and the one press, red because it acts on Production. Not now waits
 * under ···. Its text twin is convertVaultAskToMarkdown.
 */
export default function VaultAsk() {
  return (
    <figure aria-label={VAULT_ASK.title(VAULT_ASK.key)} className={`${tokens.kit} ${styles.stage}`}>
      <div className={styles.askCard}>
        <p className={styles.askCardHead}>
          <span className={styles.askGlyph}>
            <Icon name="key" size={15} />
            <span aria-hidden="true" className={styles.askGlyphDot} />
          </span>
          <b>{VAULT_ASK.title(VAULT_ASK.key)}</b>
          <span className={styles.spring} />
          <span className={styles.muted}>
            <Icon name="dots" size={16} />
          </span>
        </p>
        <p className={styles.askWhy}>
          <span className={styles.askWhere}>{VAULT_ASK.where}</span> {VAULT_ASK.why}
        </p>
        <span className={styles.askField}>
          <span className={styles.muted}>{VAULT_ASK.key}</span>
          <span className={styles.spring} />
          <span className={styles.muted}>
            <Icon name="eye" size={15} />
          </span>
        </span>
        <p className={styles.askNote}>{VAULT_ASK.note}</p>
        <p className={styles.askPresses}>
          <span className={styles.risk}>{VAULT_ASK.save}</span>
        </p>
      </div>
    </figure>
  );
}
