import React, { useRef, useState } from 'react';

/**
 * Something to say to a Mate, with a button that copies it: the quote of the docs under a small label.
 * Styles: src/css/zerops.css (z-prompt).
 */
export default function ChatMessage({
  children,
}: {
  children: React.ReactNode;
}) {
  const message = useRef<HTMLQuoteElement>(null);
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
    <figure className="z-prompt">
      <figcaption>
        <span className="z-label">
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M5 3h10a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H9l-5 3v-3a3 3 0 0 1-2-3V6a3 3 0 0 1 3-3Z M6 8h8M6 11h5" />
          </svg>
          In Mate
        </span>
        <button
          type="button"
          className="z-button"
          onClick={copy}
          onBlur={() => setLabel('Copy prompt')}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
            <path d="M3.5 10.5H3a.5.5 0 0 1-.5-.5V3a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 .5.5v.5" />
          </svg>
          <span aria-live="polite">{label}</span>
        </button>
      </figcaption>
      <blockquote ref={message}>{children}</blockquote>
    </figure>
  );
}
