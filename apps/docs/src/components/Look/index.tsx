import React, { type ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';

// The small parts that the home page and the diagrams are made of. Styles: src/css/look.css.

/** The mark of a product: cloud, mate or box. */
export function Mark({ name, size = 16 }: { name: string; size?: number }): JSX.Element {
  const light = useBaseUrl(`/img/icons/${name}.svg`);
  const dark = useBaseUrl(`/img/icons/${name}-dark.svg`);
  return (
    <span className="z-mark" style={{ width: size, height: size }} aria-hidden="true">
      <img className="z-light no-zoom-img" src={light} alt="" />
      <img className="z-dark no-zoom-img" src={dark} alt="" />
    </span>
  );
}

/** The logo of a technology. `ink` says how it turns light on a dark page: logo stays, deep brightens, text turns white. */
export function Logo({ icon, ink = 'logo' }: { icon: string; ink?: 'logo' | 'deep' | 'text' }): JSX.Element {
  return <img className="z-logo no-zoom-img" data-ink={ink} src={useBaseUrl(`/img/icons/${icon}.svg`)} alt="" />;
}

function Container({ standby }: { standby?: boolean }) {
  return (
    <svg className={clsx('z-container', standby && 'z-container--standby')} viewBox="0 0 16 14" fill="none" aria-hidden="true">
      <rect x="0.6" y="0.6" width="14.8" height="12.8" rx="3" />
      <path className="z-cpu" d="M4 4.2H12" />
      <path className="z-ram" d="M4 7H12" />
      <path className="z-disk" d="M4 9.8H12" />
    </svg>
  );
}

/** How many containers something runs in. */
export function Containers({ n = 1, standby }: { n?: number; standby?: boolean }): JSX.Element | null {
  if (!n) return null;
  return (
    <span className="z-containers">
      {Array.from({ length: n }, (_, i) => <Container key={i} />)}
      {standby && <Container standby />}
    </span>
  );
}

export function Tile({ name, icon, ink, n = 1, tone, faded }: {
  name: string; icon: string; ink?: 'logo' | 'deep' | 'text'; n?: number; tone?: 'mint'; faded?: boolean;
}): JSX.Element {
  return (
    <div className={clsx('z-tile', tone && `z-tile--${tone}`, faded && 'z-tile--faded')}>
      <Containers n={n} />
      <span className="z-tile__name"><Logo icon={icon} ink={ink} />{name}</span>
    </div>
  );
}

export function Chip({ tone, children }: { tone?: 'mint' | 'dashed'; children: ReactNode }): JSX.Element {
  return <span className={clsx('z-chip', tone && `z-chip--${tone}`)}>{children}</span>;
}

/** A column of a drawing in three parts: its head, what it holds and the caption under it. Columns side by side share the three. */
export function Frame({ name, chip, tone, children }: {
  name: string; chip: string; tone?: 'mint' | 'dashed'; children: ReactNode;
}): JSX.Element {
  const parts = React.Children.toArray(children);
  const isCaption = (part: ReactNode) => React.isValidElement(part) && part.type === Note;
  return (
    <section className="z-frame">
      <header><b>{name}</b>{chip ? <Chip tone={tone}>{chip}</Chip> : null}</header>
      <div className="z-frame__body">{parts.filter((part) => !isCaption(part))}</div>
      {parts.filter(isCaption)}
    </section>
  );
}

export function Step({ state = 'done', children }: { state?: 'done' | 'optional' | 'waiting'; children: ReactNode }): JSX.Element {
  return (
    <li className={`z-step z-step--${state}`}>
      <i aria-hidden="true">
        <svg viewBox="0 0 12 12" fill="none"><path d="M2.4 6.3L5 8.8L9.6 3.2" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </i>
      {children}
    </li>
  );
}

/**
 * The tick and the cross of the text, the marks the lists of the drawings have: what works and what does not, in a list
 * or in a cell of a table. A screen reader says "Yes" or "No".
 */
export function Yes(): JSX.Element {
  return (
    <span className="z-sign" role="img" aria-label="Yes">
      <svg viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.4 6.3L5 8.8L9.6 3.2" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </span>
  );
}

export function No(): JSX.Element {
  return (
    <span className="z-sign z-sign--no" role="img" aria-label="No">
      <svg viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M3.2 3.2L8.8 8.8M8.8 3.2L3.2 8.8" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" /></svg>
    </span>
  );
}

/** Half a yes: it works, but not by itself or not from the product alone. The words beside it say what is missing. */
export function Part(): JSX.Element {
  return (
    <span className="z-sign z-sign--part" role="img" aria-label="Partly">
      <svg viewBox="0 0 12 12" fill="none" aria-hidden="true"><circle cx="6" cy="6" r="4.1" stroke="currentColor" strokeWidth="1.7" /><path d="M6 1.9a4.1 4.1 0 0 0 0 8.2Z" fill="currentColor" /></svg>
    </span>
  );
}

export function Say({ children }: { children: ReactNode }): JSX.Element {
  return <span className="z-pill z-say"><i aria-hidden="true" />{children}</span>;
}

/** A line with a head. It fills the space that it gets, and `children` sit on it. */
export function Arrow({ to = 'right', children }: { to?: 'right' | 'down'; children?: ReactNode }): JSX.Element {
  return (
    <div className={`z-arrow z-arrow--${to}`}>
      <span className="z-arrow__line" aria-hidden="true">
        <svg viewBox="0 0 8 12" fill="none"><path d="M1.5 1.5L6 6L1.5 10.5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </span>
      {children}
    </div>
  );
}

export function Note({ children }: { children: ReactNode }): JSX.Element {
  return <p className="z-note">{children}</p>;
}

/** A link on a line of its own. */
export function More({ to, children }: { to: string; children: ReactNode }): JSX.Element {
  return (
    <Link className="z-more" to={to}>
      {children}
      <svg viewBox="0 0 6 10" fill="none" aria-hidden="true"><path d="M1 1L5 5L1 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </Link>
  );
}
