import React, { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';

/** Puts the text on the clipboard; where the browser does not offer its clipboard, through a field of its own. */
async function toClipboard(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // The field takes the keyboard while it is read: afterwards the keyboard stands where it stood, on the button
    const before = document.activeElement;
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    document.body.appendChild(field);
    field.select();
    document.execCommand('copy');
    field.remove();
    if (before instanceof HTMLElement) before.focus({ preventScroll: true });
  }
}

/**
 * The button that copies a block of code. It stands in a column of its own beside the code, so it never lies over
 * a line. After a press it shows a check for two seconds and says "Copied".
 */
export function CopyCode({ text }: { text: string }): JSX.Element {
  const [copied, setCopied] = useState(false);
  const back = useRef<number>();
  useEffect(() => () => window.clearTimeout(back.current), []);

  const copy = () => {
    void toClipboard(text);
    setCopied(true);
    window.clearTimeout(back.current);
    back.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      className={clsx('z-code__tool', copied && 'z-code__tool--done')}
      onClick={copy}
      aria-label="Copy code"
      title={copied ? 'Copied' : 'Copy code'}
    >
      <svg viewBox="0 0 20 20" aria-hidden="true">
        {copied ? (
          <path d="M4.5 10.5l3.5 3.5 7.5-8" />
        ) : (
          <>
            <rect x="7" y="7" width="9.5" height="9.5" rx="2" />
            <path d="M13 4.5V4a1.5 1.5 0 0 0-1.5-1.5H5A1.5 1.5 0 0 0 3.5 4v6.5A1.5 1.5 0 0 0 5 12h.5" />
          </>
        )}
      </svg>
      <span className="z-code__said" role="status">
        {copied ? 'Copied' : ''}
      </span>
    </button>
  );
}

/** The link that reports a mistake in a block of code. */
export function ReportCode({ href }: { href: string }): JSX.Element {
  return (
    <a
      className="z-code__tool z-code__tool--report"
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Report incorrect code"
      title="Report incorrect code"
    >
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <circle cx="10" cy="10" r="7" />
        <path d="M10 6.5v4.25M10 13.4v.1" />
      </svg>
    </a>
  );
}
