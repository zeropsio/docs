import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useHistory } from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {
  useActiveDocContext,
  useDocsData,
} from '@docusaurus/plugin-content-docs/client';
import {
  PRODUCT_LABEL,
  productOfSidebar,
  type Product,
} from '../../utils/product';
import { normalizePath, opensInPage } from './opens';
import styles from './styles.module.css';

type Hit = {
  url: string;
  _formatted: {
    content: string | null;
    hierarchy_lvl1: string | null;
    hierarchy_lvl2: string | null;
    hierarchy_lvl3: string | null;
  };
};

type Result = {
  to: string;
  title: string;
  text: string | null;
  product: Product;
  // false where the index still lists an address this build does not have
  inPage: boolean;
};

const TITLE_FIELDS = ['hierarchy_lvl1', 'hierarchy_lvl2', 'hierarchy_lvl3'];
const MAX_RESULTS = 30;
// Without this, one page with many headings can fill the whole list.
const MAX_PER_PAGE = 3;
// The index has no section field, so the browser filters by section. That
// needs every match, not just the first page of results.
const LIMIT_ALL = 200;
const LIMIT_SECTION = 1000;

/** Renders the <em> markers from Meilisearch without injecting any HTML. */
function Highlight({ text }: { text: string }): JSX.Element {
  return (
    <>
      {text
        .split(/<em>(.*?)<\/em>/g)
        .map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part))}
    </>
  );
}

function toResults(
  hits: Hit[],
  productByPath: Map<string, Product>,
  pages: Set<string>,
  section: Product | null
): Result[] {
  const seen = new Set<string>();
  const perPage = new Map<string, number>();
  const results: Result[] = [];

  for (const hit of hits) {
    const { pathname, hash } = new URL(hit.url);
    const f = hit._formatted;
    const title = [f.hierarchy_lvl1, f.hierarchy_lvl2, f.hierarchy_lvl3]
      .filter(Boolean)
      .map((part) => part.replace(/\u200b/g, '').trim())
      .join(' › ');
    const to =
      pathname + (hash.startsWith('#__docusaurus') ? '' : hash);
    const product = productByPath.get(pathname) ?? 'blocks';
    const count = perPage.get(pathname) ?? 0;

    // Hits without a title only match the breadcrumb of a page.
    if (
      !title ||
      seen.has(to) ||
      count >= MAX_PER_PAGE ||
      (section && product !== section)
    ) {
      continue;
    }
    seen.add(to);
    perPage.set(pathname, count + 1);
    results.push({
      to,
      title,
      text: f.content,
      product,
      inPage: opensInPage(pathname, pages),
    });
    if (results.length === MAX_RESULTS) {
      break;
    }
  }
  return results;
}

export default function DocsSearch(): JSX.Element {
  const { customFields } = useDocusaurusContext().siteConfig;
  const history = useHistory();
  const { versions } = useDocsData(undefined);
  const { activeDoc } = useActiveDocContext(undefined);
  const current = activeDoc?.sidebar
    ? productOfSidebar(activeDoc.sidebar)
    : null;

  const productByPath = useMemo(() => {
    const map = new Map<string, Product>();
    versions[0].docs.forEach(({ path, sidebar }) => {
      if (sidebar) {
        map.set(path, productOfSidebar(sidebar));
      }
    });
    return map;
  }, [versions]);
  // Every page of this build, with or without a menu
  const pages = useMemo(
    () => new Set(versions[0].docs.map(({ path }) => normalizePath(path))),
    [versions]
  );

  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState('');
  const [onlyCurrent, setOnlyCurrent] = useState(false);
  const [results, setResults] = useState<Result[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [active, setActive] = useState(0);
  const [isMac, setIsMac] = useState(true);
  // more: the list of results goes on below what the window shows
  const [more, setMore] = useState(false);
  const section = onlyCurrent ? current : null;

  const open = useCallback(() => {
    if (!dialogRef.current?.open) {
      dialogRef.current?.showModal();
      inputRef.current?.select();
    }
  }, []);
  const close = useCallback(() => dialogRef.current?.close(), []);

  useEffect(() => setIsMac(/Mac|iPhone|iPad/.test(navigator.platform)), []);

  const markMore = useCallback(() => {
    const list = listRef.current;
    if (list) {
      setMore(list.scrollHeight - list.scrollTop - list.clientHeight > 1);
    }
  }, []);
  useEffect(() => {
    markMore();
    window.addEventListener('resize', markMore);
    return () => window.removeEventListener('resize', markMore);
  }, [results, markMore]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement;
      const isTyping =
        target.isContentEditable ||
        ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName);
      const isCmdK =
        (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k';
      const isPlainKey =
        !isTyping &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        (e.key === '/' || e.key === 's');
      if (isCmdK || isPlainKey) {
        e.preventDefault();
        open();
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  useEffect(() => {
    const q = query.trim();
    setFailed(false);
    if (!q) {
      setResults(null);
      return undefined;
    }
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const response = await fetch(
          `${customFields.meilisearchHost}/indexes/${customFields.meilisearchIndexUid}/search`,
          {
            method: 'POST',
            signal: controller.signal,
            headers: {
              'Authorization': `Bearer ${customFields.meilisearchApiKey}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              q,
              limit: section ? LIMIT_SECTION : LIMIT_ALL,
              attributesToRetrieve: ['url', 'content', ...TITLE_FIELDS],
              attributesToHighlight: ['content', ...TITLE_FIELDS],
              attributesToCrop: ['content'],
              cropLength: 15,
            }),
          }
        );
        if (!response.ok) {
          throw new Error(`Search failed: ${response.status}`);
        }
        const { hits } = await response.json();
        setResults(toResults(hits, productByPath, pages, section));
        setActive(0);
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error(error);
          setResults(null);
          setFailed(true);
        }
      }
    }, 150);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, section, productByPath, pages, customFields]);

  function onInputKeyDown(e: React.KeyboardEvent) {
    if (!results?.length) {
      return;
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const step = e.key === 'ArrowDown' ? 1 : -1;
      const next = (active + step + results.length) % results.length;
      setActive(next);
      document
        .getElementById(`docs-search-${next}`)
        ?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      close();
      const result = results[active];
      if (result.inPage) {
        history.push(result.to);
      } else {
        // An address of the published docs that this build no longer has: the server redirects it
        window.location.assign(result.to);
      }
    }
  }

  function onResultClick(e: React.MouseEvent, result: Result) {
    // Leave "open in new tab" clicks to the browser, and every address this build does not have: the link then
    // loads the page, so the server's redirect can answer it.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !result.inPage) {
      return;
    }
    e.preventDefault();
    close();
    history.push(result.to);
  }

  return (
    <>
      <button
        type="button"
        className={styles.button}
        aria-label="Search docs"
        onClick={open}
      >
        <SearchIcon />
        <span className={styles.buttonText}>Search docs</span>
        <kbd className={styles.keys}>{isMac ? '⌘ K' : 'Ctrl K'}</kbd>
      </button>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-label="Search docs"
        onMouseDown={(e) => e.target === e.currentTarget && close()}
      >
        <div className={styles.panel}>
          <div className={styles.inputRow}>
            <SearchIcon />
            <input
              ref={inputRef}
              type="text"
              role="combobox"
              className={styles.input}
              placeholder="Search docs"
              aria-label="Search docs"
              aria-expanded={Boolean(results?.length)}
              aria-controls="docs-search-results"
              aria-activedescendant={
                results?.length ? `docs-search-${active}` : undefined
              }
              autoComplete="off"
              spellCheck={false}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={onInputKeyDown}
            />
            <button type="button" className={styles.close} onClick={close}>
              Close
            </button>
          </div>

          {current && (
            <div className={styles.toggle} role="group" aria-label="Where to search">
              {[false, true].map((value) => (
                <button
                  key={String(value)}
                  type="button"
                  aria-pressed={onlyCurrent === value}
                  onClick={() => {
                    setOnlyCurrent(value);
                    inputRef.current?.focus();
                  }}
                >
                  {value ? `${PRODUCT_LABEL[current]} only` : 'All docs'}
                </button>
              ))}
            </div>
          )}

          {failed && (
            <p className={styles.message}>
              Search isn’t working right now. Please try again.
            </p>
          )}
          {results?.length === 0 && (
            <p className={styles.message}>
              No results for “{query.trim()}”
              {section && ` in ${PRODUCT_LABEL[section]}`}.{' '}
              {section && (
                <button
                  type="button"
                  className={styles.link}
                  onClick={() => setOnlyCurrent(false)}
                >
                  Search all docs
                </button>
              )}
            </p>
          )}
          <ul
            id="docs-search-results"
            role="listbox"
            className={styles.results}
            ref={listRef}
            data-more={more || undefined}
            onScroll={markMore}
          >
            {results?.map((result, i) => (
              <li
                key={result.to}
                id={`docs-search-${i}`}
                role="option"
                aria-selected={i === active}
                onMouseMove={() => setActive(i)}
              >
                <a
                  href={result.to}
                  tabIndex={-1}
                  onClick={(e) => onResultClick(e, result)}
                >
                  <span className={styles.text}>
                    <span className={styles.title}>
                      <Highlight text={result.title} />
                    </span>
                    {result.text && (
                      <span className={styles.snippet}>
                        <Highlight text={result.text} />
                      </span>
                    )}
                  </span>
                  <span className={styles.label}>
                    {PRODUCT_LABEL[result.product]}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </>
  );
}

function SearchIcon(): JSX.Element {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      aria-hidden="true"
      className={styles.icon}
    >
      <circle cx="9" cy="9" r="5.75" />
      <path d="m13.25 13.25 3.5 3.5" />
    </svg>
  );
}
