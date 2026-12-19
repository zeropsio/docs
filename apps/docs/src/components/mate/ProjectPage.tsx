import React from 'react';
import styles from './kit.module.css';
import tokens from './tokens.module.css';
import { Face, Icon, Initial, Mark, Shows } from './parts';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { MOMENTS, RELEASES, CHANGES, PROJECT, MATES, PEOPLE, WORDS } = require('./fixture.cjs');

/** A service's tile: its name and state, and the arrow that opens its address. */
export function Tile({ name = PROJECT.service }: { name?: string }) {
  return (
    <span className={styles.tile}>
      <span aria-hidden="true" className={styles.okDot} />
      <b>{name}</b>
      <span className={styles.tileState}>{WORDS.running}</span>
      <Icon name="open" size={13} />
    </span>
  );
}

function Version({ tag }: { tag: string }) {
  return <code className={styles.version}>{tag}</code>;
}

/** The rows of Production, Stage and Next release, at one moment of the example. */
export function PlaceRows({
  moment = 'merged-8',
  stage = false,
  behind = false,
  mark,
}: {
  moment?: string;
  stage?: boolean;
  behind?: boolean;
  mark?: number;
}) {
  const at = MOMENTS[moment] ?? MOMENTS['merged-8'];
  const live = at.live ? RELEASES[at.live] : null;
  return (
    <div className={styles.projCard}>
      {mark ? <Mark className={styles.markProject} n={mark} /> : null}
      <div className={styles.projRow}>
        <span aria-hidden="true" className={live ? styles.okDot : styles.offDot} />
        <b>{WORDS.production}</b>
        {live ? (
          <>
            <span className={styles.muted}>{WORDS.live}</span>
            <Version tag={live.tag} />
            <span className={`${styles.muted} ${styles.wide}`}>{WORDS.since(live.since)}</span>
          </>
        ) : (
          <span className={styles.muted}>{WORDS.notLive}</span>
        )}
        <span className={styles.spring} />
        {live ? (
          <>
            <Shows text={live.shows} />
            <span className={styles.quiet}>
              <Icon name="globe" size={14} />
              {WORDS.sites} ▾
            </span>
            <span className={`${styles.quiet} ${styles.wide}`}>
              <Icon name="key" size={14} />
              {WORDS.vault}
            </span>
          </>
        ) : (
          <span className={styles.primary}>{WORDS.putLive}</span>
        )}
      </div>
      {stage ? (
        <div className={styles.projRow}>
          <span aria-hidden="true" className={styles.okDot} />
          <b>{WORDS.stage}</b>
          <span className={styles.muted}>follows main</span>
          <span className={styles.spring} />
          <Shows text={at.shows} />
          <span className={styles.quiet}>
            <Icon name="globe" size={14} />
            {WORDS.sites} ▾
          </span>
        </div>
      ) : null}
      <div className={styles.projRow}>
        <span aria-hidden="true" className={styles.okDot} />
        <b>{WORDS.nextRelease}</b>
        {at.next.length === 0 ? (
          <>
            <span className={styles.muted}>{WORDS.sameAsLive}</span>
            {live ? <Version tag={live.tag} /> : null}
          </>
        ) : (
          at.next.map((number: number) => (
            <span className={styles.change} key={number}>
              <span className={styles.number}>#{number}</span>
              <span className={styles.changeTitle}>{CHANGES[number].title}</span>
            </span>
          ))
        )}
        {behind ? <span className={styles.behind}>{WORDS.behindMain}</span> : null}
        <span className={styles.spring} />
        {stage ? null : <Shows text={at.shows} />}
        {stage ? null : <Tile />}
        {stage ? null : <span className={`${styles.secondary} ${styles.wide}`}>{WORDS.addStage}</span>}
      </div>
    </div>
  );
}

/** The project's Mates, as cards: whose each is and what waits; `add` ends them with the offer of one more. */
export function MateCards({ add = false }: { add?: boolean }) {
  return (
    <div className={`${styles.mateCards} ${add ? styles.mateCardsAdd : ''}`}>
      {Object.keys(MATES).map((id) => {
        const mate = MATES[id];
        const yours = mate.owner === 'you';
        return (
          <div className={styles.mateCard} key={id}>
            <Face shape={mate.shape} size={34} tint={mate.tint} />
            <span className={styles.sideWords}>
              <span className={styles.sideFirst}>
                <b>{mate.name}</b>
                {yours ? (
                  <span className={styles.muted}>{WORDS.yours}</span>
                ) : (
                  <>
                    <Initial letter={PEOPLE[mate.owner].initial} size={16} />
                    <span className={styles.muted}>{PEOPLE[mate.owner].name}’s</span>
                  </>
                )}
              </span>
              {yours ? <span className={styles.toReview}>{WORDS.toReview(2)}</span> : <span className={styles.muted}>{WORDS.running}</span>}
            </span>
          </div>
        );
      })}
      {add ? (
        <div className={`${styles.mateCard} ${styles.mateAdd}`}>
          <span className={styles.mateAddPlus}>
            <Icon name="plus" size={16} />
          </span>
          <span className={styles.sideWords}>
            <b>{WORDS.addMate}</b>
            <span className={styles.muted}>{WORDS.addMateLine}</span>
          </span>
        </div>
      ) : null}
    </div>
  );
}

/** The project page's body: its places, its Mates, its spend. */
export function ProjectBody({
  moment,
  stage,
  behind,
  mark,
}: {
  moment?: string;
  stage?: boolean;
  behind?: boolean;
  mark?: number;
}) {
  return (
    <div className={styles.project}>
      <p className={styles.projHead}>{WORDS.productionAndStage}</p>
      <PlaceRows behind={behind} mark={mark} moment={moment} stage={stage} />
      <p className={styles.projHead}>{WORDS.mates}</p>
      <MateCards />
      <div className={styles.spend}>
        <span className={styles.muted}>{WORDS.spend}</span>
        <span className={styles.spendFigure}>
          {PROJECT.spend.whole}
          <small>{PROJECT.spend.cents}</small>
        </span>
        <span className={styles.muted}>{PROJECT.spend.words}</span>
      </div>
    </div>
  );
}

/**
 * The project page at one moment of the Night Walk example (`moment`:
 * first-done, v0.1.0, merged-8, v0.1.1), with a Stage or a copy Behind main
 * if asked. The eye notes say what Show meeting point reveals on each copy.
 * `part="mates"` draws only its Mates, with Add a Mate after them. Its text
 * twin is convertProjectPageToMarkdown.
 */
export default function ProjectPage({
  moment = 'merged-8',
  stage,
  behind,
  rows,
  part,
}: {
  moment?: string;
  stage?: string;
  behind?: string;
  rows?: string;
  part?: string;
}) {
  const at = MOMENTS[moment] ?? MOMENTS['merged-8'];
  if (part === 'mates')
    return (
      <figure aria-label="The Mates of the Night Walk project" className={`${tokens.kit} ${styles.stage}`}>
        <p className={`${styles.projHead} ${styles.projHeadFirst}`}>{WORDS.mates}</p>
        <MateCards add />
      </figure>
    );
  return (
    <figure aria-label={`The Night Walk project page: ${at.name}`} className={`${tokens.kit} ${styles.stage}`}>
      {rows === 'only' ? (
        <PlaceRows behind={behind === 'true'} moment={moment} stage={stage === 'true'} />
      ) : (
        <ProjectBody behind={behind === 'true'} moment={moment} stage={stage === 'true'} />
      )}
    </figure>
  );
}
