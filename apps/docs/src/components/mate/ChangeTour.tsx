import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowsPointingOut,
  ChevronLeft,
  ChevronRight,
  ListBullet,
  PauseSolid,
  PlaySolid,
  ReplaySolid,
  XMark,
} from '@medusajs/icons';
import { TOUR } from './fixture.cjs';
import TourScenes from './TourScenes';
import s from './tour.module.css';

const chapters = TOUR.map((scene, i) => ({
  ...scene,
  start: TOUR.slice(0, i).reduce((t, part) => t + part.duration, 0),
}));
const duration = chapters.reduce((t, part) => t + part.duration, 0);
const clock = (v: number) =>
  Math.floor(v / 60) + ':' + String(v % 60).padStart(2, '0');

export default function ChangeTour() {
  // A single, local playback position drives every service, action and version.
  // Seeking never submits a booking, contacts a backend or starts a deployment.
  const [time, setTime] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [menu, setMenu] = useState(false);
  const [large, setLarge] = useState(false);
  const player = useRef<HTMLDivElement>(null);
  const [canExpand, setCanExpand] = useState(false);
  const selectedChapter = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const showPoster = time === null;
  const now = time ?? 0;
  const ended = now === duration;
  const current = Math.max(
    0,
    chapters.filter((part) => part.start <= now).length - 1
  );
  const part = chapters[current];

  useEffect(() => {
    if (!playing) {
      return;
    }
    if (ended) {
      setPlaying(false);
      return;
    }
    const tick = window.setTimeout(() => setTime(now + 1), 1000);
    return () => window.clearTimeout(tick);
  }, [now, playing, ended]);

  useEffect(() => {
    const onHide = () => {
      if (document.hidden) {
        setPlaying(false);
      }
    };
    document.addEventListener('visibilitychange', onHide);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        setPlaying(false);
      }
    });
    observer.observe(player.current!);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onHide);
    };
  }, []);

  useEffect(() => {
    setCanExpand(document.fullscreenEnabled);
    const changed = () =>
      setLarge(document.fullscreenElement === player.current);
    document.addEventListener('fullscreenchange', changed);
    return () => document.removeEventListener('fullscreenchange', changed);
  }, []);

  useEffect(() => {
    if (menu) {
      selectedChapter.current?.focus({ preventScroll: true });
    }
  }, [menu]);

  function focusScreen() {
    if (!player.current) {
      return;
    }
    const rect = player.current.getBoundingClientRect();
    if (rect.top < 56 || rect.bottom > window.innerHeight) {
      player.current!.scrollIntoView({ block: 'center' });
    }
  }
  function play() {
    if (!playing) {
      window.requestAnimationFrame(focusScreen);
    }
    setMenu(false);
    if (ended || showPoster) {
      setTime(0);
    }
    setPlaying(ended || !playing);
  }
  function jump(index: number) {
    window.requestAnimationFrame(focusScreen);
    setMenu(false);
    setTime(chapters[index].start);
    setPlaying(true);
  }

  const action = ended
    ? 'Replay'
    : playing
      ? 'Pause'
      : showPoster
        ? 'Play tour'
        : 'Play';
  return (
    <section
      className={s.tour}
      aria-label="Demo of how to build and release an app with Zerops Mate"
    >
      <div
        ref={player}
        className={s.player}
        style={
          {
            '--chapters': chapters.length,
            '--rows': Math.ceil(chapters.length / 2),
          } as React.CSSProperties
        }
        data-playing={playing}
        data-scene={showPoster ? 'poster' : part.id}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && menu) {
            e.preventDefault();
            setMenu(false);
            menuButton.current?.focus();
          }
        }}
      >
        <div className={s.screen}>
          <TourScenes part={part} at={now - part.start} teaser={showPoster} />
          {menu && (
            <div className={s.menu} role="group" aria-label="Choose a chapter">
              {chapters.map(({ id, start, title }, i) => (
                <button
                  key={id}
                  ref={i === current ? selectedChapter : null}
                  type="button"
                  aria-current={
                    !showPoster && current === i ? 'step' : undefined
                  }
                  onClick={() => {
                    jump(i);
                    menuButton.current?.focus();
                  }}
                >
                  <span>{clock(start)}</span>
                  {title}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className={s.controls}>
          <div className={s.progress}>
            <input
              type="range"
              min="0"
              max={duration}
              value={now}
              aria-label="Tour position"
              aria-valuetext={clock(now) + ' · ' + part.title}
              onChange={(e) => {
                setTime(Number(e.target.value));
                setMenu(false);
              }}
              style={
                {
                  '--progress': (100 * now) / duration + '%',
                } as React.CSSProperties
              }
            />
            {chapters.slice(1).map((ch) => (
              <i
                key={ch.id}
                style={{ left: (100 * ch.start) / duration + '%' }}
              />
            ))}
          </div>
          <div className={s.tools}>
            <button
              type="button"
              className={s.play}
              onClick={play}
              aria-label={action}
            >
              {ended ? (
                <ReplaySolid />
              ) : playing ? (
                <PauseSolid />
              ) : (
                <PlaySolid />
              )}
              <span>{action}</span>
            </button>
            <span className={s.clock}>
              {showPoster ? clock(duration) : clock(now)}{' '}
              {!showPoster && <span>/ {clock(duration)}</span>}
            </span>
            {showPoster && (
              <span className={s.topic}>From first request to live app</span>
            )}
            <button
              type="button"
              title="Previous chapter"
              aria-label="Previous chapter"
              disabled={showPoster}
              onClick={() => jump(Math.max(0, current - 1))}
            >
              <ChevronLeft />
            </button>
            <button
              type="button"
              title="Next chapter"
              aria-label="Next chapter"
              disabled={current === chapters.length - 1}
              onClick={() => jump(showPoster ? 0 : current + 1)}
            >
              <ChevronRight />
            </button>
            <button
              ref={menuButton}
              type="button"
              aria-expanded={menu}
              className={s.chapters}
              aria-label="Chapters"
              title="Chapters"
              onClick={() => {
                focusScreen();
                setPlaying(false);
                setMenu(!menu);
              }}
            >
              {menu ? <XMark /> : <ListBullet />}
              <span>Chapters</span>
            </button>
            {canExpand && (
              <button
                type="button"
                className={s.expand}
                aria-label={large ? 'Exit full screen' : 'Full screen'}
                title={large ? 'Exit full screen' : 'Full screen'}
                onClick={() => {
                  if (large) {
                    void document.exitFullscreen();
                  } else {
                    void player.current
                      ?.requestFullscreen()
                      .catch(() => setCanExpand(false));
                  }
                }}
              >
                {large ? <XMark /> : <ArrowsPointingOut />}
              </button>
            )}
          </div>
        </div>
      </div>
      <details className={s.transcript}>
        <summary>Read the demo transcript</summary>
        <p>
          This is a simulation with sample data. Project setup, builds and
          releases are shown at a faster pace.
        </p>
        <ol>
          {chapters.map((ch) => (
            <li key={ch.id}>
              <strong>{ch.title}.</strong>
              {ch.request && ' “' + ch.request + '”'} {ch.caption}
            </li>
          ))}
        </ol>
      </details>
    </section>
  );
}
