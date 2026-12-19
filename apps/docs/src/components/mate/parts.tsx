import React, { useId } from 'react';
import styles from './mate.module.css';

// Small drawings of Zerops Mate's own marks, after its web app (z3, apps/web):
// the step glyphs of a work card, a Mate's face and a person's disc.

const GEM =
  'M50,2.4C51.5,2.4 53.1,2.9 54.6,3.3C56.1,3.7 57.6,4.2 59,4.8C60.4,5.4 61.8,6 63.1,6.7C64.5,7.4 65.8,8.2 67,8.9C68.3,9.7 69.5,10.5 70.7,11.3C71.8,12.2 73,13 74.1,13.9C75.2,14.8 76.3,15.7 77.3,16.7C78.4,17.6 79.4,18.6 80.4,19.6C81.4,20.6 82.4,21.6 83.3,22.7C84.3,23.7 85.2,24.8 86.1,25.9C87,27 87.8,28.2 88.7,29.3C89.5,30.5 90.3,31.7 91.1,33C91.8,34.2 92.6,35.5 93.3,36.9C94,38.2 94.6,39.6 95.2,41C95.8,42.4 96.3,43.9 96.7,45.4C97.1,46.9 97.6,48.5 97.6,50C97.6,51.5 97.1,53.1 96.7,54.6C96.3,56.1 95.8,57.6 95.2,59C94.6,60.4 94,61.8 93.3,63.1C92.6,64.5 91.8,65.8 91.1,67C90.3,68.3 89.5,69.5 88.7,70.7C87.8,71.8 87,73 86.1,74.1C85.2,75.2 84.3,76.3 83.3,77.3C82.4,78.4 81.4,79.4 80.4,80.4C79.4,81.4 78.4,82.4 77.3,83.3C76.3,84.3 75.2,85.2 74.1,86.1C73,87 71.8,87.8 70.7,88.7C69.5,89.5 68.3,90.3 67,91.1C65.8,91.8 64.5,92.6 63.1,93.3C61.8,94 60.4,94.6 59,95.2C57.6,95.8 56.1,96.3 54.6,96.7C53.1,97.1 51.5,97.6 50,97.6C48.5,97.6 46.9,97.1 45.4,96.7C43.9,96.3 42.4,95.8 41,95.2C39.6,94.6 38.2,94 36.9,93.3C35.5,92.6 34.2,91.8 33,91.1C31.7,90.3 30.5,89.5 29.3,88.7C28.2,87.8 27,87 25.9,86.1C24.8,85.2 23.7,84.3 22.7,83.3C21.6,82.4 20.6,81.4 19.6,80.4C18.6,79.4 17.6,78.4 16.7,77.3C15.7,76.3 14.8,75.2 13.9,74.1C13,73 12.2,71.8 11.3,70.7C10.5,69.5 9.7,68.3 8.9,67C8.2,65.8 7.4,64.5 6.7,63.1C6,61.8 5.4,60.4 4.8,59C4.2,57.6 3.7,56.1 3.3,54.6C2.9,53.1 2.4,51.5 2.4,50C2.4,48.5 2.9,46.9 3.3,45.4C3.7,43.9 4.2,42.4 4.8,41C5.4,39.6 6,38.2 6.7,36.9C7.4,35.5 8.2,34.2 8.9,33C9.7,31.7 10.5,30.5 11.3,29.3C12.2,28.2 13,27 13.9,25.9C14.8,24.8 15.7,23.7 16.7,22.7C17.6,21.6 18.6,20.6 19.6,19.6C20.6,18.6 21.6,17.6 22.7,16.7C23.7,15.7 24.8,14.8 25.9,13.9C27,13 28.2,12.2 29.3,11.3C30.5,10.5 31.7,9.7 33,8.9C34.2,8.2 35.5,7.4 36.9,6.7C38.2,6 39.6,5.4 41,4.8C42.4,4.2 43.9,3.7 45.4,3.3C46.9,2.9 48.5,2.4 50,2.4Z';

const TINT: Record<string, string> = {
  violet: styles.tintViolet,
  blue: styles.tintBlue,
  green: styles.tintGreen,
  amber: styles.tintAmber,
};

/** A Mate's face: two eyes on its shape, in its tint, as the Mate web draws a Mate. */
export function Face({
  tint = 'violet',
  shape = 'gem',
  size = 20,
}: {
  tint?: string;
  shape?: string;
  size?: number;
}) {
  const fill = TINT[tint] ?? styles.faceShape;
  return (
    <svg aria-hidden="true" className={styles.face} height={size} viewBox="0 0 100 100" width={size}>
      {shape === 'square' ? (
        <rect className={fill} height="90" rx="28" width="90" x="5" y="5" />
      ) : shape === 'round' ? (
        <circle className={fill} cx="50" cy="50" r="47" />
      ) : (
        <path className={fill} d={GEM} />
      )}
      <rect className={styles.faceEye} height="24" rx="6" width="12" x="29" y="35" />
      <rect className={styles.faceEye} height="24" rx="6" width="12" x="59" y="35" />
    </svg>
  );
}

/** Pip's face: its eyes on its violet gem. */
export function MateFace({ size = 20 }: { size?: number }) {
  return <Face size={size} />;
}

/** A person: a grey disc with a head and shoulders. */
export function PersonAvatar({ size = 20 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      className={styles.person}
      height={size}
      viewBox="0 0 20 20"
      width={size}
    >
      <circle className={styles.personDisc} cx="10" cy="10" r="10" />
      <circle className={styles.personInk} cx="10" cy="7.6" r="3.2" />
      <path className={styles.personInk} d="M3.9 16.4a6.3 6.3 0 0 1 12.2 0A9.9 9.9 0 0 1 10 19.9a9.9 9.9 0 0 1-6.1-3.5z" />
    </svg>
  );
}

/** A person by their initial on a disc, as the Mate web marks whose a Mate is. */
export function Initial({ letter, size = 20 }: { letter: string; size?: number }) {
  return (
    <span aria-hidden="true" className={styles.initial} style={{ width: size, height: size, fontSize: size * 0.5 }}>
      {letter}
    </span>
  );
}

const INK = [styles.inkProgress, styles.inkReview, styles.inkMerged, styles.inkLive];

/**
 * One stop's mark: the circle half, three quarters, full, full with a check,
 * in that stop's ink; `hollow` is a stop still ahead, `passed` one behind.
 */
export function StopGlyph({
  stop,
  tone = 'own',
  size = 16,
}: {
  stop: number;
  tone?: 'own' | 'passed' | 'ahead';
  size?: number;
}) {
  const cut = useId();
  const ink = tone === 'own' ? INK[stop] : tone === 'passed' ? styles.inkPassed : styles.inkAhead;
  const common = { 'aria-hidden': true, className: `${styles.glyph} ${ink}`, height: size, width: size, viewBox: '0 0 16 16' } as const;
  if (tone === 'ahead')
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth={1.5}>
        <circle cx="8" cy="8" r="6" />
      </svg>
    );
  if (stop === 0)
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth={1.5}>
        <circle cx="8" cy="8" r="6" />
        <path d="M8 2a6 6 0 0 1 0 12z" fill="currentColor" stroke="none" />
      </svg>
    );
  if (stop === 1)
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth={1.5}>
        <circle cx="8" cy="8" r="6" />
        <path d="M8 2a6 6 0 1 1-6 6h6z" fill="currentColor" stroke="none" />
      </svg>
    );
  if (stop === 2)
    return (
      <svg {...common} fill="currentColor">
        <circle cx="8" cy="8" r="6.75" />
      </svg>
    );
  return (
    <svg {...common} fill="none">
      <mask id={cut}>
        <rect fill="white" height="16" width="16" />
        <path d="m5.1 8.2 1.9 1.9 3.9-4" stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} />
      </mask>
      <circle cx="8" cy="8" fill="currentColor" mask={`url(#${cut})`} r="6.75" />
    </svg>
  );
}

/** A stop's glyph with the amber dot that says the next step is yours. */
export function WaitsOnYou({ children }: { children: React.ReactNode }) {
  return (
    <span className={styles.waits}>
      {children}
      <span aria-hidden="true" className={styles.waitsDot} />
    </span>
  );
}

/** A chevron pointing down, as on the Accept press and the Release menu. */
export function Chevron() {
  return (
    <svg aria-hidden="true" fill="none" height="14" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24" width="14">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

/** The Zerops mark's outline, small: a separate Zerops project. */
export function ProjectIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="16" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} viewBox="0 0 24 24" width="16">
      <path d="M21 8 12 3 3 8v8l9 5 9-5z" />
      <path d="m3 8 9 5 9-5M12 13v8" />
    </svg>
  );
}

const ICONS: Record<string, React.ReactNode> = {
  folder: <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />,
  board: (
    <>
      <rect height="16" rx="2" width="18" x="3" y="4" />
      <path d="M8 8v6M12 8v3M16 8v8" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </>
  ),
  key: (
    <>
      <circle cx="8" cy="15" r="4" />
      <path d="m11 12 8-8M16 7l2 2M14 9l2 2" />
    </>
  ),
  open: <path d="M8 16 16 8M9 8h7v7" />,
  plus: <path d="M12 5v14M5 12h14" />,
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  ),
  grid: (
    <>
      <rect height="7" rx="1.5" width="7" x="3" y="3" />
      <rect height="7" rx="1.5" width="7" x="14" y="3" />
      <rect height="7" rx="1.5" width="7" x="3" y="14" />
      <rect height="7" rx="1.5" width="7" x="14" y="14" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  send: <path d="M12 19V5M6 11l6-6 6 6" />,
  clip: <path d="m20 11-8.5 8.5a5 5 0 0 1-7-7L13 4a3.3 3.3 0 0 1 4.7 4.7L9.2 17.2a1.7 1.7 0 0 1-2.4-2.4L14.5 7" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  right: <path d="m9 6 6 6-6 6" />,
  up: <path d="m6 15 6-6 6 6" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  slide: <path d="m6 7 5 5-5 5M13 7l5 5-5 5" />,
  wallet: (
    <>
      <rect height="13" rx="2" width="18" x="3" y="6" />
      <path d="M16 12h2M3 9h18" />
    </>
  ),
  cube: (
    <>
      <path d="M21 8 12 3 3 8v8l9 5 9-5z" />
      <path d="m3 8 9 5 9-5M12 13v8" />
    </>
  ),
  moon: <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />,
  sliders: <path d="M20 7h-9M14 17H5M17 17a3 3 0 1 0 6 0 3 3 0 0 0-6 0M7 7a3 3 0 1 0-6 0 3 3 0 0 0 6 0" />,
  compact: <path d="m14 10 7-7M20 10h-6V4M3 21l7-7M4 14h6v6" />,
  archive: (
    <>
      <rect height="5" rx="1" width="20" x="2" y="3" />
      <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4" />
    </>
  ),
  dots: (
    <>
      <circle cx="5" cy="12" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
    </>
  ),
  left: <path d="m15 6-6 6 6 6" />,
  pencil: <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />,
  eye: (
    <>
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
};

/** One of the Mate web's line icons, by name. */
export function Icon({ name, size = 16 }: { name: keyof typeof ICONS | string; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      className={styles.icon}
      fill="none"
      height={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.8}
      viewBox="0 0 24 24"
      width={size}
    >
      {ICONS[name]}
    </svg>
  );
}

/** A numbered mark the docs lay over a picture; its legend under the picture says what it points at. */
export function Mark({ n, className = '' }: { n: number; className?: string }) {
  return (
    <span aria-hidden="true" className={`${styles.mark} ${className}`}>
      {n}
    </span>
  );
}

/** The docs' note over a copy: what pressing Show meeting point reveals there. */
export function Shows({ text }: { text: string }) {
  return (
    <span className={styles.shows}>
      <Icon name="eye" size={13} />
      {text}
    </span>
  );
}
