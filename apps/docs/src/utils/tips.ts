import { placeTip } from './tip-place';

/**
 * The name of a control that shows only a sign: whatever carries data-tip.
 * The site has one such name, drawn by one element for all of them (.z-tip, see zerops.css).
 *
 * It stands above its control, centred on it and moved inward only as far as the part of the page the control
 * stands in demands (its footer, header, nav, aside or main), so it never lies on the column beside it. Only where
 * the top bars leave no room above, it stands under the control.
 * It shows while the pointer or the keyboard is on the control, and while the pointer is on the name itself: the
 * two touch, so the pointer goes from one to the other. Escape closes it and leaves the keyboard where it is; the
 * next time the pointer or the keyboard comes to the control it shows again.
 * A control says its name itself (its text or aria-label), so the drawn name is hidden from a screen reader.
 * Returns what ends the watching.
 */
export function watchTips(): () => void {
  const tip = document.createElement('div');
  tip.className = 'z-tip';
  tip.hidden = true;
  tip.setAttribute('aria-hidden', 'true');
  const name = tip.appendChild(document.createElement('span'));
  document.body.appendChild(tip);

  let anchor: Element | null = null;
  let closed: Element | null = null;
  let leaving = 0;
  let frame = 0;
  // A finger has no hover: it would leave the name standing after every press
  const hovers = window.matchMedia('(hover: hover)');
  const of = (target: EventTarget | null) => (target instanceof Element ? target.closest('[data-tip]') : null);

  const wanted = (control: Element) =>
    control.isConnected &&
    control !== closed &&
    Boolean(control.getAttribute('data-tip')) &&
    (control.matches(':focus-visible') ||
      (hovers.matches && (control.matches(':hover') || (control === anchor && tip.matches(':hover')))));

  const place = () => {
    if (!anchor) return;
    // The bars that stay at the top of the window: the name never stands under them
    const top = Math.max(0, ...['.navbar', '.z-picker'].map((bar) => document.querySelector(bar)?.getBoundingClientRect().bottom ?? 0));
    const part = (anchor.closest('footer, header, nav, aside, main') ?? document.documentElement).getBoundingClientRect();
    tip.dataset.side = 'above';
    const size = tip.getBoundingClientRect();
    const spot = placeTip({
      anchor: anchor.getBoundingClientRect(),
      tip: { width: size.width, height: size.height },
      within: { left: part.left, right: part.right },
      top,
    });
    tip.dataset.side = spot.side;
    // The name belongs to the page, not to the window: it moves with the page when that scrolls
    const page = (tip.offsetParent ?? document.documentElement).getBoundingClientRect();
    tip.style.transform = `translate(${spot.left - page.left}px, ${spot.top - page.top}px)`;
  };

  const close = () => {
    anchor = null;
    tip.hidden = true;
  };
  const open = (control: Element) => {
    anchor = control;
    name.textContent = control.getAttribute('data-tip');
    tip.hidden = false;
    place();
  };
  // The name goes when neither the pointer nor the keyboard holds it; a control the keyboard still stands on takes over
  const check = () => {
    if (anchor && wanted(anchor)) return;
    const held = of(document.activeElement);
    if (held && held !== anchor && wanted(held)) open(held);
    else close();
  };

  const over = (event: PointerEvent) => {
    if (event.pointerType === 'touch' || !hovers.matches) return;
    const control = of(event.target);
    if (!control) return;
    // Closed with Escape, it stays closed until the pointer comes to the control anew
    if (control === closed && !(event.relatedTarget instanceof Node && control.contains(event.relatedTarget))) closed = null;
    if (control !== closed) open(control);
  };
  // A moment's grace: the pointer is on its way from the control to the name, or back
  const out = () => {
    if (!anchor) return;
    window.clearTimeout(leaving);
    leaving = window.setTimeout(check, 100);
  };
  const focused = (event: FocusEvent) => {
    const control = of(event.target);
    if (!control || !control.matches(':focus-visible')) return;
    if (control === closed) closed = null;
    open(control);
  };
  const blurred = () => window.setTimeout(check, 0);
  const key = (event: KeyboardEvent) => {
    if (event.key !== 'Escape' || !anchor) return;
    closed = anchor;
    close();
  };
  // Whatever moves the control moves the name with it: the page scrolled, the window made narrower
  const moved = () => {
    if (!anchor || frame) return;
    frame = window.requestAnimationFrame(() => {
      frame = 0;
      if (anchor?.isConnected) place();
      else close();
    });
  };

  document.addEventListener('pointerover', over);
  document.addEventListener('pointerout', out);
  document.addEventListener('focusin', focused);
  document.addEventListener('focusout', blurred);
  document.addEventListener('keydown', key);
  document.addEventListener('scroll', moved, { capture: true, passive: true });
  window.addEventListener('resize', moved);
  return () => {
    document.removeEventListener('pointerover', over);
    document.removeEventListener('pointerout', out);
    document.removeEventListener('focusin', focused);
    document.removeEventListener('focusout', blurred);
    document.removeEventListener('keydown', key);
    document.removeEventListener('scroll', moved, { capture: true });
    window.removeEventListener('resize', moved);
    window.clearTimeout(leaving);
    window.cancelAnimationFrame(frame);
    tip.remove();
  };
}
