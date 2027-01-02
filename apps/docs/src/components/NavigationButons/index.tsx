import React from 'react';
import Link from '@docusaurus/Link';

interface Page {
  href: string;
  title: string;
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** The page before and the page after, as two halves of one row. */
export function NavigationButtons({ prevPage, nextPage }: { prevPage?: Page; nextPage?: Page }) {
  if (!prevPage && !nextPage) {
    return null;
  }
  return (
    <nav className="z-turn" aria-label="Docs pages">
      {prevPage && (
        <Link href={prevPage.href} className="z-turn__page z-turn__page--back">
          <Arrow />
          <span>
            <small>Previous</small>
            <b>{prevPage.title}</b>
          </span>
        </Link>
      )}
      {nextPage && (
        <Link href={nextPage.href} className="z-turn__page z-turn__page--on">
          <span>
            <small>Next</small>
            <b>{nextPage.title}</b>
          </span>
          <Arrow />
        </Link>
      )}
    </nav>
  );
}
