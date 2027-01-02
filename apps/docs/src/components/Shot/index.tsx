import React, { type ReactNode } from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import sizes from './sizes.json';

type Theme = 'light' | 'dark';

// The text column, and how high a picture may stand in it
const COLUMN = 672, HIGH = 420;

function Picture({ name, theme, alt }: { name: string; theme: Theme; alt: string }) {
  const src = useBaseUrl(`/img/dashboard/${name}-${theme}.webp`);
  const [width, height] = (sizes as Record<string, number[]>)[`${name}-${theme}`] ?? [];
  // The pictures are taken at double size, so a picture's own width is half of its file's
  const own = width / 2, shown = Math.min(own, COLUMN), fit = (HIGH * width) / height;
  // A picture higher than the text allows is shown smaller. Where that would leave its words under 0.6 of their size,
  // it keeps its width and only its start shows, fading out: the whole picture is one press away (see look.css).
  const cut = fit / own < 0.6 && fit / shown < 0.8;
  return (
    // Pressing the picture enlarges it in place, see components/Lightbox.
    // The button is as wide as the picture will be, so the picture's room is there before its file is.
    <button
      type="button"
      className={`z-shot__open z-${theme}${cut ? ' z-shot__open--cut' : ''}`}
      aria-label={`Enlarge the picture: ${alt}`}
      style={width ? ({ '--z-shot-own': `${own}px`, '--z-shot-ratio': height / width, ...(cut ? {} : { '--z-shot-fit': `${Math.round(fit)}px` }) } as React.CSSProperties) : undefined}
    >
      <span className="z-shot__frame">
        <img src={src} alt={alt} width={width} height={height} loading="lazy" />
      </span>
      <span className="z-shot__hint" aria-hidden="true">
        <svg viewBox="0 0 16 16"><path d="M9.5 2.5h4v4M13.5 2.5 9 7M6.5 13.5h-4v-4M2.5 13.5 7 9" /></svg>
        Enlarge
      </span>
    </button>
  );
}

/**
 * A picture of the dashboard in both themes: <Shot name="service-log" alt="…" />.
 * The files are static/img/dashboard/<name>-light.webp and <name>-dark.webp, their sizes are in sizes.json.
 * Where <name>-phone-light.webp and <name>-phone-dark.webp exist, a narrow page shows those instead.
 */
export default function Shot({ name, alt, children }: { name: string; alt: string; children?: ReactNode }): JSX.Element {
  const phone = `${name}-phone`, hasPhone = `${phone}-light` in sizes && `${phone}-dark` in sizes;
  return (
    <figure className={`z-shot${hasPhone ? ' z-shot--phone' : ''}`}>
      <span className="z-shot__wide">
        <Picture name={name} theme="light" alt={alt} />
        <Picture name={name} theme="dark" alt={alt} />
      </span>
      {hasPhone && (
        <span className="z-shot__narrow">
          <Picture name={phone} theme="light" alt={alt} />
          <Picture name={phone} theme="dark" alt={alt} />
        </span>
      )}
      {children && <figcaption>{children}</figcaption>}
    </figure>
  );
}
