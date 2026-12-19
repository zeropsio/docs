import React from 'react';
import styles from './kit.module.css';
import tokens from './tokens.module.css';
import { Face, Icon, Shows } from './parts';
import { Tile } from './ProjectPage';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { PLACES, MATES, MOMENTS, RELEASES } = require('./fixture.cjs');

type Place = {
  id: string;
  name: string;
  note: string;
  runs: string;
  who: string;
  optional?: boolean;
  add?: string;
  addLine?: string;
};

/**
 * Where a project runs, left to right as work moves: Dev, where each Mate
 * works on its own copies; Stage, optional, following main; Production, what
 * visitors use. `stage="false"` draws Stage as the offer to add one. Its
 * text twin is convertPlacesStripToMarkdown.
 */
export default function PlacesStrip({ stage = 'true', moment = 'v0.1.1' }: { stage?: string; moment?: string }) {
  const at = MOMENTS[moment] ?? MOMENTS['v0.1.1'];
  const live = at.live ? RELEASES[at.live] : null;
  return (
    <figure aria-label="Where a project runs" className={`${tokens.kit} ${styles.stage}`}>
      <ol className={styles.places}>
        {PLACES.map((place: Place) => {
          const missing = place.optional && stage !== 'true';
          return (
            <li className={`${styles.place} ${missing ? styles.placeMissing : ''}`} key={place.id}>
              {missing ? (
                <>
                  <span className={styles.placeName}>
                    <Icon name="plus" size={15} /> {place.add}
                  </span>
                  <span className={styles.muted}>{place.addLine}</span>
                </>
              ) : (
                <>
                  <span className={styles.placeName}>{place.name}</span>
                  <span className={styles.placeNote}>{place.note}</span>
                  {place.id === 'dev' ? (
                    <span className={styles.placeMates}>
                      {Object.keys(MATES).map((id) => (
                        <span className={styles.placeMate} key={id}>
                          <Face shape={MATES[id].shape} size={18} tint={MATES[id].tint} />
                          {MATES[id].name}
                        </span>
                      ))}
                    </span>
                  ) : null}
                  <span className={styles.placeLine}>
                    {place.id === 'production' ? (
                      live ? (
                        <>
                          <code className={styles.version}>{live.tag}</code>
                          <Shows text={live.shows} />
                        </>
                      ) : (
                        <span className={styles.muted}>Not live yet</span>
                      )
                    ) : place.id === 'stage' ? (
                      <>
                        <Tile />
                        <Shows text={at.shows} />
                      </>
                    ) : (
                      <span className={styles.muted}>{place.runs}</span>
                    )}
                  </span>
                  <span className={styles.placeWho}>{place.who}</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </figure>
  );
}
