export { walkIntoGuides } from './finale';
// Playback, replay and seeking draw the same frame at the same time.
// All measurements are in a 1200 by 720 workspace, independent of pixel density.
import { explain } from './explain';
import { drawDomains } from './domains';
import icons from './icons.json';
import { portrait } from './portrait';
import { PUT_LIVE, TOUR } from '../fixture.cjs';
import { createPrintShop } from './prints';
import { createTeam } from './team';
import { night } from './night';
const { shapes, logos, z } = icons;
const W = 1200;
const H = 720;
// Retiming a chapter never speeds up the next one. Seeking and replay
// use the same cues as the transcript, with no pending actions or timers.
function sceneTime(seconds) {
  for (const [i, scene] of TOUR.entries()) {
    if (seconds < scene.duration) {
      const end = TOUR[i + 1]?.cue ?? 195;
      const lead = scene.intro ?? 0;
      const progress = Math.max(0, seconds - lead) / (scene.duration - lead);
      return scene.cue + (end - scene.cue) * progress;
    }
    seconds -= scene.duration;
  }
  return 195;
}

export function createFilm(surface, prints) {
  // Prepare the landscape once during loading, before the Draft opens.
  night(surface.getContext('2d', { alpha: false }), 0, { landscape: true });
  const full = workspace(surface, prints, false);
  let vertical;
  return (seconds) => {
    if (surface.width >= surface.height) {
      full(seconds);
      return;
    }
    // Render to the same drawing coordinates for both edits. Reuse the backing
    // surface across frames, including a return from landscape fullscreen.
    if (!vertical) {
      const frame = document.createElement('canvas');
      frame.width = 1800;
      frame.height = 1080;
      const paint = workspace(frame, prints, true);
      vertical = (time) => {
        paint(time);
        portrait(surface, frame, sceneTime(time));
      };
    }
    vertical(seconds);
  };
}
function workspace(surface, prints, compact) {
  const c = surface.getContext('2d', { alpha: false });
  let t = 0;
  const fg = '#19191c';
  const sub = '#60646b';
  const line = '#dae0e5';
  const light = '#f3f5f7';
  const white = '#ffffff';
  const ink = '#191b20';
  const blue = '#306bdd';
  const sea = '#087664';
  const accents = [
    '#ef8f78',
    '#e9b645',
    '#a9bf5a',
    '#7fb7e6',
    '#ab97e3',
    '#e98bb5',
    '#d9a874',
    '#8ea3c2',
  ];
  const { sin, cos, PI } = Math;
  const turn = PI * 2;
  const cl = (u) => Math.max(0, Math.min(1, u));
  function e(a, b, time = t) {
    const u = cl((time - a) / (b - a));
    return u * u * u * (10 - 15 * u + 6 * u * u);
  }
  function lin(a, b, time = t) {
    return cl((time - a) / (b - a));
  }
  function pulse(a, b, life = 0.4) {
    return e(a, a + life) * (1 - e(b - life, b));
  }
  function rise(a, d = 0.6) {
    const u = cl((t - a) / d);
    return 1 - (1 - u) ** 3 * cos(4.4 * u);
  }
  function A(x, y, s, fn, alpha = 1, r = 0) {
    if (alpha <= 0 || s <= 0.001) {
      return;
    }
    c.save();
    c.globalAlpha *= cl(alpha);
    c.translate(x, y);
    if (r) {
      c.rotate(r);
    }
    c.scale(s, s);
    fn();
    c.restore();
  }
  const fade = (a, f) => A(0, 0, 1, f, a);
  function path(d, fill, stroke, lw = 2) {
    const p = new Path2D(d);
    if (fill) {
      c.fillStyle = fill;
      c.fill(p);
    }
    if (stroke) {
      c.lineWidth = lw;
      c.strokeStyle = stroke;
      c.stroke(p);
    }
  }
  function box(x, y, w, h, r = 0) {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
  }
  function rect(x, y, w, h, r, fill, stroke, lw = 1.5) {
    if (w <= 0 || h <= 0) {
      return;
    }
    box(x, y, w, h, Math.min(r, w / 2, h / 2));
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = lw;
      c.stroke();
    }
  }
  function clip(x, y, w, h, r, f) {
    c.save();
    box(x, y, w, h, r);
    c.clip();
    f();
    c.restore();
  }
  function dot(x, y, r, fill, stroke, lw = 2) {
    if (r < 0.01) {
      return;
    }
    c.beginPath();
    c.arc(x, y, r, 0, turn);
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = lw;
      c.stroke();
    }
  }
  function seg(x, y, X, Y, col = line, lw = 2) {
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(X, Y);
    c.strokeStyle = col;
    c.lineWidth = lw;
    c.stroke();
  }
  function grad(x, y, X, Y, ...colors) {
    const g = c.createLinearGradient(x, y, X, Y);
    colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v));
    return g;
  }
  function font(sz, bold) {
    c.font = bold + ' ' + sz + 'px Inter, Arial, sans-serif';
  }
  function width(str, sz = 23, bold = 500) {
    font(sz, bold);
    return c.measureText(str).width;
  }
  function txt(
    str,
    x,
    y,
    sz = 23,
    col = fg,
    bold = 500,
    align = 'left',
    maxW = 2000
  ) {
    if (!str) {
      return;
    }
    font(sz, bold);
    c.textAlign = align;
    c.textBaseline = 'alphabetic';
    c.fillStyle = col;
    c.fillText(str, x, y + sz * 0.355, maxW);
  }
  const mid = (str, x, y, sz, col, bold, max) =>
    txt(str, x, y, sz, col, bold, 'center', max);
  function typed(lines, x, y, start, end, sz = 26, dy = 36, w = 500) {
    let n = Math.floor(lin(start, end) * lines.join('').length);
    let caret = true;
    lines.forEach((l, i) => {
      if (n < 0 || !caret) {
        return;
      }
      const s = l.slice(0, n);
      txt(s, x, y + i * dy, sz, fg, w);
      if (n <= l.length) {
        if (t < end + 0.55) {
          rect(
            x + width(s, sz, w) + 3,
            y + i * dy - sz * 0.58,
            2.4,
            sz * 1.14,
            1,
            blue
          );
        }
        caret = false;
      }
      n -= l.length;
    });
  }
  function fen(
    x,
    y,
    size = 45,
    shape = 'pentagon',
    tint = accents[0],
    age = t
  ) {
    A(x, y, size / 100, () => {
      c.translate(-50, -50);
      path(shapes[shape].d, tint);
      eyes(size, age);
    });
  }
  function zerops(x, y, w = 30) {
    A(x, y, w / 43, () => {
      c.translate(-21.5, -25);
      for (const p of z) {
        path(p.d, p.fill);
      }
    });
  }
  function logo(key, x, y, size = 44) {
    const f = { OpenAI: 411, ClaudeAI: 257, GrokIcon: 24 }[key];
    const off = f * 0.5 + (key === 'OpenAI' ? 100 : 0);
    A(x, y, size / f, () => {
      c.translate(-off, -off);
      c.fillStyle = key === 'ClaudeAI' ? '#d97757' : fg;
      for (const p of logos[key]) {
        c.fill(new Path2D(p), 'evenodd');
      }
    });
  }
  const pict = {
    check: 'M4 13l5 5L21 5',
    arrow: 'M3 12h17M13 5l7 7-7 7',
    send: 'M12 20V4m-7 7 7-7 7 7',
    chev: 'M6 9l6 6 6-6',
    open: 'M5 19 19 5M6 5h13v13',
    pencil: 'M4 16 16 4Q18 2 20 4Q22 6 20 8L8 20 3 21Z M14 6 18 10',
    lock: 'M7 10V7a5 5 0 0 1 10 0v3M5 10h14q2 0 2 2v8q0 2-2 2H5q-2 0-2-2v-8q0-2 2-2M12 15v2',
    web: 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0M2 12h20M12 2c-6 6-6 14 0 20 6-6 6-14 0-20',
    db: 'M3 6a9 4 0 1 0 18 0a9 4 0 1 0-18 0v12a9 4 0 0 0 18 0V6M3 12a9 4 0 0 0 18 0',
    terminal: 'M3 5l7 7-7 7M12 19h9',
    git: 'M6 6v11M18 7c0 8-12 2-12 10M6 2a2.5 2.5 0 1 0 .1 0M6 17a2.5 2.5 0 1 0 .1 0M18 2a2.5 2.5 0 1 0 .1 0',
    reload: 'M20 10a8 8 0 1 0 0 6M20 4v6h-6',
    plus: 'M4 12h16M12 4v16',
    monitor: 'M2 4H22V18H2Z M12 18v4M8 22h8',
    pr: 'M6 7v10M6 2a2.5 2.5 0 1 0 .1 0M6 17a2.5 2.5 0 1 0 .1 0M18 17a2.5 2.5 0 1 0 .1 0M18 17V9q0-4-4-4h-3l3-3M11 5l3 3',
    logs: 'M3 5h12M3 12h18M3 19h9',
    code: 'M7 5l-5 7 5 7M17 5l5 7-5 7M14 3l-4 18',
    close: 'M6 6L18 18M6 18L18 6',
  };
  function icon(name, x, y, size, col = fg, stroke = 2) {
    A(x, y, size / 24, () => {
      c.translate(-12, -12);
      path(pict[name], null, col, stroke);
    });
  }
  function check(x, y, r = 14, col = '#d8f4e3') {
    dot(x, y, r, col);
    icon('check', x, y, r * 1.18, sea, 2.8);
  }
  function spin(x, y, r = 10, col = blue) {
    dot(x, y, r, null, col + '35', 3);
    c.beginPath();
    c.arc(x, y, r, t * 5, t * 5 + 4.4);
    c.strokeStyle = col;
    c.lineWidth = 3;
    c.stroke();
  }
  function button(x, y, w, h, label, hot = false, arrow = false, size = 22) {
    rect(x, y, w, h, 12, hot ? '#323b47' : fg);
    mid(label, x + (w - (arrow ? 34 : 0)) / 2, y + h * 0.49, size, white, 590);
    if (arrow) {
      seg(x + w - 42, y + 9, x + w - 42, y + h - 9, '#ffffff3c');
      icon('chev', x + w - 21, y + h / 2, 18, white);
    }
  }
  // The tip and its target are in the same local coordinates. Seeking, zoom
  // and portrait crops must never put the hover ahead of the pointer.
  function pointer(x, y, at, dx = 95, dy = 60, tail = 0.62) {
    const u = 1 - e(at - 0.75, at - 0.075);
    const px = x + dx * u;
    const py = y + dy * u - sin(u * PI) * 17;
    const alpha = pulse(at - 0.73, at + tail, 0.22);
    return {
      x: px,
      y: py,
      at,
      alpha,
      over: (l, top, w, h) =>
        alpha > 0.1 && px >= l && px <= l + w && py >= top && py <= top + h,
    };
  }
  function hand(...args) {
    paintPointer(pointer(...args));
  }
  function paintPointer({ x, y, at, alpha: a }) {
    A(
      x,
      y,
      0.68 - 0.1 * pulse(at - 0.11, at + 0.18, 0.115),
      () => {
        const k = e(at, at + 0.57);
        if (k > 0 && k < 1) {
          dot(
            0,
            0,
            15 + 33 * k,
            null,
            '#377bff' +
              Math.round((1 - k) * 214)
                .toString(16)
                .padStart(2, '0'),
            3.5
          );
        }
        c.shadowColor = '#17243c45';
        c.shadowBlur = 6;
        c.shadowOffsetY = 3;
        path('M0 0L3 38L13 28L21 43L28 39L20 25L34 24Z', ink, white, 3);
      },
      a
    );
  }
  function drag(x, y, a = 1) {
    A(
      x,
      y,
      1,
      () => {
        path('M0 0L3 38L13 28L21 43L28 39L20 25L34 24Z', ink, white, 3);
      },
      a
    );
  }

  // The character and the film share the same palette as the Mate workspace.
  const coral = '#ef8f78';
  const review = '#6d28d9';
  const soft = '#f6f7f9';
  const hair = '#e4e6ea';
  function eyes(size, age = t) {
    const close = [
      0.88, 3.54, 6.41, 12.3, 14.18, 21.5, 23.98, 27.75, 45.68, 49, 71.3, 92.9,
      118.4, 176.38, 190.28, 192.88, 194.62,
    ].reduce((r, u) => r + Math.exp(-((age - u) ** 2) / 0.0038), 0);
    const h = (size >= 39 ? 1 - 0.94 * close : 1) * 24;
    const look = size > 60 ? 2.45 * sin(age * 1.35) : 0;
    for (const x of [29, 59]) {
      rect(x + look, 47 - h * 0.5, 12, h, 6, '#17130f');
    }
  }

  const paper = '#f8f9fb';
  const rail = '#eff1f3';
  const sr = '#68707a';
  const rule = '#dce0e5';
  const green = '#31854e';
  Object.assign(pict, {
    folder: 'M3 5Q3 4 5 4H9L12 7H20Q21 7 21 9V18Q21 20 19 20H5Q3 20 3 18Z',
    right: 'M9 5l7 7-7 7',
    grid: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
    board: 'M3 4h18v16H3z M8 8v7 M12 8v4 M16 8v6',
    person: 'M8 7a4 4 0 1 1 8 0a4 4 0 1 1-8 0M5 21v-2a7 6 0 0 1 14 0v2',
    search: 'M3 10a7 7 0 1 1 14 0a7 7 0 1 1-14 0 M15 15l6 6',
    sliders:
      'M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 1-4 0a2 2 0 1 1 4 0M18 17a2 2 0 1 1-4 0a2 2 0 1 1 4 0',
    paperclip:
      'M21 11L11 21C5 26-2 18 3 13L14 2C19-2 23 5 20 8L9 19C6 21 3 18 6 15L16 5',
    key: 'M13 8a4.5 4.5 0 1 1 4 4l-3 3h-3v3h-3v3H3v-4z',
    copy: 'M9 8h12v13H9z M5 16H3V3h12v2',
    expand: 'M15 4h5v5M4 15v5h5M20 4l-6 6M4 20l6-6',
    back: 'M21 12H3M10 5l-7 7 7 7',
    bell: 'M5 10a7 7 0 1 1 14 0l2 7H3zM10 21h4',
    down: 'M12 3v18M6 15l6 6 6-6',
  });
  function ui(x, y, w, h, fill = white, round = 9, border = rule) {
    rect(x, y, w, h, round, fill, border, 1.3);
  }
  function drop(x, y, w, h, r = 13) {
    c.save();
    c.shadowColor = '#21253120';
    c.shadowOffsetY = 5;
    c.shadowBlur = 15;
    rect(x, y, w, h, r, white);
    c.restore();
    ui(x, y, w, h, white, r);
  }
  function fit(label, x, y, w, sz = 17, col = fg, bold = 495) {
    txt(label, x, y, sz, col, bold, 'left', w);
  }
  function lineList(lines, x, y, w, sz = 18, dy = 26, col = fg, bold = 483) {
    lines.forEach((v, i) => fit(v, x, y + i * dy, w, sz, col, bold));
  }
  function circleIcon(name, x, y) {
    dot(x, y, 10, null, sr, 1.7);
    icon(name, x, y, 15, sr, 2.1);
  }
  function left() {
    rect(0, 0, 222, 720, 0, rail);
    seg(221, 0, 221, 720, hair);
    icon('grid', 28, 29, 21, fg, 1.8);
    icon('bell', 66, 29, 21, sr);
    icon('search', 159, 29, 22, sr);
    circleIcon('plus', 193, 29);
    fen(29, 88, 36, 'hexagon', '#66c4b8');
    txt('Chief Mate', 58, 88, 17, fg, 643);
    const started = e(7.04, 7.56);
    const header =
      t < 18.39
        ? 'Start a conversation'
        : t < 41.62
          ? 'Night Walk page'
          : t < 85.25
            ? 'Add reservations'
            : t < 102.02
              ? 'Site is live'
              : 'Photo print shop';
    const mine = (label, info, y, tint, shape, active = false) => {
      if (active) {
        rect(8, y - 35, 205, 70, 12, white);
      }
      fen(32, y - 1, 33, shape, tint);
      txt(label, 59, y - 12, 16, fg, 641);
      fit(info, 59, y + 13, 142, 14.4, sub, 465);
    };
    A(
      0,
      6 * (1 - started),
      1,
      () => mine('Fen', header, 161, coral, 'pentagon', t < 116.73),
      started
    );
    mine('Kai', 'Photo journal', 161 + 77 * started, accents[4], 'gem');
    mine('Moss', 'Reading list', 236 + 77 * started, accents[2], 'flower');
    seg(15, 649, 207, 649, rule);
    dot(31, 684, 18, '#dbe1ec');
    mid('K', 31, 684, 17, fg, 630);
    txt('Kit', 60, 675, 16, fg, 615);
    txt('Lantern · Owner', 60, 696, 13.4, sr);
    icon('chev', 193, 685, 18, sr);
  }
  function topbar(right) {
    rect(222, 0, right - 222, 67, 0, paper);
    ui(240, 15, 250, 37, rail);
    icon('folder', 259, 34, 18, sr);
    txt('Night Walk', 276, 34, 15.5, fg, 580);
    ui(375, 15, 115, 37);
    fen(395, 34, 21);
    txt('Fen', 414, 34, 16, fg, 634);
    icon('chev', 470, 34, 15, sr);
    ui(right - 267, 15, 131, 37);
    icon('board', right - 248, 34, 17, sr);
    txt('Fen’s tasks', right - 231, 34, 15, fg, 556);
    if ((t > 31 && t < 69) || (t > 105 && t < 124)) {
      dot(right - 241, 26, 4.7, '#eb6957', white, 1);
    }
    ui(right - 126, 15, 110, 37);
    txt(
      t > 153 || (t > 86 && t < 102.02) ? 'Released' : 'Release',
      right - 112,
      34,
      15,
      fg,
      564
    );
    icon('chev', right - 32, 34, 14, sr);
  }
  function composer(x, y, w, lines = [], from = 0, to = 0, busy = false) {
    const h = 129;
    drop(x, y, w, h, 14);
    const yy = y + 32;
    if (!lines.length || t < from) {
      fit(
        'Describe what you want to build or change…',
        x + 20,
        yy,
        w - 70,
        16,
        sr,
        460
      );
    } else {
      typed(lines, x + 20, yy, from, to, 18.3, 25, 490);
    }
    const row = y + h - 31;
    icon('expand', x + w - 24, y + 23, 16, sr);
    logo('ClaudeAI', x + 28, row, 20);
    txt('Opus 5.5', x + 45, row, 15.5, fg, 593);
    txt('· High', x + 120, row, 15, sr);
    icon('chev', x + 171, row, 14, sr);
    icon('key', x + w - 239, row, 17, sr);
    icon('paperclip', x + w - 204, row, 17, sr);
    txt('Chat', x + w - 174, row, 15, fg, 547);
    icon('chev', x + w - 126, row, 15, sr);
    txt(t > 40 ? '28%' : '12%', x + w - 102, row, 13, sr);
    dot(x + w - 57, row, 7, null, '#bac2cc', 1.8);
    dot(x + w - 29, row, 18, busy || (t > from && lines.length) ? fg : hair);
    if (!busy) {
      icon('send', x + w - 29, row, 18, lines.length ? white : sr);
    } else {
      rect(x + w - 34, row - 5, 10, 10, 2, white);
    }
  }
  // The middle Mate lands on the avatar in the new-project form. Keep
  // the same point in view in the portrait crop and in the full workspace.
  function opening(seconds) {
    const remaining = TOUR[0].intro - seconds;
    const settle = e(0, 0.82, remaining);
    const x = compact ? 711 : 711 - 111 * settle;
    const y = 230 + 22 * settle;
    fade(e(0, 0.43, remaining), () => rect(0, 0, W, H, 0, paper));

    const center = compact ? 711 : 600;
    fade(e(0.44, 0.85, remaining), () => {
      const title = 'Zerops Mate';
      const size = compact ? 52 : 62;
      const mark = size * 0.76;
      const gap = size * 0.34;
      const start = center - (width(title, size, 637) + mark + gap) / 2;
      zerops(start + mark / 2, 393, mark);
      txt(title, start + mark + gap, 393, size, ink, 637);
      mid(
        'Build, release and update an app',
        center,
        465,
        compact ? 27 : 32,
        sub,
        475
      );
    });
    for (const side of [-1, 1]) {
      const age = seconds - side * 0.24;
      const spread =
        e(0, 0.62, seconds + 0.05 - side * 0.05) * e(0.3, 0.82, remaining);
      const lift = sin(PI * spread);
      const right = side > 0;
      A(
        x + side * spread * 135,
        y + 20 - 22 * lift,
        spread,
        () =>
          fen(
            0,
            0,
            94,
            right ? 'squircle' : 'flower',
            accents[right ? 3 : 2],
            age
          ),
        spread,
        side * (0.09 + 0.15 * lift)
      );
    }
    fen(
      x,
      y,
      142 - 12 * settle,
      'seal',
      accents[6],
      Math.min(seconds, 1.65) * settle
    );
  }

  // Cut from the first sign-in to the same Mate's settings after the owner
  // has also signed in to Codex. Both accounts stay visible together.
  function agentSettings() {
    A(
      711,
      350 + 16 * (1 - e(10.88, 11.32)),
      1,
      () => {
        drop(-274, -223, 548, 445, 18);
        fen(-228, -179, 42);
        txt('Fen’s settings', -193, -179, 23, ink, 634);
        icon('close', 238, -179, 19, sr);
        seg(-274, -140, 274, -140, hair, 1);
        txt('Agents', -246, -101, 20, fg, 605);
        ui(-246, -75, 492, 235, white, 13);
        for (const [i, name] of ['Claude Code', 'Codex'].entries()) {
          const y = -32 + i * 86;
          ui(-228, y - 22, 44, 44, soft, 10, hair);
          logo(i ? 'OpenAI' : 'ClaudeAI', -206, y, 29);
          txt(name, -166, y - 12, 19, fg, 613);
          txt('Signed in by you', -166, y + 14, 16, sub, 466);
          for (const d of [-7, 0, 7]) {
            dot(212 + d, y, 2.3, sr);
          }
          seg(-246, y + 43, 246, y + 43, hair);
        }
        txt('Sign in another agent', -222, 129, 18, fg, 566);
        A(213, 129, 1, () => icon('chev', 0, 0, 18, sr), 1, -PI / 2);
        tip(
          -232,
          175,
          464,
          ['Build with Claude Code. Review with Codex.'],
          pulse(11.51, 13.67, 0.25),
          90
        );
      },
      pulse(10.88, 13.79, 0.31)
    );
  }

  function onboarding(showAvatar = true) {
    const centre = 711;
    const coming = e(7, 7.53);
    A(
      centre,
      346,
      1,
      () => {
        const picking = e(0.85, 1.43) - e(3.43, 3.98);
        icon('close', 450, -315, 19, sr);
        const ty = -116 - 13 * picking;
        const shape = t < 1.83 ? 'seal' : 'pentagon';
        const accent = t < 2.66 ? accents[6] : coral;
        if (showAvatar) {
          fen(0, ty, 142 - 10 * picking, shape, accent);
        }
        if (picking > 0) {
          for (let i = 0; i < 8; i++) {
            const a = ((i + 1) * 20 * PI) / 180;
            const s = picking * rise(0.83 + 0.027 * i, 0.39);
            const dx = 134 * sin(a) * s;
            const dy = ty - 134 * cos(a) * s;
            A(-dx, dy, s, () => {
              dot(0, 0, 14, accents[i]);
              if (i === (t < 2.66 ? 6 : 0)) {
                dot(0, 0, 18, null, accent, 2);
              }
            });
            A(dx, dy, s, () => {
              fen(0, 0, 28, Object.keys(shapes)[i], accent);
              if (i === (t < 1.83 ? 6 : 3)) {
                dot(0, 0, 19, null, accent, 2);
              }
            });
          }
          fade(picking, () => {
            mid('Fen', 0, 48, 25, fg, 570);
            seg(-37, 70, 37, 70, rule, 2);
            ui(-133, 109, 96, 42);
            mid('Cancel', -85, 130, 16);
            button(-27, 109, 160, 42, 'Save changes', false, false, 16);
          });
        }
        fade(1 - picking, () => {
          dot(54, ty + 46, 17, white, rule, 1.4);
          icon('pencil', 54, ty + 46, 16, sr);
          rect(
            -222,
            -2,
            444,
            53,
            10,
            paper,
            t > 4 ? '#4b9dfe' : rule,
            t > 4 ? 2 : 1.6
          );
          if (t < 4.24) {
            txt('Project name…', -207, 24, 17, sub, 463);
          } else {
            typed(['Night Walk'], -205, 24, 4.24, 5.27, 19);
          }
          rect(-222, 68, 444, 48, 8, t < 4.24 ? '#aaafb6' : fg);
          mid('Start a project', 0, 92, 17, white, 574);
          mid('Your project will run on EU Central server.', 0, 160, 16, sub);
          mid('4 people from Lantern can access it.', 0, 186, 16, fg, 555);
          icon('sliders', -105, 235, 18, sr);
          txt('Manage location & access', -85, 235, 15, sr, 572);
        });
        hand(54, -70, 0.88, 92, 77, 0.23);
        hand(131, -152, 1.83, 65, 57, 0.13);
        hand(-47, -254, 2.67, 91, 78, 0.15);
        hand(53, 129, 3.55, -51, -131, 0.34);
        hand(-31, 91, 6.91, 153, 42, 0.35);
      },
      1 - coming
    );
    if (t < 7) {
      return;
    }
    fade(coming, () => {
      topbar(W);
      A(
        centre,
        0,
        1,
        () => {
          // The provider card expands in place. A single paste submits the code.
          const expand = e(8.67, 8.94);
          const connected = e(10.36, 10.6);
          const space = expand * (1 - connected);
          const choose = pointer(186, 373, 8.64, -96, 123, 0.25);
          const y = 332 - 119 * space;
          fen(0, 147 - 57 * space, 107 - 58 * space);
          mid(
            'Connect your AI provider',
            0,
            y - 85 + 13 * space,
            32 - 6 * space,
            fg,
            592
          );
          mid(
            'Use your own subscriptions. Connect one coding agent or several.',
            0,
            y - 41 + 7 * space,
            18 - 1.6 * space,
            sr,
            481
          );
          [
            ['Claude Code', 'Connect with your Claude account', 'ClaudeAI'],
            ['Codex', 'Connect with your ChatGPT account', 'OpenAI'],
            ['Grok Build', 'Sign in with your Cursor account', 'GrokIcon'],
          ].forEach(([name, detail, k], i) => {
            const top = y + 87 * i + (i ? 288 * space : 0);
            if (i === 0 && expand > 0) {
              ui(-228, top, 456, 77 + 288 * space, white, 13);
              fade(e(0.73, 1, connected), () => {
                check(-196, top + 38, 15);
                txt('Signed in with Claude Code.', -167, top + 38, 18, fg, 618);
              });
              fade(e(0.15, 0.83, space), () =>
                clip(-228, top, 456, 77 + 288 * space, 13, () => {
                  ui(-215, top + 11, 39, 39, soft, 9, hair);
                  logo(k, -196, top + 31, 23);
                  txt(
                    'Connect your Claude subscription',
                    -163,
                    top + 31,
                    17.4,
                    ink,
                    635
                  );
                  icon('close', 201, top + 31, 15, sr);
                  seg(-228, top + 61, 228, top + 61, hair);
                  const pasted = t >= 9.91;
                  check(-197, top + 88, 13);
                  txt(
                    'Claude is open in a new tab.',
                    -167,
                    top + 88,
                    16.3,
                    sub,
                    491
                  );
                  txt('Open again', -167, top + 121, 15.4, sub, 598);
                  for (const [index, yy] of [
                    [2, 159],
                    [3, 254],
                  ]) {
                    dot(-197, top + yy, 13, rail, hair, 1.3);
                    mid(String(index), -197, top + yy, 14.4, fg, 640);
                  }
                  txt(
                    'Paste the code Claude shows you.',
                    -167,
                    top + 159,
                    16.6
                  );
                  rect(
                    -167,
                    top + 179,
                    374,
                    47,
                    9,
                    white,
                    pasted ? rule : '#62b0ff',
                    pasted ? 1.5 : 2.5
                  );
                  if (!pasted) {
                    txt('Paste the code', -154, top + 202, 16.5, sr);
                    if (t > 11.32) {
                      rect(-156, top + 192, 1.7, 21, 0, blue);
                    }
                    // The keystroke is an annotation, outside the input.
                    fade(pulse(9.12, 9.91, 0.14), () => {
                      rect(93, top + 184, 103, 37, 8, ink);
                      mid('⌘ V   Paste', 145, top + 202, 15.5, white, 610);
                    });
                  } else {
                    txt('sample…demo', -152, top + 202, 16.3, fg, 553);
                    spin(29, top + 202, 7, sr);
                    txt('Checking the code…', 47, top + 202, 14.8, sr, 528);
                  }
                  txt(
                    'Fen signs in as soon as you paste it.',
                    -167,
                    top + 254,
                    16.5
                  );
                  seg(-227, top + 280, 227, top + 280, hair);
                  fit(
                    'Fen runs on your account. Only you can give it tasks.',
                    -210,
                    top + 305,
                    420,
                    15,
                    sr,
                    487
                  );
                  txt('Show what’s happening', -210, top + 339, 15, sub, 572);
                })
              );
              return;
            }
            fade(1 - 0.55 * space, () => {
              ui(
                -228,
                top,
                456,
                77,
                white,
                13,
                i === 0 && choose.over(-228, top, 456, 77) ? blue : rule
              );
              ui(-213, top + 15, 47, 47, soft, 11, hair);
              logo(k, -189, top + 39, 30);
              txt(name, -151, top + 25, 18.5, fg, 635);
              txt(detail, -151, top + 53, 15.6, sub, 472);
              icon('arrow', 200, top + 38, 18, sr);
            });
          });
          fade(1 - space, () => {
            mid('Show more', -10, 623, 16, sub, 580);
            icon('chev', 51, 623, 15, sr);
            paintPointer(choose);
          });
        },
        1 - e(10.76, 11.03)
      );
      if (t >= 10.88) {
        agentSettings();
      }
    });
  }

  // A single project stays selected. All geometry follows the side panel.
  function bubble(x, y, w, lines) {
    const h = lines.length * 25 + 30;
    rect(x, y, w, h, 16, '#e9edf2');
    lineList(lines, x + 19, y + 28, w - 38, 17.4, 25);
  }
  function reply(x, y, w, lines, report = 'worked for 1m 28s') {
    const h = lines.length * 25 + 73;
    rect(x, y, w, h, 14, '#f0f2f5');
    fen(x + 29, y + 27, 23);
    txt('Fen', x + 50, y + 27, 16.3, ink, 645);
    txt(report, x + 88, y + 27, 15, sr, 490);
    icon('chev', x + 98 + width(report, 15, 490), y + 27, 15, sr);
    lineList(lines, x + 19, y + 69, w - 38, 17.5, 25);
  }
  function working(x, y, w, second) {
    const start = second ? 41.62 : 18.6;
    const u = e(start + 0.64, start + 1.18);
    const content = second
      ? [
          ['Adding a PostgreSQL service', 'db'],
          ['Creating the reservations table', 'terminal'],
          ['Connecting the form to the database', 'code'],
        ]
      : [
          ['Checking the project and creating a Git branch', 'git'],
          ['Starting the web service', 'terminal'],
          ['Building and testing the page', 'code'],
        ];
    rect(x, y, w, 71 + u * 194, 16, '#f0f2f5');
    fen(x + 31, y + 34, 24);
    txt('Working', x + 52, y + 34, 18, ink, 615);
    A(x + 143, y + 34, 1, () => icon('chev', 0, 0, 17, sub), 1, PI * u);
    txt(
      '0:' + String(Math.floor(Math.max(0, t - start))).padStart(2, '0'),
      x + w - 26,
      y + 34,
      15,
      sr,
      480,
      'right'
    );
    hand(x + 140, y + 32, start + 0.69, 92, 43, 0.34);
    clip(x, y + 64, w, 198 * u, 10, () => {
      fit(
        second
          ? 'I’ll store each booking in the project database.'
          : 'I’ll set up the web service and test the button.',
        x + 22,
        y + 88,
        w - 40,
        18
      );
      content.forEach(([label, k], i) => {
        const at = (second ? [42.75, 45.71, 46.32] : [19.8, 20.68, 25.09])[i];
        const cy = y + 139 + i * 48;
        fade(e(at, at + 0.24), () => {
          seg(x + 20, cy - 24, x + w - 20, cy - 24, hair);
          icon(k, x + 34, cy, 20, sub);
          fit(label, x + 59, cy, w - 124, 16.4, fg, 514);
          const done = second ? [45.71, 46.32, 47.41] : [20.68, 25.09, 29.52];
          if (t < done[i]) {
            spin(x + w - 38, cy, 8, sub);
          } else {
            check(x + w - 38, cy, 11);
          }
        });
      });
    });
  }
  function workCard(x, y, w, n, second, booking, busy = false) {
    const id = second ? 2 : 1;
    const title = second
      ? 'Photo print shop'
      : booking
        ? 'Night Walk reservations'
        : 'Night Walk page';
    const empty = n >= 2;
    drop(x, y, w, empty || busy ? 158 : 195);
    A(x, y, 1, () => {
      ui(16, 16, 40, 28, soft, 5, hair);
      mid('#' + id, 36, 30, 16, sub, 638);
      txt(title, 65, 30, 19.5, ink, 635);
      icon('expand', w - 66, 30, 16, sub);
      txt('•••', w - 43, 29, 15, sr);
      const pos = [23, 143, 249, 341];
      ['In progress', 'In review', 'Merged', 'Live'].forEach((label, i) => {
        const k = i === n;
        const xx = pos[i];
        const color = k
          ? [blue, review, '#298148', sea][i]
          : i < n
            ? '#787d83'
            : '#989da4';
        dot(xx, 72, 7.5, n >= i ? color : white, color, 1.8);
        if (k && i < 2) {
          c.beginPath();
          c.arc(xx, 72, 6, -PI / 2, PI / 2);
          c.fillStyle = white;
          c.fill();
        }
        txt(label, xx + 14, 72, 15.2, k ? fg : sub, k ? 612 : 470);
      });
      if (!empty && !busy) {
        rect(w - 109, 58, 94, 27, 13, '#fff2dc');
        mid('Needs you', w - 62, 71, 13.4, '#965500', 611);
      }
      if (busy) {
        spin(29, 125, 10, review);
        txt(
          second
            ? 'Building the Preview, then it merges'
            : 'Building the Preview',
          52,
          124,
          17,
          sr,
          540
        );
        return;
      }
      if (!empty) {
        const openWeb = second
          ? pointer(125, 117, 106.98, 130, -94, 0.36)
          : pointer(97, 117, 32.89, 96, -88, 0.48);
        const hot = openWeb.over(17, 98, booking ? 323 : 267, 35);
        ui(
          17,
          98,
          booking ? 323 : 267,
          35,
          hot ? '#edf4ff' : white,
          9,
          hot ? blue : rule
        );
        dot(34, 116, 5, '#57b46b');
        txt('web', 48, 115, 16, ink, 635);
        txt(
          '·  ' +
            (second
              ? 'Photo print shop'
              : booking
                ? 'Night Walk with reservations'
                : 'Night Walk page'),
          85,
          115,
          15.3
        );
        icon('open', booking ? 317 : 260, 115, 15, sr);
        dot(booking ? 339 : 282, 98, 4, '#529efa', white, 1);
        rect(17, 147, n ? 95 : 125, 34, 8, fg);
        mid(n ? 'Merge' : 'Accept', 64, 164, 16, white, 620);
        if (!n) {
          seg(108, 150, 108, 177, '#ffffff50', 1);
          icon('chev', 125, 164, 16, white);
        }
        paintPointer(openWeb);
      } else {
        const label = 'Put it live';
        const l = 111;
        ui(17, 101, l, 38, light, 9, hair);
        mid(label, 17 + l / 2, 120, 16.5, fg, 618);
        if (t < 73.6) {
          spin(149, 120, 7, sr);
        } else {
          check(149, 120, 10);
        }
        txt(
          t < 73.6 ? 'Updating main preview…' : 'Main preview is up to date',
          l + 57,
          120,
          15.4,
          sub
        );
      }
    });
  }
  // The side panel stays open. Services, the browser and Data are tabs.
  function contentRight() {
    return W - 418 * (e(22.93, 23.44) - e(69.65, 70.13));
  }
  function tabs(active) {
    const browser = t >= 32.87;
    const data = t > 66.68;
    const col = t > 54.1 ? review : blue;
    const selected = (name, x, w) => {
      if (active === name) {
        rect(x, 14, w, 36, 8, '#e8eaee');
      }
    };
    if (browser) {
      selected('web', 9, 161);
      dot(25, 32, 5, col);
      fit(
        t > 47.95 ? '#1 Reservations' : '#1 Night Walk page',
        37,
        32,
        126,
        14.4,
        ink,
        567
      );
    }
    const x = browser ? 174 : 12;
    selected('services', x, 105);
    icon('grid', x + 18, 32, 15, sub);
    txt('Services', x + 32, 32, 15, active === 'services' ? ink : sr, 569);
    if (data) {
      selected('data', 281, 74);
      icon('db', 296, 32, 16, sub);
      txt('Data', 308, 32, 15, ink, 580);
    } else {
      icon('plus', 300, 32, 18, sr);
      icon('expand', 352, 32, 18, sr);
    }
    icon('close', 390, 32, 18, sr);
    hand(226, 32, 44.47, -68, 112, 0.25);
    hand(84, 32, 48.34, 135, 81, 0.26);
  }
  function talk(right, still) {
    const w = Math.min(711, right - 222 - 44);
    const x = (right + 222 - w) / 2;
    const xc = x + w / 2;
    const opening = e(18.23, 18.86);
    if (t < 18.86) {
      A(
        xc,
        0,
        1,
        () => {
          fen(0, 245, 142);
          mid('What do you want to build with Fen?', 0, 370, 28, fg, 596);
          composer(
            -336,
            423,
            672,
            [
              'Build a website for our Night Walk. Add a button',
              'that shows where we meet — East gate.',
            ],
            14.44,
            17.64
          );
          hand(309, 522, 18.27, -42, -113, 0.42);
        },
        1 - opening
      );
    }
    const request = [
      'Build a website for our Night Walk. Add a button',
      'that shows where we meet — East gate.',
    ];
    const edit = [
      'Let 12 people reserve a spot.',
      'Save bookings in PostgreSQL.',
    ];
    if (t < 30.76) {
      A(
        x,
        0,
        1,
        () => {
          bubble(w - 504, 107, 504, request);
          working(0, 214, w, false);
          composer(0, 557, w, [], 0, 0, true);
        },
        opening
      );
      if (t > 21.3 && t < 23) {
        if (t < 22.13) {
          hand(465, 34, 22, 25, 84, 0.19);
        }
      }
      return;
    }
    const inWork = t > 41.62 && t < 47.97;
    const isEditing = t >= 37.95 && t <= 41.62;
    const updated = t > 47.55;
    const n = t < 54.12 ? 0 : t < 69.65 ? 1 : 2;
    const busy = n === 1 && t < 59.73;
    if (inWork) {
      bubble(x + w - 419, 92, 419, edit);
      working(x, 198, w, true);

      composer(x, 557, w, [], 0, 0, true);
      return;
    }
    const msgs = updated
      ? [
          'I added the booking form and connected PostgreSQL.',
          'Try the Draft. Accept it to build a Preview for review.',
        ]
      : [
          'I saved the page in private Git and tested the button.',
          'Open web below to try it beside our chat.',
        ];
    const top = 89;
    const req = updated ? edit : request;
    const promptW = updated ? 365 : Math.min(w - 8, 489);
    bubble(x + w - promptW, top, promptW, req);
    reply(
      x,
      186,
      w,
      msgs,
      updated
        ? 'worked for 1m 28s · 3 commands'
        : 'worked for 52s · 1 page checked'
    );
    const topCard = still ? 426 : 330;
    workCard(x, topCard, w, n, false, updated, busy);
    if (still) {
      ui(x, 643, w, 57, white, 12);
      txt(
        'Describe what you want to build or change…',
        x + 18,
        672,
        16,
        sr,
        465
      );
      icon('paperclip', x + w - 34, 672, 18, sr);
      return;
    }
    const compY = 557;
    composer(x, compY, w, isEditing ? edit : [], 37.95, 40.7);
    if (t >= 65.35 && t < 65.88) {
      hand(465, 34, 65.75, 61, 97, 0.19);
    }

    hand(x + w - 29, compY + 98, 41.46, -146, -73, 0.23);
    if (t >= 53.61) {
      hand(x + 58, topCard + 163, 54.08, 141, 55, 0.35);
    }
    hand(x + 60, topCard + 163, 69.59, 121, 33, 0.17);
    hand(x + 63, topCard + 120, 76.52, 146, 52, 0.24);
  }

  const domain = 'go.matewalk.com';
  const testEmail = 'mate@zerops.io';
  const visitorEmail = 'karlos@zerops.io';
  const address = 'web-4b2c.prg1.zerops.app';
  function booking(when, example) {
    return {
      book: 1,
      count: t < when + 0.12 ? 12 : 11,
      email: example.slice(
        0,
        Math.floor(example.length * lin(when - 2.27, when - 1.11))
      ),
      confirmed: e(when + 0.02, when + 0.45),
    };
  }
  function sizes() {
    const maximize = 50.14;
    const phone = 51.57;
    const restore = 53.06;
    const expanded = e(maximize, 50.68) - e(restore, 53.6);
    const narrow = expanded * e(phone, 52.13);
    const wide = expanded - narrow;
    const pane = 418 + 560 * expanded;
    const edge = W - pane;
    const deviceX = 974;

    // One pointer stays in workspace coordinates while the pane slides beneath it.
    const [x, y, at, dx, dy] =
      t < 50.66
        ? [1134, 32, maximize, -163, 183]
        : t < 52.16
          ? [deviceX, 83, phone, 1134 - deviceX, -51]
          : [1134, 32, restore, deviceX - 1134, 51];
    const mouse = pointer(x, y, at - 0.18, dx, dy, 1.5);
    const overSize = mouse.over(1118, 16, 32, 32);
    const overPhone = mouse.over(deviceX - 17, 66, 34, 34);

    if (expanded > 0) {
      rect(edge, 0, pane, H, 0, paper);
      seg(edge, 0, edge, H, rule);
      const toolsLeft = compact ? W - 418 - 104 * expanded : edge;
      A(toolsLeft, 0, 1, () => {
        clip(0, 0, 320, 56, 0, () => tabs('web'));
        dot(24, 83, 6, blue);
        txt('Draft #1  ·  web', 38, 83, 16.5, fg, 619);
        icon('chev', 198, 83, 16, sr);
        seg(0, 109, pane, 109, rule);
      });
      icon('close', 1172, 32, 18, sr);
      icon('reload', 1092, 83, 17, sr);
      icon('copy', 1133, 83, 16, sr);
      icon('open', 1170, 83, 16, sr);
      fade(e(0.52, 0.87, expanded), () => {
        const picked = t >= phone;
        rect(deviceX - 20, 64, 112, 38, 10, rail);
        if (overPhone && !picked) {
          rect(deviceX - 17, 67, 34, 32, 8, hair);
        }
        const active = deviceX + 72 * (1 - e(phone, phone + 0.23));
        ui(active - 17, 67, 34, 32, white, 8);
        rect(deviceX - 6, 74, 12, 18, 2, null, picked ? ink : sr, 1.7);
        dot(deviceX, 89, 1, picked ? ink : sr);
        rect(deviceX + 28, 74, 16, 18, 2, null, sr, 1.7);
        dot(deviceX + 36, 89, 1, sr);
        icon('monitor', deviceX + 72, 83, 21, picked ? sr : ink);
      });

      // The app fills the desktop. On Phone, center its 390 px viewport in the pane.
      const page = pane - 588 * narrow;
      const top = 108 + 14 * narrow;
      const h = H - top - 12 * narrow;
      const scale = page / 540;
      const sky = 192 - 84 * wide;
      A(edge + (pane - page) / 2, 0, 1, () => {
        clip(0, top, page, h, 8 * narrow, () => {
          rect(0, top, page, h, 0, '#070d2a');
          A(0, sky, scale, () => night(c, t, { landscape: true, book: 1 }));
          rect(
            0,
            top,
            page,
            sky - top,
            0,
            grad(0, top, 0, sky, '#050a20', '#080d2c')
          );
          rect(
            0,
            sky - 1,
            page,
            19,
            0,
            grad(0, sky, 0, sky + 18, '#080d2c', '#080d2c00')
          );
          fade(1 - wide, () => {
            for (let j = 0; j < 21; j++) {
              dot(
                9 + j * 19,
                118 + ((67 * j) % 68),
                0.7 + 0.3 * sin(t + j),
                '#fffae7ad'
              );
            }
            rect(
              0,
              sky + scale * 312,
              page,
              h,
              0,
              grad(
                0,
                sky + scale * 312,
                0,
                sky + scale * 369,
                '#070d2a00',
                '#070d2a'
              )
            );
          });
          fade(wide, () => {
            rect(
              0,
              top,
              page,
              h,
              0,
              grad(0, top, 0, H, '#070d2a00', '#070d2a10', '#070d2a94')
            );
          });

          // Keep the original text, positions and controls at each end of the resize.
          // Move the two sections independently over a single animated sky.
          const small = (page - 978 * wide) / 540;
          A(-42 * wide, 192 + 43 * wide, small + 1.12 * wide, () => {
            night(c, t, { overlay: true, titleX: 238 + 32 * wide });
          });
          const form = small + 0.84 * wide;
          A(476 * wide, 192 - 99 * wide + 157 * wide * (1 - wide), form, () => {
            fade(e(0.52, 1, wide), () =>
              rect(0, 329, 540, 168, 28, '#080e28df', '#ffffff39')
            );
            clip(0, 325, 540, 175, 0, () =>
              night(c, t, { book: 1, overlay: true })
            );
          });
        });
      });
    }
    if (expanded > 0 || overSize) {
      rect(1118, 16, 32, 32, 8, overSize ? '#e2e5e9' : rail);
      if (expanded > 0.5) {
        A(1125, 23, 18 / 24, () =>
          path('M14 4v6h6M10 20v-6H4M14 10l7-7M10 14l-7 7', null, ink, 2)
        );
      } else {
        icon('expand', 1134, 32, 18, sr);
      }
    }
    if (at === phone ? overPhone : overSize) {
      const label =
        at === phone
          ? 'Phone'
          : at === maximize
            ? 'Maximize panel'
            : 'Restore panel size';
      const size = compact && at !== maximize ? 18 : 15;
      const w = width(label, size, 530) + 24;
      const left = Math.min(x - w / 2, W - w - 10);
      const top = compact && at === phone ? y - 51 : y + 26;
      fade(pulse(at - 0.3, at + 0.03, 0.07), () => {
        rect(left, top, w, 32, 8, ink, '#ffffff40', 1);
        mid(label, left + w / 2, top + 16, size, white, 530);
      });
    }
    paintPointer({ ...mouse, at, alpha: pulse(49.2, 53.61, 0.19) });
  }
  function side(right) {
    const reviewing = t > 54.1;
    const loading = reviewing && t < 59.73;
    const data = t > 66.68;
    const db = e(66.67, 66.96);
    const stage = reviewing ? 'Preview' : 'Draft';
    const col = reviewing ? review : blue;
    A(right, 0, 1, () => {
      rect(0, 0, 418, 720, 0, paper);
      seg(0, 0, 0, 720, rule);
      tabs(data ? 'data' : 'web');
      A(
        0,
        0,
        1,
        () => {
          dot(24, 83, 6, col);
          txt(stage + ' #1  ·  web', 38, 83, 16.5, fg, 619);
          icon('chev', 198, 83, 16, sr);
          icon('reload', 310, 83, 17, sr);
          icon('copy', 351, 83, 16, sr);
          icon('open', 388, 83, 16, sr);
          seg(0, 109, 418, 109, rule);
          if (loading) {
            spin(209, 343, 15, review);
            mid('Building the Preview', 209, 405, 21, ink, 631);
            mid(
              'You can try the result here in your browser.',
              209,
              445,
              17,
              sr,
              501
            );
          } else {
            const meeting = pointer(289, 146, 35.2, 116, 79);
            const params = reviewing
              ? booking(64.27, testEmail)
              : {
                  reveal: e(35.23, 35.65),
                  hot: meeting.over(135, 118, 270, 54) ? 1 : 0,
                  book: e(48.48, 49.4),
                };
            rect(0, 110, 418, 610, 0, '#070d2a');
            A(0, 192, 418 / 540, () => {
              night(c, t, params);
              paintPointer(meeting);
              hand(131, 432, 61.83, -39, -84);
              hand(411, 438, 64.25, -123, 15, 0.3);
            });
            rect(
              0,
              108,
              418,
              84,
              0,
              grad(0, 110, 0, 192, '#050a20', '#080d2c')
            );
            rect(
              0,
              552,
              418,
              168,
              0,
              grad(0, 552, 0, 579, '#070d2a00', '#070d2a')
            );
            rect(
              0,
              191,
              418,
              19,
              0,
              grad(0, 191, 0, 210, '#080d2c', '#080d2c00')
            );
            for (let j = 0; j < 21; j++) {
              dot(
                9 + j * 19,
                118 + ((67 * j) % 68),
                0.7 + 0.3 * sin(t + j),
                '#fffae7ad'
              );
            }
          }
        },
        1 - e(0, 0.52, db)
      );
      A(
        21 + 50 * (1 - db),
        132,
        1,
        () => {
          txt('Data', 0, 0, 25, ink, 644);
          txt('This project’s databases and storage.', 0, 35, 16, sr);
          const openDb = pointer(62, 95, 67.05, 103, -47, 0.23);
          ui(
            0,
            66,
            375,
            65,
            white,
            10,
            t < 67.21 && openDb.over(0, 66, 375, 65) ? blue : hair
          );
          icon('db', 18, 100, 21, sea);
          txt('PostgreSQL', 34, 100, 18, fg, 609);
          txt('Active', 153, 100, 16, sea);
          txt('Read only', 373, 100, 15, sub, 500, 'right');
          seg(0, 139, 376, 139, hair);
          fade(e(67.04, 67.26), () => {
            txt('db', 0, 181, 17, ink, 609);
            txt('/', 36, 181, 17, sr);
            txt('reservations', 56, 181, 17, ink, 619);
            icon('reload', 358, 181, 17, sr);
          });
          if (t < 67.21) {
            paintPointer(openDb);
          }
          if (t >= 67.21) {
            hand(121, 182, 67.72, 24, -58, 0.24);
          }
          const p = e(67.72, 67.93);
          fade(p, () => {
            ui(0, 223, 374, 47, soft, 8);
            txt('id', 15, 246, 15.5, sr, 610);
            txt('email_key', 74, 246, 15.5, sr, 609);

            A(0, 277 + (1 - p) * 9, 1, () => {
              rect(0, 0, 374, 52, 7, '#e5f6ec');
              txt('1', 15, 26, 17.6);
              txt(testEmail, 74, 26, 18, fg, 532);
              txt('Rows 1–1', 0, 91, 16, sr);
            });
          });
        },
        e(0.51, 1, db)
      );
    });
  }
  // Opening the deployed service leaves the Mate workspace for a browser tab.
  function projectData(edge, booked) {
    // Match the row seen in Fen → Data. Only the public site writes to Production.
    A(edge, 0, 1, () => {
      rect(0, 0, 588, H, 0, light);
      seg(0, 0, 0, H, rule);
      zerops(49, 62, 27);
      txt('Night Walk', 82, 62, 25, ink, 657);
      txt('/   Two Zerops projects', 236, 62, 21, sub, 515);
      txt('Test bookings stay in development.', 35, 110, 22, ink, 553);
      [false, true].forEach((live) => {
        const color = live ? sea : blue;
        const row = live ? booked : 1;
        const show = e(live ? 87.64 : 87.18, live ? 88 : 87.53);
        A(
          34,
          (live ? 424 : 162) + 12 * (1 - show),
          1,
          () => {
            ui(0, 0, 520, 242, white, 16);
            if (live) {
              icon('web', 41, 42, 27, color);
            } else {
              fen(41, 42, 33);
            }
            txt(live ? 'Production' : 'Development', 73, 41, 23, ink, 646);
            txt(live ? 'v0.1.0' : 'Fen', 492, 41, 19, color, 592, 'right');
            seg(24, 78, 496, 78, hair, 1.3);
            icon('db', 40, 115, 22, sub);
            txt('PostgreSQL', 65, 115, 19, ink, 599);
            txt('/   reservations', 193, 115, 18, sub);
            rect(
              23,
              151,
              474,
              64,
              10,
              live ? (row ? '#e1f6ed' : soft) : '#ecf3ff'
            );
            if (!row) {
              txt('No bookings yet', 45, 183, 20, sub, 489);
            } else {
              A(
                44,
                183 + 8 * (1 - row),
                1,
                () => {
                  txt(live ? visitorEmail : testEmail, 0, 0, 20, ink, 553);
                  txt(
                    live ? 'Visitor booking' : 'Test booking',
                    432,
                    0,
                    18,
                    color,
                    615,
                    'right'
                  );
                },
                row
              );
            }
          },
          show
        );
      });
    });
  }
  function publicTab(second) {
    rect(0, 0, W, H, 0, '#e9ebef');
    ['#ed8879', '#f4bd5f', '#86c891'].forEach((v, i) =>
      dot(22 + 21 * i, 23, 6, v)
    );
    fen(108, 24, 19);
    txt('Night Walk · Mate', 126, 24, 15, sub, 514);
    rect(298, 6, 226, 52, 12, white);
    icon('web', 319, 26, 17, sub);
    txt('Night Walk', 339, 26, 16, ink, 581);
    icon('close', 501, 25, 14, sr);
    icon('plus', 549, 24, 17, sr);
    rect(0, 45, W, 55, 0, white);
    icon('back', 30, 73, 19, sub);
    icon('reload', 76, 73, 19, sr);
    const pane = second ? W : W - 588 * (compact ? 1 : e(86.97, 87.75));
    rect(110, 55, pane - 145, 36, 19, '#f1f3f5');
    icon('lock', 133, 73, 16, sr);
    txt(second ? domain : address, 154, 73, 16, ink, 570);
    if (second) {
      storefront(t);
      hand(159, 23, 173.92, 83, 91, 0.21);
      return;
    }
    const scene = booking(90.81, visitorEmail);
    // Fill the whole tab with the night sky and keep the form in a focused central column.
    rect(0, 100, W, 620, 0, '#070d2a');
    clip(0, 100, W, 620, 0, () => {
      A(0, 100, Math.max(pane / 540, 1.24), () =>
        night(c, t, { landscape: true, book: 1 })
      );
      rect(
        0,
        100,
        W,
        620,
        0,
        grad(0, 100, 0, 720, '#070d2a16', '#070d2a20', '#070d2ad9')
      );

      A(pane / 2, 415, 1.08, () => {
        c.translate(-270, -250);
        night(c, t, { ...scene, overlay: true });
        hand(97, 440, 88.48, -10, -81);
        hand(402, 439, 90.8, -129, 5);
      });
    });
    projectData(pane, scene.confirmed);
    hand(159, 23, 93.97, 87, 122, 0.35);
  }

  // The first release puts the plan above the steps. Updates use the same
  // release timeline, with the version and the confirmation slider instead.
  function ship(second) {
    const confirm = second ? 149.36 : 80.3;
    const before = 1 - e(confirm, confirm + 0.14);
    const after = e(confirm + 0.16, confirm + 0.34);
    const ends = second
      ? [150.56, 151.74, 152.69]
      : [81.82, 82.99, 84.25, 85.25];
    const liveAt = ends[ends.length - 1];
    const live = e(liveAt, liveAt + 0.34);
    const pending = 1 - e(liveAt, liveAt + 0.14);
    const finished = e(liveAt + 0.16, liveAt + 0.34);
    const paper = second ? white : '#f9fafb';
    const quiet = '#626d78';
    const ring = '#d7dadd';
    const selected = '#087bfc';
    const green = '#318348';
    const p = 38;
    const x = 64;
    const right = (label, y) => txt(label, 486, y, 15, quiet, 490, 'right');

    function pill(label, left, y, w, size = 15) {
      rect(left, y - 12, w, 24, 12, '#eff0f2');
      mid(label, left + w / 2, y, size, ink, 550);
    }
    function outline(left, y, w, label) {
      rect(left, y - 14, w, 31, 9, '#061b3510');
      rect(left, y - 16, w, 31, 9, white, '#d7e0eb', 1.25);
      mid(label, left + w / 2, y, 16, ink, 560);
    }
    function web() {
      txt('Production', 26, 132, 16, quiet, 520);
      rect(135, 116, 104, 36, 9, '#061b350b');
      rect(135, 114, 104, 36, 9, white, '#cfdaea', 1.3);
      dot(151, 132, 4.7, !second || t >= 150.56 ? '#64b66d' : '#bdbec1');
      txt('web', 165, 132, 17, ink, 580);
      icon('open', 221, 132, 14, quiet);
    }
    function tick(y, when) {
      const k = lin(when, when + 0.27);
      const r = 13 + sin(PI * k) * 2.1;
      dot(p, y, r, '#d7edd9');
      icon('check', p, y, 13.4, green, 2.4);
    }
    function guide(y, h) {
      if (h > 31) {
        seg(p, y + 17, p, y + h - 17, ring, 1.9);
      }
    }
    function changes(y) {
      seg(0, y, 514, y, hair, 1.25);
      icon('chev', 34, y + 33, 18, quiet);
      const label = live > 0.5 ? 'What went out' : 'What goes out';
      txt(label, 54, y + 33, 17, ink, 615);
      pill(second ? '2' : '1', 65 + width(label, 17, 615), y + 33, 23, 14);
      rect(54, y + 57, 38, 25, 5, '#eceef1');
      mid(second ? '#2' : '#1', 73, y + 69.5, 15, quiet, 590);
      fen(114, y + 69, 20);
      txt('Fen', 133, y + 69, 16, quiet, 510);
      txt(
        second ? 'Photo print shop' : 'Night Walk reservations',
        176,
        y + 69,
        17,
        ink,
        600
      );
      if (second) {
        rect(54, y + 89, 38, 25, 5, '#eceef1');
        mid('#3', 73, y + 101, 15, quiet, 590);
        fen(114, y + 101, 20, 'squircle', '#86b7eb');
        txt('Rook', 133, y + 101, 16, quiet, 510);
        txt('West gate map', 184, y + 101, 17, ink, 600);
      }
    }
    function timeline(y, gap) {
      const steps = [
        ['Build', 'Building', 'Built'],
        ['Deploy', 'Deploying', 'Deployed'],
        ['Check it runs', 'Checking it runs', 'Runs'],
        second
          ? ['Live in production', 'Live in production', 'Live in production']
          : ['Live at its own address', 'Live', 'Live'],
      ];
      if (!second) {
        steps.unshift([
          'Set up Production',
          'Setting up Production',
          'Production set up',
        ]);
      }
      steps.forEach(([future, current, done], i) => {
        const row = y + i * gap;
        const start = i ? ends[i - 1] : confirm + 0.22;
        const finish = ends[i] ?? liveAt;
        const word = t < start ? future : t < finish ? current : done;
        if (i < steps.length - 1) {
          guide(row, gap);
        }
        if (t >= finish) {
          tick(row, finish);
        } else if (t >= start) {
          spin(p, row, 8, ink);
        } else {
          dot(p, row, 12.5, paper, ring, 2.2);
        }
        txt(word, x, row, 17.5, ink, 590);
        if (i === 0 && !second) {
          const left = x + width(word, 17.5, 590) + 12;
          pill('db', left, row, 37);
          pill('web', left + 43, row, 50);
        }
        if (word === 'Deployed') {
          right(second ? 'v0.1.0  →  v0.1.1' : 'v0.1.0', row);
        }
        if (i >= steps.length - 2 && t >= finish) {
          right(second ? '9:01 AM' : '8:46 AM', row);
        }
      });
    }
    function confirmProduction(open) {
      const pick = 78.45;
      const chosen = e(pick, pick + 0.18);
      txt('Put Night Walk live', 26, 42, 26, ink, 661);
      txt(
        'Your app at its public address, for the people who use it.',
        26,
        81,
        16.5,
        quiet,
        465,
        'left',
        460
      );
      txt(PUT_LIVE.ask, 26, 126, 19, ink, 602);
      PUT_LIVE.choices.forEach(({ title, core }, i) => {
        const left = 26 + 236 * i;
        const active = i === 0 && chosen > 0.5;
        rect(
          left,
          150,
          226,
          79,
          12,
          active ? white : '#f0f2f4',
          active ? selected : hair,
          active ? 2 : 1
        );
        txt(title, left + 16, 175, 18, ink, 618);
        txt(core, left + 16, 204, 16.5, quiet, 490);
      });

      rect(26, 250, 462, 124 + 43 * open, 13, '#f0f2f4');
      txt('Goes out', 44, 275, 16, quiet, 490);
      txt('1 change', 131, 275, 16.5, ink, 567);
      A(224, 275, 1, () => icon('chev', 0, 0, 17, quiet), 1, PI * open);
      fade(open, () => {
        pill('#1', 131, 310, 36);
        fen(191, 310, 21);
        txt('Fen', 211, 310, 16, quiet, 510);
        txt('Night Walk reservations', 258, 310, 16, ink, 574);
      });
      A(0, 43 * open, 1, () => {
        txt('Creates', 44, 312, 16, quiet, 490);
        txt(
          'Night Walk – production with web, db',
          131,
          312,
          16,
          ink,
          526,
          'left',
          338
        );
        txt('Costs', 44, 349, 16, quiet, 490);
        txt(
          chosen > 0.5 ? 'Lightweight Core · free' : 'Follows who it is for',
          131,
          349,
          16,
          ink,
          526
        );
        icon('chev', 105, 413, 17, quiet);
        txt('Options', 26, 413, 17, quiet, 540);
        seg(0, 455, 514, 455, hair);
        if (!chosen) {
          txt('Choose who it is for first.', 26, 498, 15, quiet, 500);
        }
        txt('Cancel', 265, 498, 17, ink, 567);
        const push = pulse(confirm - 0.14, confirm + 0.19, 0.14);
        A(421, 498, 1 - 0.045 * push, () => {
          rect(-67, -22, 134, 44, 10, chosen < 0.4 ? '#dfe1e4' : ink);
          mid('Put it live', 0, 0, 18, chosen < 0.4 ? quiet : white, 590);
        });
      });
      hand(159, 199, pick, 110, -69, 0.24);
      fade(e(78.68, 78.77), () => hand(197, 275, 79.18, -43, -78, 0.28));
      hand(427, 541, confirm, -145, -136, 0.24);
    }
    function firstRelease() {
      fade(finished, web);
      fade(pending, () => {
        txt('Production', 26, 130, 17, quiet, 555);
        txt('Setting up a separate Zerops project', 26, 171, 20, ink, 593);
        rect(26, 199, 462, 76, 12, '#eff1f3');
        icon('web', 57, 237, 23, sea);
        txt('web', 81, 237, 18, ink, 570);
        icon('db', 228, 237, 23, sea);
        txt('PostgreSQL', 253, 237, 18, ink, 570);
      });
      fade(after * pending, () => {
        tick(318, confirm + 0.16);
        txt('Started', x, 318, 17, ink, 600);
        txt('You', 137, 318, 16, quiet, 500);
        right('8:43 AM', 318);
      });
      fade(finished, () => {
        dot(p, 318, 4.5, '#64b66d');
        rect(x, 295, 382, 46, 9, '#f1f3f5', hair, 1);
        txt('web-4b2c.prg1.zerops.app', 78, 318, 16.5, ink, 520);
        rect(414, 310, 11, 13, 2, null, quiet, 1.6);
        rect(419, 315, 11, 13, 2, '#f1f3f5', quiet, 1.6);
        icon('open', 471, 318, 17, quiet);
      });
      guide(318, 49);
      timeline(367, 40);
      fade(pending, () => changes(548));
    }
    function updateRelease() {
      const slide = e(148.0, 149.32);
      fade(before, () => txt('Stage', 26, 132, 16, quiet, 530));
      fade(after, web);
      fade(e(confirm + 0.23, confirm + 0.39), () => {
        tick(183, confirm + 0.12);
        txt('Release started', x, 183, 17.5, ink, 590);
        txt('You', 209, 183, 16, quiet, 500);
        right('9:00 AM', 183);
        guide(183, 43);
      });
      timeline(183 + 43 * e(confirm + 0.1, confirm + 0.29), 43);
      fade(before, () => {
        rect(26, 348, 462, 59, 13, '#1c282e');
        fade(1 - cl(slide * 1.55), () => {
          txt('slide to release v0.1.1', 113, 377.5, 18.5, white, 480);
          for (let i = 0; i < 7; i++) {
            const a = Math.exp(-((i - (t - 146) * 4) ** 2) * 0.48);
            dot(
              325 + i * 17,
              377.5,
              2.4,
              'rgba(255,255,255,' + (0.24 + 0.065 * i + 0.31 * a) + ')'
            );
          }
          icon('web', 458, 377.5, 22, white);
        });
        const knob = 65 + 384 * slide;
        rect(knob - 33, 354, 66, 47, 9, white);
        A(knob, 377.5, 1, () =>
          path('M-7 -5l5 5-5 5M1 -5l5 5-5 5', null, ink, 2)
        );
        mid('Change version number', 257, 437, 16.5, quiet, 550);
        const u = 1 - e(147.13, 147.95);
        drag(
          knob + 8 - 86 * u,
          386 + 64 * u - 12 * sin(u * PI),
          e(147.05, 147.4)
        );
      });
      fade(live, () => outline(26, 409, 122, 'Roll back…'));
      changes(452);
      seg(0, 583, 514, 583, hair, 1.25);
      rect(27, 607, 17, 17, 3, null, quiet, 1.8);
      seg(31, 611, 31, 618, quiet, 1.65);
      seg(35.5, 611, 35.5, 615, quiet, 1.65);
      seg(40, 611, 40, 620, quiet, 1.65);
      txt('Board', 56, 615, 17.5, ink, 570);
    }
    A(343, 35, 1, () => {
      const choosing = !second && t < confirm + 0.15;
      const open = e(79.2, 79.42);
      const h = choosing
        ? 540 + 43 * open
        : second
          ? 650
          : 650 - 91 * e(liveAt + 0.14, liveAt + 0.44);
      if (choosing) {
        c.translate(0, (650 - h) / 2);
      }
      c.save();
      c.shadowColor = '#03143226';
      c.shadowBlur = 22;
      c.shadowOffsetY = 12;
      rect(0, 0, 514, h, 19, paper, line, 1.3);
      c.restore();
      if (choosing) {
        confirmProduction(open);
        return;
      }
      txt('Night Walk', 26, 33, 16.5, quiet, 560);
      A(130, 33, 1, () => path('M-3 -5L2 0 -3 5', null, quiet, 1.8));
      icon('close', 476, 72, 21, quiet);
      if (second) {
        pill('v0.1.0', 26, 72, 77, 16);
        icon('arrow', 121, 72, 18, quiet);
        txt('Release v0.1.1', 143, 72, 24, ink, 660);
        updateRelease();
      } else {
        txt(
          live > 0.5 ? 'v0.1.0 is live' : 'Putting it live',
          26,
          72,
          24,
          ink,
          665
        );
        firstRelease();
      }
    });
  }

  // The menu and the tab stay anchored to the same header as the conversation.
  function navMenu(at, data = false) {
    const k = e(at, at + 0.18);
    A(
      369,
      56,
      1,
      () => {
        drop(0, 0, 259, 453);
        icon('sliders', 28, 27, 19, sr);
        txt('Fen’s settings', 50, 27, 17, ink, 561);
        seg(10, 51, 249, 51, hair);
        const item = pointer(117, data ? 290 : 378, at + 0.86, -29, -201, 0.33);
        txt('Fen’s workspace', 19, 77, 14.6, sr, 572);
        [
          ['Browser', 'web'],
          ['Mac', 'monitor'],
          ['Code', 'git'],
          ['Files', 'folder'],
          ['Data', 'db'],
          ['Vault', 'key'],
          ['Services', 'grid'],
          ['Terminal', 'terminal'],
        ].forEach(([label, mark], i) => {
          const y = 114 + 44 * i;
          if (i === (data ? 4 : 6) && item.over(8, y - 20, 243, 40)) {
            rect(8, y - 20, 243, 40, 8, rail);
          }
          icon(mark, 28, y, 18, sr);
          txt(label, 50, y, 16.9, fg, 534);
        });
        paintPointer(item);
      },
      k
    );
  }
  function services(second, right) {
    const at = second ? 44.54 : 22.93;
    A(right, 0, 1, () => {
      rect(0, 0, 418, 720, 0, paper);
      seg(0, 0, 0, 720, rule);
      tabs('services');
      txt('Fen’s Zerops project', 22, 106, 20, ink, 623);
      zerops(342, 105, 19);
      icon('open', 381, 105, 18, sr);
      const k = second ? 1 : e(at + 1.43, at + 2.18);
      const d = second ? e(at + 0.41, at + 0.93) : 0;
      ui(18, 143, 382, 137 + 117 * k + 117 * d, white, 14);
      [
        ['Fen’s computer', 'zcp', 1],
        ['Draft pool', 'webpool', k],
        ['PostgreSQL', 'db', d],
      ].forEach(([name, desc, state], i) => {
        A(
          18,
          155 + i * 117 + 12 * (1 - state),
          1,
          () => {
            if (i) {
              seg(13, -6, 366, -6, hair);
            }
            if (!i) {
              fen(37, 34, 36);
            } else {
              rect(18, 14, 38, 38, 9, soft);
              icon(i === 1 ? 'web' : 'db', 37, 33, 20, sr);
            }
            txt(name, 73, 23, 18, fg, 631);
            txt(desc, 73, 48, 16, sub, 487);
            ['CPU', 'RAM', 'Disk'].forEach((word, j) => {
              const x = 18 + j * 118;
              txt(word, x, 84, 13.5, sr, 558);
              rect(x + 41, 81, 62, 7, 5, hair);
              rect(
                x + 41,
                81,
                (((i + j * 2) % 4) * 8 + 11) * state,
                7,
                5,
                '#8e98a3'
              );
            });
            if (state > 0.86) {
              dot(275, 34, 5, '#64b77b');
              txt('Running', 288, 34, 15, green, 566);
            }
          },
          state
        );
      });
      if (second) {
        tip(
          16,
          525,
          385,
          ['PostgreSQL is running in Fen’s', 'development project.'],
          pulse(45.75, 47.83, 0.29)
        );
      } else {
        // Follow the service that starts while Working is expanded.
        tip(
          16,
          294 + 116 * k,
          385,
          ['Fen runs on a cloud computer', 'in your Zerops organization.'],
          pulse(23.1, 26.76, 0.23)
        );
        fade(pulse(26.76, 32.8, 0.3), () => {
          rect(24, 277, 369, 114, 10, null, '#5394ee', 2);
          tip(
            16,
            412,
            385,
            [
              'Each Draft has its own sandbox,',
              'Git branch and dev server. Drafts',
              'can run side by side.',
            ],
            1
          );
        });
      }
    });
  }

  function tip(x, y, w, lines, a, arrow = 38) {
    if (a <= 0) {
      return;
    }
    A(
      x,
      y + 6 * (1 - a),
      1,
      () => {
        rect(0, 0, w, 31 + 24 * lines.length, 11, '#18191deb');
        if (arrow != null) {
          A(arrow, 0, 1, () => path('M-9 2l9 -10 9 10Z', '#18191deb'));
        }
        lineList(lines, 18, 27, w - 36, 17.6, 24, white, 510);
      },
      a
    );
  }
  // Reduce the current view before softening it. Only this small copy
  // is filtered, even on a large Retina canvas.
  let backdrop;
  function detail(amount) {
    if (!backdrop) {
      backdrop = document.createElement('canvas');
      backdrop.width = 36;
      backdrop.height = 22;
    }
    const bg = backdrop.getContext('2d', { alpha: false });
    bg.imageSmoothingQuality = 'high';
    bg.drawImage(surface, 0, 0, 36, 22);
    fade(amount, () => {
      c.drawImage(backdrop, 0, 0, W, H);
      rect(0, 0, W, H, 0, '#f3f5f7ea');
    });
    A(
      600,
      360 + (1 - amount) * 12,
      0.96 + amount * 0.04,
      () => {
        c.translate(-600, -360);
        explain({
          c,
          t,
          compact,
          A,
          clip,
          rect,
          dot,
          seg,
          path,
          txt,
          mid,
          icon,
          e,
          fade,
          fen,
          rook,
          night,
          photo,
          ink,
          sub,
          white,
          review,
          sea,
          zerops,
          spin,
          green,
        });
      },
      amount
    );
  }
  // Keep the application in frame while following the active control.
  function render(time) {
    t = time < 0 ? 50.52 : sceneTime(time);
    const still = time < 0;
    c.save();
    c.scale(surface.width / W, surface.height / H);
    c.lineJoin = 'round';
    c.lineCap = 'round';
    const right = compact
      ? t < 22.93 || t >= 70.16
        ? W
        : W - 418
      : contentRight();
    rect(0, 0, W, H, 0, paper);
    if (!still && time < TOUR[0].intro) {
      if (time > TOUR[0].intro - 0.43) {
        left();
        onboarding(false);
      }
      opening(time);
      c.restore();
      return;
    }
    if (t >= 153.85 && t < 165.85) {
      left();
      team.overview(t);
      drawDomains({
        t,
        compact,
        c,
        A,
        e,
        fade,
        pointer,
        paintPointer,
        pulse,
        ui,
        drop,
        rect,
        seg,
        dot,
        icon,
        txt,
        mid,
        typed,
        hand,
        check,
        spin,
        tip,
        ink,
        sub,
        rule,
        white,
        rail,
        blue,
        sea,
        green,
        paper,
        domain,
      });
      c.restore();
      return;
    }
    if ((t >= 86.88 && t < 94.06) || (t >= 165.85 && t < 174)) {
      publicTab(t >= 165.85);
      c.restore();
      return;
    }
    // Keep the project in place as the camera moves in on a build.
    // These are layers of the animation, never pretend controls in the app.
    const inset = compact
      ? Number(
          (t >= 54.53 && t < 59.74) ||
            (t >= 70.16 && t < 75.31) ||
            (t >= 142.94 && t < 145.05)
        )
      : pulse(54.43, 59.98, 0.27) +
        pulse(70.01, 75.44, 0.32) +
        pulse(142.87, 145.12, 0.18);
    if (t >= 174) {
      left();
      team.project(t);
      if (t < 183) {
        detail(compact ? 1 : pulse(174, 183, 0.35));
      }
      c.restore();
      return;
    }
    // When the detail needs room, move the whole sidebar out of view.
    // Keep the project, Mate menu and panel tabs on screen for every click.
    const edit = pulse(0.15, 6.99, 1.04);
    const focus = still
      ? 0
      : pulse(14.03, 18.55, 0.65) +
        pulse(20.13, 30.67, 0.86) +
        pulse(54.13, 69.64, 0.56) +
        pulse(117.06, 136.49, 0.65);
    const s = compact ? 1 : 1 + (W / (W - 222) - 1) * (focus + edit);
    A(-W * (s - 1), compact ? 0 : -edit * 54, s, () => {
      // Keep the frame still while the provider card opens and closes.
      left();
      if (t < 13.9) {
        onboarding();
      }
      if (t > 13.45) {
        fade(e(13.68, 13.93), () => {
          if (t >= 91.82) {
            nextAct();
            return;
          }
          topbar(right);
          const showServices =
            (t >= 22.93 && t < 32.87) || (t >= 44.54 && t < 48.41);
          talk(right, still);
          if (showServices) {
            services(t > 40, right);
          } else if (right < 1199) {
            side(right);
          }
          if (t >= 22 && t < 22.93) {
            A(compact ? 110 : 0, compact ? 42 : 0, 1, () => navMenu(22));
          }
          if (t >= 65.75 && t < 66.69) {
            navMenu(65.75, true);
          }
        });
      }
    });
    if (!still && t >= 49.2 && t < 53.61) {
      sizes();
    }
    if (inset) {
      detail(inset);
    }
    const second = t >= 95;
    const modal = second ? e(145.5, 145.89) : pulse(76.5, 87.65, 0.38);
    if (modal && (!compact || t >= (second ? 145.68 : 76.73))) {
      rect(0, 0, W, H, 0, 'rgba(239,242,245,' + 0.82 * modal + ')');
      A(
        600,
        compact ? 360 : 360 + (1 - modal) * 39,
        compact ? 1 : 0.95 + 0.05 * modal,
        () => {
          c.translate(-600, -360);
          ship(second);
          const choosing = t < 80.42;
          const shown = second
            ? pulse(149.76, 153.58, 0.33)
            : choosing
              ? pulse(77.04, 80.39, 0.31)
              : pulse(80.48, 85.91, 0.37);
          const note = second
            ? [
                'The same site gets new code.',
                'Its address and bookings stay',
                'in place.',
              ]
            : choosing
              ? [
                  'Lightweight Core is free.',
                  'You pay for the web server',
                  'and the database.',
                ]
              : [
                  'Production gets its own',
                  'project and database.',
                  'All 12 spots are available.',
                ];
          A(
            compact ? 882 : 867 + 9 * (1 - shown),
            compact ? 122 : second ? 214 : choosing ? 210 : 357,
            1,
            () => {
              rect(0, 0, 312, 104, 11, '#18191deb');
              if (!compact) {
                path('M1 34l-10 9 10 9Z', '#18191deb');
              }
              lineList(note, 18, 27, 276, 17.8, 24, white, 511);
            },
            shown
          );
          if (second) {
            hand(819, 107, 153.78, -114, 97, 0.29);
          } else {
            hand(530, 165, 86.69, 148, 95, 0.3);
          }
        },
        modal
      );
    }
    c.restore();
  }

  // The same six images appear in the drop, sent request, shop and live site.
  // Each cell gets its own crop, with a small inset to avoid neighbouring pixels.
  const printsView = createPrintShop({
    c,
    prints,
    A,
    clip,
    txt,
    mid,
    grad,
    rect,
    dot,
    path,
    seg,
    night,
    e,
    pointer,
    paintPointer,
    hand,
  });
  const { photo, storefront } = printsView;
  const prompt = [
    'Add a shop for these six prints at €20 each.',
    'Let people order online and pay at the walk.',
  ];
  const rook = (x, y, size = 25) => fen(x, y, size, 'squircle', '#86b7eb');

  function attachmentRow(x, y, size, start, numbered) {
    for (let i = 0; i < 6; i++) {
      const k = e(start + i * 0.055, start + i * 0.055 + 0.31);
      const gap = numbered ? 6 : 9;
      A(
        x + (size + gap) * i,
        y + (1 - k) * 16,
        1,
        () => {
          photo(i, 0, 0, size, 8);
          if (numbered) {
            dot(12, 12, 10, blue, white, 1.3);
            mid(String(i + 1), 12, 12, 13, white, 658);
          }
        },
        k
      );
    }
  }
  function upload() {
    const x = 355;
    const w = 711;
    const message = e(96, 96.65);
    reply(
      x,
      138 - 64 * message,
      w,
      [
        'Night Walk is live. With permission, I can read',
        'Production logs to help diagnose problems.',
      ],
      'checked the release'
    );
    const y = 351 - 64 * message;
    seg(x, y, x + w, y, rule);
    rect(611, y - 23, 198, 45, 11, paper);
    dot(633, y, 6, green);
    mid('Merged #1  ·  Live', 722, y, 16, sub, 590);
    const dropTime = 97.65;
    const added = e(dropTime, dropTime + 0.4);
    const offset = 504 + 33 * message;
    composer(x, offset, w, prompt, 98.05, 101.26);
    if (added > 0) {
      const h = added * 111;
      rect(x, offset - h, w, h + 11, 14, white, rule, 1.3);
      rect(x + 1, offset - 6, w - 2, 28, 0, white);
      attachmentRow(x + 20, offset - 92, 80, dropTime, false);
    }
    fade(pulse(95.66, 97.91, 0.28), () => {
      rect(232, 73, 958, 637, 15, '#2c78ff0f');
      c.save();
      c.setLineDash([9, 7]);
      rect(232, 73, 958, 637, 15, null, '#75a7e6', 2.2);
      c.restore();
      drop(564, 347, 287, 59, 12);
      icon('paperclip', 601, 376, 25, ink);
      txt('Drop files to attach', 632, 376, 19, ink, 604);
      const v = e(95.68, 97.58);
      A(1105 - v * 313, 151 + 335 * v, 1, () => {
        for (let i = 3; i >= 0; i--) {
          A(
            12 * i,
            -9 * i,
            1,
            () => {
              rect(-51, -53, 104, 106, 11, white, hair);
              photo(i, -46, -48, 94, 8);
            },
            1,
            0.085 * (i - 1)
          );
        }
        dot(61, -32, 17, blue, white, 2);
        mid('6', 61, -32, 17, white, 665);
        drag(-45, 20);
      });
    });
    hand(x + w - 30, offset + 98, 101.88, -128, -27, 0.25);
  }
  function sendingShop() {
    const k = e(102.02, 102.58);
    A(0, 326 * (1 - k), 1, () => {
      const x = 355 + 61 * k;
      rect(x, 100, 711 - 63 * k, 234 - 38 * k, 16, '#e9edf2');
      attachmentRow(x + 20, 118, 80 + 16 * k, 101, true);
      lineList(prompt, x + 20, 240 + 4 * k, 595, 18, 26);
    });
    const begin = e(102.42, 102.99);
    A(
      355,
      322,
      1,
      () => {
        rect(0, 0, 710, 190, 16, '#f0f2f5');
        fen(31, 30, 24);
        txt('Working', 52, 30, 18, ink, 615);
        icon('chev', 148, 30, 17, sub);
        [
          'Preparing six photos for the shop',
          'Adding the cart and print orders',
          'Testing pickup at the walk',
        ].forEach((label, i) => {
          const at = 102.9 + 0.91 * i;
          fade(e(at, at + 0.24), () => {
            const y = 74 + 43 * i;
            icon(['folder', 'code', 'web'][i], 33, y, 20, sub);
            txt(label, 58, y, 17, fg, 519);
            if (t < at + 0.86) {
              spin(675, y, 9, sub);
            } else {
              check(675, y, 12);
            }
          });
        });
      },
      begin
    );
    composer(355, 557, 711, [], 0, 0, true);
  }
  function testShop(right) {
    const w = Math.min(711, right - 266);
    const x = (right + 222 - w) / 2;
    const submitted = t >= 114.55;
    rect(x + w - 486, 73, 486, 140, 13, '#e9edf2');
    attachmentRow(x + w - 469, 85, 67, 101, true);
    lineList(prompt, x + w - 467, 173, 453, 17, 22);
    reply(
      x,
      224,
      w,
      submitted
        ? [
            'I’ll merge the shop once the checks pass.',
            'It stays off the live site until you release it.',
          ]
        : [
            'Try a test order. Choose a print and check the price.',
            'Visitors will pay when they pick it up at the walk.',
          ],
      'worked for 3m · 6 images'
    );
    workCard(x, 360, w, submitted ? 1 : 0, true, true, submitted);
    composer(x, 570, w);
    hand(x + 124, 524, 113.1, 153, 49, 0.24);
    fade(pulse(113.09, 114.72, 0.15), () => {
      drop(x + 10, 369, 304, 129, 12);
      txt('How far #2 goes', x + 28, 392, 15, sub, 590);
      txt('Accept', x + 30, 430, 16, ink, 561);
      const auto = pointer(x + 156, 468, 114.51, -32, 45, 0.26);
      rect(
        x + 18,
        451,
        288,
        39,
        7,
        auto.over(x + 18, 451, 288, 39) ? rail : white
      );
      txt('Accept and merge', x + 30, 470, 16, ink, 597);
      icon('git', x + 284, 470, 18, sub);
      paintPointer(auto);
    });
    if (right < 1199) {
      A(right, 0, 1, () => {
        rect(0, 0, 418, 720, 0, paper);
        seg(0, 0, 0, 720, rule);
        rect(10, 14, 206, 35, 8, '#e8eaee');
        const color = submitted ? review : blue;
        dot(28, 32, 6, color);
        txt('#2 Photo print shop', 43, 32, 15.2, ink, 579);
        icon('plus', 285, 32, 19, sr);
        icon('expand', 356, 32, 18, sub);
        icon('close', 390, 32, 18, sr);
        dot(24, 83, 6, color);
        txt(
          (submitted ? 'Preview' : 'Draft') + ' #2  ·  web',
          38,
          83,
          16.5,
          fg,
          619
        );
        icon('chev', 198, 83, 16, sr);
        icon('reload', 310, 83, 17, sr);
        icon('copy', 351, 83, 16, sr);
        icon('open', 388, 83, 16, sr);
        if (submitted) {
          spin(209, 343, 15, review);
          mid('Building the Preview', 209, 405, 21, ink, 631);
        } else {
          printsView.sideShop(t);
        }
      });
    }
    hand(28, 29, 116.69, 23, 85, 0.31);
  }

  const team = createTeam({
    c,
    A,
    e,
    fade,
    pulse,
    clip,
    ui,
    drop,
    rect,
    seg,
    dot,
    icon,
    fen,
    rook,
    txt,
    mid,
    typed,
    pointer,
    paintPointer,
    hand,
    drag,
    check,
    spin,
    tip,
    night,
    ink,
    sub,
    rule,
    white,
    rail,
    blue,
    review,
    sea,
    green,
  });
  function nextAct() {
    const right = compact
      ? t >= 107.32
        ? W - 418
        : W
      : W - 418 * e(107.02, 107.59);
    if (t < 116.73) {
      topbar(right);
      if (t < 102.02) {
        upload();
      } else if (t < 105.92) {
        sendingShop();
      } else {
        testShop(right);
      }
    } else {
      team.show(t);
    }
  }

  return render;
}
