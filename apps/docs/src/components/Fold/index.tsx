import React, { type ReactNode } from 'react';

/**
 * A part of a long page that a reader opens when it is theirs. The first thing inside is its heading,
 * which stays in view and keeps its address: a link to it, or to anything inside, opens the part.
 */
export default function Fold({ children }: { children: ReactNode }): JSX.Element {
  const [heading, ...rest] = React.Children.toArray(children);
  return (
    <details className="z-fold">
      <summary>{heading}</summary>
      <div className="z-fold__body">{rest}</div>
    </details>
  );
}

/** Opens every folded part around the address in the bar and brings it into view. */
export function showAddressed(): void {
  const id = decodeURIComponent(window.location.hash.slice(1));
  const target = id ? document.getElementById(id) : null;
  if (!target) return;
  for (let fold = target.closest('details'); fold; fold = fold.parentElement?.closest('details') ?? null) {
    fold.open = true;
  }
  target.scrollIntoView();
}
