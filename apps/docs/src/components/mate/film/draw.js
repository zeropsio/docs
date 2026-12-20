// The tour is drawn in a 1200 by 720 coordinate system. All motion depends only
// on the requested time so a seek, a replay and an uninterrupted run agree.
import icons from './icons.json';
import { createCanvas, night } from './night';
const { shapes, logos, z } = icons;
const W = 1200;
const H = 720;
export function createFilm(surface) {
  let c = surface.getContext('2d', { alpha: false });
  let t = 0;
  const fg = '#19191c';
  const sub = '#60646b';
  const line = '#dae0e5';
  const light = '#f3f5f7';
  const white = '#ffffff';
  const ink = '#191b20';
  const blue = '#306bdd';
  const sea = '#087664';
  const trail = '#95a6c4';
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
  const mix = (a, b, u) => a + (b - a) * u;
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
  function glow(x, y, r, col) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, col);
    g.addColorStop(1, col.slice(0, 7) + '00');
    c.fillStyle = g;
    c.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  function shadow(x, y, w, h, r, s = 1) {
    for (let k = 1; k <= 15; k++) {
      const i = k ** 1.25 * s;
      rect(
        x - i,
        y + i * 0.17,
        w + 2 * i,
        h + 2 * i,
        r + i,
        k <= 4 ? '#03143205' : '#03143202'
      );
    }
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
  function fen(x, y, size = 45, shape = 'pentagon', tint = accents[0]) {
    A(x, y, size / 100, () => {
      c.translate(-50, -50);
      path(shapes[shape].d, tint);
      eyes(size);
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
  function hand(x, y, at, dx = 95, dy = 60, tail = 0.62) {
    const a = pulse(at - 0.91, at + tail, 0.22);
    const u = 1 - e(at - 0.93, at - 0.075);
    A(
      x + dx * u,
      y + dy * u - sin(u * PI) * 17,
      1 - 0.16 * pulse(at - 0.11, at + 0.18, 0.115),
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
  function eyes(size) {
    const close = [
      0.88, 3.54, 6.41, 12.3, 14.18, 21.5, 23.98, 27.75, 45.68, 49, 71.3, 92.9,
      118.4,
    ].reduce((r, u) => r + Math.exp(-((t - u) ** 2) / 0.0038), 0);
    const h = (size >= 39 ? 1 - 0.94 * close : 1) * 24;
    const look = size > 60 ? 2.45 * sin(t * 1.35) : 0;
    for (const x of [29, 59]) {
      rect(x + look, 47 - h * 0.5, 12, h, 6, '#17130f');
    }
  }
  // The only non-interface ink is a moving editorial mark next to the consequence.
  function inked(x, y, w, p, col = coral) {
    if (p <= 0) {
      return;
    }
    c.save();
    c.beginPath();
    c.rect(x - 24, y - 20, (w + 48) * p, 55);
    c.clip();
    A(x, y, 1, () => {
      c.scale(w / 300, 1);
      path('M0 5 Q66 -7 219 -3 Q302 -2 302 4 Q194 1 4 12 Q-8 12 0 5Z', col);
    });
    c.restore();
  }
  const paper = {};
  function bg(tone = 0) {
    if (!paper[tone]) {
      const old = c;
      const sheet = createCanvas(600, 360);
      c = sheet.getContext('2d');
      c.scale(0.5, 0.5);
      rect(
        0,
        0,
        W,
        H,
        0,
        ['#f2f3f5', '#fff8f4', '#f3f2fa', '#f1f8f6', '#eceef2'][tone]
      );
      const edge = [
        '#d7e0f3a5',
        '#ffc3aba0',
        '#d3c7f782',
        '#a5e5cf77',
        '#ffdbd3bc',
      ][tone];
      glow(1100, 710, 707, edge);
      glow(34, 90, 790, '#ffffffea');
      c = old;
      paper[tone] = sheet;
    }
    c.drawImage(paper[tone], 0, 0, W, H);
  }
  function headline(
    lines,
    x,
    y,
    size,
    at,
    mark = -1,
    tint = coral,
    step = 1.09
  ) {
    lines.forEach((v, i) => {
      const a = at + i * 0.115;
      const u = e(a, a + 0.41);
      const lift = rise(a, 0.61);
      A(
        x,
        y + i * size * step + (1 - lift) * 32,
        1,
        () => {
          c.letterSpacing = -0.042 * size + 'px';
          const len = width(v, size, 660);
          if (mark === i) {
            inked(2, size * 0.52, len, e(a + 0.41, a + 0.97), tint);
          }
          txt(v, 0, 0, size, fg, 660);
        },
        u
      );
    });
  }
  function note(lines, x, y, size, at, color = sub) {
    lines.forEach((v, i) => {
      const a = at + i * 0.075;
      const k = e(a, a + 0.44);
      A(
        x,
        y + i * size * 1.35 + 15 * (1 - k),
        1,
        () => txt(v, 0, 0, size, color, 490),
        k
      );
    });
  }
  function enter(x, y, at, fn, dx = 36, dy = 12, d = 0.67) {
    const k = rise(at, d);
    A(
      x + (1 - k) * dx,
      y + (1 - k) * dy,
      0.97 + 0.03 * k,
      fn,
      e(at, at + d * 0.65)
    );
  }
  function dataTable(x, y, count, email, seen = 1, w = 465) {
    icon('db', x + 14, y, 26, sea);
    txt('db', x + 42, y, 25, ink, 640);
    txt('/', x + 87, y, 24, '#abb0b8');
    txt('reservations', x + 119, y, 25, ink, 625);
    rect(x, y + 47, w, 57, 9, soft);
    txt('id', x + 19, y + 75, 23, sub);
    txt('email_key', x + 107, y + 75, 23, sub);
    if (count) {
      A(
        x,
        y + 106 + (1 - seen) * 17,
        1,
        () => {
          rect(0, 0, w, 70, 10, '#e5f6ee');
          txt('1', 19, 35, 24, ink);
          txt(email, 107, 35, 24, ink, 530, 'left', w - 129);
        },
        seen
      );
    } else {
      mid('No bookings yet', x + w / 2, y + 142, 24, sub, 500);
    }
  }
  function browser(x, y, w, h, address = 'mate.zerops.io', dark = false) {
    shadow(x, y, w, h, 25);
    rect(x, y, w, h, 25, white, '#ffffffee', 2);
    clip(x, y, w, h, 25, () => {
      rect(x, y, w, 62, 0, dark ? '#142742' : light);
      for (let i = 0; i < 3; i++) {
        dot(x + 29 + i * 24, y + 31, 7.5, ['#f8897e', '#f2c461', '#89cc95'][i]);
      }
      const bw = Math.min(452, w - 218);
      const left = x + (w - bw) / 2;
      rect(left, y + 11, bw, 40, 13, dark ? '#213451' : white);
      const cw = width(address, 19, 540);
      icon('lock', x + w / 2 - cw / 2 - 6, y + 30, 17, dark ? trail : sub);
      mid(
        address,
        x + w / 2 + 10,
        y + 30,
        19,
        dark ? white : '#424a55',
        540,
        bw - 40
      );
      icon('reload', x + w - 37, y + 31, 23, dark ? trail : sub);
      seg(x, y + 61, x + w, y + 61, dark ? '#284468' : line, 1);
    });
  }
  function plate(x, y, w, h, r = 22, fill = white) {
    shadow(x, y, w, h, r, 0.62);
    rect(x, y, w, h, r, fill, line);
  }
  function win(
    x,
    y,
    s,
    head,
    params = {},
    accent = sea,
    version = '',
    click = null,
    alpha = 1,
    angle = 0
  ) {
    A(
      x,
      y,
      s,
      () => {
        const left = -270;
        const top = -280;
        shadow(left, top, 540, 560, 26, 0.9);
        clip(left, top, 540, 560, 26, () => {
          rect(left, top, 540, 560, 0, '#101d35');
          rect(left, top, 540, 60, 0, white);
          dot(left + 27, top + 30, 6.5, accent);
          txt(head, left + 45, top + 30, 21, ink, 660, 'left', 300);
          if (version) {
            txt(version, 234, top + 30, 20, accent, 610, 'right');
          } else {
            icon('open', 232, top + 30, 19, sub);
          }
          c.translate(-270, -220);
          night(c, t, params);
          if (click) {
            click();
          }
        });
        rect(left, top, 540, 560, 26, null, '#ffffff91', 2);
      },
      alpha,
      angle
    );
  }
  function slide(a, b, f, dx = 0, dy = 30) {
    const u = e(a - 0.035, a + 0.32);
    const v = e(b - 0.32, b + 0.035);
    A(dx * (1 - u - v), dy * (1 - u - v), 1, f, u * (1 - v));
  }

  function composer(x, y, w, h, body, on = false, hot = false) {
    plate(x, y, w, h, 21);
    if (on) {
      rect(x + 20, y + 18, 238, 38, 10, '#edf1f7');
      icon('git', x + 43, y + 37, 19, ink);
      txt('On #1  Night Walk', x + 66, y + 37, 20, ink, 610);
      icon('close', x + 235, y + 37, 17, sub);
    }
    body();
    icon('plus', x + 34, y + h - 36, 26, sub);
    logo('ClaudeAI', x + 86, y + h - 36, 24);
    txt('Opus 5.5', x + 112, y + h - 36, 21, fg, 510);
    icon('chev', x + 224, y + h - 36, 18, sub);
    txt('Chat', x + w - 174, y + h - 36, 21, sub);
    icon('chev', x + w - 104, y + h - 36, 17, sub);
    dot(x + w - 40, y + h - 36, 23, hot ? fg : '#cdd3da');
    icon('send', x + w - 40, y + h - 36, 25, white);
  }
  function articleBubble(x, y, w, lines, size = 24) {
    rect(x, y, w, 36 + lines.length * (size + 9), 22, '#ecf0f3');
    lines.forEach((s, i) =>
      txt(
        s,
        x + 25,
        y + 18 + (size + 9) * (i + 0.5),
        size,
        fg,
        490,
        'left',
        w - 50
      )
    );
  }

  function first() {
    const pop = rise(-0.24, 1.12);
    const form = e(3.84, 4.52);
    const zoom = e(18.5, 19.41);
    A(
      600,
      360 + (1 - pop) * 186,
      0.72 +
        0.28 * pop +
        0.05 * e(0.8, 1.6) -
        0.05 * form +
        0.032 * e(5, 6.6) +
        0.081 * zoom,
      () => {
        c.translate(-600, -360);
        browser(75, 44, 1050, 632);
        clip(76, 107, 1048, 568, 21, () => {
          slide(-1, 4.08, () => {
            const pick = e(1.38, 1.82);
            const xx = mix(832, 600, pick);
            const yy = mix(368, 312, pick);
            const shape = t < 2.22 ? 'seal' : 'pentagon';
            const tint = t < 2.87 ? accents[6] : coral;
            fen(
              xx,
              yy,
              182 - 24 * pick + 8 * pulse(2.22, 2.52, 0.13),
              shape,
              tint
            );
            fade(1 - pick, () => {
              headline(
                ['Meet Fen,', 'your AI', 'developer.'],
                174,
                259,
                69,
                -0.21,
                2
              );
              dot(xx + 69, yy + 58, 24, white, line);
              icon('pencil', xx + 69, yy + 58, 23);
            });
            for (let i = 0; i < 8; i++) {
              const a = ((i + 1) * 20 * PI) / 180;
              const s = e(1.39 + 0.031 * i, 1.71 + 0.031 * i);
              const dx = 177 * sin(a) * rise(1.36 + 0.031 * i, 0.5);
              const y = 312 - 177 * cos(a) * rise(1.36 + 0.031 * i, 0.5);
              A(600 - dx, y, s, () => {
                dot(0, 0, 20, accents[i]);
                if (i === (t < 2.87 ? 6 : 0)) {
                  dot(0, 0, 25, null, tint, 3);
                }
              });
              A(600 + dx, y, s, () => {
                fen(0, 0, 40, Object.keys(shapes)[i], tint);
                if (i === (t < 2.22 ? 6 : 3)) {
                  dot(0, 0, 25, null, tint, 2);
                }
              });
            }
            fade(pick, () => {
              mid('Fen', 600, 431, 26, ink, 615);
              seg(565, 454, 635, 454, sub, 1.4);
              mid('Cancel', 495, 588, 21, sub, 500);
              button(569, 560, 209, 55, 'Save changes', false, false, 21);
            });
            hand(903, 426, 1.36, 95, 67, 0.29);
            hand(775, 281, 2.21, 81, 98, 0.37);
            hand(544, 152, 2.87, 137, 65, 0.4);
            hand(664, 587, 3.8, 37, -74, 0.36);
          });
          slide(4.08, 7.77, () => {
            fen(600, 221, 150);
            dot(659, 269, 23, white, line);
            icon('pencil', 659, 269, 21);
            rect(303, 338, 594, 72, 17, white, blue, 2.8);
            if (t < 4.64) {
              txt('Project name…', 328, 374, 27, sub, 450);
            } else {
              typed(['Night Walk'], 328, 374, 4.64, 5.63, 28);
            }
            button(303, 435, 594, 69, 'Start a project', t > 7, false, 26);
            mid(
              'Your project will run on EU Central server.',
              600,
              552,
              22,
              sub,
              490
            );
            mid('Manage location & access', 589, 614, 21, fg, 540);
            icon('chev', 746, 614, 18, sub);
            hand(680, 470, 7.13, 110, -103);
          });
          slide(7.77, 13.64, () => {
            const auth = e(10.73, 11.1);
            fen(600, 179, 93);
            fade(1 - auth, () => {
              mid('Connect your AI provider', 600, 268, 33, fg, 648);
              mid(
                'Start with your favorite. You can connect more than one.',
                600,
                316,
                24,
                fg,
                480
              );
              [
                ['Claude Code', 'Connect with your Claude account', 'ClaudeAI'],
                ['Codex', 'Connect with your ChatGPT account', 'OpenAI'],
                ['Grok Build', 'Sign in with your Cursor account', 'GrokIcon'],
              ].forEach(([name, detail, k], i) => {
                const y = 363 + i * 100;
                enter(
                  0,
                  0,
                  7.89 + i * 0.08,
                  () => {
                    const hot = i === 0 && t > 10.23;
                    rect(
                      288,
                      y,
                      624,
                      87,
                      18,
                      hot ? '#f8faff' : white,
                      hot ? blue : line,
                      hot ? 2.3 : 1.55
                    );
                    rect(303, y + 13, 61, 61, 17, light);
                    logo(k, 334, y + 44, 38);
                    txt(name, 386, y + 27, 24, fg, 640);
                    txt(detail, 386, y + 61, 19, sub, 460);
                    icon('arrow', 872, y + 43, 25, fg);
                  },
                  0,
                  23
                );
              });
            });
            hand(858, 409, 10.66, -62, 136, 0.31);
            fade(auth, () => {
              logo('ClaudeAI', 389, 317, 54);
              txt('Connect Claude Code', 440, 317, 32, fg, 644);
              mid('Paste the code Claude shows you', 600, 413, 25, sub, 495);
              rect(340, 461, 520, 75, 18, light, line);
              txt(
                '•'.repeat(Math.floor(18 * e(11.51, 12.02))),
                370,
                496,
                23,
                fg,
                660
              );
              if (t >= 12.08 && t < 13.02) {
                spin(455, 587, 14);
                txt('Checking the code…', 493, 587, 23);
              }
              if (t >= 13.02) {
                check(600, 586, 22);
              }
            });
          });
          slide(13.64, 18.84, () => {
            fen(600, 238, 124);
            mid('What do you want to build with Fen?', 600, 359, 33, ink, 625);
            composer(
              206,
              421,
              788,
              189,
              () =>
                typed(
                  [
                    'Build a site for our Night Walk. Add a button',
                    'that shows where we meet — East gate.',
                  ],
                  235,
                  467,
                  14.95,
                  17.92,
                  27
                ),
              false,
              t > 14.95
            );
            hand(954, 572, 18.47, 90, -110);
          });
          slide(18.84, 23, () => {
            articleBubble(
              334,
              153,
              654,
              [
                'Build a site for our Night Walk. Add a button',
                'that shows where we meet — East gate.',
              ],
              25
            );
            const p = e(19.53, 20.05);
            fen(227, 319, 37);
            txt('Working', 258, 319, 24, fg, 630);
            A(379, 319, 1, () => icon('chev', 0, 0, 23, sub), 1, PI * p);
            hand(381, 315, 19.54, 107, 65, 0.37);
            txt(
              '0:0' + Math.floor(Math.max(0, t - 19)),
              980,
              319,
              21,
              sub,
              490,
              'right'
            );
            clip(198, 360, 796, 253 * p, 15, () => {
              rect(198, 360, 796, 255, 15, light);
              [
                ['Checking the workflow', 'git'],
                ['Plan and create the services', 'terminal'],
                ['Writing the Night Walk page', 'code'],
              ].forEach(([label, k], i) => {
                const y = 404 + i * 78;
                const a = 19.59 + i * 0.63;
                fade(e(a, a + 0.35), () => {
                  icon(k, 245, y, 27, sea);
                  txt(label, 278, y, 24, ink);
                  if (t > a + 0.81) {
                    check(945, y);
                  } else {
                    spin(945, y, 10);
                  }
                });
              });
            });
          });
        });
      },
      pop,
      (1 - pop) * -0.035
    );
  }

  // In both requests we pull back the settings sheet. Services are real entries.
  function cloud() {
    const db = t > 40;
    const a = db ? 41.62 : 21.62;
    const pan = e(25.26, 26.06);
    A(0, 0, 1, () => {
      enter(
        71,
        121,
        a,
        () => {
          fen(38, 0, 82);
          txt('Fen', 106, 0, 34, fg, 650);
        },
        -36,
        0
      );
      if (db) {
        headline(
          ['A form needs', 'somewhere to', 'save bookings.'],
          71,
          253,
          59,
          41.72,
          2
        );
        note(
          ['Fen connects the site to', 'a PostgreSQL database.'],
          72,
          511,
          31,
          43.23
        );
      } else {
        A(
          -40 * pan,
          0,
          1,
          () => {
            headline(
              ['Fen has its', 'own cloud', 'computer.'],
              71,
              252,
              67,
              21.74,
              2
            );
            note(
              ['It runs in your Zerops', 'organization.'],
              73,
              537,
              31,
              22.98
            );
          },
          1 - pan
        );
        A(
          46 * (1 - pan),
          0,
          1,
          () => {
            headline(
              ['You can see', 'what Fen', 'builds.'],
              71,
              251,
              68,
              25.51,
              2
            );
            note(
              [
                'With Full access you can',
                'open files, a terminal and',
                'the running services.',
              ],
              72,
              508,
              30,
              26.4
            );
          },
          pan
        );
      }
    });
    enter(
      594,
      69,
      a,
      () => {
        plate(0, 0, 540, 582, 28);
        txt('Fen’s settings', 35, 52, 31, fg, 670);
        icon('close', 493, 50, 24, sub);
        seg(0, 103, 540, 103, hair);
        icon('web', 46, 151, 25, fg);
        txt('Services', 78, 151, 26, fg, 655);
        seg(0, 194, 540, 194, hair);
        txt('Fen’s Zerops project', 34, 248, 26, fg, 640);
        zerops(456, 248, 27);
        icon('open', 493, 249, 21, sub);
        const start = db ? 41 : 22.3;
        const rows = [
          ['fen', 'Fen’s computer', start],
          ['web', 'Draft pool', db ? 41 : 26.3],
          ['db', 'PostgreSQL', 43.51],
        ];
        rows.slice(0, db ? 3 : 2).forEach(([kind, label, at], i) => {
          const y = 317 + i * 99;
          const up = e(at + 0.85, at + 1.23);
          enter(
            0,
            y,
            at,
            () => {
              if (i > 0) {
                seg(34, -43, 505, -43, hair);
              }
              if (!i) {
                fen(58, 2, 47);
              } else {
                rect(35, -21, 46, 46, 13, i === 1 ? '#e6effc' : '#f0eafa');
                icon(kind, 58, 2, 28, i === 1 ? blue : review);
              }
              txt(
                !i ? 'fen' : i === 1 ? 'webpool' : 'db',
                103,
                -11,
                25,
                ink,
                646
              );
              txt(label, 103, 22, 22, sub, 500);
              if (up > 0.73) {
                dot(388, 4, 7, '#51ac72');
                txt('Active', 407, 3, 22, sea, 551);
              } else {
                spin(375, 4, 9);
                txt('Starting', 396, 3, 22, sub);
              }
            },
            0,
            28
          );
        });
        if (!db) {
          fade(e(28.2, 28.75), () => {
            rect(32, 470, 478, 76, 15, '#f1f3f6');
            icon('git', 67, 508, 28);
            txt('Code saved in private Git', 99, 507, 25, ink, 560);
          });
        } else {
          fade(pulse(43.6, 47.6, 0.6), () => {
            inked(105, 552, 129, e(44.2, 44.9));
          });
        }
      },
      152,
      4,
      0.86
    );
  }
  function stages(x, y, n) {
    const pos = [0, 197, 362, 517];
    const names = ['In progress', 'In review', 'Merged', 'Live'];
    names.forEach((v, i) => {
      const xx = x + pos[i];
      const color =
        n === i
          ? [blue, review, '#2e7d32', sea][i]
          : n > i
            ? '#78808a'
            : '#a0a5ac';
      dot(xx, y, 10, n >= i ? color : white, color, 2);
      if (n === i && i < 2) {
        c.beginPath();
        c.arc(xx, y, 8, -PI / 2, PI / 2);
        c.fillStyle = white;
        c.fill();
      }
      if (n === i && i < 2) {
        dot(xx + 11, y - 10, 6, '#ffa726', white, 1.4);
      }
      txt(v, xx + 21, y, 22, n === i ? fg : sub, n === i ? 660 : 460);
    });
  }
  function card(
    x,
    y,
    s,
    {
      n = 0,
      id = 1,
      booking = false,
      building = false,
      focus = '',
      name = 'Fen',
    } = {}
  ) {
    A(x, y, s, () => {
      rect(0, 0, 680, 278, 22, white, '#cdd5de', 1.8);
      rect(21, 22, 53, 37, 8, light);
      mid('#' + id, 47, 40, 22, sub, 590);
      txt(
        id === 2
          ? 'West gate map'
          : booking
            ? 'Night Walk reservations'
            : 'Night Walk page',
        87,
        40,
        27,
        fg,
        650
      );
      if (n !== 1) {
        txt('•••', 625, 40, 19, sub);
      }
      stages(34, 98, n);
      if (n === 1 && !building) {
        rect(518, 17, 128, 45, 21, '#fff4e0');
        mid('Needs you', 582, 39, 20, '#955400', 635);
      }
      if (building) {
        spin(39, 180, 13);
        txt('Building the Preview', 72, 180, 25, sub, 500);
        rect(25, 231, 624, 6, 3, line);
        rect(25, 231, 624 * e(54.5, 59.65), 6, 3, '#9b69cc');
        return;
      }
      if (n < 2) {
        rect(
          22,
          140,
          focus === 'web' ? 622 : 612,
          48,
          24,
          focus === 'web' ? '#f0f8ff' : white,
          focus === 'web' ? blue : line,
          1.8
        );
        dot(47, 164, 7, '#60bd6e');
        txt('web', 67, 164, 23, fg, 670);
        txt(
          '·  ' +
            (id === 2
              ? 'Map of the west entrance'
              : booking
                ? 'Night Walk with reservations'
                : 'Night Walk with meeting point'),
          127,
          164,
          22,
          fg,
          480
        );
        icon('open', 603, 164, 20, sub);
        if (n === 0) {
          button(23, 204, 165, 55, 'Accept', focus === 'accept', true, 23);
        } else {
          button(23, 204, 132, 55, 'Merge', focus === 'merge', false, 23);
        }
        txt(
          'Ask ' + name + ' to change it',
          n === 0 ? 215 : 182,
          231,
          23,
          fg,
          590
        );
        if (focus === 'ask') {
          seg(212, 250, 449, 250, blue, 2.7);
        }
      } else if (n === 2) {
        button(
          23,
          176,
          id === 1 ? 184 : 228,
          62,
          id === 1 ? 'Put it live' : 'Review release',
          !!focus,
          false,
          24
        );
      } else {
        check(43, 200, 17);
        txt('Live in production', 81, 200, 26, sea, 620);
      }
    });
  }
  function mateTop(x, y) {
    fen(x + 21, y, 43);
    txt('Fen', x + 58, y, 25, ink, 670);
    icon('chev', x + 125, y, 18, sub);
    txt('/', x + 161, y, 27, '#c0c6ce');
    txt('Night Walk', x + 193, y, 24, fg, 540);
  }

  function miniPage(x, y, size = 0.22) {
    A(x, y, size, () => {
      clip(0, 0, 540, 500, 30, () => night(c, t, { reveal: 1 }));
    });
  }
  function draft() {
    const o = e(32.76, 33.66);
    const after = e(37.85, 38.67);
    const scale = 0.89 - o * 0.042;
    // The same work card and running copy stay in place as the next request is attached.
    A(mix(600, 331, o), 360, scale, () => {
      c.translate(-340, -330);
      plate(-20, -26, 720, 716, 25);
      mateTop(14, 32);
      seg(-18, 83, 698, 83, line, 1.3);
      A(
        0,
        -195 * after,
        1,
        () => {
          rect(8, 115, 664, 200, 20, light);
          fen(46, 156, 34);
          txt(t < 32.2 ? 'Working' : 'Tested', 81, 156, 23, fg, 650);
          A(200, 155, 1, () => icon('chev', 0, 0, 19, sub), 1, PI);
          miniPage(39, 194, 0.218);
          const tested = e(32.04, 32.38);
          fade(1 - tested, () => {
            txt('Checking the home page', 186, 226, 25, ink, 570);
            txt('in the browser', 186, 263, 25, ink, 530);
          });
          fade(tested, () => {
            txt('Your Draft is running.', 186, 226, 26, ink, 600);
            txt('Try the button beside our chat.', 186, 263, 24, ink, 490);
          });
          if (t < 31.96) {
            spin(629, 242);
          } else {
            check(629, 242, 17);
          }
        },
        1 - after
      );
      card(0, mix(359, 111, after), 1, {
        focus:
          t < 33.14 && t > 32.52 ? 'web' : t > 37.2 && t < 38.3 ? 'ask' : '',
      });
      hand(219, 522, 32.88, 121, 62);
      hand(336, 589, 37.95, -134, 55);
      fade(after, () => {
        composer(
          0,
          425,
          680,
          231,
          () =>
            typed(
              ['Let 12 people reserve a spot.', 'Save bookings in PostgreSQL.'],
              25,
              524,
              38.84,
              40.93,
              27
            ),
          true,
          t > 38.84
        );
        inked(86, 479, 59, e(38.45, 39.05), coral);
        hand(640, 617, 41.49, 48, -89);
      });
    });
    win(
      mix(1370, 918, o),
      360,
      0.92,
      'Draft #1',
      { reveal: e(35.21, 35.63), hot: pulse(34.96, 35.55, 0.15) },
      blue,
      'web',
      () => hand(257, 147, 35.2, 151, 121),
      o
    );
  }
  function reservation(start, visitor = false) {
    const name = visitor ? 'walk@example.com' : 'alex@example.com';
    const a = start;
    return {
      book: 1,
      reveal: 1,
      count: t < a + 0.22 ? 12 : 11,
      email: name.slice(0, Math.floor(name.length * lin(a - 2.37, a - 1.11))),
      confirmed: e(a + 0.07, a + 0.54),
    };
  }

  // A single rail follows the change from Draft to a successful test build.
  // The branch only meets main after the user presses Merge.
  function history(x, y, merging) {
    const u = merging ? e(70.12, 71.62) : 0;
    const v = merging ? 1 : e(55.48, 56.84);
    A(
      x,
      y,
      1,
      () => {
        rect(0, 0, 557, 302, 26, white, hair);
        icon('git', 44, 44, 28);
        txt('Private Git', 75, 44, 25, ink, 637);
        seg(30, 85, 527, 85, hair);
        seg(48, 241, 509, 241, '#c7cbd4', 5);
        dot(122, 241, 11, white, sub, 5);
        txt('main', 39, 195, 24, fg, 575);
        clip(108, 96, 267 * v, 160, 1, () => {
          path('M122 240 C205 240 145 137 233 137 H350', null, review, 5);
          dot(230, 137, 12, white, review, 5);
          dot(350, 137, 14, review, white, 3);
        });
        fade(v, () => {
          txt('Change #1', 225, 187, 24, review, 625);
        });
        if (merging) {
          c.save();
          c.setLineDash([240, 380]);
          c.lineDashOffset = (1 - u) * 240;
          path('M350 137 C442 137 392 241 488 241', null, sea, 5);
          c.restore();
          if (u > 0.84) {
            A(487, 241, rise(71.28), () => {
              dot(0, 0, 24, sea);
              icon('check', 0, 0, 26, white, 3);
            });
          }
        }
      },
      1
    );
  }
  function buildBlank(x, y, s, id) {
    A(x, y, s, () => {
      plate(-270, -280, 540, 560, 26);
      dot(-240, -250, 7, review);
      txt('Preview #' + id, -221, -250, 23, fg, 645);
      seg(-270, -220, 270, -220, hair);
      spin(0, -27, 22, review);
      mid('Building the Preview', 0, 47, 30, fg, 600);
      mid('It opens here once it’s built.', 0, 104, 23, sub);
    });
  }
  function inspect() {
    const clicked = t >= 54.1;
    const ready = t >= 59.65;
    const open = e(66.16, 66.84);
    const paneX = 905;
    const q = 0.92;
    A(343, 360, 1, () => {
      c.translate(-350, -360);
      plate(48, 62, 603, 596, 27);
      mateTop(76, 115);
      seg(49, 169, 649, 169, hair);
      fade(1 - e(53.9, 54.29), () => {
        check(96, 224, 16);
        txt('PostgreSQL is ready.', 130, 224, 26, fg, 630);
        txt('Try the booking form in your Draft.', 77, 288, 26);
        txt('Accept it when it’s ready for review.', 77, 328, 26);
      });
      if (clicked && !ready) {
        txt('Preparing a Preview…', 77, 235, 27, fg, 560);
      }
      if (ready) {
        check(96, 224, 16);
        txt('Preview ready', 130, 224, 26, sea, 630);
        txt(
          t < 66.63
            ? 'Try booking a spot before you merge.'
            : 'The test booking is in the database.',
          78,
          284,
          26,
          fg,
          540,
          'left',
          548
        );
        txt(
          t < 66.63
            ? 'You can check the result in Data.'
            : 'Merge to add the change to main.',
          78,
          327,
          26,
          fg,
          530
        );
      }
      card(71, 388, 0.82, {
        booking: true,
        focus: t > 68.45 ? 'merge' : t > 53.3 ? 'accept' : '',
        n: +clicked,
        building: clicked && !ready,
      });
      hand(138, 574, 54.04, 140, -27, 0.35);
      hand(141, 576, 69.29, 138, 20, 0.4);
    });
    if (!clicked) {
      win(
        paneX,
        360,
        q,
        'Draft #1',
        { book: e(48.37, 49.41), reveal: 1 },
        blue,
        'web'
      );
    } else if (!ready) {
      buildBlank(paneX, 360, q, 1);
    } else {
      win(paneX, 360, q, 'Preview #1', reservation(65.16), review, '', () => {
        rect(323, -51, 151, 43, 13, light);
        icon('db', 351, -30, 22, sub);
        txt('Data', 377, -30, 22, ink, 560);
        hand(110, 434, 62.12, -67, -61);
        hand(411, 439, 65.16, -151, 27, 0.32);
        hand(406, -31, 66.31, 26, 117, 0.37);
      });
      if (open > 0) {
        A(
          paneX + 64 * (1 - open),
          360,
          q,
          () => {
            plate(-270, -280, 540, 560, 26);
            txt('Preview #1', -235, -241, 22, sub);
            rect(53, -264, 145, 46, 13, light);
            icon('db', 84, -241, 22, ink);
            txt('Data', 112, -241, 22, ink, 640);
            seg(-270, -200, 270, -200, hair);
            txt('Data', -234, -140, 35, fg, 625);
            txt('PostgreSQL', 231, -138, 23, sea, 570, 'right');
            dataTable(-234, -44, 1, 'alex@example.com', e(66.77, 67.37), 468);
            txt('1 row', -232, 205, 23, sub);
          },
          open
        );
      }
    }
  }
  function reviewBuild() {
    enter(73, 121, 54.63, () => {
      icon('pr', 20, 0, 36, review);
      txt('In review', 57, 0, 29, review, 650);
    });
    headline(
      ['Try the change', 'with the latest', 'shared code.'],
      73,
      257,
      60,
      54.78,
      2,
      '#bba3f5'
    );
    note(
      ['Test the pull request in', 'a Preview. The main branch', 'stays as it was.'],
      74,
      514,
      31,
      55.72
    );
    enter(
      606,
      143,
      54.66,
      () => {
        history(0, 0, false);
        const u = e(56.13, 59.42);
        rect(0, 330, 557, 114, 21, white, hair);
        if (u < 1) {
          spin(43, 377, 13, review);
        } else {
          check(43, 377, 17);
        }
        txt(
          u < 1 ? 'Building the Preview' : 'Preview ready',
          78,
          376,
          25,
          fg,
          610
        );
        rect(32, 412, 493, 7, 4, line);
        rect(32, 412, 493 * u, 7, 4, review);
      },
      56,
      0
    );
  }
  function merge() {
    const u = e(72.04, 73.2);
    const v = e(75.31, 76.8);
    A(
      0,
      -143 * u,
      1,
      () => {
        headline(
          ['Merge adds', 'the change', 'to main.'],
          70,
          220,
          67,
          69.7,
          2,
          '#88d4b5'
        );
        note(
          ['Your team can now', 'build on this version.'],
          72,
          501,
          31,
          70.54
        );
        enter(600, 191, 69.65, () => history(0, 0, true), 0, 55);
      },
      1 - u
    );
    enter(
      600,
      389,
      72.32,
      () => {
        A(0, 0, 1.21 + 0.055 * v, () => {
          c.translate(-340, -139);
          shadow(0, 0, 680, 278, 22, 0.55);
          card(0, 0, 1, { n: 2, booking: true, focus: t > 76.1 ? 'live' : '' });
          hand(131, 207, 76.43, 120, -58);
        });
      },
      0,
      142,
      0.84
    );
    fade(u, () => {
      headline(['You choose when to go live.'], 207, 134, 59, 72.66);
      inked(784, 167, 160, e(73.48, 74.14));
      mid(
        'The site is still waiting for its first release.',
        600,
        621,
        29,
        sub,
        500
      );
    });
  }
  function releaseHead(title, tag = '') {
    icon('close', 935, 102, 25, sub);
    txt('Night Walk', 267, 103, 23, sub, 560);
    icon('chev', 415, 103, 19, sub);
    if (tag) {
      txt(tag, 267, 166, 26, sub, 510);
      icon('arrow', 379, 166, 26, sub);
      txt(title, 418, 166, 33, ink, 680);
    } else {
      txt(title, 267, 172, 35, ink, 680);
    }
  }
  function publish() {
    const chosen = t >= 79.64;
    const go = t >= 81.62;
    A(600, 360, 0.94 + 0.06 * e(76.7, 77.6), () => {
      c.translate(-600, -360);
      plate(210, 44, 780, 632, 26);
      releaseHead(go ? 'Putting it live' : 'Put it live');
      seg(267, 224, 933, 224, line, 1.3);
      txt('Who is it for?', 267, 271, 26, ink, 615);
      [
        ['Trying it out', 'Free core plan'],
        ['For real customers', 'Paid core plan'],
      ].forEach(([a, b], i) => {
        const x = 267 + i * 344;
        fade(i && chosen ? 0.53 : 1, () => {
          rect(
            x,
            312,
            319,
            113,
            19,
            chosen && !i ? '#f0f7ff' : light,
            chosen && !i ? blue : line,
            chosen && !i ? 3 : 1.2
          );
          txt(a, x + 21, 348, 24, fg, 630);
          txt(b, x + 21, 390, 21, sub, 490);
        });
      });
      if (!go) {
        fade(chosen ? 1 : 0.3, () =>
          button(267, 458, 189, 60, 'Put it live', false, false, 24)
        );
      } else {
        check(287, 486, 15);
        txt('Started', 322, 486, 23);
        txt('You', 434, 486, 22, sub);
      }
      if (!go) {
        txt('Running services incur charges.', 490, 488, 23, sub);
      }
      seg(267, 550, 933, 550, line, 1.2);
      if (!go) {
        dot(285, 597, 13, null, line, 3);
      } else {
        spin(285, 597, 12);
      }
      txt(
        go ? 'Setting up Production' : 'Set up Production',
        319,
        597,
        24,
        ink,
        630
      );
      ['db', 'web'].forEach((label, i) => {
        rect(672 + i * 95, 574, 79, 46, 11, light);
        mid(label, 712 + i * 95, 597, 21, ink, 565);
      });
      hand(396, 362, 79.64, 100, -45);
      hand(383, 484, 81.62, 48, -83);
    });
  }

  // A release carries code across the gap. The development row never moves.
  function separate() {
    const fly = e(82.54, 84.19);
    const ready = e(83.96, 84.51);
    headline(['Production gets its own project.'], 142, 96, 59, 81.79);
    inked(781, 131, 249, e(82.21, 82.88), '#8ed5b9');
    [0, 1].forEach((i) => {
      const x = i ? 662 : 54;
      enter(
        x,
        202,
        i ? 83.1 : 81.63,
        () => {
          plate(0, 0, 485, 322, 24);
          if (i) {
            icon('web', 46, 48, 31, sea);
          } else {
            fen(48, 48, 46);
          }
          txt(i ? 'Production' : 'Development', 88, 49, 28, ink, 640);
          seg(26, 95, 460, 95, hair);
          A(
            31,
            142,
            0.925,
            () => dataTable(0, 0, !i, 'alex@example.com', 1, 457),
            i ? ready : 1
          );
        },
        0,
        63
      );
    });
    const s = 1 + sin(fly * PI) * 0.18;
    A(
      437 + 623 * fly,
      252 - sin(fly * PI) * 68,
      s,
      () => {
        rect(-75, -28, 150, 56, 28, sea);
        icon('code', -45, 0, 24, white);
        txt('v0.1.0', -20, 0, 23, white, 560);
      },
      e(81.93, 82.43)
    );
    fade(e(83.26, 83.8), () =>
      mid(
        'The code goes live. Test bookings stay in development.',
        600,
        603,
        32,
        fg,
        570
      )
    );
  }
  function visitorPage(x, y, size, params, tap) {
    A(x, y, size, () => {
      browser(-270, -280, 540, 560, 'walk.example.org');
      clip(-270, -218, 540, 498, 20, () => {
        c.translate(-270, -220);
        night(c, t, params);
        if (tap) {
          tap();
        }
      });
    });
  }
  function visitor() {
    const swap = e(91, 91.47);
    enter(
      883,
      360,
      86.76,
      () =>
        visitorPage(0, 0, 1.005, reservation(90.5, true), () => {
          hand(111, 439, 88.02, -29, -65);
          hand(383, 439, 90.5, -169, -42);
        }),
      135,
      0
    );
    A(
      -42 * swap,
      0,
      1,
      () => {
        enter(90, 133, 86.58, () => {
          check(12, 0, 24);
          txt('v0.1.0 is live', 59, 0, 31, sea, 630);
        });
        headline(
          ['The site is', 'open for', 'bookings.'],
          79,
          276,
          66,
          86.92,
          2,
          '#83cfb4'
        );
        note(
          ['A visitor opens the public', 'address and books a spot.'],
          80,
          555,
          30,
          87.46
        );
      },
      1 - swap
    );
    A(
      36 * (1 - swap),
      0,
      1,
      () => {
        icon('db', 100, 118, 39, sea);
        txt('1 booking in Production', 139, 118, 30, sea, 610);
        headline(['Can Fen see', 'live data?'], 80, 245, 62, 90.98, 1);
        note(
          [
            'With permission, Fen can',
            'read service logs to help',
            'diagnose a problem.',
          ],
          81,
          417,
          30,
          91.13
        );
        fen(106, 601, 52);
        icon('lock', 177, 601, 27, sub);
        txt('No direct database access', 209, 602, 25, ink, 590);
      },
      swap
    );
  }
  function update() {
    const s = e(94.45, 95.33);
    const o = e(98.21, 98.86);
    A(600, 360, 0.86 + 0.14 * s, () => {
      c.translate(-600, -360);
      browser(75, 44, 1050, 632);
      mateTop(182, 186);
      seg(179, 235, 1021, 235, line);
      fade(1 - o, () => {
        rect(177, 274, 846, 98, 22, white, hair);
        check(218, 323, 19);
        txt('Night Walk reservations', 258, 323, 25, fg, 623);
        txt('Merged #1  ·  Live', 979, 323, 23, sea, 600, 'right');
        composer(
          177,
          417,
          846,
          192,
          () =>
            typed(
              [
                'Move the meeting point to West gate.',
                'Add a map and keep the existing bookings.',
              ],
              211,
              462,
              95.16,
              97.45,
              27
            ),
          false,
          t > 95.16
        );
        hand(980, 572, 98.1, -60, -82);
      });
      fade(o, () => {
        articleBubble(362, 284, 661, [
          'Move the meeting point to West gate.',
          'Add a map and keep the existing bookings.',
        ]);
        fen(219, 485, 42);
        txt('Working', 258, 485, 25, ink, 610);
        spin(955, 485);
      });
    });
  }
  function compare() {
    const n = t >= 101.12 ? (t >= 103.51 ? 2 : 1) : 0;
    const shift = e(99.17, 100.16);
    const building = n === 1 && t < 102.26;
    const h = [
      'Change the app while it’s live.',
      'Test the map in Preview.',
      'Merged. Visitors still see East gate.',
    ][n];
    mid(h, 600, 63, 38, fg, 636);
    if (building) {
      buildBlank(315, 338, 0.815, 2);
    } else {
      win(
        315,
        338,
        0.815,
        ['Draft #2', 'Preview #2', 'Main preview'][n],
        { book: 1, count: n ? 9 : 12, west: shift },
        [blue, review, sea][n],
        'web'
      );
    }
    visitorPage(885, 338, 0.815, { book: 1, count: 11 });
    rect(92, 584, 1016, 91, 20, white, hair);
    rect(116, 605, 52, 48, 8, light);
    mid('#2', 142, 629, 22, sub, 660);
    txt('West gate map', 188, 629, 25, ink, 650);
    const words = ['In progress', 'In review', 'Merged'];
    const col = [blue, review, '#438353'][n];
    dot(490, 629, 10, col);
    txt(words[n], 515, 629, 23, col, 620);
    if (building) {
      spin(786, 629, 11);
      txt('Building the Preview', 821, 629, 22, sub);
    } else {
      button(
        828,
        600,
        251,
        58,
        ['Accept', 'Merge', 'Review release'][n],
        false,
        n === 0,
        23
      );
    }
    hand(912, 627, 101.12, 144, -77, 0.44);
    hand(927, 627, 103.51, 72, -37, 0.39);
    hand(961, 627, 105.55, 75, 31);
  }
  function release() {
    const p = e(108.4, 109.98);
    const done = t >= 110.06;
    plate(210, 44, 780, 632, 26);
    releaseHead('Release v0.1.1', 'v0.1.0');
    seg(267, 217, 933, 217, line, 1.4);
    if (!done) {
      txt('What goes out', 267, 265, 24, ink, 615);
      rect(469, 244, 43, 41, 12, light);
      mid('1', 490, 264, 22, sub, 610);
      icon('chev', 917, 263, 18);
      rect(267, 316, 666, 90, 16, light);
      txt('#2', 299, 361, 25, sub, 600);
      txt('West gate map', 369, 361, 25, ink, 620);
      fen(874, 361, 41);
      rect(267, 459, 666, 94, 20, '#16242e');
      rect(275, 467, 78 + 570 * p, 78, 14, '#5fdbc04d');
      fade(1 - e(108.51, 109.32), () =>
        mid('slide to release v0.1.1', 601, 506, 26, white, 560)
      );
      icon('web', 881, 506, 33, white);
      rect(275 + 570 * p, 467, 78, 78, 14, white);
      icon('arrow', 314 + 570 * p, 506, 33, ink);
      mid('Change version number', 600, 607, 23, sub, 560);
      const d = 1 - e(107.48, 108.34);
      drag(311 + 570 * p - 71 * d, 508 + 86 * d, e(107.48, 108.08));
    } else {
      [
        'Release started',
        'Build',
        'Deploy',
        'Check it runs',
        'Live in production',
      ].forEach((label, i) => {
        const y = 275 + i * 81;
        const at = 110.03 + i * 0.58;
        const finished = t >= at + 0.43;
        if (i < 4) {
          seg(291, y, 291, y + 81, line, 2);
        }
        if (finished) {
          check(291, y, 18);
        } else if (t >= at) {
          spin(291, y, 14);
        } else {
          dot(291, y, 13, white, line, 2.4);
        }
        const word = finished
          ? [
              'Release started',
              'Built',
              'Deployed',
              'Runs',
              'Live in production',
            ][i]
          : t < at
            ? label
            : [
                'Release started',
                'Building',
                'Deploying',
                'Checking it runs',
                'Live in production',
              ][i];
        txt(
          word,
          334,
          y,
          26,
          finished ? (i === 4 ? sea : ink) : sub,
          finished ? 620 : 500
        );
        if (i === 2 && t >= at) {
          txt('v0.1.0  →  v0.1.1', 922, y, 22, sea, 600, 'right');
        }
        if (!i) {
          txt('You', 922, y, 22, sub, 580, 'right');
        }
      });
    }
  }

  function finale() {
    const p = e(114.24, 115.29);
    visitorPage(878, 360, 1.01, { west: p, book: 1, count: 11 });
    enter(82, 133, 114.05, () => {
      fen(37, 0, 78);
      txt('Night Walk', 100, 0, 32, fg, 630);
    });
    headline(['New route.', 'Same booking.'], 77, 296, 63, 114.47, 1);
    note(
      ['The same public address', 'now shows the new map.'],
      79,
      483,
      30,
      115.59
    );
    enter(
      99,
      604,
      116.75,
      () => {
        check(0, 0, 20);
        txt('v0.1.1 is live', 37, 0, 28, sea, 610);
      },
      0,
      18
    );
  }
  const shots = [
    [0, first, 4],
    [22, cloud, 1],
    [31, draft, 0],
    [42, cloud, 1],
    [48, inspect, 0],
    [55, reviewBuild, 2],
    [60, inspect, 0],
    [70, merge, 3],
    [77, publish, 0],
    [82, separate, 3],
    [87, visitor, 3],
    [95, update, 0],
    [99, compare, 0],
    [106, release, 0],
    [114, finale, 1],
  ];
  function render(time) {
    t = time;
    c.save();
    c.scale(surface.width / W, surface.height / H);
    c.lineJoin = 'round';
    c.lineCap = 'round';

    function scene(idx) {
      const [, draw, tone] = shots[idx];
      bg(tone);
      draw();
    }
    let idx = shots.length - 1;
    while (idx > 0 && time < shots[idx][0] - 0.34) {
      idx--;
    }
    const [start, , tone] = shots[idx];
    if (idx && time < start + 0.22) {
      const u = e(start - 0.34, start + 0.22);
      const way = idx % 2 ? 1 : -1;
      A(-way * 170 * u, 0, 1, () => scene(idx - 1));
      c.save();
      const p = way > 0 ? 1200 * (1 - u) : -1200 * (1 - u);
      c.translate(p, 0);
      box(0, 0, 1200, 720, 30 * sin(PI * u));
      c.clip();
      c.translate(-p * 0.75, 0);
      scene(idx);
      bgEdge(p * 0.75, tone);
      c.restore();
    } else {
      scene(idx);
    }
    c.restore();
  }
  function bgEdge(pos, tone) {
    if (!pos) {
      return;
    }
    c.save();
    c.beginPath();
    if (pos > 0) {
      c.rect(-pos - 1, 0, pos + 2, 720);
    } else {
      c.rect(1199, 0, -pos + 2, 720);
    }
    c.clip();
    c.translate(pos, 0);
    bg(tone);
    c.restore();
  }

  return render;
}
