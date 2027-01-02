import React, { useRef, type FocusEvent } from 'react';
import clsx from 'clsx';
import { useLocation } from '@docusaurus/router';
import type { Props } from '@theme/DocRoot/Layout/Main';

export default function DocRootLayoutMain({ children }: Props): JSX.Element {
  const { pathname } = useLocation();
  const landedOn = useRef(pathname);
  // "Skip to main content" puts the keyboard on this element. The contents of the page stand before its text here,
  // so the keyboard is passed on to the text: the next Tab is the first stop inside the article.
  const toArticle = (event: FocusEvent<HTMLElement>) => {
    const article = event.target === event.currentTarget ? event.currentTarget.querySelector('article') : null;
    if (article) {
      article.setAttribute('tabindex', '-1');
      article.focus({ preventScroll: true });
      article.removeAttribute('tabindex');
    }
  };
  return (
    <main className="z-page__main" onFocus={toArticle}>
      <div className="container">
        <div key={pathname} className={clsx(landedOn.current !== pathname && 'z-page-arrives')}>
          {children}
        </div>
      </div>
    </main>
  );
}
