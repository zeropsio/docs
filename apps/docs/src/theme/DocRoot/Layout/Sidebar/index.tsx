import React, { type CSSProperties, useRef } from 'react';
import clsx from 'clsx';
import { ThemeClassNames } from '@docusaurus/theme-common';
import { useDocsSidebar } from '@docusaurus/theme-common/internal';
import { useLocation } from '@docusaurus/router';
import DocSidebar from '@theme/DocSidebar';
import type { Props } from '@theme/DocRoot/Layout/Sidebar';
import { useSidebar } from '../../../../providers/Sidebar';

// The sections as they stand in the top bar. The menu of a single service lies one step deeper.
const SECTIONS = ['mate', 'cloud', 'zbox', 'homepage'];
const placeOf = (name: string) => (SECTIONS.includes(name) ? SECTIONS.indexOf(name) : SECTIONS.length);

/** Where the new menu comes from: 1 is the right, -1 the left, 0 neither. Undefined for the first menu, which just stands there. */
function useArrival(name: string): number | undefined {
  const shown = useRef<{ name: string; from?: number }>({ name });
  if (shown.current.name !== name) {
    shown.current = { name, from: Math.sign(placeOf(name) - placeOf(shown.current.name)) };
  }
  return shown.current.from;
}

export default function DocRootLayoutSidebar({
  sidebar,
  hiddenSidebarContainer,
}: Props): JSX.Element {
  const { pathname } = useLocation();
  const sidebarContext = useSidebar();
  const { name } = useDocsSidebar();
  const from = useArrival(name);

  return (
    <aside
      className={clsx(
        ThemeClassNames.docs.docSidebarContainer,
        'z-page__menu',
        hiddenSidebarContainer && 'z-page__menu--hidden',
        hiddenSidebarContainer && sidebarContext?.floatingSidebar && 'z-page__menu--floating'
      )}
      onTransitionEnd={(e) => {
        if (
          !e.currentTarget.classList.contains(
            ThemeClassNames.docs.docSidebarContainer
          )
        ) {
          return;
        }

        if (hiddenSidebarContainer) {
          sidebarContext?.setHiddenSidebar(true);
        }
      }}
      onMouseLeave={() => {
        setTimeout(() => {
          if (!document.querySelector('.sidebar-toggler:hover')) {
            sidebarContext?.setFloatingSidebar(false);
          }
        }, 100);
      }}
      onMouseUp={(e) => {
        const target = e.target as Element;
        if (
          target.classList.contains('menu__list-item') ||
          target.parentElement.classList.contains('menu__list-item')
        ) {
          sidebarContext?.setFloatingSidebar(false);
        }
      }}
    >
      <div
        key={name}
        className={clsx('z-side', from !== undefined && 'z-side--arrives')}
        style={{ '--z-from': from ?? 0 } as CSSProperties}
      >
        <DocSidebar
          sidebar={sidebar}
          path={pathname}
          onCollapse={sidebarContext?.onCollapse}
          isHidden={sidebarContext?.hiddenSidebar}
        />
      </div>
    </aside>
  );
}
