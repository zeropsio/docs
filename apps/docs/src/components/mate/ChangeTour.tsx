import React, { useEffect, useRef, useState } from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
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
import s from './tour.module.css';

const filmPath = '/vids/mate/build-with-mate.mp4';
const chapters = TOUR.map((scene, i) => ({
  ...scene,
  start: TOUR.slice(0, i).reduce((t, part) => t + part.duration, 0),
}));
const duration = chapters.reduce((t, part) => t + part.duration, 0);
const clock = (v: number) =>
  Math.floor(v / 60) + ':' + String(Math.floor(v % 60)).padStart(2, '0');

export default function ChangeTour() {
  const film = useBaseUrl(filmPath);
  const poster = useBaseUrl('/vids/mate/build-with-mate.webp');
  const player = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const selectedChapter = useRef<HTMLButtonElement>(null);
  const pendingSeek = useRef<number | null>(null);
  const [time, setTime] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [failed, setFailed] = useState(false);
  const [menu, setMenu] = useState(false);
  const [large, setLarge] = useState(false);
  const [canExpand, setCanExpand] = useState(false);
  const showPoster = time === null && !playing;
  const now = time ?? 0;
  const ended = now >= duration;
  const current = Math.max(
    0,
    chapters.filter((part) => part.start <= now).length - 1
  );
  const part = chapters[current];

  useEffect(() => {
    const media = video.current!;
    const onHide = () => {
      if (document.hidden) {
        media.pause();
      }
    };
    const changed = () =>
      setLarge(document.fullscreenElement === player.current);
    setCanExpand(document.fullscreenEnabled);
    document.addEventListener('visibilitychange', onHide);
    document.addEventListener('fullscreenchange', changed);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        media.pause();
      }
    });
    observer.observe(player.current!);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onHide);
      document.removeEventListener('fullscreenchange', changed);
    };
  }, []);

  useEffect(() => {
    if (menu) {
      selectedChapter.current?.focus({ preventScroll: true });
      selectedChapter.current?.scrollIntoView({ block: 'nearest' });
    }
  }, [menu]);

  function focusScreen() {
    if (large || !player.current) {
      return;
    }
    const rect = player.current.getBoundingClientRect();
    if (rect.top < 56 || rect.bottom > window.innerHeight) {
      player.current.scrollIntoView({ block: 'center' });
    }
  }

  function seek(t: number) {
    const media = video.current!;
    setMenu(false);
    setTime(t);
    // The poster costs one image. A first seek, including while paused, loads
    // the movie and applies the most recent selection once it has a timeline.
    if (!media.readyState) {
      pendingSeek.current = t;
      if (media.preload === 'none') {
        media.preload = 'auto';
        media.load();
      }
      return;
    }
    media.currentTime = t;
  }

  function fail() {
    pendingSeek.current = null;
    setMenu(false);
    setFailed(true);
    setPlaying(false);
    setWaiting(false);
  }

  function play(from?: number) {
    const media = video.current!;
    focusScreen();
    setMenu(false);
    if (failed) {
      setFailed(false);
      setTime(null);
      media.load();
    } else if (from != null) {
      seek(from);
    } else if (media.ended || ended) {
      seek(0);
    }
    void media.play().catch((err) => {
      // Pausing before the play promise resolves is an ordinary interaction.
      if (err.name !== 'AbortError') {
        fail();
      }
    });
  }

  function toggle() {
    if (video.current!.paused || failed) {
      play();
    } else {
      video.current!.pause();
    }
  }

  function jump(index: number) {
    play(chapters[index].start);
  }

  const action = failed
    ? 'Retry'
    : ended
      ? 'Replay'
      : playing
        ? 'Pause'
        : showPoster
          ? 'Play tour'
          : 'Play';
  return (
    <section
      className={s.tour}
      aria-label="Build and release Night Walk in Zerops Mate"
    >
      <div
        ref={player}
        className={s.player}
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
          <video
            ref={video}
            src={film}
            poster={showPoster || failed ? poster : undefined}
            muted
            playsInline
            preload="none"
            aria-label="Night Walk, an animated guide to building an app in Zerops Mate"
            onLoadedMetadata={(e) => {
              if (pendingSeek.current !== null) {
                e.currentTarget.currentTime = pendingSeek.current;
                pendingSeek.current = null;
              }
            }}
            onTimeUpdate={(e) => {
              if (pendingSeek.current === null) {
                setTime(Math.min(duration, e.currentTarget.currentTime));
              }
            }}
            onPlay={() => setPlaying(true)}
            onPlaying={() => setWaiting(false)}
            onWaiting={() => setWaiting(true)}
            onSeeked={() => setWaiting(false)}
            onPause={() => {
              setWaiting(false);
              setPlaying(false);
            }}
            onEnded={() => {
              setTime(duration);
              setPlaying(false);
            }}
            onError={fail}
          />
          {!menu && (
            <button
              type="button"
              className={s.screenAction}
              aria-label={
                showPoster && !playing && !failed
                  ? 'Play video'
                  : action + ' video'
              }
              onClick={toggle}
              onKeyDown={(e) => {
                if (
                  !failed &&
                  (e.key === 'ArrowLeft' || e.key === 'ArrowRight')
                ) {
                  e.preventDefault();
                  seek(
                    Math.max(
                      0,
                      Math.min(duration, now + (e.key === 'ArrowLeft' ? -5 : 5))
                    )
                  );
                }
              }}
            >
              {(failed || showPoster) && (
                <span>
                  {failed ? (
                    <ReplaySolid viewBox="0 0 20 20" />
                  ) : (
                    <PlaySolid viewBox="0 0 20 20" />
                  )}
                </span>
              )}
            </button>
          )}
          {menu && (
            <div
              className={s.menu}
              role="group"
              aria-label="Choose a chapter"
              style={
                {
                  '--rows': Math.ceil(chapters.length / 2),
                } as React.CSSProperties
              }
            >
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
          <div className={s.caption} aria-live="polite" aria-atomic="true">
            <div aria-hidden={!showPoster || failed}>
              <strong>Two-minute tour of Zerops Mate</strong>
              Build Night Walk with Fen, take a booking and release a map while
              the site stays live.
            </div>
            {chapters.map((ch, index) => (
              <div
                key={ch.id}
                aria-hidden={failed || showPoster || current !== index}
              >
                <strong>
                  <span>
                    {index + 1} / {chapters.length}
                  </span>{' '}
                  {ch.title}
                </strong>
                {ch.caption}
              </div>
            ))}
            {failed && (
              <div>
                <strong>The animation couldn’t play.</strong>
                <Link to={'pathname://' + filmPath}>Open the video</Link> or
                read the walkthrough below.
              </div>
            )}
          </div>
          <div className={s.progress}>
            <input
              type="range"
              min="0"
              max={duration}
              step="any"
              value={now}
              disabled={failed}
              aria-label="Tour position"
              aria-valuetext={clock(now) + ' · ' + part.title}
              onChange={(e) => seek(Number(e.target.value))}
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
              onClick={toggle}
              aria-label={action}
            >
              {ended || failed ? (
                <ReplaySolid viewBox="0 0 20 20" />
              ) : playing ? (
                <PauseSolid viewBox="0 0 20 20" />
              ) : (
                <PlaySolid viewBox="0 0 20 20" />
              )}
              <span>{action}</span>
            </button>
            <span className={s.clock}>
              {clock(now)} <span>/ {clock(duration)}</span>
            </span>
            {waiting && playing && (
              <span role="status" className={s.waiting}>
                Loading…
              </span>
            )}
            <button
              type="button"
              title="Previous chapter"
              aria-label="Previous chapter"
              disabled={failed || showPoster || current === 0}
              onClick={() => jump(current - 1)}
            >
              <ChevronLeft viewBox="0 0 20 20" />
            </button>
            <button
              type="button"
              title="Next chapter"
              aria-label="Next chapter"
              disabled={failed || current === chapters.length - 1}
              onClick={() => jump(showPoster ? 0 : current + 1)}
            >
              <ChevronRight viewBox="0 0 20 20" />
            </button>
            <button
              ref={menuButton}
              type="button"
              disabled={failed}
              aria-expanded={menu}
              className={s.chapters}
              aria-label="Chapters"
              title="Chapters"
              onClick={() => {
                focusScreen();
                video.current?.pause();
                setMenu(!menu);
              }}
            >
              {menu ? (
                <XMark viewBox="0 0 20 20" />
              ) : (
                <ListBullet viewBox="0 0 20 20" />
              )}
              <span>Chapters</span>
            </button>
            {canExpand && (
              <button
                type="button"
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
                {large ? (
                  <XMark viewBox="0 0 20 20" />
                ) : (
                  <ArrowsPointingOut viewBox="0 0 20 20" />
                )}
              </button>
            )}
          </div>
        </div>
      </div>
      <details className={s.transcript}>
        <summary>Read the walkthrough</summary>
        <p>
          This animation follows one person working with Fen. We simplified the
          screens, prompts and timing to show what each action does. The dark
          diagrams explain what happens behind the scenes.
        </p>
        <ol>
          {chapters.map((ch, index) => (
            <li key={ch.id}>
              <button
                type="button"
                className={s.timecode}
                aria-label={'Play ' + ch.title + ' at ' + clock(ch.start)}
                onClick={() => jump(index)}
              >
                {clock(ch.start)}
              </button>{' '}
              <strong>{ch.title}.</strong>
              {ch.request && ' “' + ch.request + '”'} {ch.caption}
            </li>
          ))}
        </ol>
      </details>
    </section>
  );
}
