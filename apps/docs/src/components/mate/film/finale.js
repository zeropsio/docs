import { night } from './night';
import icons from './icons.json';

// After the project closes, its three Mates take the walk they built.
// Use the same silhouettes, moon and mountain layers as the running site.
const walkers = [
  ['pentagon', '#ef8f78', 0.77, 1],
  ['squircle', '#86b7eb', 0.51, 0.85],
  ['flower', '#a9bf5a', 0.27, 0.78],
].map(([shape, color, x, scale]) => ({
  path: new Path2D(icons.shapes[shape].d),
  color,
  x,
  scale,
}));
const clamp = (x) => Math.min(1, Math.max(0, x));

function face(c, mate, size, i, age, stride, gaze) {
  const step = stride * (6 - i);
  const lift = Math.sin(step * Math.PI) ** 2;
  const squash = 0.05 * Math.cos(step * Math.PI * 2) * (1 - stride);
  const blink = Math.exp(-(((age - 1.65) / 0.065) ** 2));
  c.fillStyle = '#01051d99';
  c.beginPath();
  c.ellipse(0, 0, size * (0.42 - 0.1 * lift), size * 0.067, 0, 0, 2 * Math.PI);
  c.fill();
  c.translate(0, -size * (0.46 + 0.13 * lift));
  c.rotate(0.13 * Math.sin(step * Math.PI));
  c.scale(size / 100, size / 100);
  c.scale(1 + squash, 1 - squash);
  c.translate(-50, -50);
  c.fillStyle = mate.color;
  c.fill(mate.path);
  // Moonlight along the top edge.
  c.save();
  c.clip(mate.path);
  c.translate(0, 2);
  c.strokeStyle = '#ffffff52';
  c.lineWidth = 2.8;
  c.stroke(mate.path);
  c.restore();
  c.fillStyle = '#17130f';
  const h = 24 * (1 - 0.94 * blink);
  for (const eye of [29, 59]) {
    c.beginPath();
    c.roundRect(eye + 5, 47 + gaze * 6 - h / 2, 12, h, 6);
    c.fill();
  }
}

export function walkIntoGuides(canvas) {
  const c = canvas.getContext('2d', { alpha: false });
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const start = performance.now();
  let request;
  let gaze = 0;
  let target = 0;
  let previous = start;
  function paint(now) {
    const t = reduced ? 2.4 : Math.min(2.4, (now - start) / 1000);
    gaze = reduced
      ? 0
      : target + (gaze - target) * Math.exp((previous - now) / 70);
    previous = now;
    const w = canvas.width;
    const h = canvas.height;
    const wide = w > 1.25 * h;
    c.fillStyle = '#080d2c';
    c.fillRect(0, 0, w, h);
    // Keep the moon in view in the short phone crop.
    c.save();
    const scale = Math.max(w / 540, h / 500);
    c.translate(w - 540 * scale, wide ? -0.035 * h : 0);
    c.scale(scale, scale);
    night(c, t, { landscape: true, book: 1 });
    c.restore();

    const unit = Math.min(w * 0.235, h * 0.39);
    const span = Math.min(w, unit * 4.3);
    const left = (w - span) / 2;
    const ground = (x) =>
      h * 0.855 - unit * (0.45 * (x / w - 0.5) + 0.058 * Math.sin((8 * x) / w));
    c.beginPath();
    c.moveTo(0, h);
    for (let x = 0; x <= w + 3; x += 3) {
      c.lineTo(x, ground(x));
    }
    c.lineTo(w, h);
    const floor = c.createLinearGradient(0, h * 0.76, 0, h);
    floor.addColorStop(0, '#253777');
    floor.addColorStop(1, '#080d2c');
    c.fillStyle = floor;
    c.fill();

    walkers.forEach((mate, i) => {
      const age = t - i * 0.145;
      const travel = clamp((age - 0.08) / (1.36 - i * 0.19));
      const x =
        -unit + (unit + left + mate.x * span) * (1 - (1 - travel) ** 1.55);
      c.save();
      c.translate(x, ground(x));
      face(c, mate, mate.scale * unit, i, age, travel, wide ? 0.72 : gaze);
      c.restore();
    });
    if (t < 2.4 || (!reduced && Math.abs(gaze - target) > 0.01)) {
      request = requestAnimationFrame(paint);
    } else {
      request = undefined;
    }
  }

  function resize() {
    const factor = Math.min(window.devicePixelRatio, 2);
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * factor));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * factor));
    if (!request) {
      request = requestAnimationFrame(paint);
    }
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  return {
    look(value) {
      target = value;
      if (!request && !reduced) {
        request = requestAnimationFrame(paint);
      }
    },
    dispose() {
      observer.disconnect();
      cancelAnimationFrame(request);
    },
  };
}
