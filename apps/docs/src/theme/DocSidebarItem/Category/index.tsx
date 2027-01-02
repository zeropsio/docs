import React, { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { ThemeClassNames } from '@docusaurus/theme-common';
import { isActiveSidebarItem, isSamePath } from '@docusaurus/theme-common/internal';
import Link from '@docusaurus/Link';
import DocSidebarItems from '@theme/DocSidebarItems';
import type { Props } from '@theme/DocSidebarItem/Category';
import { ModifiedPropSidebarItemCategory } from '@medusajs/docs';
import DocSidebarItemIcon from '../../../components/DocSidebarItemIcon';
import { followOpening } from '../../../utils/keep-clear';

type ModifiedProps = Props & {
  item: ModifiedPropSidebarItemCategory;
};

function Arrow(): JSX.Element {
  return (
    <svg className="z-menu-arrow" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M6 3.5 10.5 8 6 12.5" />
    </svg>
  );
}

/** A heading with its pages, or a group that folds. A group opens when the reader enters one of its pages and closes when they leave. */
export default function DocSidebarItemCategory({ item, onItemClick, activePath, level }: ModifiedProps): JSX.Element {
  const { items, label, collapsible, className, href, customProps } = item;
  const isActive = isActiveSidebarItem(item, activePath);
  const isCurrentPage = isSamePath(href, activePath);
  const [open, setOpen] = useState(!collapsible || isActive || !item.collapsed);
  // A folded group renders its pages only once the reader points at it, so the menu stays light and still opens at once.
  const [rendered, setRendered] = useState(open);

  const wasActive = useRef(isActive);
  useEffect(() => {
    if (collapsible && wasActive.current !== isActive) {
      setRendered(true);
      setOpen(isActive);
    }
    wasActive.current = isActive;
  }, [collapsible, isActive]);

  const render = () => setRendered(true);
  const group = useRef<HTMLLIElement>(null);
  const pressed = useRef(false);
  // In the phone menu, the list follows a group the reader opens, so its pages come into view
  useEffect(() => {
    const list = group.current?.closest<HTMLElement>('.z-phone-menu__pages');
    const follows = pressed.current && open;
    pressed.current = false;
    return follows && list && group.current ? followOpening(list, group.current) : undefined;
  }, [open]);

  const toggle = () => {
    pressed.current = true;
    setRendered(true);
    setOpen(!open);
  };
  const pages = (
    <ul className="menu__list">
      {rendered && <DocSidebarItems items={items} onItemClick={onItemClick} activePath={activePath} level={level + 1} />}
    </ul>
  );
  const name = (
    <>
      {customProps?.sidebar_icon && <DocSidebarItemIcon icon={customProps.sidebar_icon} />}
      <span>{label}</span>
    </>
  );
  const linkClass = clsx('menu__link', isActive && 'menu__link--active');

  return (
    <li
      ref={group}
      className={clsx(
        ThemeClassNames.docs.docSidebarItemCategory,
        ThemeClassNames.docs.docSidebarItemCategoryLevel(level),
        'menu__list-item',
        className
      )}
    >
      {!collapsible && <div className="z-menu-heading">{label}</div>}
      {collapsible && (
        <div className="z-menu-group" onPointerEnter={render} onFocus={render}>
          {href ? (
            <>
              <Link
                className={linkClass}
                to={href}
                aria-current={isCurrentPage ? 'page' : undefined}
                onClick={() => {
                  onItemClick?.(item);
                  setOpen(isCurrentPage ? !open : true);
                }}
              >
                {name}
              </Link>
              <button type="button" className="z-menu-unfold" aria-expanded={open} aria-label={`Pages under ${label}`} onClick={toggle}>
                <Arrow />
              </button>
            </>
          ) : (
            <button type="button" className={linkClass} aria-expanded={open} onClick={toggle}>
              {name}
              <Arrow />
            </button>
          )}
        </div>
      )}
      {collapsible ? <div className="z-menu-fold" data-open={open}>{pages}</div> : pages}
    </li>
  );
}
