import React from 'react';
import styles from './mate.module.css';
import tokens from './tokens.module.css';

/**
 * A message you send in Pip's conversation, drawn as the Mate web draws your
 * own messages: a bubble on the right. Its text stays selectable to copy.
 * Its text twin is convertChatMessageToMarkdown.
 */
export default function ChatMessage({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${tokens.kit} ${styles.chat}`}>
      <div className={styles.bubble}>{children}</div>
    </div>
  );
}
