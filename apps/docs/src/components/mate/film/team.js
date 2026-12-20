// The same two change numbers travel from the project board into a release.
// This is Kit's view. Dana takes the task and accepts Rook's work on her side.
export function createTeam({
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
}) {
  const names = [
    '',
    'Night Walk reservations',
    'Photo print shop',
    'West gate map',
  ];
  const stages = ['Backlog', 'In progress', 'In review', 'Merged', 'Live'];
  const colors = [sub, blue, review, green, sea];
  function marker(stage, x, y) {
    const col = colors[stage];
    dot(x, y, 7, stage ? col : white, col, 1.5);
    if (stage === 1 || stage === 2) {
      c.beginPath();
      c.arc(x, y, 6, -Math.PI / 2, stage === 1 ? Math.PI / 2 : 0);
      c.lineTo(x, y);
      c.fillStyle = white;
      c.fill();
    }
  }
  function person(x, y, initial, r = 15) {
    dot(x, y, r, '#dbe1ec', white, 2);
    mid(initial, x, y, r, ink, 631);
  }
  function overview(t) {
    txt('Overview', 250, 45, 26, ink, 665);
    ui(1020, 24, 155, 40);
    icon('plus', 1042, 44, 19, sub);
    txt('New project', 1060, 44, 16, ink, 589);
    rect(249, 91, 47, 37, 8, '#e5e8ec');
    mid('All', 272, 109, 16, ink, 608);
    txt('Needs you', 315, 109, 16, sub, 558);
    txt('Mine', 436, 109, 16, sub, 558);
    const projects = [
      ['Night Walk', 'Fen', 'pentagon', '#ef8f78', 'Photo print shop'],
      ['Photo journal', 'Kai', 'gem', '#ab97e3', 'Add a date filter'],
      ['Reading list', 'Moss', 'flower', '#a9bf5a', 'Sort by author'],
    ];
    const hover = pulse(117.55, 119.12, 0.2);
    projects.forEach(([title, name, shape, tint, work], i) => {
      const start = 116.73 + i * 0.08;
      const k = e(start, start + 0.36);
      A(
        248 + 315 * i,
        156 + 17 * (1 - k),
        1,
        () => {
          ui(0, 0, 296, 344, white, 16, i || t < 117.55 ? rule : '#abb7c5');
          txt(title, 20, 36, 23, ink, 651);
          txt('···', 251, 36, 21, sub, 696);
          dot(26, 76, 5, i ? white : green, i ? sub : green, 1.4);
          txt(i ? 'Not live yet' : 'Production   v0.1.0', 41, 76, 16, sub, 529);
          seg(20, 105, 276, 105, rule, 1);
          if (i) {
            txt('In progress  ·  1', 20, 132, 16, sub, 586);
            fen(37, 177, 32, shape, tint);
            txt(work, 66, 169, 17, ink, 610);
            marker(1, 73, 197);
            txt('No Draft yet', 90, 197, 15, sub, 498);
          }
          const y = i ? 243 : 134;
          txt('Mates', 20, y, 16, sub, 615);
          txt('+ Add a Mate', 169, y, 15, blue, 599);
          fen(42, y + 55, 43, shape, tint);
          txt(name, 83, y + 43, 19, ink, 618);
          txt(i ? 'You' : 'You  ·  Kit', 83, y + 69, 16, sub);
          if (!i) {
            seg(20, 232, 276, 232, rule, 1);
            rect(10, 242, 276, 89, 10, hover > 0.5 ? rail : white);
            rook(42, 284, 43);
            person(61, 299, 'D', 12);
            txt('Rook', 83, 271, 19, ink, 618);
            txt('Dana', 83, 297, 16, sub);
          }
        },
        k
      );
    });
    const h = e(117.03, 117.72);
    drag(311 + 113 * (1 - h), 462 - 110 * (1 - h), pulse(117.03, 119.12, 0.2));
    tip(247, 504, 297, ['Rook is Dana’s Mate.'], hover, 61);
    hand(353, 194, 119.7, -42, 269, 0.3);
  }
  function heading(board) {
    ui(241, 15, 151, 38);
    icon('folder', 261, 34, 19, sub);
    txt('Night Walk', 280, 34, 16, ink, 609);
    ui(929, 15, 135, 38, board ? rail : white);
    icon('board', 949, 34, 18, sub);
    txt('Task Board', 966, 34, 15.7, ink, 582);
    ui(1075, 15, 109, 38);
    txt('Release', 1089, 34, 15.8, ink, 582);
    icon('chev', 1165, 34, 15, sub);
  }
  function project() {
    const k = e(119.72, 119.99);
    A(
      307,
      82 + 14 * (1 - k),
      1,
      () => {
        txt('Production and stage', 0, 13, 22, ink, 645);
        ui(0, 53, 804, 110, white, 14);
        icon('web', 34, 92, 22, sub);
        txt('Production', 60, 92, 20, ink, 625);
        dot(209, 92, 5, green);
        txt('v0.1.0', 223, 92, 17, sub, 535);
        txt('web-4b2c.prg1.zerops.app', 60, 130, 16, sub);
        icon('open', 299, 130, 16, sub);
        c.translate(0, -29);
        txt('Mates', 0, 227, 22, ink, 646);
        txt('+ Add a Mate', 678, 227, 17, blue, 589);
        [fen, rook].forEach((face, i) => {
          const x = 411 * i;
          ui(x, 262, 392, 132, white, 14);
          face(x + 52, 326, 59);
          if (i) {
            person(x + 74, 348, 'D', 14);
          }
          txt(i ? 'Rook' : 'Fen', x + 109, 310, 22, ink, 636);
          txt(i ? 'Dana' : 'You  ·  Kit', x + 109, 344, 18, sub);
          dot(x + 282, 325, 5, green);
          txt('Running', x + 296, 325, 16, sub);
        });
        c.translate(0, -27);
        txt('Code', 0, 445, 22, ink, 646);
        ui(0, 472, 804, 75, white, 14);
        icon('git', 36, 510, 24, sub);
        txt('web', 65, 510, 20, ink, 607);
        txt('Only in Mate', 779, 510, 17, sub, 530, 'right');
        tip(
          188,
          428,
          446,
          [
            'Each Mate has a separate Zerops project.',
            'You and Dana share one Git repository.',
          ],
          pulse(119.97, 121.77, 0.16),
          317
        );
      },
      k
    );
    hand(998, 34, 121.87, -133, 109, 0.22);
  }
  function newTask(t) {
    const k = pulse(123.53, 127.59, 0.23);
    fade(k, () => {
      rect(0, 0, 1200, 720, 0, '#e9edf0bc');
      A(381, 137 + 17 * (1 - k), 1, () => {
        drop(0, 0, 660, 342, 17);
        typed(['West gate map'], 25, 45, 123.85, 124.62, 23, 28, 637);
        if (t > 124.67) {
          typed(
            [
              'Move the meeting point to West gate.',
              'Show the route on a map.',
            ],
            25,
            97,
            124.67,
            126.63,
            18,
            29
          );
        } else {
          txt(
            'How should it be done, and how will we know it’s done?',
            25,
            97,
            17,
            sub
          );
        }
        seg(0, 276, 660, 276, rule, 1);
        icon('paperclip', 32, 308, 21, sub);
        txt('It waits in Backlog until someone takes it.', 53, 308, 15.2, sub);
        txt('Cancel', 433, 308, 16, ink, 568);
        rect(508, 288, 134, 40, 9, t < 124 ? rule : ink);
        mid('Put on board', 575, 308, 16, white, 581);
        hand(583, 311, 127.33, -95, -92, 0.25);
      });
    });
  }
  function board(t) {
    rect(849, 91, 130, 37, 9, '#ebeff3');
    mid('Task sources', 914, 109, 15.2, sub, 571);
    ui(990, 91, 132, 37);
    icon('plus', 1010, 109, 16, sub);
    txt('New task', 1028, 109, 16, ink, 581);
    const state3 =
      t < 127.35 ? -1 : t < 129.33 ? 0 : t < 131.68 ? 1 : t < 142.29 ? 2 : 3;
    const state2 = t < 134.3 ? 2 : 3;
    const rows = [-1, 4, state2, state3];
    // Move the existing rows as new groups appear, keeping the project bar fixed.
    const posted = e(127.35, 127.68);
    const both = e(131.68, 132.09);
    const one = e(134.3, 134.68);
    const done = e(142.29, 142.69);
    const y2 = 227 + posted * 137 - both * 80 + one * 80 - done * 80;
    const y1 = y2 + 137;
    const y3 = 227;
    function group(stage, y, n) {
      marker(stage, 319, y);
      txt(stages[stage], 358, y, 17, sub, 580);
      txt(String(n), 476, y, 16, sub, 482);
    }
    function row(id, y) {
      const map = id === 3;
      const backlog = map && state3 === 0;
      const phase = rows[id];
      const open = 137.24;
      if (map && t > open - 0.59 && t < open + 0.42) {
        rect(293, y - 25, 838, 50, 10, '#e9edf2');
      }
      if (backlog) {
        dot(318, y, 7, null, sub, 1.8);
      } else {
        rect(294, y - 16, 48, 32, 6, '#e9edf0');
        mid('#' + id, 318, y, 16.3, sub, 622);
      }
      txt(names[id], 358, y, 18, ink, 621);
      if (backlog) {
        ui(1046, y - 19, 73, 38);
        mid('Take', 1082, y, 16, ink, 563);
      } else {
        const px = 654;
        const face = map ? rook : fen;
        face(px, y, 29);
        txt(map ? 'Rook' : 'Fen', px + 25, y, 17, sub, 552);
        if (phase === 1) {
          spin(973, y, 8, blue);
          txt('Working', 990, y, 16, ink, 545);
        } else if (phase === 2) {
          if (map) {
            dot(970, y, 5, green);
            txt('Ready to merge', 984, y, 16, ink, 561);
          } else {
            spin(894, y, 8, review);
            txt('Checking · then it merges', 913, y, 16, ink, 558);
          }
        } else if (phase === 3) {
          check(904, y, 11);
          txt(
            map ? 'Merged by you' : 'Merged automatically',
            924,
            y,
            16,
            green,
            571
          );
        }
      }
      if (map) {
        hand(446, y, open, 102, 55, 0.24);
      }
    }
    if (state3 >= 0) {
      fade(e(0.53, 1, posted), () => {
        group(state3, 174, state3 === state2 ? 2 : 1);
        row(3, y3);
      });
    }
    if (state2 !== state3) {
      const entered = state3 < 0 ? 1 : state2 === 3 ? one : posted;
      fade(e(0.67, 1, entered), () => group(state2, y2 - 53, 1));
    }
    row(2, y2);
    group(4, y1 - 53, 1);
    row(1, y1);
    hand(1053, 107, 123.5, -170, 94, 0.22);
    // Keep ownership outside the row actions. The viewer stays with Kit.
    function note(lines, alpha) {
      A(
        288,
        79 + 5 * (1 - alpha),
        1,
        () => {
          rect(0, 0, 510, 64, 12, '#e9edf4');
          person(32, 32, 'D', 18);
          txt(lines[0], 68, 21, 17, ink, 619);
          txt(lines[1], 68, 44, 16, sub, 490);
        },
        alpha
      );
    }
    note(
      [
        'Dana picked up the map task with Rook.',
        'Checks are still running on your shop.',
      ],
      pulse(129.33, 131.71, 0.19)
    );
    note(
      [
        'Dana accepted the map for review.',
        'The shop will merge when its checks pass.',
      ],
      pulse(131.71, 134.31, 0.2)
    );
    note(
      [
        'The shop merged automatically.',
        'You can try Dana’s map before you merge it.',
      ],
      pulse(134.31, 137.23, 0.19)
    );
    fade(pulse(142.87, 145.5, 0.23), () => {
      rect(295, 482, 831, 136, 15, '#edf1f6');
      icon('git', 329, 524, 24, green);
      txt('main', 357, 524, 20, ink, 643);
      seg(464, 524, 1078, 524, '#97c3ac', 4);
      [
        [513, '#1  Bookings'],
        [737, '#2  Shop'],
        [940, '#3  Map'],
      ].forEach(([x, label]) => {
        dot(x, 524, 9, white, green, 4);
        rect(x + 19, 503, 149, 42, 6, '#edf1f6');
        txt(label, x + 23, 524, 18, ink, 583);
      });
      icon('web', 329, 577, 23, sub);
      txt(
        'Production still runs v0.1.0. Release the shop and map together.',
        357,
        577,
        19,
        ink,
        532
      );
    });
    hand(1110, 36, 145.47, -178, 122, 0.3);
    newTask(t);
  }

  function reviewMap(t) {
    const id = 3;
    const start = 137.28;
    const merge = 142.29;
    const open = pulse(start, merge + 0.71, 0.33);
    if (!open) {
      return;
    }
    const inspect = pulse(start + 1.45, merge - 0.7, 0.22);

    const merged = t >= merge;
    fade(inspect, () => rect(0, 0, 1200, 720, 0, '#eef1f4d6'));
    A(
      659 + 540 * (1 - open),
      14,
      1,
      () => {
        drop(0, 0, 527, 539, 17);
        rect(22, 23, 48, 31, 5, rail);
        mid('#' + id, 46, 39, 17, sub, 617);
        txt(names[id], 82, 39, 22, ink, 651);
        txt('···', 440, 39, 21, sub, 668);
        icon('close', 491, 39, 19, sub);
        person(36, 81, 'D');
        txt('Dana', 59, 81, 17, sub);
        rook(144, 81, 27);
        txt('Rook', 168, 81, 17, sub);
        [30, 177, 308, 423].forEach((x, i) => {
          const current = merged ? 2 : 1;
          if (i < current) {
            dot(x, 126, 7, sub);
          } else if (i === current) {
            marker(i + 1, x, 126);
          } else {
            dot(x, 126, 7, white, sub, 1.3);
          }
          txt(
            stages[i + 1],
            x + 16,
            126,
            15.5,
            i === current ? ink : sub,
            i === current ? 624 : 473
          );
        });
        seg(40, 183, 40, 287, rule, 1.4);
        check(40, 183, 15);
        txt('Accepted', 71, 183, 17, ink, 623);
        check(40, 235, 15);
        txt('Checked', 71, 235, 17, ink, 622);
        txt('Preview', 164, 235, 16.3, sub);
        if (!merged) {
          ui(247, 216, 119, 38);
          dot(263, 235, 4.7, green);
          txt('web', 277, 235, 16, ink, 599);
          icon('open', 346, 235, 16, sub);
          hand(293, 236, start + 1.42, -84, -38, 0.25);
        }
        if (merged) {
          check(40, 287, 15);
        } else {
          dot(40, 287, 14, white, rule);
        }
        txt(merged ? 'Merged' : 'Merge', 71, 287, 17, ink, 626);
        if (!merged) {
          rect(25, 318, 101, 41, 9, ink);
          mid('Merge', 75, 339, 17, white, 622);
          hand(78, 339, merge - 0.04, 115, -64, 0.27);
        } else {
          txt('On main', 71, 336, 16, sub);
        }
        seg(0, 386, 527, 386, rule, 1);
        icon('chev', 33, 421, 17, sub);
        txt('Description', 55, 421, 17, ink, 603);
        txt('Move the meeting point to West gate.', 55, 461, 17, ink);
        txt('Show the route on a map.', 55, 490, 17, ink);
      },
      open
    );
    // Open a Preview without losing the change number and merge decision.
    A(
      54,
      115 + 20 * (1 - inspect),
      1,
      () => {
        drop(0, 0, 540, 458, 16);
        dot(25, 26, 6, review);
        txt('Preview #' + id + '  ·  Rook  /  web', 44, 26, 18, ink, 597);
        icon('reload', 470, 26, 18, sub);
        icon('close', 510, 26, 18, sub);
        clip(0, 52, 540, 406, 13, () => {
          rect(0, 52, 540, 383, 0, '#0e1636');
          A(0, 52, 1, () =>
            night(c, t, {
              west: 1,
              book: 1,
              reveal: e(start + 2.39, start + 2.81),
            })
          );
          hand(267, 197, start + 2.35, 131, 75, 0.28);
        });
        hand(510, 26, merge - 0.94, -95, 142, 0.23);
      },
      inspect
    );
  }
  function show(t) {
    if (t < 119.72) {
      overview(t);
      return;
    }
    heading(t >= 121.91);
    if (t < 121.91) {
      project();
      return;
    }
    board(t);
    reviewMap(t);
  }
  return { show };
}
