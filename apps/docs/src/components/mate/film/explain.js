// The same page stays in view as its commits land. The build reads the
// branch and main. Only the merge moves the shared branch.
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
}) {
  const edge = '#dce0e5';
  const dim = '#75808c';
  const indigo = '#653cce';
  const gold = '#ffde8d';
  function paper(x, y, w, h, r = 17, depth = 1) {
    c.save();
    c.shadowColor = '#18283c1e';
    c.shadowOffsetY = depth * 13;
    c.shadowBlur = depth * 34;
    rect(x, y, w, h, r, white);
    c.restore();
    c.save();
    c.shadowColor = '#1c293316';
    c.shadowOffsetY = 3;
    c.shadowBlur = 7;
    rect(x, y, w, h, r, white, edge, 1);
    c.restore();
  }
  function status(x, y, col, full) {
    dot(x, y, 9, col);
    if (!full) {
      path('M' + x + ' ' + y + 'v-7a7 7 0 0 1 7 7z', white);
    }
  }
  function page(x, y, w, h, body) {
    paper(x - 7, y - 7, w + 14, h + 14, 21, 1.35);
    clip(x, y, w, h, 15, () => {
      rect(x, y, w, h, 0, '#080e27');
      A(x, y, w / 540, body);
    });
  }

  if (t < 140) {
    const merging = t >= 70;
    const commit = e(55.94, 56.48);
    const build = e(56.56, 58.02);
    const join = e(70.52, 71.81);
    const merged = e(71.64, 72.04);
    const ready = e(73.23, 73.64);
    const frame = e(merging ? 70.1 : 54.48, merging ? 70.63 : 55.16);
    const view = compact ? 520 : 482;
    // Private repository and history in the same order as the request.
    A(compact ? 344 : 83, compact ? 51 : 101, compact ? 1 : 1.04, () => {
      zerops(17, 19, 30);
      txt('Night Walk', 50, 18, 28, ink, 656);
      txt('/', 211, 18, 25, '#9aa1ab', 452);
      txt('web', 235, 18, 27, sub, 524);
      icon('lock', 17, 63, 18, sub);
      txt('Private Git repository', 50, 63, 20, sub, 497);
      const h = compact ? 335 : 427;
      const base = compact ? 117 : 132;
      const offset = compact ? 167 : 207;
      const first = offset + (compact ? 55 : 74);
      const last = first + (compact ? 55 : 67);
      const fork = e(54.65, 55.55);
      seg(17, base, 17, h, '#bfc7cf', 3);
      dot(17, base, 8, white, dim, 3);
      txt('main', 44, base, 23, ink, 632);
      // The working branch unfolds straight from main. A moving tip
      // follows the same curve as the ink during the merge.
      clip(
        17,
        base + 5,
        95,
        Math.max(1, (first - base) * fork + (last - first) * commit),
        0,
        () => {
          path(
            'M17 ' + (base + 9) + 'c0 33 54 14 54 59V' + last,
            null,
            indigo,
            3.3
          );
        }
      );
      const flap = e(54.86, 55.35);
      A(
        98 + (1 - flap) * 12,
        offset,
        1,
        () => {
          fen(16, 0, 35);
          txt('Fen’s branch', 45, 0, 24, ink, 629);
          txt('#1', 205, 0, 23, sub, 548);
        },
        flap
      );
      const reveal = e(55.25, 55.62);
      const delta = e(56.18, 56.56);
      const commitAt = (label, cy, phase, n) => {
        A(
          71,
          cy,
          1,
          () => {
            dot(0, 0, 8, white, indigo, 3.4);
            A(26 + (1 - phase) * 16, 0, 1, () => {
              paper(
                0,
                -(compact ? 22 : 25),
                compact ? 393 : 379,
                compact ? 44 : 50,
                11,
                0.22
              );
              const left = compact ? 15 : 13;
              seg(left, -1, left + 24, -1, sub, 1.8);
              dot(left + 12, -1, 5, white, sub, 2);
              txt('Commit ' + n, left + 34, 0, 18, sub, 527);
              seg(143, -12, 143, 12, edge, 1.4);
              txt(label, 162, 0, 21, ink, 570);
            });
          },
          phase
        );
      };
      commitAt('Create the page', first, reveal, 1);
      commitAt('Add reservations', last, delta, 2);
      if (merging) {
        const y = last + (h - last) * join;
        const x = 71 - 54 * join * join * (3 - 2 * join);
        clip(0, last + 8, 100, Math.max(0.01, y - last - 7), 0, () => {
          path(
            'M71 ' +
              last +
              'C71 ' +
              (last + (h - last) / 3) +
              ' 17 ' +
              (h - (h - last) / 3) +
              ' 17 ' +
              h,
            null,
            green,
            3.5
          );
        });
        if (join > 0 && join < 1) {
          dot(x, y, 5.5, green);
        }
        fade(1 - merged, () => dot(17, h, 8, white, dim, 3));
        fade(merged, () => {
          dot(17, h, 15, green);
          icon('check', 17, h, 18, white, 2.7);
          txt('Merged into main', 46, h, 24, ink, 638);
        });
        A(
          compact ? 268 : 0,
          h + (compact ? 0 : 56),
          1,
          () => {
            icon('reload', 17, 0, 20, sub);
            txt(
              compact ? 'GitHub sync optional' : 'Optional sync with GitHub',
              45,
              0,
              20,
              sub,
              505
            );
          },
          e(72.26, 72.77)
        );
      } else {
        dot(17, h, 8, white, dim, 3);
        txt('main', 45, h, 23, ink, 632);
        txt('Unchanged', 120, h, 21, sub, 494);
      }
    });
    const main = merged > 0.5;
    const loading = merging ? main && ready < 0.7 : build < 1;
    const px = compact ? 340 : 638;
    const py = compact ? 501 : 109;
    const height = compact ? 157 : 446;
    A(
      px + (1 - frame) * 45,
      py,
      1,
      () => {
        const header = compact ? -42 : 0;
        if (loading) {
          spin(10, header, 9, main ? sea : review);
        } else {
          status(10, header, main ? green : review, main);
        }
        txt(
          main ? 'Main preview' : loading ? 'Building Preview' : 'Preview #1',
          33,
          header,
          23,
          ink,
          629
        );
        txt(
          main ? 'Not live yet' : 'Built from main + #1',
          view,
          header,
          20,
          main ? sub : review,
          530,
          'right'
        );
        const top = compact ? 0 : 41;
        page(0, top, view, height, () => {
          if (compact) {
            A(0, -136, 1, () => night(c, t, { landscape: true, book: 1 }));
            rect(0, 0, 540, 170, 0, '#0a0e344d');
            mid('Night Walk', 139, 62, 38, '#fff9e6', 607);
            mid('East gate', 139, 108, 23, gold, 610);
            A(
              0,
              20 * (1 - commit),
              1,
              () => {
                rect(274, 53, 233, 58, 18, gold);
                mid('Reserve a spot', 391, 82, 24, ink, 634);
              },
              commit
            );
          } else {
            night(c, t, { book: commit, reveal: 1 });
          }
        });
        if (loading) {
          rect(
            9,
            top + height + 2,
            (view - 18) * (main ? ready : build),
            4,
            2,
            main ? sea : review
          );
        }
      },
      frame
    );
    return;
  }
  // Hold the live address still while the combined version opens alongside it.
  if (t < 174) {
    [false, true].forEach((updated) => {
      const show = e(updated ? 143.09 : 142.87, updated ? 143.64 : 143.31);
      const w = compact ? 458 : 476;
      const h = compact ? 193 : 441;
      const x = compact ? 371 : updated ? 652 : 72;
      const y = compact ? (updated ? 423 : 87) : 142;
      A(
        x,
        y + 24 * (1 - show),
        1,
        () => {
          if (updated) {
            icon('git', 10, -41, 25, green, 2);
          } else {
            icon('web', 11, -41, 24, sea);
          }
          txt(updated ? 'Main preview' : 'Production', 35, -41, 24, ink, 637);
          txt(
            updated ? 'Ready to release' : 'v0.1.0',
            w,
            -41,
            21,
            updated ? green : sub,
            546,
            'right'
          );
          const appear = e(143.37, 143.84);
          page(0, 0, w, h, () => {
            if (compact) {
              A(0, -136, 1, () => night(c, t, { landscape: true, book: 1 }));
              rect(0, 0, 540, 236, 0, '#080e2755');
              txt('Night Walk', 28, 56, 41, '#fff9e6', 624);
              txt(updated ? 'West gate' : 'East gate', 29, 108, 27, gold, 630);
              if (updated) {
                A(197, 110, 0.88, () =>
                  path(
                    'M0 10 Q-20 -13 0 -18 Q20 -13 0 10 M0 -5 a3 3 0 1 1 0.1 0',
                    gold
                  )
                );
              }
              rect(26, 151, 226, 52, 15, gold);
              mid('Reserve a spot', 139, 177, 23, ink, 602);
            } else {
              night(c, t, {
                west: updated ? appear : 0,
                book: 1,
                count: updated ? 12 : 11,
              });
            }
            if (updated) {
              A(
                0,
                8 * (1 - appear),
                1,
                () => {
                  const py = compact ? 58 : 324;
                  const px = compact ? 295 : 23;
                  rect(
                    px,
                    py,
                    compact ? 226 : 494,
                    compact ? 122 : 75,
                    13,
                    '#0a1030',
                    '#ffffff40',
                    1
                  );
                  for (let i = 0; i < 3; i++) {
                    photo(
                      i,
                      px + 12 + i * (compact ? 69 : 70),
                      py + (compact ? 13 : 7),
                      compact ? 63 : 61,
                      7
                    );
                  }
                  mid(
                    'Shop prints',
                    px + (compact ? 113 : 351),
                    py + (compact ? 96 : 37),
                    compact ? 22 : 26,
                    gold,
                    607
                  );
                },
                appear
              );
            }
          });
          if (!updated) {
            fen(16, h + 44, 32);
            txt('#1  Reservations', 44, h + 44, 21, ink, 565);
            return;
          }
          fade(appear, () => {
            fen(16, h + 44, 32);
            txt('#2  Print shop', 44, h + 44, 21, ink, 565);
            rook(265, h + 44, 32);
            txt('#3  West gate', 292, h + 44, 21, ink, 565);
          });
        },
        show
      );
    });
    return;
  }

  // One owner and one real-sized feature per Preview. Each little page
  // remains alive when the next appears. Their order matches the project.
  const entries = [
    ['Kit', 'Fen', 'More dates'],
    ['Dana', 'Rook', 'Waitlist'],
    ['Jo', 'Sol', 'Print bundles'],
  ];
  const demo = e(180.22, 180.89);
  entries.forEach(([owner, mate, title], i) => {
    const start = 174 + 1.49 * i;
    const show = e(start, start + 0.66);
    const tryIt = e(start + 1.21, start + 1.52);
    const w = compact ? 282 : 328;
    const h = compact ? 154 : 350;
    const x = compact ? 572 : 64 + 372 * i;
    const y = compact ? 91 + i * 200 - 37 * demo : 211 - 49 * demo;
    A(
      x,
      y + (1 - show) * 45,
      1,
      () => {
        const mx = compact ? -221 : 26;
        const my = compact ? 28 : -57;
        if (i === 2) {
          fen(mx, my, 49, 'flower', '#a9bf5a');
        } else {
          (i === 0 ? fen : rook)(mx, my, 49);
        }
        dot(mx + 18, my + 17, 14, '#e1e6eb', white, 2);
        mid(owner[0], mx + 18, my + 17, 14, ink, 643);
        txt(
          owner + ' & ' + mate,
          mx + 43,
          my - 10,
          22,
          ink,
          635,
          'left',
          compact ? 166 : 130
        );
        txt(
          title,
          mx + 43,
          my + 18,
          19.5,
          sub,
          503,
          'left',
          compact ? 171 : 130
        );
        const lx = compact ? -232 : w - 111;
        const ly = compact ? 110 : -48;
        if (show < 0.92) {
          spin(lx, ly, 8, review);
        } else {
          status(lx, ly, review, false);
        }
        txt('Preview #' + (i + 4), lx + 20, ly, 19.5, review, 565);

        paper(-6, -6, w + 12, h + 12, 21, 1);
        clip(0, 0, w, h, 15, () => {
          rect(0, 0, w, h, 0, '#080e27');
          A(0, compact ? -80 : 0, w / 540, () =>
            night(c, t, { landscape: true, book: 1 })
          );
          if (!compact) {
            mid('Night Walk', 142, 49, 34, '#fff9e6', 610);
          }
          if (i === 2) {
            const cy = compact ? 51 : 164;
            [0, 2, 4].forEach((id, j) => {
              const size = compact ? 77 : 122;
              const spread = (j - 1) * tryIt;
              A(
                w / 2 + spread * (size * 0.63),
                cy + Math.abs(spread) * 8,
                1,
                () => {
                  rect(
                    -size / 2 - 3,
                    -size / 2 - 3,
                    size + 6,
                    size + 6,
                    7,
                    white
                  );
                  photo(id, -size / 2, -size / 2, size, 5);
                },
                1,
                spread * 0.16
              );
            });
          } else {
            const cy = compact ? 46 : 180;
            rect(13, cy - 33, w - 26, 67, 13, '#080e27cc');
            if (i === 0) {
              ['Jul 5', 'Jul 12', 'Jul 19'].forEach((date, j) => {
                const cx = w / 2 + (j - 1) * (compact ? 78 : 90);
                const active = j === (tryIt > 0.5 ? 1 : 0);
                rect(cx - 36, cy - 22, 72, 44, 9, active ? white : '#ffffff1f');
                mid(date, cx, cy, 20, active ? ink : white, 590);
              });
            } else {
              mid('July 5 is full', w / 2, cy, 23, white, 605);
            }
          }
          const by = h - (compact ? 35 : 49);
          const label =
            i === 0
              ? 'Book July ' + (tryIt > 0.5 ? '12' : '5')
              : i === 1
                ? 'Join the waitlist'
                : '3 prints for €50';
          rect(24, by - 24, w - 48, 48, 15, gold);
          mid(label, w / 2, by, 21, ink, 624);
        });
      },
      show
    );
  });
  A(
    600,
    (compact ? 662 : 607) + 18 * (1 - demo),
    1,
    () => {
      const w = compact ? 512 : 574;
      rect(-w / 2, -31, w, 62, 18, ink);
      dot(-w / 2 + 34, 0, 18, '#e1e6eb');
      mid('J', -w / 2 + 34, 0, 18, ink, 625);
      txt(
        'Can we use one link for every demo?',
        -w / 2 + 67,
        0,
        compact ? 22 : 24,
        white,
        565
      );
    },
    demo
  );
}
