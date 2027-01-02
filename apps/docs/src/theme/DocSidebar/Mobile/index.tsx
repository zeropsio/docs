import React, { useEffect, useRef } from 'react';
import clsx from 'clsx';
import { NavbarSecondaryMenuFiller, ThemeClassNames } from '@docusaurus/theme-common';
import { useNavbarMobileSidebar } from '@docusaurus/theme-common/internal';
import DocSidebarItems from '@theme/DocSidebarItems';
import type { Props } from '@theme/DocSidebar/Mobile';

import { opensAt } from '@site/src/utils/phone-menu-opens';

type MenuProps = Pick<Props, 'sidebar' | 'path'>;

const LABELS = '.z-menu-heading, .sidebar-group-divider';
const ROWS = `.menu__link, ${LABELS}`;
/** The height of the shade on an edge of the list (--z-5) */
const SHADE = 24;

function Menu({ sidebar, path }: MenuProps): JSX.Element {
  const { shown, toggle } = useNavbarMobileSidebar();
  const listRef = useRef<HTMLUListElement>(null);

  // The menu opens where the reader is: the current page and the name of its group in view, and a whole row at the
  // top of the list, under the shade its window draws on an edge where more follows.
  useEffect(() => {
    const list = listRef.current;
    const view = list?.closest<HTMLElement>('.z-phone-menu__pages');
    if (!shown || !list || !view) {
      return;
    }
    const shownRows = Array.from(list.querySelectorAll<HTMLElement>(ROWS)).filter(
      (row) => row.offsetHeight > 0 && !row.closest('.z-menu-fold[data-open="false"]')
    );
    const start = view.getBoundingClientRect().top - view.scrollTop;
    const current = list.querySelector<HTMLElement>('[aria-current="page"]');
    const page = current ? shownRows.indexOf(current) : -1;
    const fold = current?.closest('.z-menu-fold')?.previousElementSibling?.querySelector<HTMLElement>('.menu__link');
    const label = shownRows.slice(0, Math.max(page, 0)).reverse().find((row) => row.matches(LABELS));
    const named = fold ?? label;
    view.scrollTop = opensAt({
      rows: shownRows.map((row) => {
        const box = row.getBoundingClientRect();
        return { top: box.top - start, bottom: box.bottom - start, label: row.matches(LABELS) };
      }),
      page,
      group: named ? shownRows.indexOf(named) : -1,
      view: view.clientHeight,
      whole: view.scrollHeight,
      above: SHADE,
      below: SHADE,
    });
  }, [shown, sidebar]);

  return (
    <ul ref={listRef} className={clsx(ThemeClassNames.docs.docSidebarMenu, 'menu__list')}>
      <DocSidebarItems
        items={sidebar}
        activePath={path}
        onItemClick={(item) => {
          if (item.type === 'link' || (item.type === 'category' && item.href)) {
            toggle();
          }
        }}
        level={1}
      />
    </ul>
  );
}

/** The first two entries name a menu: "Zerops Mate", "All services" and "Node.js". */
const menuName = (sidebar: MenuProps['sidebar']) =>
  sidebar.slice(0, 2).map((item) => (item.type === 'html' ? item.value : item.label)).join('/');

function MenuOfSection(props: MenuProps): JSX.Element {
  return <Menu key={menuName(props.sidebar)} {...props} />;
}

function DocSidebarMobile(props: Props): JSX.Element {
  return <NavbarSecondaryMenuFiller component={MenuOfSection} props={props} />;
}

export default React.memo(DocSidebarMobile);
