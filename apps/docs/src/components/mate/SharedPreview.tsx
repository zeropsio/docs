import React from 'react';
import { CircleStack, Window, ServerStack } from '@medusajs/icons';
import styles from './data.module.css';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { SHARED_PREVIEW } = require('./fixture.cjs');

type Service = { name: string; line: string };

function PathToService({ joined = false }: { joined?: boolean }) {
  return (
    <svg
      className={styles.path}
      aria-hidden="true"
      viewBox="0 0 100 24"
      preserveAspectRatio="none"
    >
      <path
        d={joined ? 'M25 0V10H75V0M50 10V21' : 'M50 0V21'}
        stroke="currentColor"
        fill="none"
        vectorEffect="non-scaling-stroke"
        strokeWidth="1.5"
      />
    </svg>
  );
}

/** Read both projects downwards: web → API → database. */
function Project({
  title,
  sites,
  api,
  bookings,
}: {
  title: string;
  sites: Service[];
  api: Service;
  bookings: number;
}) {
  const shared = sites.length > 1;
  return (
    <div className={styles.project} data-shared={shared}>
      <strong className={styles.projectTitle}>{title}</strong>
      <div className={styles.sites}>
        {sites.map(({ name, line }) => (
          <div className={styles.site} key={line}>
            <span className={styles.service}>
              <Window aria-hidden="true" />
              {name}
            </span>
            <strong>{line}</strong>
            <span className={styles.remaining}>{12 - bookings} spots left</span>
          </div>
        ))}
      </div>
      <PathToService joined={shared} />
      <div className={styles.api}>
        <ServerStack aria-hidden="true" />
        <strong>{api.name.toUpperCase()}</strong> · {api.line}
      </div>
      <PathToService />
      <div className={styles.store}>
        <span className={styles.service}>
          <CircleStack aria-hidden="true" />
          {shared ? 'Shared test database' : 'Live database'}
        </span>
        <strong>
          {bookings} {bookings === 1 ? 'booking' : 'bookings'}
        </strong>
      </div>
    </div>
  );
}

export default function SharedPreview() {
  const { mate, production } = SHARED_PREVIEW;
  return (
    <div className={styles.projects}>
      <Project
        title={mate.head}
        sites={mate.previews}
        api={mate.main[0]}
        bookings={1}
      />
      <Project
        title={production.head}
        sites={[production.parts[0]]}
        api={production.parts[1]}
        bookings={0}
      />
    </div>
  );
}
