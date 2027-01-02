/**
 * A table or a block of code too wide for the text scrolls sideways in its box. While a box scrolls, the keyboard
 * can stand on it and move it with the arrow keys, and it says what it is; a box that fits takes no stop, and the
 * box of a table that fits is marked data-fits. A box also says on which sides more follows (data-more holds
 * "start", "end", both or nothing), so the page can fade the content out on exactly those sides. A block of code
 * also says how high its scrollbar is where that takes room of its own (--z-scrollbar), so the block can take it
 * from the room under its last line and keep the same room above the code and below it.
 * A link the keyboard reaches inside a box that scrolls comes whole into view, clear of the fade on either edge.
 * Returns what ends the watching.
 */
const BOXES = '.markdown .table-scroll-wrapper, .markdown pre.prism-code';

// The fade on the edge of a box (32px) and the ring of the keyboard with its air
const CLEAR = 40;

/** Moves a box that scrolls so that what took the focus inside it stands clear of both fades. */
function reveal(event: Event): void {
  const box = event.currentTarget as HTMLElement;
  const target = event.target as Element;
  if (target === box || !scrolls(box) || !target.matches(':focus-visible')) return;
  const frame = box.getBoundingClientRect();
  const rect = target.getBoundingClientRect();
  let by = 0;
  // What is wider than the room between the fades starts at the first of them
  if (rect.width >= frame.width - 2 * CLEAR || rect.left < frame.left + CLEAR) by = rect.left - frame.left - CLEAR;
  else if (rect.right > frame.right - CLEAR) by = rect.right - frame.right + CLEAR;
  if (by) box.scrollLeft += by;
}

/**
 * Whether a box has more than it shows. A box that cuts nothing off (a table laid out as records lets the ring of
 * a link reach over its edge) has nothing to scroll to, however far that ring reaches.
 */
function scrolls(box: Element): boolean {
  return box.scrollWidth > box.clientWidth + 1 && getComputedStyle(box).overflowX !== 'visible';
}

/** On which sides of a box there is more to scroll to. */
function sides(box: Element): void {
  const more: string[] = [];
  if (scrolls(box)) {
    if (box.scrollLeft > 1) more.push('start');
    if (box.scrollLeft + box.clientWidth < box.scrollWidth - 1) more.push('end');
  }
  const value = more.join(' ');
  if (box.getAttribute('data-more') !== value) box.setAttribute('data-more', value);
}

export function watchScrollBoxes(): () => void {
  const mark = (box: Element) => {
    const moves = scrolls(box);
    if (moves) {
      box.setAttribute('tabindex', '0');
      box.setAttribute('role', 'region');
      box.setAttribute('aria-label', box.matches('pre') ? 'Code that scrolls sideways' : 'Table that scrolls sideways');
    } else {
      ['tabindex', 'role', 'aria-label'].forEach((name) => box.removeAttribute(name));
    }
    // A table that fits its box says so: the names of its columns can then stay in view while the page scrolls
    if (!box.matches('pre')) box.toggleAttribute('data-fits', !moves);
    else if (box instanceof HTMLElement) {
      const bar = `${box.offsetHeight - box.clientHeight}px`;
      if (bar === '0px') box.style.removeProperty('--z-scrollbar');
      else if (box.style.getPropertyValue('--z-scrollbar') !== bar) box.style.setProperty('--z-scrollbar', bar);
    }
    sides(box);
  };
  // A box changes when the window does, when a tab or a folded part shows it, and when the font arrives
  const watch = new ResizeObserver((entries) => {
    entries.forEach(({ target }) => mark(target.closest(BOXES) ?? target));
  });
  const followed = new Set<Element>();
  const moved = (event: Event) => sides(event.currentTarget as Element);
  const follow = (box: Element) => {
    watch.observe(box);
    if (box.firstElementChild) watch.observe(box.firstElementChild);
    if (followed.has(box)) return;
    followed.add(box);
    box.addEventListener('scroll', moved, { passive: true });
    box.addEventListener('focusin', reveal);
  };
  document.querySelectorAll(BOXES).forEach(follow);
  // A block of code is drawn again when its tab is chosen: the new one is followed as well
  const arrivals = new MutationObserver((changes) => {
    changes.forEach(({ addedNodes }) => {
      addedNodes.forEach((node) => {
        if (!(node instanceof Element)) return;
        if (node.matches(BOXES)) follow(node);
        node.querySelectorAll(BOXES).forEach(follow);
      });
    });
  });
  const text = document.querySelector('.markdown');
  if (text) arrivals.observe(text, { childList: true, subtree: true });
  return () => {
    watch.disconnect();
    arrivals.disconnect();
    followed.forEach((box) => {
      box.removeEventListener('scroll', moved);
      box.removeEventListener('focusin', reveal);
    });
    followed.clear();
  };
}
