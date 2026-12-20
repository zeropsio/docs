import React, { useRef, useState } from 'react';
import styles from './mate.module.css';
import tokens from './tokens.module.css';

export default function ChatMessage({
  children,
}: {
  children: React.ReactNode;
}) {
  const message = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState('Copy prompt');
  async function copy() {
    const prompt = message.current;
    if (!prompt) {
      return;
    }
    try {
      await navigator.clipboard.writeText(prompt.innerText);
      setLabel('Copied');
    } catch {
      const selection = window.getSelection();
      if (selection) {
        selection.selectAllChildren(prompt);
      }
      setLabel('Copy the selected text');
    }
  }
  return (
    <div className={tokens.kit + ' ' + styles.chat}>
      <div className={styles.promptHeader}>
        <span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M5 3h10a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H9l-5 3v-3a3 3 0 0 1-2-3V6a3 3 0 0 1 3-3Z M6 8h8M6 11h5" />
          </svg>
          In Mate
        </span>
        <button
          type="button"
          className={styles.copyPrompt}
          onClick={copy}
          onBlur={() => setLabel('Copy prompt')}
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 18 18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <rect x="6" y="6" width="10" height="10" rx="2" />
            <path d="M3 12H2V3a1 1 0 0 1 1-1h9v1" />
          </svg>
          <span aria-live="polite">{label}</span>
        </button>
      </div>
      <div ref={message} className={styles.bubble}>
        {children}
      </div>
    </div>
  );
}
