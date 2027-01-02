import React, { useCallback, useEffect, useRef } from 'react';
import clsx from 'clsx';
import { ThemeClassNames, prefersReducedMotion } from '@docusaurus/theme-common';
import { translate } from '@docusaurus/Translate';
import useIsomorphicLayoutEffect from '@docusaurus/useIsomorphicLayoutEffect';
import DocSidebarItems from '@theme/DocSidebarItems';
import type { Props } from '@theme/DocSidebar/Desktop/Content';

const GLIDE_MS = 260;

/**
 * The side menu. The open page's row draws its own field, so the field moves with its row while a group above
 * folds. After a click a marker carries the field from the page left to the page opened, then hands it to the row.
 */
export default function DocSidebarDesktopContent({ path, sidebar, className }: Props): JSX.Element {
  const navRef = useRef<HTMLElement>(null);
  const markerRef = useRef<HTMLSpanElement>(null);
  const lastPage = useRef<HTMLElement | null>(null);
  const seen = useRef(false);
  const rests = useRef<number>();

  /** Puts the marker on a row; false where the row is not on show. */
  const place = useCallback((row: HTMLElement | null, glide: boolean) => {
    const marker = markerRef.current;
    if (!marker || !row || !row.isConnected || row.closest('.z-menu-fold[data-open="false"]')) {
      return false;
    }
    const list = marker.parentElement.getBoundingClientRect();
    const at = row.getBoundingClientRect();
    marker.dataset.glide = String(glide);
    marker.style.width = `${at.width}px`;
    marker.style.height = `${at.height}px`;
    marker.style.transform = `translate(${at.left - list.left}px, ${at.top - list.top}px)`;
    return true;
  }, []);

  /** The glide is over: the row has its field again. */
  const rest = useCallback(() => {
    window.clearTimeout(rests.current);
    if (markerRef.current) {
      markerRef.current.dataset.glide = 'false';
      markerRef.current.style.opacity = '0';
    }
    delete navRef.current?.dataset.marked;
  }, []);

  useIsomorphicLayoutEffect(() => {
    const nav = navRef.current;
    const marker = markerRef.current;
    const page = nav.querySelector<HTMLElement>('[aria-current="page"]');
    const from = lastPage.current;
    const first = !seen.current;
    lastPage.current = page;
    seen.current = true;

    if (!first && page && from !== page && !prefersReducedMotion() && place(from, false)) {
      marker.style.opacity = '1';
      nav.dataset.marked = 'true';
      // the marker stands on the page left before it sets off
      marker.getBoundingClientRect();
      if (place(page, true)) {
        // the end of the glide hands the field over; the clock only where no glide ever ran
        window.clearTimeout(rests.current);
        rests.current = window.setTimeout(rest, GLIDE_MS * 4);
      } else {
        rest();
      }
    } else {
      rest();
    }

    const at = page?.getBoundingClientRect();
    const view = nav.getBoundingClientRect();
    if (at && (at.top < view.top + 8 || at.bottom > view.bottom - 24)) {
      nav.scrollTo({
        top: nav.scrollTop + at.top - view.top - view.height / 3,
        behavior: first || prefersReducedMotion() ? 'instant' : 'smooth',
      });
    }
  }, [path, place, rest]);

  // While the marker is on its way, a group that folds moves its goal.
  useEffect(() => {
    const marker = markerRef.current;
    const follow = () => {
      if (navRef.current?.dataset.marked) {
        place(lastPage.current, true);
      }
    };
    const arrived = (event: TransitionEvent) => {
      if (event.propertyName === 'transform') {
        rest();
      }
    };
    const resizes = new ResizeObserver(follow);
    resizes.observe(marker.parentElement);
    marker.addEventListener('transitionend', arrived);
    return () => {
      resizes.disconnect();
      marker.removeEventListener('transitionend', arrived);
      window.clearTimeout(rests.current);
    };
  }, [place, rest]);

  return (
    <nav
      ref={navRef}
      aria-label={translate({
        id: 'theme.docs.sidebar.navAriaLabel',
        message: 'Docs sidebar',
        description: 'The ARIA label for the sidebar navigation',
      })}
      className={clsx('menu thin-scrollbar', className)}
    >
      <ul className={clsx(ThemeClassNames.docs.docSidebarMenu, 'menu__list')}>
        <span ref={markerRef} className="z-menu-marker" role="presentation" />
        <DocSidebarItems items={sidebar} activePath={path} level={1} />
      </ul>
    </nav>
  );
}
