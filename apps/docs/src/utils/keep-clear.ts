import { clearBy } from './phone-menu-opens';

/**
 * A list on a phone fades out at an edge where more of it follows. The row that takes the keyboard must not stand
 * under such a shade: the list moves until the row is whole between them, its outline included. The room the list
 * keeps free at its edges is its scroll padding, so the styles say it once, for the browser and for this.
 * A row the pointer pressed stays where it is: the list does not move under a finger.
 */
export function keepClear(list: HTMLElement, row: Element): void {
  if (row.matches(':focus-visible')) bringClear(list, row);
}

/** How long the list follows a group that opens: a little longer than the group grows (.z-menu-fold in menu.css) */
const GROWS = 400;

/**
 * A group opened near the lower edge of such a list would show only its first page. The list follows the group while
 * it grows, until its last page is clear of the shade. A group higher than the window shows its name and its first
 * pages. A reader who moves the list meanwhile keeps it where they put it. Returns the way to stop.
 */
export function followOpening(list: HTMLElement, group: HTMLElement): () => void {
  const watch = new ResizeObserver(() => bringClear(list, group));
  const stop = () => {
    watch.disconnect();
    window.clearTimeout(timer);
    list.removeEventListener('touchmove', stop);
    list.removeEventListener('wheel', stop);
  };
  const timer = window.setTimeout(stop, GROWS);
  watch.observe(group);
  list.addEventListener('touchmove', stop, { passive: true });
  list.addEventListener('wheel', stop, { passive: true });
  return stop;
}

function bringClear(list: HTMLElement, row: Element): void {
  const styles = getComputedStyle(list);
  const start = list.getBoundingClientRect().top + list.clientTop;
  const box = row.getBoundingClientRect();
  const by = clearBy({
    top: box.top - start,
    bottom: box.bottom - start,
    view: list.clientHeight,
    above: parseFloat(styles.scrollPaddingTop) || 0,
    below: parseFloat(styles.scrollPaddingBottom) || 0,
  });
  if (by) list.scrollTop += by;
}
