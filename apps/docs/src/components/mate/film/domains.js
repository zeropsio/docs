// The card opens Production with the domain field focused. Keep the same host
// on screen while the records are added, HTTPS is issued and the link appears.
export function drawDomains({
  t,
  compact,
  c,
  A,
  e,
  fade,
  lin,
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
}) {
  if (t < 156) {
    fade(e(154.25, 154.47), () => {
      rect(489, 174, 42, 36, 9, rail);
      for (const x of [502, 510, 518]) {
        dot(x, 192, 2.2, ink);
      }
    });
    const k = e(154.56, 154.77);
    A(
      256,
      216 - 8 * (1 - k),
      1,
      () => {
        drop(0, 0, 275, 194);
        fade(e(155.52, 155.7), () => rect(7, 142, 261, 44, 8, '#e8eefb'));
        [
          'Rename project',
          'Roll back to v0.1.0',
          'Production history',
          'Put it on your domain',
        ].forEach((label, i) =>
          txt(
            label,
            22,
            32 + 44 * i,
            19,
            i === 3 ? ink : sub,
            i === 3 ? 632 : 512
          )
        );
      },
      k
    );
    hand(510, 192, 154.54, 206, -101, 0.45);
    hand(479, 382, 155.88, 31, -190, 0.34);
    return;
  }

  const host = domain.split('.')[0];
  const zone = domain.slice(host.length + 1);
  const added = e(158.19, 158.41);
  const open = e(159.08, 159.31);
  const found = e(162.6, 162.91);
  const live = e(164.27, 164.56);
  const height = 201 - 108 * added + 425 * open - 246 * found - 76 * live;
  const enter = e(156, 156.21);
  rect(222, 0, 978, 720, 0, paper);
  A(
    compact ? 310 : 421,
    12 * (1 - enter),
    1,
    () => {
      icon('folder', 11, 45, 22, sub);
      txt('Night Walk', 32, 45, 19, ink, 631);
      seg(155, 33, 155, 57, rule, 1.5);
      txt('Production', 176, 45, 19, sub, 541);
      A(294, 45, 1, () => icon('chev', 0, 0, 19, sub), 1, -Math.PI / 2);
      txt('Domains and addresses', 314, 45, 22, ink, 644);
      seg(0, 79, 580, 79, rule, 1.2);
      txt('Your domains', 0, 118, 24, ink, 661);
      fade(0.55 + added * 0.45, () => {
        ui(410, 98, 170, 40);
        mid('Add a domain…', 495, 118, 17.5, ink, 573);
      });
      ui(0, 157, 580, height, white, 15);
      fade(1 - e(158.08, 158.21), () => {
        const ready = t >= 157.41;
        txt('Your domain', 24, 193, 18, ink, 591);
        rect(23, 218, 534, 52, 10, white, '#cfdefc', 5);
        rect(23, 218, 534, 52, 10, white, blue, 1.5);
        if (t < 156.47) {
          txt('yourshop.com', 46, 244, 21, sub);
        }
        typed([domain], 39, 244, 156.41, 157.41, 21, 28, 542);
        rect(23, 292, 256, 45, 10, ready ? ink : '#90949c');
        mid(ready ? 'Add ' + domain : 'Add domain', 151, 314, 18, white, 598);
        txt('Cancel', 303, 314, 18, sub, 554);
        hand(249, 324, 158.04, 136, -76, 0.29);
      });

      fade(e(158.22, 158.44), () => {
        c.beginPath();
        c.rect(0, 157, 580, height - 7);
        c.clip();
        txt(domain, 23, 190, 21, ink, 628);
        A(
          546,
          202 - 12 * open,
          1,
          () => icon('chev', 0, 0, 21, sub),
          1,
          Math.PI * open
        );
        fade(1 - e(159.08, 159.19), () => {
          dot(30, 222, 5, '#be7715');
          txt('Waiting for your DNS', 45, 222, 17, sub, 537);
          hand(534, 206, 159.04, -234, 69, 0.29);
        });
        fade(open * (1 - e(164.27, 164.41)), () => journey(545 - 246 * found));
        fade(e(164.42, 164.59), () => {
          rect(23, 220, 536, 74, 10, t < 165.15 ? '#edf8f2' : '#e8eefb');
          txt(domain, 42, 242, 21, ink, 616);
          txt('web', 42, 271, 17, sub, 536);
          icon('open', 528, 254, 23, blue);
          txt('Remove…', 25, 323, 17, sub);
          hand(245, 249, 165.66, 144, 84, 0.41);
        });
      });
      // The existing Zerops address still opens the same service.
      A(0, 222 + height, 1, () => {
        txt('Zerops addresses', 0, 0, 22, ink, 632);
        txt('Anyone with the link can open it', 0, 31, 17, sub);
        ui(0, 62, 580, 108, white, 15);
        txt('web', 23, 92, 18, ink, 607);
        rect(509, 81, 44, 24, 12, green);
        dot(541, 93, 9, white);
        txt('web-4b2c.prg1.zerops.app', 43, 139, 18, sub);
        icon('open', 528, 139, 19, sub);
      });
    },
    0.6 + 0.4 * enter
  );

  function journey(https) {
    const busy = t >= 162.13 && t < 162.6;
    seg(35, 241, 35, https + 43, rule, 1.7);
    fade(1 - e(162.49, 162.64), () => {
      dot(35, 241, 13, '#ffefcf');
      dot(35, 241, 5, '#be7715');
      txt('Add these records to ' + zone + '’s DNS', 62, 241, 19.5, ink, 620);
      txt(
        'You do this where you bought ' + zone + ', in its DNS settings.',
        62,
        273,
        16,
        sub
      );
      rect(61, 295, 496, 124, 11, rail);
      ['Type', 'Name', 'Value'].forEach((label, i) =>
        txt(label, [76, 150, 339][i], 314, 16, sub, 560)
      );
      seg(75, 333, 543, 333, '#d4dae1', 1);
      ['192.0.2.42', '2001:db8::42'].forEach((ip, i) => {
        const y = 355 + 41 * i;
        const copy = 159.95 + 0.94 * i;
        const copied = t >= copy && t < copy + 2;
        txt(i ? 'AAAA' : 'A', 76, y, 18, ink, 608);
        txt(host, 150, y, 17, ink, 607);
        txt('.' + zone, 150 + c.measureText(host).width, y, 17, sub);
        txt(ip, 339, y, 18, ink, 542);
        icon(
          copied ? 'check' : 'copy',
          528,
          y,
          22,
          copied ? sea : sub,
          copied ? 2.8 : 2
        );
        hand(535, y + 5, copy, 0, i ? -41 : -142, 0.21);
      });
      const explain = pulse(159.44, 161.78, 0.18);
      fade(1 - Math.min(1, explain * 2), () => {
        txt(
          'Each name needs both its A and its AAAA record.',
          62,
          445,
          17,
          sub
        );
        A(70, 480, 1, () => icon('chev', 0, 0, 17, ink), 1, -Math.PI / 2);
        txt('Other ways', 88, 480, 17, ink, 566);
        txt(busy ? 'Looking them up…' : 'Not looked up yet.', 62, 510, 16, sub);
      });
      tip(
        62,
        436,
        495,
        [
          'Save both records at your DNS provider.',
          'Use the values shown in your own project.',
        ],
        explain,
        449
      );
    });
    fade(found, () => {
      check(35, 241, 13);
      txt('DNS records found', 62, 241, 19, sea, 584);
    });
    if (found) {
      spin(35, https, 10, blue);
    } else {
      dot(35, https, 10, white, rule);
    }
    txt(
      found
        ? 'Zerops is getting its HTTPS certificate'
        : 'Zerops adds free HTTPS',
      62,
      https,
      19,
      found ? ink : sub,
      found ? 612 : 512
    );
    dot(35, https + 43, 10, white, rule);
    txt('Domain goes live', 62, https + 43, 18, sub);
    ui(22, https + 70, 148, 41, busy ? rail : white);
    if (busy) {
      spin(41, https + 90, 7);
    }
    mid('Check now', busy ? 106 : 96, https + 90, 18, ink, 593);
    txt('Remove…', 196, https + 90, 17, sub);
    hand(130, https + 97, 162.13, 320, -126, 0.31);
    fade(pulse(162.87, 164.26, 0.22), () => {
      rect(304, 365, 256, 49, 11, '#18191df7');
      dot(331, 389, 13, null, white, 1.8);
      A(
        331,
        389,
        1,
        () => seg(0, 0, 0, -9, white, 1.9),
        1,
        lin(162.87, 164.26) * 7
      );
      seg(331, 389, 336, 392, white, 2);
      txt('A few minutes later…', 357, 389, 17.5, white, 555);
    });
  }
}
