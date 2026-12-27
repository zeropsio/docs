import React, { useCallback, useEffect, useRef, useState } from 'react';
import tokens from './tokens.module.css';
import Link from '@docusaurus/Link';
import { Face, Icon } from './parts';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {
  ArrowsPointingOut,
  PauseSolid,
  PlaySolid,
  ReplaySolid,
  XMark,
} from '@medusajs/icons';
import { CAPTIONS } from './captions.cjs';
import { TOUR } from './fixture.cjs';
import s from './tour.module.css';

const chapters = TOUR.map((scene, i) => ({
  ...scene,
  start: TOUR.slice(0, i).reduce((t, part) => t + part.duration, 0),
}));
const duration = chapters.reduce((t, part) => t + part.duration, 0);
const clock = (v: number) =>
  Math.floor(v / 60) + ':' + String(Math.floor(v % 60)).padStart(2, '0');

const captionAt = (time: number) =>
  CAPTIONS.find(([start, end]) => time >= start && time < end)?.[2] ?? '';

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

// Some static hosts do not implement byte ranges. In that case seeking a
// streamed MP3 can silently start chapter one. A local object URL makes the
// short recording seekable everywhere, and only listeners download it.
function useVoiceover(started: boolean) {
  const url = useBaseUrl('/audio/mate/night-walk.mp3');
  const [mode, setMode] = useState<'off' | 'on' | 'failed'>('on');
  const [track, setTrack] = useState<HTMLAudioElement | null>(null);
  const voiced = mode === 'on';
  const unavailable = useCallback(() => setMode('failed'), []);

  useEffect(() => {
    if (!started || !voiced) {
      setTrack(null);
      return;
    }
    const controller = new AbortController();
    const limit = window.setTimeout(() => controller.abort(), 10000);
    let disposed = false;
    let source: string | undefined;
    async function load() {
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
          throw new Error('Voiceover unavailable');
        }
        const data = await response.blob();
        if (!disposed) {
          source = URL.createObjectURL(data);
          const sound = new Audio();
          sound.src = source;
          setTrack(sound);
        }
      } catch {
        if (!disposed) {
          unavailable();
        }
      } finally {
        window.clearTimeout(limit);
      }
    }
    void load();
    return () => {
      disposed = true;
      window.clearTimeout(limit);
      controller.abort();
      if (source) {
        URL.revokeObjectURL(source);
      }
    };
  }, [started, voiced, url, unavailable]);

  return {
    track: voiced ? track : null,
    voiced,
    unavailable,
    toggleVoice: () => setMode(voiced ? 'off' : 'on'),
    voiceError: mode === 'failed',
  };
}

function useFilm(
  canvas: React.RefObject<HTMLCanvasElement>,
  printsUrl: string
) {
  const [phase, setPhase] = useState<Phase>('poster');
  const { track, voiced, unavailable, toggleVoice, voiceError } = useVoiceover(
    phase === 'loading' || phase === 'ready'
  );
  const buffering = voiced && !track;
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

  const pause = useCallback(() => {
    setPlaying(false);
    setNow(position.current);
  }, []);

  // The chosen clock drives both the canvas and the scrubber.
  useEffect(() => {
    if (!playing || phase !== 'ready' || buffering) {
      return;
    }
    let stopped = false;
    function silentFallback() {
      if (!stopped) {
        unavailable();
      }
    }
    // Without a click on this page, the browser may refuse to start sound.
    function refused(error: DOMException) {
      if (stopped) {
        return;
      }
      if (error.name === 'NotAllowedError') {
        setPlaying(false);
        setPhase('poster');
      } else {
        unavailable();
      }
    }
    function interrupted() {
      if (track?.paused && !track.ended && !track.error) {
        pause();
      }
    }
    if (track) {
      track.addEventListener('pause', interrupted);
      track.addEventListener('error', silentFallback);
      track.currentTime = position.current;
      void track.play().catch(refused);
    }
    origin.current = performance.now() - position.current * 1000;
    let lastFrame = Math.floor(position.current * 60);
    let sampled = 0;
    let lastCaption = captionAt(position.current);
    let request: number;
    function tick(timestamp: number) {
      const elapsed = track
        ? track.currentTime
        : Math.max(0, (timestamp - origin.current) / 1000);
      if (track?.ended && elapsed < duration - 0.1) {
        silentFallback();
        return;
      }
      const time = track?.ended ? duration : Math.min(duration, elapsed);
      const frame = Math.floor(time * 60);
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
      // Show a cue on the same frame as the spoken phrase, even between
      // scrubber updates. A seek or a switch to silent playback uses the same clock.
      const currentCaption = captionAt(time);
      if (timestamp - sampled >= 200 || currentCaption !== lastCaption) {
        lastCaption = currentCaption;
        setNow(time);
        sampled = timestamp;
      }
      request = requestAnimationFrame(tick);
    }
    request = requestAnimationFrame(tick);
    return () => {
      stopped = true;
      cancelAnimationFrame(request);
      if (track) {
        track.removeEventListener('pause', interrupted);
        track.removeEventListener('error', silentFallback);
        track.pause();
      }
    };
  }, [playing, phase, track, buffering, unavailable, pause]);

  function seek(t: number) {
    const time = Math.min(duration, Math.max(0, t));
    origin.current = performance.now() - time * 1000;
    if (track) {
      track.currentTime = time;
    }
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

  return {
    phase,
    playing,
    now,
    position,
    seek,
    play,
    pause,
    voiced,
    toggleVoice,
    buffering: buffering && playing,
    voiceError,
  };
}

function VoiceButton({ on, toggle }: { on: boolean; toggle: () => void }) {
  return (
    <button
      type="button"
      className={s.voice}
      aria-label={on ? 'Mute voiceover' : 'Unmute voiceover'}
      onClick={toggle}
      title={on ? 'Mute English voiceover' : 'Unmute English voiceover'}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        <path d="M2 7h3l5-4v14l-5-4H2Z" />
        {on ? (
          <path d="M13 7q2 3 0 6M16 4q4 6 0 12" />
        ) : (
          <path d="m13.5 8 4 4m0-4-4 4" />
        )}
      </svg>
      <span>{on ? 'Mute' : 'Unmute'}</span>
    </button>
  );
}

function Guides({ target }: { target?: '_blank' }) {
  const landscape = useRef<HTMLCanvasElement>(null);
  const scene = useRef<{
    look: (value: number) => void;
    dispose: () => void;
  }>();
  useEffect(() => {
    let disposed = false;
    // Playback already loaded this module, including the landscape layers.
    void import('./film/draw').then(({ walkIntoGuides }) => {
      if (!disposed) {
        scene.current = walkIntoGuides(landscape.current!);
      }
    });
    return () => {
      disposed = true;
      scene.current?.dispose();
      scene.current = undefined;
    };
  }, []);

  return (
    <nav className={s.guides} aria-label="Continue with a Mate guide">
      <div className={s.landscape}>
        <canvas aria-hidden="true" ref={landscape} />
      </div>
      <div
        className={s.contents}
        onPointerLeave={() => scene.current?.look(0)}
        onBlur={() => scene.current?.look(0)}
      >
        <strong>Explore the guides</strong>
        {[
          [
            'Build your first app',
            'Make a booking page with your Mate.',
            '/mate/first-project',
          ],
          [
            'Bring your own code',
            'Start from Git or an existing Zerops project.',
            '/mate/existing-project',
          ],
          [
            'Review a teammate’s work',
            'Try a change before you merge it.',
            '/mate/review-changes#teammate',
          ],
          [
            'Set up a demo',
            'Give a Stage its own address.',
            '/mate/which-address#need-stage',
          ],
          [
            'Automate a task',
            'Have a Mate test your site every Monday.',
            '/mate/automated-mates#schedule',
          ],
        ].map(([title, line, to], i) => {
          const look = () => scene.current?.look((i - 2) / 2);
          return (
            <Link
              key={to}
              to={to}
              target={target}
              onPointerEnter={look}
              onFocus={look}
            >
              <span>
                {title}
                <small>{line}</small>
              </span>
              <Icon name="arrow" size={20} />
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

/**
 * `embedded` is the player alone, for a page that another site shows in a frame:
 * it fills the page, plays at once and opens its links in a new tab.
 */
export default function ChangeTour({ embedded = false }) {
  const printsUrl = useBaseUrl('/img/mate/prints.webp');
  const poster = useBaseUrl('/img/mate/workspace.webp');
  const player = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [captions, setCaptions] = useState(false);
  const [large, setLarge] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [canExpand, setCanExpand] = useState(true);
  const target = embedded ? '_blank' : undefined;
  const {
    phase,
    playing,
    now,
    position,
    seek,
    play,
    pause,
    voiced,
    toggleVoice,
    voiceError,
    buffering,
  } = useFilm(canvas, printsUrl);
  const voiceText = useBaseUrl('/audio/mate/night-walk.txt');
  const showPoster = phase === 'poster';
  const ended = now >= duration && !playing && phase === 'ready';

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

  useEffect(() => {
    if (embedded) {
      // The player already fills the page, so only real full screen adds anything.
      setCanExpand(document.fullscreenEnabled);
      play();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [embedded]);

  async function expand() {
    if (!canExpand) {
      return;
    }
    if (large) {
      await document.exitFullscreen();
    } else if (document.fullscreenEnabled && !expanded) {
      try {
        await player.current?.requestFullscreen();
      } catch {
        setExpanded(!embedded);
      }
    } else {
      setExpanded(!expanded);
    }
  }

  function start(from?: number) {
    const rect = player.current!.getBoundingClientRect();
    if (
      !embedded &&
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
    if (
      e.altKey ||
      e.ctrlKey ||
      e.metaKey ||
      (e.target instanceof HTMLAnchorElement && e.key !== 'Escape')
    ) {
      return;
    }
    switch (e.key) {
      case 'ArrowLeft':
      case 'ArrowRight':
        seek(position.current + (e.key === 'ArrowLeft' ? -5 : 5));
        break;
      case 'c':
        setCaptions((on) => !on);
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

  const mediaControls = (
    <>
      <VoiceButton on={voiced} toggle={toggleVoice} />
      <button
        type="button"
        className={s.cc}
        aria-label="English captions"
        aria-pressed={captions}
        aria-keyshortcuts="c"
        title={
          captions ? 'Hide English captions (C)' : 'Show English captions (C)'
        }
        onClick={() => setCaptions((on) => !on)}
      >
        <span aria-hidden="true">CC</span>
      </button>
    </>
  );
  const action = ended ? 'Replay' : playing ? 'Pause' : 'Play';
  const fullScreenAction =
    large || expanded ? 'Exit full screen' : 'Full screen';
  return (
    <section
      className={[s.tour, tokens.kit].join(' ')}
      aria-label="Build, review and release an app with Zerops Mate"
    >
      <div
        ref={player}
        className={s.player}
        data-expanded={embedded || expanded}
        data-scene={showPoster ? 'poster' : 'movie'}
        onKeyDown={keyboard}
      >
        <canvas
          ref={canvas}
          role="img"
          aria-hidden={ended}
          aria-label="Zerops Mate tour, from the first draft to updating a live app"
          style={
            phase !== 'ready'
              ? { backgroundImage: 'url(' + poster + ')' }
              : undefined
          }
        />
        {phase === 'failed' ? (
          <div className={s.error} role="alert">
            {embedded ? (
              <>
                The animation couldn’t play.
                <Link to="/mate/overview" target={target}>
                  Read the walkthrough
                </Link>
              </>
            ) : (
              'The animation couldn’t play. You can read the walkthrough below.'
            )}
            <button type="button" onClick={() => start()}>
              Try again
            </button>
          </div>
        ) : (
          <>
            <button
              type="button"
              className={ended ? s.replay : s.screenAction}
              aria-label={action + ' animation'}
              onClick={toggle}
            >
              {showPoster && (
                <span className={s.launch} aria-hidden="true">
                  <Face size={30} />
                  <PlaySolid viewBox="0 0 20 20" />
                  Play Mate tour <time>{clock(duration)}</time>
                </span>
              )}
              {ended && (
                <>
                  <ReplaySolid viewBox="0 0 20 20" />
                  Replay
                </>
              )}
            </button>
            {ended && <Guides target={target} />}
            {showPoster && <div className={s.media}>{mediaControls}</div>}
            {captions && !showPoster && !ended && (
              <div className={s.captions} lang="en" data-captions="">
                {captionAt(now)}
              </div>
            )}
            {voiceError && (
              <span className={s.voiceError} role="status">
                Voiceover unavailable. The tour works without sound.
              </span>
            )}
            {(phase === 'loading' || buffering) && (
              <span role="status" className={s.waiting}>
                {buffering ? 'Loading voiceover…' : 'Loading…'}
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
                {mediaControls}
                {canExpand && (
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
                )}
              </div>
            )}
          </>
        )}
      </div>
      {!embedded && (
        <details className={s.transcript}>
          <summary>Read the walkthrough</summary>
          <p>
            Follow a change from Draft through review to Production, then see how
            a team updates the app while people use it. The example is a booking
            site for an evening walk. The animation simplifies the screens and
            shortens the wait for builds, deployments and DNS updates. The English
            narration uses an AI voice. Select <strong>CC</strong> to read along,
            even with the sound off.{' '}
            <Link href={voiceText}>Read the voiceover transcript</Link>.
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
                {ch.guide && (
                  <>
                    {' '}
                    <Link to={ch.guide.to}>{ch.guide.label}</Link>
                  </>
                )}
              </li>
            ))}
          </ol>
        </details>
      )}
    </section>
  );
}
