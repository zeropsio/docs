import React from 'react';
import styles from './kit.module.css';
import tokens from './tokens.module.css';
import { Icon } from './parts';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { PRODUCTION, PROJECT } = require('./fixture.cjs');

type Release = {
  tag: string;
  title: string;
  live?: boolean;
  line: string;
  at: string;
  rollBack?: boolean;
};

function LiveBadge() {
  return (
    <span className={styles.liveBadge}>
      <span aria-hidden="true" className={styles.okDot} />
      {PRODUCTION.live}
    </span>
  );
}

function Section({
  name,
  count,
  open,
  children,
}: {
  name: string;
  count?: number;
  open?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className={styles.placeSection}>
      <p className={styles.placeSectionHead}>
        <b>{name}</b>
        {count === undefined ? null : (
          <span className={styles.muted}>{count}</span>
        )}
        <span className={styles.spring} />
        {open ? (
          <span className={styles.placeOpen}>
            {PRODUCTION.open} <Icon name="right" size={13} />
          </span>
        ) : null}
      </p>
      <div className={styles.placeBox}>{children}</div>
    </section>
  );
}

/** Production's releases, newest first; the earlier one points at its way back. */
function Releases() {
  return (
    <Section
      count={PRODUCTION.releases.length}
      name={PRODUCTION.sections.releases}
    >
      {PRODUCTION.releases.map((release: Release) => (
        <div className={styles.releaseRow} key={release.tag}>
          <Icon name="right" size={14} />
          <code className={styles.releaseTag}>{release.tag}</code>
          <span className={styles.sideWords}>
            <span className={styles.releaseTitle}>
              {release.title}
              {release.live ? (
                <span className={styles.livePill}>{PRODUCTION.live}</span>
              ) : null}
            </span>
            <span className={styles.releaseLine}>{release.line}</span>
            <span className={styles.releaseLine}>{release.at}</span>
          </span>
          {release.rollBack ? (
            <span className={styles.secondary}>
              {PRODUCTION.rollBack(release.tag)}
            </span>
          ) : null}
        </div>
      ))}
    </Section>
  );
}

/**
 * Production's page, opened from the project page: its version, then
 * Releases, Domains and addresses, Services and Vault. `part="releases"` draws only
 * Releases. Its text twin is convertProductionPageToMarkdown.
 */
export default function ProductionPage({
  part,
  tag,
}: {
  part?: string;
  tag?: string;
}) {
  const live = ((tag &&
    PRODUCTION.releases.find((release: Release) => release.tag === tag)) ||
    PRODUCTION.releases[0]) as Release;
  return (
    <figure
      aria-label="Production's page"
      className={`${tokens.kit} ${styles.stage}`}
    >
      <div className={styles.placePage}>
        {part === 'releases' ? (
          <Releases />
        ) : part === 'top' ? (
          <>
            <div className={styles.placeTop}>
              <p className={styles.placeTitle}>
                <b>{PRODUCTION.title}</b>
                <LiveBadge />
              </p>
              <p className={styles.placeVersion}>
                <code className={styles.releaseTag}>{live.tag}</code>
                <span className={styles.muted}>· {live.at}</span>
              </p>
              <p className={styles.placeQuote}>“{live.title}”</p>
            </div>
            <Section count={1} name={PRODUCTION.sections.addresses} open>
              <p className={styles.placeLink}>
                {PROJECT.address} <Icon name="open" size={13} />
              </p>
            </Section>
          </>
        ) : (
          <>
            <p className={styles.trail}>
              <Icon name="left" size={13} /> {PRODUCTION.back}
            </p>
            <div className={styles.placeTop}>
              <p className={styles.placeTitle}>
                <b>{PRODUCTION.title}</b>
                <LiveBadge />
                <span className={styles.spring} />
                <span className={`${styles.muted} ${styles.wide}`}>
                  {PRODUCTION.platform} <Icon name="open" size={13} />
                </span>
              </p>
              <p className={styles.placeVersion}>
                <code className={styles.releaseTag}>{live.tag}</code>
                <span className={styles.muted}>· {live.at}</span>
              </p>
              <p className={styles.placeQuote}>“{live.title}”</p>
            </div>
            <Releases />
            <Section count={1} name={PRODUCTION.sections.addresses} open>
              <p className={styles.placeLink}>
                {PROJECT.address} <Icon name="open" size={13} />
              </p>
            </Section>
            <Section
              count={PRODUCTION.services.length}
              name={PRODUCTION.sections.services}
            >
              {PRODUCTION.services.map(
                (service: {
                  name: string;
                  containers: string;
                  cost: string;
                }) => (
                  <p className={styles.serviceRow} key={service.name}>
                    <Icon name="globe" size={15} />
                    <span>{service.name}</span>
                    <span className={styles.spring} />
                    <span className={`${styles.muted} ${styles.wide}`}>
                      {service.containers}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`${styles.meters} ${styles.wide}`}
                    >
                      <span />
                      <span />
                      <span />
                    </span>
                    <span>{service.cost}</span>
                  </p>
                )
              )}
            </Section>
            <Section name={PRODUCTION.sections.vault} open>
              <p className={styles.muted}>{PRODUCTION.noValues}</p>
            </Section>
          </>
        )}
      </div>
    </figure>
  );
}
