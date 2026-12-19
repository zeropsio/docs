import React from 'react';
import tokens from './tokens.module.css';
import styles from './docs.module.css';
import { Icon, Initial, StopGlyph } from './parts';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { CHANGE_LIFE, STOPS, PEOPLE } = require('./fixture.cjs');

type Lane = 'work' | 'work2' | 'main' | 'visitors';

type Steps = { before: string[]; still: string };

type Live = { step: string; then: string; tag: string };

type Item = {
  say?: string;
  /** who says it: you by default, or a person in PEOPLE */
  who?: string;
  stop?: number;
  copy?: string;
  number?: number;
  shows?: string;
  tag?: string;
  loop?: string;
  press?: string;
  by?: string;
  to?: Lane;
  build?: string[];
  steps?: Steps;
  live?: Live;
  commit?: string;
  hint?: string;
  closed?: string;
  goes?: string;
};

type Row = {
  id: string;
  work?: Item[];
  main?: Item[];
  visitors?: Item[];
  note?: { lane: Lane; text: string };
  gap?: string;
  back?: { problem: string; request: string };
  /** main feeds a copy in the change's lane: an arrow from main back to the left */
  feed?: boolean;
  /** two endings side by side, across the change's lane and main's: what each setting does next */
  fork?: { head: string; tag?: string; text: string }[];
};

const LANES: Lane[] = ['work', 'main', 'visitors'];
const WORK_LANES: Lane[] = ['work', 'work2'];

const STOP_INK = [styles.inkProgress, styles.inkReview, styles.inkMerged, styles.inkLive];

/** What a copy or the code shows when you press Meeting point, as the docs mark it. */
function Chip({ text, tag, arrive = false }: { text: string; tag?: string; arrive?: boolean }) {
  return (
    <span className={`${styles.chipLine} ${arrive ? styles.arrive : ''}`}>
      <span className={styles.chip}>
        <span className={styles.chipEye}>
          <Icon name="eye" size={11} />
        </span>
        {text}
      </span>
      {tag ? <code className={styles.tag}>{tag}</code> : null}
    </span>
  );
}

function ItemView({ item, arrive }: { item: Item; arrive: boolean }) {
  if (item.say !== undefined)
    return (
      <span className={styles.say}>
        <Initial letter={PEOPLE[item.who ?? 'you'].initial} size={22} />
        <span className={styles.bubble}>{'\u201c' + item.say + '\u201d'}</span>
      </span>
    );
  if (item.stop !== undefined)
    return (
      <span className={`${styles.stop} ${STOP_INK[item.stop]}`}>
        <StopGlyph size={12} stop={item.stop} />
        {STOPS[item.stop]}
      </span>
    );
  if (item.copy !== undefined)
    return (
      <span className={`${styles.copy} ${arrive ? styles.arriveBack : ''}`}>
        <span className={styles.copyName}>{item.number ? `${item.copy} #${item.number}` : item.copy}</span>
        <Chip text={item.shows ?? ''} />
        {item.hint ? <span className={styles.hint}>{item.hint}</span> : null}
      </span>
    );
  if (item.commit !== undefined)
    return (
      <span className={`${styles.commit} ${arrive ? styles.arrive : ''}`}>
        <svg aria-hidden="true" fill="none" height="12" stroke="currentColor" strokeLinecap="round" strokeWidth={2} viewBox="0 0 24 24" width="12">
          <circle cx="12" cy="12" r="3.5" />
          <path d="M3 12h5.5M15.5 12H21" />
        </svg>
        {item.commit}
      </span>
    );
  if (item.closed !== undefined)
    return (
      <span className={styles.closed}>
        <svg aria-hidden="true" fill="none" height="11" stroke="currentColor" strokeLinecap="round" strokeWidth={2} viewBox="0 0 24 24" width="11">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
        {item.closed}
      </span>
    );
  if (item.live !== undefined)
    return (
      <span className={`${styles.steps} ${styles.liveBox}`}>
        <span className={`${styles.step} ${styles.stepLive}`}>{item.live.step}</span>
        <Chip tag={item.live.tag} text={item.live.then} />
      </span>
    );
  if (item.loop !== undefined)
    return (
      <span className={styles.loop}>
        <svg aria-hidden="true" fill="none" height="11" stroke="currentColor" strokeLinecap="round" strokeWidth={2} viewBox="0 0 24 24" width="11">
          <path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5" />
        </svg>
        {item.loop}
      </span>
    );
  if (item.press !== undefined)
    return (
      <span className={styles.pressWrap}>
        <span className={styles.press}>{item.press}</span>
        {item.by ? <span className={styles.by}>{item.by}</span> : null}
        {item.goes ? <span className={styles.goes}>{item.goes}</span> : null}
      </span>
    );
  if (item.build !== undefined)
    return (
      <span className={styles.build}>
        <span className={styles.busy}>
          <span aria-hidden="true" className={styles.busyDot} />
          {item.build[0]}
        </span>
        <span aria-hidden="true">{'\u2192'}</span>
        <span className={styles.passed}>
          <svg aria-hidden="true" fill="none" height="11" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.4} viewBox="0 0 24 24" width="11">
            <path d="m5 12 5 5 9-10" />
          </svg>
          {item.build[1]}
        </span>
      </span>
    );
  if (item.steps !== undefined) {
    const steps = item.steps;
    return (
      <span className={`${styles.steps} ${styles.arrive}`}>
        {steps.before.map((step) => (
          <span className={styles.step} key={step}>
            {step}
          </span>
        ))}
        <Chip text={steps.still} />
      </span>
    );
  }
  if (item.shows !== undefined) return <Chip arrive={arrive} tag={item.tag} text={item.shows} />;
  return null;
}

/**
 * One change's life as events over time, in three lanes that are the reader's three questions:
 * the change (#8), main (the shared code) and what visitors see in Production. The visitors' line
 * runs unbroken until the release's last step; status words sit only in the change's lane.
 * `variant` names the story in CHANGE_LIFE.variants. At 560 px of figure width and above the notes
 * stand beside what they explain; below, they become numbered marks listed under the lanes. Its
 * text twin is convertChangeLifeToMarkdown.
 */
export default function ChangeLife({ variant = 'one' }: { variant?: string }) {
  const rows: Row[] = CHANGE_LIFE.variants[variant] ?? CHANGE_LIFE.variants.one;
  const lanes: Lane[] = CHANGE_LIFE.lanesOf[variant] ?? LANES;
  const notes = rows.filter((row) => row.note).map((row) => row.note!.text);
  let mark = 0;
  return (
    <div aria-label="The life of one change, from your request to your visitors" className={`${tokens.kit} ${tokens.docScale} ${styles.life} ${lanes.length > 3 ? styles.life4 : ''}`} role="group">
      <div className={`${styles.row} ${styles.heads}`}>
        {lanes.map((lane) => (
          <span className={`${styles.head} ${styles[lane]}`} key={lane}>
            <span className={styles.headName}>{CHANGE_LIFE.lanes[lane].head}</span>
            <span className={styles.headLine}>{CHANGE_LIFE.lanes[lane].line}</span>
          </span>
        ))}
      </div>
      {rows.map((row, index) => {
        const first = index === 0;
        const lastRow = index === rows.length - 1;
        const note = row.note ? { ...row.note, n: ++mark } : null;
        // the work lane a press sends into main from, and every lane its wire crosses on the way
        const from = WORK_LANES.find((lane) => row[lane]?.some((item) => item.to === 'main'));
        const toMain = from !== undefined;
        const crossed = from === undefined ? [] : lanes.slice(lanes.indexOf(from), lanes.indexOf('main'));
        const toVisitors = row.main?.some((item) => item.to === 'visitors');
        const wire: Record<Lane, string> = {
          work: from === 'work' || row.back || row.feed ? styles.wireFull : '',
          work2: from === 'work2' ? styles.wireFull : crossed.includes('work2') || row.back ? styles.wireCross : '',
          main: toMain || row.feed ? styles.wireIn : toVisitors ? styles.wireOut : row.back ? styles.wireFull : '',
          visitors: toVisitors || row.back ? styles.wireIn : '',
        };
        if (row.fork)
          return (
            <div className={styles.row} key={row.id}>
              <div className={`${styles.cell} ${styles.forkCell}`}>
                {row.fork.map((end) => (
                  <span className={styles.fork} key={end.head}>
                    <span className={styles.forkHead}>
                      {end.head}
                      {end.tag ? <span className={styles.forkTag}>{end.tag}</span> : null}
                    </span>
                    {end.text}
                  </span>
                ))}
              </div>
              <div className={[styles.cell, styles.visitors, lastRow ? styles.lineEnd : ''].filter(Boolean).join(' ')} />
            </div>
          );
        return (
          <div className={`${styles.row} ${row.gap ? styles.gapRow : ''}`} key={row.id}>
            {lanes.map((lane) => (
              <div
                className={[styles.cell, styles[lane], wire[lane], first ? styles.lineStart : '', lastRow ? styles.lineEnd : '', row.back ? styles.backCell : '']
                  .filter(Boolean)
                  .join(' ')}
                key={lane}
              >
                {(row[lane] ?? []).map((item, at) => (
                  <ItemView arrive={(lane === 'main' && toMain) || (lane === 'work' && Boolean(row.feed) && at === 0)} item={item} key={at} />
                ))}
                {row.gap && lane === 'work' ? <span className={styles.gap}>{row.gap}</span> : null}
                {row.back && lane === 'work' ? <span className={`${styles.bubble} ${styles.request} ${styles.arriveBack}`}>{row.back.request}</span> : null}
                {row.back && lane === 'visitors' ? <span className={styles.problem}>{row.back.problem}</span> : null}
                {note && note.lane === lane ? (
                  <>
                    <span className={styles.noteText}>{note.text}</span>
                    <span aria-hidden="true" className={`${styles.noteMark} ${lane === 'work' ? styles.noteMarkCorner : ''}`}>
                      {note.n}
                    </span>
                  </>
                ) : null}
              </div>
            ))}
          </div>
        );
      })}
      <ol className={styles.noteList}>
        {notes.map((text, at) => (
          <li key={at}>
            <span className={styles.noteMark}>{at + 1}</span>
            {text}
          </li>
        ))}
      </ol>
    </div>
  );
}
