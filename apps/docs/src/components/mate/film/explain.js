// Editorial cutaways. They replace the entire workspace so a diagram never
// masquerades as a panel in Mate. The same branch colors carry across cuts.
export function explain({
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
  grad,
  icon,
  e,
  fade,
  check,
  fen,
  rook,
  night,
  photo,
  ink,
  sub,
  white,
  review,
  sea,
}) {
  const x = compact ? 335 : 82;
  const w = 1200 - 2 * x;
  const mint = '#188877';
  const lilac = '#7551d2';
  const gold = '#ffe295';
  const faint = '#c0cbcfd9';
  const small = compact ? 19 : 22;
  const team = t > 140;
  const merged = t >= 69.65;
  const growing = t >= 174;
  const title = growing
    ? 'One walk becomes a series'
    : team
      ? 'Two changes, one release'
      : merged
        ? 'Merge puts #1 on main'
        : 'A branch for change #1';
  rect(
    0,
    0,
    1200,
    720,
    0,
    grad(0, 0, 1200, 720, '#f8f6ff', '#f9fbfe', '#e8f6f2')
  );
  // A continuation of the Git lines, cropped at the canvas edge.
  for (let i = 0; i < 6; i++) {
    const d = i * 13 + Math.sin(t * 0.84) * 8;
    path(
      'M560 ' +
        (-14 - d) +
        ' C930 ' +
        (-24 - d) +
        ' 790 ' +
        (151 - d) +
        ' 1220 ' +
        (151 - d),
      null,
      '#7846cf15',
      2
    );
    path(
      'M-25 ' +
        (568 + d) +
        ' C250 ' +
        (568 + d) +
        ' 220 ' +
        (736 + d) +
        ' 552 ' +
        (743 + d),
      null,
      '#218b701a',
      2
    );
  }
  icon('git', x + 13, 59, 27, review, 2);
  txt('Behind the scenes', x + 39, 59, small, review, 620);
  txt('Night Walk', x + w, 59, small, sub, 525, 'right');
  txt(title, x, 122, compact ? 36 : 48, ink, 672, 'left', w);
  function line(words, y, alt = sub) {
    txt(words, x, y, small, alt, 493, 'left', w);
  }
  function node(px, y, col, k = 1) {
    dot(px, y, 22 * k, col + '1a');
    dot(px, y, 10 * k, white, col, 4);
  }
  // Real artwork from the app. A tiny projection of each new feature
  // makes the differences visible even when the addresses are hidden.
  function windowAt(px, y, width, h, kind) {
    c.save();
    c.shadowColor = '#20204424';
    c.shadowOffsetY = 9;
    c.shadowBlur = 22;
    rect(px, y, width, h, 16, '#151834');
    c.restore();
    clip(px, y, width, h, 16, () => {
      A(px, y, width / 540, () => night(c, t, { landscape: true, book: 1 }));
      rect(px, y, width, h, 0, grad(0, y, 0, y + h, '#0d174423', '#0b10377a'));
      const cx = px + width / 2;
      if (kind === 0 || kind === 1) {
        mid('Night Walk', cx, y + h * 0.32, width * 0.13, '#fffbe6', 655);
        if (kind === 1) {
          rect(
            cx - width * 0.34,
            y + h * 0.57,
            width * 0.68,
            h * 0.25,
            8,
            gold
          );
          mid('Reserve a spot', cx, y + h * 0.695, width * 0.079, ink, 630);
        } else {
          mid('East gate', cx, y + h * 0.67, width * 0.088, gold, 610);
        }
      } else if (kind === 2) {
        const size = Math.min((width - 28) / 3, h * 0.61);
        for (let i = 0; i < 3; i++) {
          photo(i, cx + (i - 1.5) * size + 5 * (i - 1), y + h * 0.1, size, 6);
        }
        mid('Photo prints', cx, y + h * 0.84, small - 2, white, 607);
      } else if (kind === 3) {
        const pos = px + width * 0.29;
        seg(pos, y + h * 0.35, pos, y + h * 0.56, gold, 4);
        dot(pos, y + h * 0.32, 12, gold);
        dot(pos, y + h * 0.32, 4, ink);
        c.setLineDash([6, 7]);
        c.lineDashOffset = -t * 12;
        path(
          'M' + pos + ' ' + (y + h * 0.56) + 'q35 -25 60 -14t60 -10',
          null,
          gold,
          3
        );
        c.setLineDash([]);
        mid('West gate', cx, y + h * 0.79, small, white, 610);
      } else if (kind === 4) {
        mid('July', cx, y + h * 0.26, 19, white, 640);
        ['05', '12', '19'].forEach((date, i) => {
          const a = cx + (i - 1) * 50;
          rect(a - 20, y + h * 0.48, 40, 33, 7, i === 1 ? gold : '#ffffff35');
          mid(date, a, y + h * 0.48 + 17, 18, i === 1 ? ink : white, 622);
        });
      } else if (kind === 5) {
        mid('Sold out', cx, y + h * 0.28, 20, white, 601);
        rect(cx - 80, y + h * 0.48, 160, 34, 8, gold);
        mid('Join waitlist', cx, y + h * 0.48 + 17, 18, ink, 628);
      } else {
        photo(0, px + 12, y + 11, h - 22, 7);
        mid('Print set', px + width * 0.7, y + h * 0.32, 18, white, 600);
        mid('3 for €50', px + width * 0.7, y + h * 0.68, 19, gold, 630);
      }
    });
  }
  if (growing) {
    line('Three organizers test three changes in parallel.', 175);
    const entries = [
      ['Kit', 'Fen', 'More dates'],
      ['Dana', 'Rook', 'Waitlist'],
      ['Jo', 'Sol', 'Print bundles'],
    ];
    entries.forEach(([owner, mate, feature], i) => {
      const show = e(174.22 + i * 1.35, 175 + i * 1.35);
      const y = 269 + i * 128;
      const origin = x + (compact ? 113 : 199);
      const end = x + w - (compact ? 207 : 311);
      const col = [lilac, sea, '#3570c9'][i];
      fade(show, () => {
        if (i === 2) {
          fen(x + 26, y, 49, 'flower', '#a9bf5a');
        } else {
          (i ? rook : fen)(x + 26, y, 49);
        }
        txt(mate, x + 59, y - 12, small, ink, 641);
        txt(owner, x + 59, y + 14, small - 3, sub, 506);
        seg(origin + 6, y, end, y, col + '40', 3);
        const move = e(174.6 + 1.35 * i, 175.65 + 1.35 * i);
        seg(origin + 6, y, origin + 6 + (end - origin - 6) * move, y, col, 3);
        node(origin + 16, y, col);
        txt(
          '#' + (4 + i) + '  ' + feature,
          origin + 2,
          y - 35,
          small,
          ink,
          590,
          'left',
          end - origin - 4
        );
        fade(move, () =>
          txt('Preview #' + (4 + i), origin + 5, y + 32, small - 1, col, 595)
        );
        A(
          end + (1 - move) * 18,
          y - 53,
          1,
          () => windowAt(0, 0, x + w - end, 106, 4 + i),
          move
        );
      });
    });
    fade(e(179.1, 179.6), () => {
      line('Every change has its own Preview.', 619, ink);
      line('Now the team needs a demo that stays put.', 653);
    });
    return;
  }
  if (team) {
    line('The team can test the shop and map together on main.', 175);
    const gap = w / 3;
    const base = 436;
    [1, 2, 3].forEach((id, i) => {
      const v = e(142.87 + i * 0.24, 143.31 + i * 0.24);
      const at = x + gap * (i + 0.5);
      const size = compact ? 160 : 263;
      if (i) {
        seg(at - gap, base, at - gap + gap * v, base, mint, 4);
      }
      fade(v, () => {
        windowAt(
          at - size / 2,
          233 + (1 - v) * 10,
          size,
          compact ? 108 : 135,
          id
        );
        mid(
          ['#1  Bookings', '#2  Shop', '#3  Map'][i],
          at,
          compact ? 378 : 401,
          small,
          ink,
          587
        );
        node(at, base, mint);
      });
    });
    fade(e(143.31, 143.68), () => {
      seg(x + gap / 2, base + 12, x + gap / 2, 501, faint, 2);
      mid('Live', x + gap / 2, 530, small, sea, 650);
      mid('v0.1.0', x + gap / 2, 562, small - 2, sub, 514);
      path(
        'M' +
          (x + gap * 1.5) +
          ' 470 v16 q0 10 10 10 h' +
          (gap - 20) +
          'q10 0 10 -10v-16',
        null,
        lilac,
        3
      );
      mid('Merged on main', x + gap * 2, 530, small, review, 619);
      mid('Waiting for release', x + gap * 2, 562, small - 2, sub, 514);
    });
    line('Until you release, visitors can only book a walk.', 648, ink);
    return;
  }
  line(
    merged
      ? 'Your teammates can now build on this work.'
      : 'Your project includes a private Git repository.',
    175
  );
  const a = x + 36;
  const b = x + w * (compact ? 0.37 : 0.32);
  const d = x + w * (compact ? 0.68 : 0.568);
  const last = x + w - 32;
  const y = 449;
  const branch = 330;
  const join = e(70.29, 71.88);
  const build = e(56.48, 57.88);
  const fork = e(54.65, 56.72);
  const tip = last - (compact ? 0 : 34);
  seg(x, y, x + w, y, faint, 4);
  txt('main', x, y + 45, small, ink, 631);
  // The PR build consumes both heads. Only a merge moves main.
  clip(a - 6, 195, (d - a + 20) * fork, 280, 0, () => {
    path(
      'M' +
        a +
        ' ' +
        y +
        ' C' +
        (a + 65) +
        ' ' +
        y +
        ' ' +
        (a + 19) +
        ' ' +
        branch +
        ' ' +
        (a + 106) +
        ' ' +
        branch +
        ' H' +
        d,
      null,
      lilac,
      5
    );
  });
  node(a, y, '#657484');
  [
    [b, 'Page', 55.15],
    [d, 'Bookings', 56],
  ].forEach(([pos, label, at]) => {
    const v = e(at, at + 0.41);
    fade(v, () => {
      node(pos, branch, lilac, v);
      mid(label, pos, 286, small, ink, 641);
    });
  });
  fade(fork, () => {
    fen(x + 24, 268, 46);
    txt(compact ? '#1' : 'Fen  ·  #1', x + 55, 268, small, review, 621);
  });
  if (!merged) {
    const target = compact ? last - 24 : x + w - 267;
    clip(d + 6, 200, (target - d + 4) * build, 265, 0, () => {
      c.setLineDash([6, 9]);
      c.lineDashOffset = -t * 15;
      path(
        'M' +
          d +
          ' ' +
          branch +
          ' H' +
          target +
          'M' +
          d +
          ' ' +
          y +
          ' C' +
          (d + 63) +
          ' ' +
          y +
          ' ' +
          (target - 64) +
          ' ' +
          branch +
          ' ' +
          target +
          ' ' +
          branch,
        null,
        review,
        3.8
      );
      c.setLineDash([]);
    });
    fade(e(57.28, 57.66), () => {
      if (compact) {
        check(target, branch, 24);
        mid('Preview', target, branch + 48, small, sea, 632);
      } else {
        windowAt(target, 241, w + x - target, 170, 1);
        mid('Preview #1', target + (w + x - target) / 2, 491, small, sea, 628);
      }
    });
    line('Fen saved the page and the form as two commits.', 586, ink);
    fade(e(56.41, 56.9), () =>
      line('Accept builds a Preview. The main branch stays unchanged.', 631)
    );
  } else {
    clip(d + 5, branch - 21, (tip - d + 13) * join, 170, 0, () => {
      path(
        'M' +
          d +
          ' ' +
          branch +
          ' C' +
          (d + (tip - d) * 0.56) +
          ' ' +
          branch +
          ' ' +
          (tip - (tip - d) * 0.56) +
          ' ' +
          y +
          ' ' +
          tip +
          ' ' +
          y,
        null,
        mint,
        5
      );
    });
    fade(e(71.59, 71.97), () => {
      seg(a + 12, y, x + w, y, mint, 4);
      dot(tip, y, 19, mint);
      icon('check', tip, y, 23, white, 2.4);
      txt('Merged', x + w, 492, small, sea, 598, 'right');
    });
    line('The code is on main. You decide when to release.', 586, ink);
    fade(e(71.71, 72.23), () =>
      line('Connect GitHub to sync main with its default branch.', 631)
    );
  }
}
