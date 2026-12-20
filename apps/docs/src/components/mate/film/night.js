// Paint the landscape once. The tab, Draft and Preview share these layers.
function createCanvas(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}
const TAU = 2 * Math.PI;
const { sin, cos } = Math;
const parchment = '#fff9e6';
const gold = '#ffdc84';
const starPath = new Path2D(
  'M0 -1Q.08 -.08 .8 0Q.08 .08 0 1Q-.08 .08 -.8 0Q-.08 -.08 0 -1'
);
const pinPath = new Path2D(
  'M0 0C-8 -11 -21 -24 -21 -39A21 21 0 1 1 21 -39C21 -24 8 -11 0 0Z'
);
const route = new Path2D(
  'M112 302C192 292 147 256 245 269S331 289 365 268Q392 251 421 260'
);
const rng = (i) => () =>
  (i = (Math.imul(i, 1664525) + 1013904223) >>> 0) / 4294967296;
function gradient(g, stops) {
  stops.forEach(([at, col]) => g.addColorStop(at, col));
  return g;
}
function vert(c, y1, y2, ...colors) {
  return gradient(
    c.createLinearGradient(0, y1, 0, y2),
    colors.map((col, i) => [i / (colors.length - 1), col])
  );
}
function glow(c, x, y, r, color, shape = 1) {
  c.save();
  c.translate(x, y);
  c.scale(1, shape);
  c.fillStyle = gradient(c.createRadialGradient(0, 0, 0, 0, 0, r), [
    [0, color],
    [1, color.slice(0, 7) + '00'],
  ]);
  c.fillRect(-r, -r, r * 2, r * 2);
  c.restore();
}
function dot(c, x, y, r, col) {
  c.beginPath();
  c.arc(x, y, r, 0, TAU);
  c.fillStyle = col;
  c.fill();
}
function stroke(c, path, col, w) {
  c.strokeStyle = col;
  c.lineWidth = w;
  c.stroke(typeof path === 'string' ? new Path2D(path) : path);
}
function shape(c, d, col) {
  c.fillStyle = col;
  c.fill(typeof d === 'string' ? new Path2D(d) : d);
}
function box(c, x, y, w, h, r, col, border, width = 1.5) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fillStyle = col;
  c.fill();
  if (border) {
    c.strokeStyle = border;
    c.lineWidth = width;
    c.stroke();
  }
}
function star(c, x, y, r, col) {
  c.save();
  c.translate(x, y);
  c.scale(r, r);
  shape(c, starPath, col);
  c.restore();
}
function layer(h, fn) {
  const n = createCanvas(1160, h * 2);
  const c = n.getContext('2d');
  c.scale(2, 2);
  c.translate(20, 0);
  fn(c);
  return n;
}
function tree(c, x, y, h, col, seed) {
  const r = rng(seed + 134);
  const w = h * (0.12 + r() * 0.09);
  const tilt = r() * 0.09 - 0.045;
  c.beginPath();
  c.moveTo(x, y - h);
  const a = [];
  const b = [];
  for (let i = 1; i <= 8; i++) {
    const u = i / 9;
    const k = x + tilt * h * u;
    const s = w * (0.12 + u * 0.88);
    a.push(
      [k - s * (0.58 + r() * 0.54), y - h * (1 - u)],
      [k - s * 0.38, y - h * (1 - u + 0.03)]
    );
    b.push(
      [k + s * (0.58 + r() * 0.54), y - h * (1 - u)],
      [k + s * 0.38, y - h * (1 - u + 0.03)]
    );
  }
  for (const p of a) {
    c.lineTo(...p);
  }
  c.lineTo(x - h * 0.018, y);
  c.lineTo(x + h * 0.018, y);
  for (const p of b.reverse()) {
    c.lineTo(...p);
  }
  c.closePath();
  c.fillStyle = col;
  c.fill();
}
function build() {
  const rand = rng(584125);
  const sky = layer(500, (c) => {
    c.fillStyle = vert(
      c,
      0,
      335,
      '#080d2c',
      '#131b4d',
      '#263781',
      '#635ba5',
      '#ef9285'
    );
    c.fillRect(-20, 0, 580, 500);
    glow(c, 80, 224, 208, '#1173e039');
    glow(c, 442, 267, 318, '#ffb17a7e', 0.42);
    glow(c, 235, 112, 227, '#090d2aae', 0.6);
    glow(c, 451, 72, 103, '#ffb7953a');
    glow(c, 451, 72, 58, '#ffd57b68');
    // Blown starch, printed grain and scattered stars.
    for (let i = 0; i < 18000; i++) {
      const x = rand() * 580 - 20;
      const y = rand() * 330;
      c.fillStyle = i % 2 ? '#ffffff0d' : '#0a1a460f';
      c.fillRect(x, y, 0.5 + rand(), 0.5 + rand());
    }
    for (let i = 0; i < 280; i++) {
      const x = rand() * 580 - 20;
      const y = rand() * 265;
      if (x > 65 && x < 410 && y > 34 && y < 176) {
        continue;
      }
      c.globalAlpha = 0.16 + 0.64 * rand();
      dot(
        c,
        x,
        y,
        rand() ** 3 * 1.35 + 0.3,
        rand() > 0.42 ? '#f4fcff' : '#a7c7ff'
      );
    }
    c.globalAlpha = 1;
    [
      [70, 47],
      [438, 161],
      [331, 103],
      [185, 27],
      [116, 188],
      [36, 109],
      [501, 35],
    ].forEach(([x, y]) => star(c, x, y, rand() * 3 + 2, '#fff0c8'));
    c.save();
    dot(c, 451, 72, 34, vert(c, 35, 108, '#fffde1', '#fff1b7', '#ffc980'));
    c.clip();
    for (let i = 0; i < 210; i++) {
      const a = rand() * TAU;
      const r = (0.36 + 0.7 * rand()) * 35;
      dot(
        c,
        451 + r * cos(a),
        72 + r * sin(a),
        rand() ** 5 * 6 + 0.2,
        rand() > 0.4 ? '#d57f5b10' : '#fffde620'
      );
    }
    c.restore();
    // Thin clouds just crossing the lower edge of the moon.
    shape(
      c,
      'M388 102L435 99Q445 88 456 95Q473 87 491 100L518 102Z',
      '#f4beac89'
    );
    shape(
      c,
      'M-24 174L9 172Q23 160 42 167Q56 162 71 171L126 174Z',
      '#96b8ff5a'
    );
    shape(
      c,
      'M343 198L425 192Q440 186 452 188Q476 170 494 180Q519 178 525 193L566 194L561 201Z',
      '#ffd4b53b'
    );
    shape(
      c,
      'M-20 240L70 233Q96 218 123 225Q140 225 160 233L248 237L150 240Z',
      '#ffcfba5b'
    );
  });
  const mountains = layer(540, (c) => {
    // Broken ridgelines glowing in the last strip of twilight.
    shape(
      c,
      'M-20 220L22 232L46 225L76 239L142 264L164 256L183 261L221 248L246 251L262 246L285 252L308 249L351 226L382 229L437 198L449 201L467 199L520 235L564 216V540H-20Z',
      vert(c, 195, 374, '#665399', '#5252a2', '#213774')
    );
    shape(
      c,
      'M351 226L382 229L437 198L449 201L467 199L440 204L420 222L429 210L400 223L393 232L367 234Z',
      '#d896b988'
    );
    shape(
      c,
      'M-20 219L12 211L79 241L154 282L198 287L223 283L246 290L290 281L329 278L364 265L415 260L489 227L505 232L563 214V540H-20Z',
      vert(c, 215, 340, '#273a84', '#3b58a2')
    );
    shape(
      c,
      'M-20 277C32 238 95 241 166 293Q270 355 366 278Q442 229 561 267V540H-20Z',
      vert(c, 243, 336, '#16326b', '#203471')
    );
    for (let i = 0; i < 268; i++) {
      const x = rand() * 580 - 20;
      const y = 256 + 63 * Math.exp(-((x - 250) ** 2) / 11500);
      tree(c, x, y + 14, 11 + rand() ** 3 * 39, '#193474', i);
    }
    glow(c, 289, 316, 260, '#8796ee65', 0.21);
    for (let i = 0; i < 98; i++) {
      const x = 145 + rand() * 284;
      const y = 311 - (x - 250) * 0.17 + rand() * 10;
      if (sin(x * 0.07) + rand() > 0.75) {
        dot(c, x, y, rand() * 0.84 + 0.28, '#ffda8c');
      }
    }
  });
  const forest = layer(536, (c) => {
    shape(
      c,
      'M-20 260Q49 252 144 304Q231 345 374 298L561 261L564 538H-20Z',
      vert(c, 261, 385, '#101f57', '#152463')
    );
    for (let i = 0; i < 215; i++) {
      const x = rand() * 580 - 20;
      const y = 268 + 59 * Math.exp(-((x - 240) ** 2) / 25000);
      tree(
        c,
        x,
        y + 12,
        14 + rand() ** 2 * (10 + Math.abs(x - 240) * 0.17),
        '#11255b',
        300 + i
      );
    }
    shape(
      c,
      'M-20 276Q59 261 181 332L261 357L568 413V540H-20Z',
      vert(c, 282, 434, '#35489a', '#142774')
    );
    shape(
      c,
      'M-20 382C112 323 272 392 460 291L561 264V540H-20Z',
      vert(c, 275, 484, '#1c377d', '#12225a', '#081536')
    );
    shape(
      c,
      'M-20 314Q97 384 294 362Q391 330 567 402V540H-20Z',
      vert(c, 327, 493, '#111f55', '#070e29')
    );
    // A ribbon of moonlight curls across the hill, wider at the foot of the page.
    shape(
      c,
      'M276 339C216 341 202 347 290 354C446 364 386 376 263 395C126 417 152 465 402 524H508C203 452 149 427 282 401C412 377 450 364 294 352C209 345 227 343 276 339Z',
      vert(c, 330, 530, '#ffdc9b', '#e89c88', '#5454a0', '#1b235e')
    );
    for (const [x, y, h] of [
      [4, 367, 151],
      [24, 352, 112],
      [55, 340, 86],
      [78, 349, 112],
      [107, 341, 59],
      [136, 339, 41],
      [511, 385, 176],
      [482, 386, 107],
      [461, 382, 62],
      [436, 364, 42],
      [543, 394, 197],
    ]) {
      tree(c, x, y, h, '#101f50', x);
    }
    for (let i = 0; i < 180; i++) {
      const x = 146 + rand() * 290;
      const y = 373 + rand() * 107;
      if (sin(x * 0.05 + y * 0.04) > 0.42) {
        dot(c, x, y, rand() * 0.94 + 0.2, '#a69bfc97');
      }
    }
  });
  const near = layer(530, (c) => {
    shape(
      c,
      'M-20 307Q69 376 168 416Q220 447 241 532H-20Z',
      vert(c, 310, 510, '#0c1742', '#050c24')
    );
    shape(
      c,
      'M564 327Q414 358 379 440Q371 474 331 540H563Z',
      vert(c, 326, 506, '#0c1948', '#050c24')
    );
    for (const [x, y, h] of [
      [7, 402, 241],
      [31, 420, 179],
      [60, 416, 107],
      [81, 424, 128],
      [110, 425, 57],
      [139, 432, 51],
      [169, 434, 32],
      [541, 419, 266],
      [507, 426, 149],
      [484, 430, 126],
      [456, 424, 83],
      [418, 422, 56],
      [397, 438, 48],
      [378, 447, 32],
    ]) {
      tree(c, x, y, h, '#081539', x);
    }
    for (let i = 0; i < 100; i++) {
      const x = rand() * 580 - 20;
      if (x < 184 || x > 372) {
        tree(c, x, 517, 68 + rand() * 84, '#060d29', i);
      }
    }
  });
  return { sky, mountains, forest, near };
}
let plates;
export function night(
  c,
  t,
  {
    book = 0,
    west = 0,
    count = 12,
    email = '',
    confirmed = 0,
    reveal = 1,
    hot = 0,
    landscape = false,
    overlay = false,
    titleX = 238,
  } = {}
) {
  c.save();
  c.beginPath();
  c.rect(0, 0, 540, 500);
  c.clip();
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.lineJoin = 'round';
  c.lineCap = 'round';
  const text = (s, x, y, px, weight, col, max = 530) => {
    c.fillStyle = col;
    c.font = weight + ' ' + px + 'px Inter, Arial, sans-serif';
    c.fillText(s, x, y, max);
  };
  if (!overlay) {
    if (!plates) {
      plates = build();
    }
    const draw = (name, x = 0, y = 0) => {
      const a = plates[name];
      c.drawImage(a, x - 20, y, 580, a.height / 2);
    };
    draw('sky');
    for (const [x, y, r] of [
      [72, 126, 6],
      [393, 28, 5],
      [347, 154, 3],
      [56, 20, 3],
      [501, 126, 5],
      [217, 187, 4],
      [114, 37, 5],
      [410, 110, 3],
    ]) {
      const v = 0.5 + 0.5 * sin(t * 0.99 + x);
      star(c, x, y, r * (0.58 + v * 0.63), '#ffecc8');
    }
    const drift = sin(t * 0.19);
    const f = 1 - book;
    draw('mountains', 2 * drift, 12 * f);
    draw('forest', 4 * drift, 18 * f);
    draw('near', 7 * drift, 23 * f);
    const alpha = c.globalAlpha;
    for (let i = 0; i < 32; i++) {
      const x = 55 + ((i * 233.7) % 429) + 7 * sin(0.76 * t + i);
      const y = 345 + ((i * 5.7) % 112) + 5 * cos(t * 0.62 + i);
      const v = 0.5 + 0.5 * cos(t * 0.77 + 2.2 * i);
      c.globalAlpha = alpha * (0.25 + 0.75 * v);
      dot(c, x, y, 0.76 + v * 0.78, '#ffd77c');
    }
    c.globalAlpha = alpha;
  }
  if (landscape) {
    c.restore();
    return;
  }
  // Dim the ridge behind the gate label so it reads on a small side-by-side preview.
  glow(c, 270, 220, 172, '#0b1139bc', 0.27);
  text('Night Walk', titleX, 69, 55, 550, parchment);
  box(c, 135, 118, 270, 54, 27, '#11183dcf', gold, 2);
  if (hot > 0) {
    c.save();
    c.globalAlpha *= hot;
    box(c, 135, 118, 270, 54, 27, gold);
    c.restore();
  }
  text('Show meeting point', 270, 144, 23, 600, hot > 0.5 ? '#111638' : gold);
  if (reveal > 0) {
    c.save();
    c.globalAlpha *= reveal;
    c.translate(0, 8 * (1 - reveal));
    if (west < 1) {
      c.save();
      c.globalAlpha *= 1 - west;
      text('East gate', 270, 215, 30, 650, parchment);
      c.restore();
    }
    if (west > 0) {
      c.save();
      c.globalAlpha *= west;
      glow(c, 238, 270, 244, '#091744a0', 0.29);
      c.save();
      c.setLineDash([6, 9]);
      c.lineDashOffset = -t * 4;
      stroke(c, route, gold, 4);
      c.restore();
      dot(c, 421, 260, 5, gold);
      c.translate(112, 302);
      const pulse = 0.5 + 0.5 * cos(3.2 * t);
      glow(c, 0, 0, 37 + pulse * 8, '#ffc34a6c', 0.4);
      c.translate(0, -4 * pulse - 24 * (1 - west));
      shape(c, pinPath, gold);
      dot(c, 0, -38, 8, '#1a2450');
      c.restore();
      c.save();
      c.globalAlpha *= west;
      text('West gate', 270, 215, 30, 650, gold);
      c.restore();
    }
    c.restore();
  }
  if (book > 0) {
    c.save();
    c.globalAlpha *= book;
    c.translate(0, 30 * (1 - book));
    c.fillStyle = vert(c, 312, 369, '#070d2a00', '#070d2aff');
    if (!overlay) {
      c.fillRect(0, 312, 540, 188);
    }
    text(count + ' of 12 spots left', 270, 375, 25, 550, parchment);
    if (confirmed < 1) {
      c.save();
      c.globalAlpha *= 1 - confirmed;
      box(c, 24, 411, 244, 58, 18, '#111836', '#7d89af');
      text(
        email || 'your@email.com',
        146,
        439,
        21,
        450,
        email ? parchment : '#a9b4d3',
        216
      );
      box(c, 279, 411, 237, 58, 18, gold);
      text('Reserve a spot', 397, 439, 23, 650, '#111638');
      c.restore();
    }
    if (confirmed > 0) {
      c.save();
      c.globalAlpha *= confirmed;
      c.translate(0, (1 - confirmed) * 10);
      box(c, 100, 411, 340, 58, 29, '#142d3e', '#66ddbc');
      stroke(c, 'M125 440L133 448L148 431', '#82f2ca', 3);
      text('Your spot is reserved', 290, 439, 23, 600, '#abffe1');
      c.restore();
    }
    c.restore();
  }
  c.restore();
}
