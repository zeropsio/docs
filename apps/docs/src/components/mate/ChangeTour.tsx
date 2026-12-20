import React, { useEffect, useRef, useState } from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {
  ArrowsPointingOut,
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

type Movie = HTMLVideoElement & {
  webkitEnterFullscreen?: () => void;
  webkitDisplayingFullscreen?: boolean;
};

export default function ChangeTour() {
  const film = useBaseUrl(filmPath);
  const poster = useBaseUrl('/vids/mate/build-with-mate.webp');
  const player = useRef<HTMLDivElement>(null);
  const video = useRef<Movie>(null);
  const pendingSeek = useRef<number | null>(null);
  const hideTimer = useRef<number>();
  const [time, setTime] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [failed, setFailed] = useState(false);
  const [large, setLarge] = useState(false);
  const [canExpand, setCanExpand] = useState(false);
  const [active, setActive] = useState(false);
  const showPoster = time === null && !playing;
  const now = time ?? 0;
  const ended = now >= duration;

  function reveal() {
    setActive(true);
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setActive(false), 2000);
  }

  useEffect(() => {
    const media = video.current!;
    const onHide = () => {
      if (document.hidden) {
        media.pause();
      }
    };
    const changed = () =>
      setLarge(document.fullscreenElement === player.current);
    setCanExpand(document.fullscreenEnabled || !!media.webkitEnterFullscreen);
    document.addEventListener('visibilitychange', onHide);
    document.addEventListener('fullscreenchange', changed);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && !media.webkitDisplayingFullscreen) {
        media.pause();
      }
    });
    observer.observe(player.current!);
    return () => {
      observer.disconnect();
      window.clearTimeout(hideTimer.current);
      document.removeEventListener('visibilitychange', onHide);
      document.removeEventListener('fullscreenchange', changed);
    };
  }, []);

  async function expand() {
    try {
      if (large) {
        await document.exitFullscreen();
      } else if (document.fullscreenEnabled) {
        await player.current?.requestFullscreen();
      } else {
        video.current?.webkitEnterFullscreen?.();
      }
    } catch {
      setCanExpand(false);
    }
  }

  function seek(t: number) {
    const media = video.current!;
    setTime(t);
    // A timecode in the transcript can be the first interaction with the film.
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
    setFailed(true);
    setPlaying(false);
    setWaiting(false);
  }

  function play(from?: number) {
    const media = video.current!;
    const rect = player.current!.getBoundingClientRect();
    if (!large && (rect.top < 56 || rect.bottom > window.innerHeight)) {
      player.current!.scrollIntoView({ block: 'center' });
    }
    if (failed) {
      setFailed(false);
      setTime(null);
      media.load();
    }
    if (from != null) {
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

  function keyboard(e: React.KeyboardEvent) {
    if (failed || e.altKey || e.ctrlKey || e.metaKey) {
      return;
    }
    switch (e.key) {
      case 'ArrowLeft':
      case 'ArrowRight':
        seek(
          Math.max(
            0,
            Math.min(duration, now + (e.key === 'ArrowLeft' ? -5 : 5))
          )
        );
        break;
      case 'f':
        if (canExpand) {
          void expand();
        }
        break;
      case ' ':
        if (!(e.target instanceof HTMLInputElement)) {
          return; // Buttons already handle Space.
        }
        toggle();
        break;
      default:
        return;
    }
    e.preventDefault();
    reveal();
  }

  const action = ended ? 'Replay' : playing ? 'Pause' : 'Play';
  const fullScreenAction = large ? 'Exit full screen' : 'Full screen';
  return (
    <section
      className={s.tour}
      aria-label="Build and release Night Walk in Zerops Mate"
    >
      <div
        ref={player}
        className={s.player}
        data-playing={playing}
        data-scene={showPoster ? 'poster' : 'movie'}
        data-active={active}
        onKeyDown={keyboard}
        onPointerMove={showPoster ? undefined : reveal}
        onPointerLeave={(e) => {
          if (e.pointerType === 'mouse') {
            setActive(false);
          }
        }}
      >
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
          onPlay={() => {
            setPlaying(true);
            reveal();
          }}
          onPlaying={() => setWaiting(false)}
          onWaiting={() => setWaiting(true)}
          onSeeked={() => setWaiting(false)}
          onPause={() => {
            setWaiting(false);
            setPlaying(false);
            reveal();
          }}
          onEnded={() => {
            setTime(duration);
            setPlaying(false);
          }}
          onError={fail}
        />
        {failed ? (
          <div className={s.error} role="alert">
            The animation couldn’t play.
            <button type="button" onClick={toggle}>
              Try again
            </button>
            <Link to={'pathname://' + filmPath}>Open the video</Link>
          </div>
        ) : (
          <>
            <button
              type="button"
              className={s.screenAction}
              aria-label={action + ' video'}
              onClick={toggle}
            >
              {showPoster && (
                <span>
                  <PlaySolid viewBox="0 0 20 20" />
                </span>
              )}
            </button>
            {waiting && playing && (
              <span role="status" className={s.waiting}>
                Loading…
              </span>
            )}
            {!showPoster && (
              <div className={s.controls}>
                <button
                  type="button"
                  onClick={toggle}
                  aria-label={action}
                  title={action}
                >
                  {ended ? (
                    <ReplaySolid viewBox="0 0 20 20" />
                  ) : playing ? (
                    <PauseSolid viewBox="0 0 20 20" />
                  ) : (
                    <PlaySolid viewBox="0 0 20 20" />
                  )}
                </button>
                <span className={s.clock}>
                  {clock(now)} <span>/ {clock(duration)}</span>
                </span>
                <input
                  type="range"
                  min="0"
                  max={duration}
                  step="any"
                  value={now}
                  aria-label="Tour position"
                  aria-valuetext={clock(now) + ' of ' + clock(duration)}
                  onChange={(e) => seek(Number(e.target.value))}
                  style={
                    {
                      '--progress': (100 * now) / duration + '%',
                    } as React.CSSProperties
                  }
                />
                {canExpand && (
                  <button
                    type="button"
                    aria-label={fullScreenAction}
                    title={fullScreenAction}
                    onClick={expand}
                  >
                    {large ? (
                      <XMark viewBox="0 0 20 20" />
                    ) : (
                      <ArrowsPointingOut viewBox="0 0 20 20" />
                    )}
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </div>
      <details className={s.transcript}>
        <summary>Read the walkthrough</summary>
        <p>
          Follow one person building Night Walk with Fen. The animation
          simplifies the screens, prompts and timing to show what each action
          does.
        </p>
        <ol>
          {chapters.map((ch) => (
            <li key={ch.id}>
              <button
                type="button"
                className={s.timecode}
                aria-label={'Play ' + ch.title + ' at ' + clock(ch.start)}
                onClick={() => play(ch.start)}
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
