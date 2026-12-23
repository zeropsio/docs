import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './docs.module.css';

// Product components rendered at 2x with sample data. Repository and change
// cards use z3 1ce1c44f47, provider and service panels use eaf8a85bc4.
// Both crops reserve their natural aspect ratio before lazy loading, including
// when the reader follows a deep link beyond an image.
const sizes = {
  'repo-closed': [704, 148, 374, 232],
  'repo-connect': [680, 293, 350, 324],
  agents: [484, 378, 374, 392],
  'agents-signed-in': [664, 238, 374, 238],
  draft: [664, 212, 374, 212],
  preview: [664, 212, 374, 212],
  services: [574, 415, 374, 435],
};

export default function MateScreen({
  name,
  alt,
}: {
  name: keyof typeof sizes;
  alt: string;
}) {
  const path = useBaseUrl('/img/mate/screens/' + name);
  const [width, height, smallWidth, smallHeight] = sizes[name];
  return (
    <picture className={styles.capture}>
      <source
        media="(max-width: 610px), (min-width: 997px) and (max-width: 1210px)"
        srcSet={path + '-small.png'}
        width={smallWidth}
        height={smallHeight}
      />
      <img
        src={path + '.png'}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
      />
    </picture>
  );
}
