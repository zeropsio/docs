/**
 * Goes to the top of the page and puts the keyboard on the page's title, so that the next Tab goes on from there
 * and not from wherever the document starts. The title takes the focus from here only: Tab never stops on it.
 * `glide` scrolls there in its own way; it is left out where less motion was asked for.
 */
export function toTop(glide?: () => void): void {
  if (glide && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) glide();
  else window.scrollTo({ top: 0 });
  const title = document.querySelector<HTMLElement>('article h1');
  if (!title) return;
  title.tabIndex = -1;
  title.focus({ preventScroll: true });
}
