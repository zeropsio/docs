import React, { useEffect, useMemo, useRef, useState } from 'react';
import clsx from 'clsx';
import { useDoc } from '@docusaurus/theme-common/internal';
import { opensAt } from '@site/src/utils/phone-menu-opens';
import { keepClear } from '@site/src/utils/keep-clear';

/** A list longer than this shows its chapters closed, so that it can be taken in without swiping through it. */
const LONG = 12;
/** The heights of the shades on the upper and the lower edge of the list (--z-5 and --z-8) */
const SHADE_ABOVE = 24;
const SHADE_BELOW = 72;
/** The room under the last entry of the list (--z-5) */
const END = 24;

/**
 * The contents of the page where there is no room for them beside the text:
 * a bar that stays under the top bar, names the chapter being read, opens the whole list and leads back to the top.
 * A long list opens the way the list beside the text stands on a wide screen: every chapter closed but the one being
 * read, and the arrow at the name of a chapter shows or hides its parts.
 */
export default function SectionPicker(): JSX.Element | null {
  const { toc } = useDoc();
  const items = useMemo(() => toc.filter((item) => item.level >= 2 && item.level <= 4), [toc]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>();
  const [scrolled, setScrolled] = useState(false);
  const [more, setMore] = useState({ above: false, below: false });
  const [shown, setShown] = useState<ReadonlySet<string>>(new Set());
  // The chapter every entry stands in, and the chapters that have parts
  const { chapterOf, parents } = useMemo(() => {
    const chapterOf = new Map<string, string | undefined>();
    const parents = new Set<string>();
    let now: string | undefined;
    for (const item of items) {
      if (item.level === 2) now = item.id;
      else if (now) parents.add(now);
      chapterOf.set(item.id, item.level === 2 ? undefined : now);
    }
    return { chapterOf, parents };
  }, [items]);
  const folds = items.length > LONG && parents.size > 0;
  const root = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const opened = useRef<string>();

  useEffect(() => {
    const read = () => {
      let now: string | undefined;
      for (const item of items) {
        const heading = document.getElementById(item.id);
        if (heading && heading.getBoundingClientRect().top < 150) now = item.id;
      }
      setActive(now);
      setScrolled(window.scrollY > 400);
    };
    read();
    window.addEventListener('scroll', read, { passive: true });
    return () => window.removeEventListener('scroll', read);
  }, [items]);

  // Whether the list goes on above or below what is shown: below, while some of an entry is still hidden there
  const edges = () => {
    const element = list.current;
    if (!element) return;
    const above = element.scrollTop > 4, below = element.scrollHeight - element.scrollTop - element.clientHeight > END;
    setMore((was) => (was.above === above && was.below === below ? was : { above, below }));
  };

  useEffect(() => {
    if (!open) return undefined;
    // The list opens at its start whenever the entry being read is then in view. Further down it opens with a whole
    // entry under its upper shade, and the entry being read and its chapter clear of both shades
    const element = list.current;
    if (element) {
      const rows = Array.from(element.querySelectorAll<HTMLElement>(':scope > li:not(.z-picker__more)'));
      const page = rows.findIndex((row) => row.querySelector('a[aria-current]'));
      // A part has the name of its chapter above it; a chapter has no such name
      const part = page >= 0 && !rows[page].matches('.z-picker__2');
      const chapter = part ? rows.slice(0, page).reverse().find((row) => row.matches('.z-picker__2')) : undefined;
      element.scrollTop = opensAt({
        rows: rows.map((row) => ({ top: row.offsetTop, bottom: row.offsetTop + row.offsetHeight })),
        page,
        group: chapter ? rows.indexOf(chapter) : -1,
        view: element.clientHeight,
        whole: element.scrollHeight,
        above: SHADE_ABOVE,
        below: SHADE_BELOW,
        near: 1,
      });
    }
    edges();

    const key = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    const outside = (event: MouseEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', key);
    document.addEventListener('click', outside);
    return () => {
      document.removeEventListener('keydown', key);
      document.removeEventListener('click', outside);
    };
  }, [open]);

  // A chapter that opens comes to the top of the list, so its parts are in view under it; and a chapter that opens
  // or closes changes what the list hides above and below
  useEffect(() => {
    if (!open) return;
    const row = opened.current && document.getElementById(`z-picker-to-${opened.current}`)?.parentElement;
    opened.current = undefined;
    if (row && list.current) list.current.scrollTop = Math.max(0, row.offsetTop - 12);
    edges();
  }, [open, shown]);

  if (!items.length) return null;

  const at = items.findIndex((item) => item.id === active);
  const chapter = at < 0 ? undefined : [...items.slice(0, at + 1)].reverse().find((item) => item.level === 2);

  return (
    <nav
      className={clsx('z-picker', open && 'z-picker--open')}
      aria-label="On this page"
      ref={root}
      // The list closes when the keyboard leaves it
      onBlur={(event) => {
        if (open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        type="button"
        // On a phone the name of the chapter takes the place of the label, which stays in the button's name
        className={clsx('z-picker__toggle', chapter && 'z-picker__toggle--named')}
        aria-expanded={open}
        aria-controls="z-picker-list"
        onClick={() => {
          // The list opens with the chapter being read open and the others closed
          if (!open) setShown(new Set(chapter ? [chapter.id] : []));
          setOpen(!open);
        }}
        ref={toggle}
      >
        {/* The space parts the two in the button's name; the row itself ignores it */}
        <small>On this page</small>{' '}
        {chapter && <b dangerouslySetInnerHTML={{ __html: chapter.value }} />}
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4" /></svg>
      </button>
      {scrolled && (
        <button
          type="button"
          className="z-picker__top"
          onClick={() => {
            setOpen(false);
            // This button goes away at the top of the page: the keyboard stays on the bar
            toggle.current?.focus({ preventScroll: true });
            window.scrollTo({ top: 0 });
          }}
        >
          Top
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 13V3M4 7l4-4 4 4" /></svg>
        </button>
      )}
      <ul
        id="z-picker-list"
        className={clsx(more.above && 'z-picker__list--above', more.below && 'z-picker__list--below')}
        hidden={!open}
        ref={list}
        onScroll={edges}
        // The entry that takes the keyboard stands clear of the shades
        onFocus={(event) => keepClear(event.currentTarget, event.target)}
      >
        {items.map((item) => {
          const parent = chapterOf.get(item.id);
          if (folds && parent && !shown.has(parent)) return null;
          const opens = folds && parents.has(item.id);
          return (
            <li key={item.id} className={clsx(`z-picker__${item.level}`, opens && 'z-picker__chapter')}>
              <a
                id={`z-picker-to-${item.id}`}
                href={`#${item.id}`}
                aria-current={item.id === active ? 'location' : undefined}
                onClick={() => setOpen(false)}
                dangerouslySetInnerHTML={{ __html: item.value }}
              />
              {opens && (
                <button
                  type="button"
                  id={`z-picker-parts-${item.id}`}
                  aria-label="Parts of"
                  aria-labelledby={`z-picker-parts-${item.id} z-picker-to-${item.id}`}
                  aria-expanded={shown.has(item.id)}
                  onClick={() => {
                    const next = new Set(shown);
                    if (!next.delete(item.id)) {
                      next.add(item.id);
                      opened.current = item.id;
                    }
                    setShown(next);
                  }}
                >
                  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4" /></svg>
                </button>
              )}
            </li>
          );
        })}
        {/* Stays on the lower edge while the list goes on below it */}
        <li className="z-picker__more" aria-hidden="true">
          <svg viewBox="0 0 16 16"><path d="M8 3v10M4 9l4 4 4-4" /></svg>
        </li>
      </ul>
    </nav>
  );
}
