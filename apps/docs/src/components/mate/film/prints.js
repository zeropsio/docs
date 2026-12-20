// One local contact sheet keeps six photos together through drag, chat and checkout.
export function createPrintShop({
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
  hand,
  pointer,
  paintPointer,
}) {
  const ivory = '#fff9eb';
  const cream = '#ffdf8d';
  const dim = '#cad0e5';
  const navy = '#080e27';
  const titles = [
    'Base camp',
    'Dusk',
    'Moonrise',
    'Milky Way',
    'Alpenglow',
    'Trail lights',
  ];
  function photo(i, x, y, size, radius = 4) {
    const dx = prints.width / 3;
    const dy = prints.height / 2;
    clip(x, y, size, size, radius, () =>
      c.drawImage(
        prints,
        (i % 3) * dx + 5,
        Math.floor(i / 3) * dy + 5,
        dx - 10,
        dy - 10,
        x,
        y,
        size,
        size
      )
    );
  }
  function basket(x, y, count) {
    A(x, y, 1, () => {
      path(
        'M-10 -5H10L12 12H-12Z M-5 -3V-7A5 5 0 0 1 5 -7V-3',
        null,
        ivory,
        1.8
      );
      if (count) {
        dot(11, -8, 10, cream);
        mid('1', 11, -8, 13, navy, 654);
      }
    });
  }
  function tile(i, x, y, size, selected) {
    rect(x, y, size, size, 7, ivory);
    photo(i, x + 5, y + 5, size - 10, 3);
    if (selected) {
      rect(x - 3, y - 3, size + 6, size + 6, 10, null, cream, 2.4);
    }
  }
  function sideShop(time) {
    const selected = time >= 109.14;
    const added = time >= 110.1;
    const ordered = time >= 111.32;
    clip(0, 110, 418, 610, 0, () => {
      rect(
        0,
        110,
        418,
        610,
        0,
        grad(0, 110, 128, 720, '#222951', '#090e27', '#050a1f')
      );
      txt('Night Walk', 21, 149, 20, ivory, 620);
      basket(376, 148, added && !ordered);
      seg(20, 183, 398, 183, '#ffffff25', 1);
      txt('Photo prints', 21, 222, 31, ivory, 590);
      txt('€20 each  ·  Pay at the walk', 21, 262, 16, dim, 492);
      for (let i = 0; i < 6; i++) {
        const x = 21 + 128 * (i % 3);
        const y = 294 + 155 * Math.floor(i / 3);
        const v = e(107.29 + i * 0.11, 107.72 + i * 0.11);
        A(
          x,
          y + 14 * (1 - v),
          1,
          () => {
            tile(i, 0, 0, 119, i === 0 && selected);
            mid(
              titles[i],
              59,
              136,
              14.4,
              i === 0 && selected ? cream : ivory,
              528
            );
          },
          v
        );
      }
      rect(
        21,
        608,
        375,
        49,
        12,
        selected ? cream : '#ffffff12',
        selected ? cream : '#ffffff39'
      );
      mid(
        added
          ? 'Place order   ·   €20'
          : selected
            ? 'Add to cart   ·   €20'
            : 'Choose a print',
        208,
        633,
        17.4,
        selected ? navy : ivory,
        637
      );
      hand(88, 361, 109.1, 188, 36, 0.28);
      hand(234, 629, 110.06, -141, -173, 0.25);
      hand(227, 632, 111.28, 26, -18, 0.21);
      if (ordered) {
        const show = e(111.32, 111.58);
        A(
          0,
          182 + 13 * (1 - show),
          1,
          () => {
            rect(0, 0, 418, 542, 0, grad(0, 0, 0, 498, '#1c2347', navy));
            dot(208, 76, 23, cream);
            seg(197, 75, 205, 83, navy, 3);
            seg(205, 83, 219, 68, navy, 3);
            mid('Test order saved', 208, 138, 29, ivory, 630);
            mid('Order #NW-01', 208, 176, 17, dim, 480);
            rect(23, 225, 372, 179, 17, '#ffffff0d', '#ffffff35');
            tile(0, 43, 245, 78, true);
            txt('Base camp', 146, 268, 20, ivory, 562);
            txt('1 print', 146, 302, 17, dim, 470);
            txt('€20', 327, 268, 20, ivory, 607);
            seg(43, 343, 374, 343, '#ffffff30', 1);
            mid('Pay at pickup on the walk', 208, 373, 18, cream, 521);
          },
          show
        );
      }
    });
  }
  function storefront(time) {
    clip(0, 100, 1200, 620, 0, () => {
      rect(0, 100, 1200, 620, 0, navy);
      A(0, 100, 1200 / 540, () => night(c, time, { landscape: true, book: 1 }));
      rect(
        0,
        100,
        1200,
        620,
        0,
        grad(0, 100, 0, 720, '#070d2a24', '#070d2a34', '#070d2ae3')
      );
      A(309, 399, 1.04, () => {
        c.translate(-270, -250);
        const meeting = pointer(271, 146, 166.8, 130, 79, 0.37);
        night(c, time, {
          hot: meeting.over(135, 118, 270, 54) ? 1 : 0,
          west: 1,
          reveal: e(166.84, 167.4),
          book: 1,
          count: 11,
          overlay: true,
        });
        paintPointer(meeting);
      });
      const chosen = time >= 169.04;
      const cart = time >= 170.06;
      const placed = e(171.17, 171.72);
      const enter = e(166.98, 167.57);
      A(
        603 + 42 * (1 - enter),
        134,
        1,
        () => {
          rect(0, 0, 555, 540, 23, '#080e28ed', '#ffffff39', 1.3);
          A(
            0,
            -12 * placed,
            1,
            () => {
              txt('Photo prints', 32, 49, 32, ivory, 614);
              txt('€20 each  ·  Pay at the walk', 33, 84, 17.7, dim, 496);
              basket(499, 56, cart);
              for (let i = 0; i < 6; i++) {
                const v = e(167.24 + i * 0.09, 167.77 + i * 0.09);
                A(
                  31 + 170 * (i % 3),
                  119 + 175 * Math.floor(i / 3) + (1 - v) * 17,
                  1,
                  () => {
                    tile(i, 0, 0, 151, chosen && i === 0);
                    mid(
                      titles[i],
                      76,
                      165,
                      14.8,
                      chosen && i === 0 ? cream : ivory,
                      530
                    );
                  },
                  v
                );
              }
              rect(
                31,
                479,
                492,
                41,
                12,
                chosen ? cream : '#ffffff12',
                chosen ? cream : '#ffffff44'
              );
              mid(
                cart
                  ? 'Place order   ·   €20'
                  : chosen
                    ? 'Add to cart   ·   €20'
                    : 'Choose a print',
                277,
                499,
                17.3,
                chosen ? navy : ivory,
                650
              );
              hand(106, 195, 169, 201, 97, 0.27);
              hand(280, 500, 170.02, -140, -198, 0.28);
              hand(280, 500, 171.13, 33, -7, 0.22);
            },
            1 - placed
          );
          A(
            0,
            20 * (1 - placed),
            1,
            () => {
              dot(271, 87, 33, cream);
              seg(257, 86, 267, 97, navy, 4);
              seg(267, 97, 286, 77, navy, 4);
              mid('Order confirmed', 277, 170, 38, ivory, 653);
              rect(41, 222, 473, 181, 17, '#ffffff0d', '#ffffff35');
              tile(0, 67, 248, 129, false);
              txt('Base camp', 225, 274, 27, ivory, 609);
              txt('1 print', 225, 315, 20, dim, 492);
              txt('€20 due at pickup', 225, 355, 23, cream, 578);
              mid('Pick up your print at West gate', 277, 466, 23, ivory, 548);
            },
            placed
          );
        },
        enter
      );
    });
  }
  return { photo, sideShop, storefront };
}
