// The same action, seen through the active pane on narrow screens. All cuts use
// workspace cue times. Retiming a chapter also retimes its close-ups.
export function portrait(surface, frame, t) {
  const c = surface.getContext('2d');
  const scale = frame.width / 1200;
  c.save();
  c.scale(surface.width / 720, surface.height / 840);
  c.fillStyle = '#f8f9fb';
  c.fillRect(0, 0, 720, 840);
  function crop(x, y, w, h, left, top, width) {
    c.drawImage(
      frame,
      x * scale,
      y * scale,
      w * scale,
      h * scale,
      left,
      top,
      width,
      (h * width) / w
    );
  }
  function fit(x, width, top = 0, height = 720) {
    const w = Math.min(720, (840 * width) / height);
    crop(
      x,
      top,
      width,
      height,
      (720 - w) / 2,
      (840 - (height * w) / width) / 2,
      w
    );
  }
  function conversation() {
    // The title and release actions live at opposite edges of the workspace.
    crop(222, 0, 305, 65, 0, 28, 305);
    crop(917, 0, 283, 65, 437, 28, 283);
    crop(330, 68, 762, 652, 0, 103, 720);
  }
  function release() {
    crop(334, 20, 532, 680, 94, 0, 532);
    if ((t >= 77 && t < 86) || (t > 149.7 && t < 153.6)) {
      crop(882, 122, 312, 104, 144, 689, 432);
    }
  }
  function board() {
    // Close up the space between the columns. Keep the people and the
    // corresponding check or merge status on the same baseline.
    if (t >= 123.56 && t < 127.56) {
      return fit(363, 696);
    }
    crop(225, 0, 200, 70, 0, 35, 226);
    crop(903, 0, 297, 70, 387, 35, 333);
    if (t > 129.33 && t < 137.23) {
      crop(280, 70, 531, 83, 10, 117, 662);
    } else {
      crop(818, 75, 324, 74, 346, 119, 370);
    }
    crop(280, 155, 337, 302, 0, 225, 337);
    crop(630, 155, 126, 302, 337, 225, 126);
    crop(879, 155, 257, 302, 463, 225, 257);
    if (t < 142.29) {
      crop(280, 457, 337, 90, 0, 527, 337);
      crop(630, 457, 126, 90, 337, 527, 126);
    } else {
      crop(284, 465, 854, 182, 0, 554, 720);
    }
  }
  function project() {
    crop(222, 0, 197, 72, 0, 22, 245);
    crop(895, 0, 305, 72, 339, 22, 381);
    crop(288, 70, 842, 596, 0, 155, 720);
  }
  function shot() {
    if (
      (t >= 54.53 && t < 59.74) ||
      (t >= 70.16 && t < 75.31) ||
      (t >= 142.94 && t < 145.05) ||
      (t >= 174 && t < 183)
    ) {
      return fit(300, 600, 10, 700);
    }
    if (t < 7.1) {
      return fit(401, 620);
    }
    if (t < 13.93) {
      return fit(414, 594, 54, 660);
    }
    if (t < 22.93) {
      return conversation();
    }
    if (t < 30.76) {
      return fit(782, 418, 0, 546);
    }
    if (t < 33.14) {
      return fit(222, 560);
    }
    if (t < 37.13) {
      return fit(782, 418, 0, 608);
    }
    if (t < 43.8) {
      return fit(222, 560);
    }
    if (t < 50.14) {
      return fit(782, 418, 0, 615);
    }
    if (t < 53.6) {
      // Keep the real width controls readable above the whole desktop.
      // As the page reflows, crop away the empty space on either side.
      const ease = (v) => {
        const u = Math.max(0, Math.min(1, v));
        return u * u * u * (10 - 15 * u + 6 * u * u);
      };
      const expanded = ease((t - 50.14) / 0.54) - ease((t - 53.06) / 0.54);
      const phone = expanded * ease((t - 51.57) / 0.56);
      const pane = 418 + 560 * expanded;
      const frameWidth = 418 + 104 * expanded;
      const room = 840 / 615;
      const left = (720 - frameWidth * room) / 2;
      const x = 1200 - pane;
      crop(1200 - frameWidth, 0, frameWidth, 108, left, 0, frameWidth * room);
      const video = pane - 456 * phone;
      const h = (frameWidth * room * 612) / video;
      crop(
        x + (pane - video) / 2,
        108,
        video,
        612,
        left,
        108 * room + Math.max(0, (840 - 108 * room - h) / 2),
        frameWidth * room
      );
      return;
    }
    if (t < 59.74) {
      return fit(222, 560);
    }
    if (t < 65.29) {
      return fit(782, 418, 0, 586);
    }
    if (t < 66.96) {
      return fit(222, 560);
    }
    if (t < 68.99) {
      return fit(782, 418, 0, 545);
    }
    if (t < 70.16) {
      return fit(222, 560);
    }
    if (t < 76.73) {
      return conversation();
    }
    if (t < 86.88) {
      return release();
    }
    if (t < 91.45) {
      return fit(0, 612);
    }
    if (t < 94.06) {
      return fit(612, 588);
    }
    if (t < 107.32) {
      return conversation();
    }
    if (t < 112.42) {
      return fit(782, 418);
    }
    if (t < 115.97) {
      return fit(222, 560);
    }
    if (t < 116.73) {
      return fit(0, 782);
    }
    if (t < 119.72) {
      return fit(230, 642);
    }
    if (t < 121.92) {
      return project();
    }
    if (t < 137.31) {
      return board();
    }
    if (t < 138.9) {
      return fit(650, 550, 0, 642);
    }
    if (t < 141.52) {
      return fit(49, 550, 99, 492);
    }
    if (t < 142.95) {
      return fit(650, 550, 0, 642);
    }
    if (t < 145.68) {
      return board();
    }
    if (t < 153.85) {
      return release();
    }
    if (t < 156) {
      return fit(230, 642);
    }
    if (t < 165.85) {
      return fit(290, 620);
    }
    if (t >= 183 && t < 184.7) {
      return project();
    }
    if (t >= 184.7 && t < 190) {
      return fit(290, 620);
    }
    if (t >= 190) {
      return project();
    }
    if (t < 168.57) {
      return fit(0, 600, 0, 700);
    }
    if (t < 171.72) {
      c.fillStyle = '#080e27';
      c.fillRect(0, 0, 720, 840);
      return fit(597, 567, 110, 590);
    }
    // Hold the map, remaining capacity and the order on one screen.
    c.fillStyle = '#080e27';
    c.fillRect(0, 0, 720, 840);
    crop(0, 144, 600, 414, 0, 0, 720);
    const shade = c.createLinearGradient(0, 471, 0, 497);
    shade.addColorStop(0, '#080e2700');
    shade.addColorStop(1, '#080e27');
    c.fillStyle = shade;
    c.fillRect(0, 471, 720, 30);
    crop(621, 268, 521, 355, 111, 501, 498);
  }
  shot();
  c.restore();
}
