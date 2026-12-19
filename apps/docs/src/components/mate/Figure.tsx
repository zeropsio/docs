import React from 'react';
import tokens from './tokens.module.css';
import styles from './docs.module.css';

/**
 * The frame every Mate picture in the docs sits in: the docs scale, a width that follows the
 * column up to 680 px (an object, one card or sheet, up to 520 px, centred), and the caption that
 * says what to take from the picture. A picture inside reads the frame's width (container mfig)
 * and lays itself out narrow below 560 px. Its text twin is convertFigureToMarkdown: the
 * picture's own twin, then the caption.
 */
export default function Figure({
  caption,
  variant = 'column',
  children,
}: {
  caption?: string;
  variant?: 'column' | 'object';
  children: React.ReactNode;
}) {
  return (
    <figure className={`${tokens.kit} ${tokens.docScale} ${styles.figure} ${variant === 'object' ? styles.figureObject : ''}`} data-mfig="">
      <div className={styles.figureBody}>{children}</div>
      {caption ? <figcaption className={styles.caption}>{caption}</figcaption> : null}
    </figure>
  );
}
