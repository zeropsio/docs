import React, { useCallback, useEffect, useRef, useState } from 'react';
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

const chapters = TOUR.map((scene, i) => ({
  ...scene,
  start: TOUR.slice(0, i).reduce((t, part) => t + part.duration, 0),
}));
const duration = chapters.reduce((t, part) => t + part.duration, 0);
const clock = (v: number) =>
  Math.floor(v / 60) + ':' + String(Math.floor(v % 60)).padStart(2, '0');

type Phase = 'poster' | 'loading' | 'ready' | 'failed';
type Draw = (seconds: number) => void;

// The narrow edit uses the whole width for the active pane. Rotating a
// phone or entering fullscreen can switch edits without restarting playback.
function sizeCanvas(surface: HTMLCanvasElement) {
  const { width, height } = surface.getBoundingClientRect();
  const narrow = width < 560 && height > width;
  const ratio = narrow ? 6 / 7 : 5 / 3;
  const pixels = Math.min(
    narrow ? 1260 : 2160,
    Math.min(width, height * ratio) * window.devicePixelRatio
  );
  const w = Math.max(1, Math.round(pixels));
  const h = Math.max(1, Math.round(pixels / ratio));
  if (surface.width === w && surface.height === h) {
    return false;
  }
  surface.width = w;
  surface.height = h;
  return true;
}

function useFilm(
  canvas: React.RefObject<HTMLCanvasElement>,
  printsUrl: string
) {
  const [phase, setPhase] = useState<Phase>('poster');
  const [playing, setPlaying] = useState(false);
  const [now, setNow] = useState(0);
  const draw = useRef<Draw>();
  const position = useRef(0);
  const origin = useRef(0);

  const fail = useCallback(() => {
    draw.current = undefined;
    setPlaying(false);
    setPhase('failed');
  }, []);

  useEffect(() => {
    if (phase !== 'loading') {
      return;
    }
    let disposed = false;
    async function load() {
      try {
        const prints = new Image();
        prints.src = printsUrl;
        const [{ createFilm }] = await Promise.all([
          import('./film/draw'),
          prints.decode(),
        ]);
        if (disposed) {
          return;
        }
        const surface = canvas.current!;
        sizeCanvas(surface);
        const paint = createFilm(surface, prints);
        paint(position.current);
        draw.current = (seconds) => {
          try {
            paint(seconds);
          } catch {
            fail();
          }
        };
        setPhase('ready');
      } catch {
        if (!disposed) {
          fail();
        }
      }
    }
    void load();
    return () => {
      disposed = true;
    };
  }, [phase, fail, canvas, printsUrl]);

  useEffect(() => {
    if (phase !== 'ready') {
      return;
    }
    const surface = canvas.current!;
    function resize() {
      if (sizeCanvas(surface)) {
        draw.current?.(position.current);
      }
    }
    const observer = new ResizeObserver(resize);
    observer.observe(surface);
    let density: MediaQueryList;
    function observeDensity() {
      density = window.matchMedia(
        '(resolution: ' + window.devicePixelRatio + 'dppx)'
      );
      density.addEventListener('change', observeDensity, { once: true });
      resize();
    }
    observeDensity();
    return () => {
      observer.disconnect();
      density.removeEventListener('change', observeDensity);
    };
  }, [phase, canvas]);

  // A single elapsed-time clock drives drawing. If rendering falls behind, skip
  // stale frames. React only needs a coarse sample for the transport controls.
  useEffect(() => {
    if (!playing || phase !== 'ready') {
      return;
    }
    origin.current = performance.now() - position.current * 1000;
    let lastFrame = Math.floor(position.current * 30);
    let sampled = 0;
    let request: number;
    function tick(timestamp: number) {
      const elapsed = Math.max(0, (timestamp - origin.current) / 1000);
      const time = Math.min(duration, elapsed);
      const frame = Math.floor(time * 30);
      if (frame !== lastFrame) {
        position.current = time;
        draw.current?.(time);
        lastFrame = frame;
      }
      if (time === duration) {
        setNow(duration);
        setPlaying(false);
        return;
      }
      if (timestamp - sampled >= 200) {
        setNow(time);
        sampled = timestamp;
      }
      request = requestAnimationFrame(tick);
    }
    request = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(request);
  }, [playing, phase]);

  function seek(t: number) {
    const time = Math.min(duration, Math.max(0, t));
    origin.current = performance.now() - time * 1000;
    position.current = time;
    setNow(time);
    if (phase === 'poster' || phase === 'failed') {
      setPhase('loading');
    }
    draw.current?.(time);
  }

  function play(from?: number) {
    setPlaying(true);
    seek(from ?? (position.current >= duration ? 0 : position.current));
  }

  const pause = useCallback(() => {
    setPlaying(false);
    setNow(position.current);
  }, []);

  return { phase, playing, now, position, seek, play, pause };
}

export default function ChangeTour() {
  const printsUrl = useBaseUrl('/img/mate/prints.webp');
  const poster = useBaseUrl('/img/mate/workspace.webp');
  const player = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [large, setLarge] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const { phase, playing, now, position, seek, play, pause } = useFilm(
    canvas,
    printsUrl
  );
  const showPoster = phase === 'poster';
  const ended = now >= duration;

  // The text equivalent sits outside the fullscreen surface.
  useEffect(() => {
    if (phase === 'failed') {
      setExpanded(false);
      if (document.fullscreenElement === player.current) {
        void document.exitFullscreen();
      }
    }
  }, [phase]);

  useEffect(() => {
    const onHide = () => {
      if (document.hidden) {
        pause();
      }
    };
    const changed = () =>
      setLarge(document.fullscreenElement === player.current);
    document.addEventListener('visibilitychange', onHide);
    document.addEventListener('fullscreenchange', changed);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        pause();
      }
    });
    observer.observe(player.current!);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onHide);
      document.removeEventListener('fullscreenchange', changed);
    };
  }, [pause]);

  async function expand() {
    if (large) {
      await document.exitFullscreen();
    } else if (document.fullscreenEnabled && !expanded) {
      try {
        await player.current?.requestFullscreen();
      } catch {
        setExpanded(true);
      }
    } else {
      setExpanded(!expanded);
    }
  }

  function start(from?: number) {
    const rect = player.current!.getBoundingClientRect();
    if (
      !large &&
      !expanded &&
      (rect.top < 56 || rect.bottom > window.innerHeight)
    ) {
      player.current!.scrollIntoView({ block: 'center' });
    }
    play(from);
  }

  function toggle() {
    if (playing) {
      pause();
    } else {
      start();
    }
  }

  function keyboard(e: React.KeyboardEvent) {
    if (e.altKey || e.ctrlKey || e.metaKey) {
      return;
    }
    switch (e.key) {
      case 'ArrowLeft':
      case 'ArrowRight':
        seek(position.current + (e.key === 'ArrowLeft' ? -5 : 5));
        break;
      case 'f':
        void expand();
        break;
      case 'Escape':
        if (!expanded) {
          return;
        }
        setExpanded(false);
        break;
      case ' ':
        if (!(e.target instanceof HTMLInputElement)) {
          return;
        }
        toggle();
        break;
      default:
        return;
    }
    e.preventDefault();
  }

  const action = ended ? 'Replay' : playing ? 'Pause' : 'Play';
  const fullScreenAction =
    large || expanded ? 'Exit full screen' : 'Full screen';
  return (
    <section
      className={s.tour}
      aria-label="Build and release Night Walk in Zerops Mate"
    >
      <div
        ref={player}
        className={s.player}
        data-expanded={expanded}
        data-scene={showPoster ? 'poster' : 'movie'}
        onKeyDown={keyboard}
      >
        <canvas
          ref={canvas}
          role="img"
          aria-label="Night Walk, an animated guide to building an app in Zerops Mate"
          style={
            phase !== 'ready'
              ? { backgroundImage: 'url(' + poster + ')' }
              : undefined
          }
        />
        {phase === 'failed' ? (
          <div className={s.error} role="alert">
            The animation couldn’t play. You can read the walkthrough below.
            <button type="button" onClick={() => start()}>
              Try again
            </button>
          </div>
        ) : (
          <>
            <button
              type="button"
              className={s.screenAction}
              aria-label={action + ' animation'}
              onClick={toggle}
            >
              {showPoster && (
                <span>
                  <PlaySolid viewBox="0 0 20 20" />
                </span>
              )}
            </button>
            {phase === 'loading' && (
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
                <button
                  type="button"
                  aria-label={fullScreenAction}
                  title={fullScreenAction}
                  onClick={expand}
                >
                  {large || expanded ? (
                    <XMark viewBox="0 0 20 20" />
                  ) : (
                    <ArrowsPointingOut viewBox="0 0 20 20" />
                  )}
                </button>
              </div>
            )}
          </>
        )}
      </div>
      <details className={s.transcript}>
        <summary>Read the walkthrough</summary>
        <p>
          Build Night Walk with Fen, then join Dana and Rook for a second
          release. This animation simplifies the screens and shortens the wait
          for builds and deployments.
        </p>
        <ol>
          {chapters.map((ch) => (
            <li key={ch.id}>
              <button
                type="button"
                className={s.timecode}
                aria-label={'Play ' + ch.title + ' at ' + clock(ch.start)}
                onClick={() => start(ch.start)}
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
