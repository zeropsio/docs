import React, { useEffect, useRef } from 'react';
import Link from '@docusaurus/Link';
import { useThemeConfig } from '@docusaurus/theme-common';
import { useActiveDocContext } from '@docusaurus/plugin-content-docs/client';
import { useNavbarMobileSidebar, useNavbarSecondaryMenu } from '@docusaurus/theme-common/internal';
import NavbarItem, { type Props as NavbarItemConfig } from '@theme/NavbarItem';
import { SectionIcon } from '../../../NavbarItem/ProductTab';
import { PRODUCT_LINE, type Product } from '../../../../utils/product';
import { keepClear } from '../../../../utils/keep-clear';

type Section = { product: Product; label: string; to: string };

/** The home page has no pages of its own to list, so its menu introduces the sections. */
function Sections({ sections }: { sections: Section[] }): JSX.Element {
  return (
    <ul className="z-phone-sections">
      {sections.map(({ product, label, to }) => (
        <li key={product}>
          <Link to={to}>
            <SectionIcon product={product} size={32} />
            <span>
              <b>{label}</b>
              {PRODUCT_LINE[product]}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** The room under the last row of the list of pages (--z-6) */
const END = 32;

/**
 * On which edges of the list of pages more follows: the list fades out there and nowhere else. Below, that is while
 * some of a row is still hidden: the room under the last row needs no shade.
 */
function edges(list: HTMLElement): void {
  const more: string[] = [];
  if (list.scrollTop > 4) more.push('start');
  if (list.scrollHeight - list.scrollTop - list.clientHeight > END) more.push('end');
  const value = more.join(' ');
  if (list.getAttribute('data-more') !== value) list.setAttribute('data-more', value);
}

/** The phone menu. Choosing a section keeps it open and shows that section's pages. */
export default function NavbarMobileSidebarLayout(): JSX.Element {
  const items = useThemeConfig().navbar.items as NavbarItemConfig[];
  const sections = items.filter((item) => (item.type as string) === 'custom-productTab');
  const { content: pages } = useNavbarSecondaryMenu();
  // Between two sections the pages are gone for a moment, so the open page decides, not the list.
  const inSection = Boolean(useActiveDocContext(undefined).activeDoc?.sidebar);
  const { shown, toggle } = useNavbarMobileSidebar();
  const menu = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);

  // The list says where more of it follows: while it scrolls, when a group opens or closes, when the window changes
  useEffect(() => {
    const element = list.current;
    if (!shown || !element) return undefined;
    const read = () => edges(element);
    read();
    const watch = new ResizeObserver(read);
    watch.observe(element);
    Array.from(element.children).forEach((part) => watch.observe(part));
    element.addEventListener('scroll', read, { passive: true });
    // The row that takes the keyboard stands clear of the shades
    const held = (event: FocusEvent) => keepClear(element, event.target as Element);
    element.addEventListener('focusin', held);
    return () => {
      watch.disconnect();
      element.removeEventListener('scroll', read);
      element.removeEventListener('focusin', held);
    };
  }, [shown, pages, inSection]);

  // While the menu is open the keyboard stays in the top bar and the menu: the page behind takes no focus,
  // Tab goes round from the last entry to the first, and Escape closes the menu and returns to its button
  useEffect(() => {
    const bar = menu.current?.closest('nav');
    if (!shown || !bar) return undefined;
    const behind = Array.from(bar.parentElement?.children ?? []).filter((part) => part !== bar && !part.hasAttribute('inert'));
    behind.forEach((part) => part.setAttribute('inert', ''));
    const key = (event: KeyboardEvent) => {
      // An open panel inside the bar, such as the search, has its own keys
      if (document.querySelector('dialog[open]')) return;
      if (event.key === 'Escape') {
        toggle();
        bar.querySelector<HTMLElement>('.z-menu')?.focus();
        return;
      }
      if (event.key !== 'Tab') return;
      const stops = Array.from(bar.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, [tabindex]')).filter(
        (stop) => stop.tabIndex >= 0 && stop.getClientRects().length > 0 && getComputedStyle(stop).visibility !== 'hidden'
      );
      const first = stops[0], last = stops[stops.length - 1];
      const at = document.activeElement;
      if (!first || (at && bar.contains(at) && at !== (event.shiftKey ? first : last))) return;
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    };
    document.addEventListener('keydown', key);
    return () => {
      behind.forEach((part) => part.removeAttribute('inert'));
      document.removeEventListener('keydown', key);
    };
  }, [shown, toggle]);

  return (
    <div className="navbar-sidebar z-phone-menu" ref={menu}>
      {inSection ? (
        <>
          <ul className="z-phone-tabs">
            {sections.map((item, i) => (
              <NavbarItem mobile {...item} key={i} />
            ))}
          </ul>
          <div className="z-phone-menu__pages" ref={list}>{pages}</div>
        </>
      ) : (
        <Sections sections={sections as unknown as Section[]} />
      )}
      <div className="z-phone-menu__foot">
        <Link className="z-login" href="https://hq.zerops.io">
          Log in
        </Link>
      </div>
    </div>
  );
}
