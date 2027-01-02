import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from '@docusaurus/router';

// density: how many pixels of the file make one of the page. The dashboard pictures are taken at double size.
type Shown = { src: string; alt: string; caption?: string; density: number };

/** A picture in the text that enlarges: not an icon, not inside a link or a drawing, and not marked no-zoom-img. */
function plainPicture(target: Element): HTMLImageElement | null {
  const img = target.closest('img');
  if (!img || !img.closest('.markdown') || img.closest('a, button, .no-zoom-img, .z-diagram')) return null;
  return img;
}

/**
 * Enlarges a picture in place: an overlay in the theme of the page with the picture fitted to the screen and its caption.
 * Esc, a press outside the picture or the close button closes it, and the picture that opened it gets the focus back.
 * Where the picture's own size is larger than what fits, as on a phone, a button switches between the two;
 * at full size the picture is moved by dragging, by the wheel, by the arrow keys, and pinched on a phone.
 * One per page: it serves the dashboard pictures (Shot) and every other picture in the text.
 */
export default function Lightbox(): JSX.Element {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const view = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; left: number; top: number } | null>(null);
  const dragged = useRef(false);
  const [shown, setShown] = useState<Shown>();
  // The size of the file, known once it has loaded here: the picture pressed may not have loaded yet
  const [size, setSize] = useState<[number, number]>();
  // grows: the picture's own size is larger than what fits. full: it is shown at that size.
  const [grows, setGrows] = useState(false);
  const [full, setFull] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const show = (from: HTMLElement, img: HTMLImageElement, density: number) => {
      opener.current = from;
      setFull(false);
      setGrows(false);
      setSize(undefined);
      setShown({
        src: img.currentSrc || img.src,
        alt: img.alt,
        caption: img.closest('figure')?.querySelector('figcaption')?.innerHTML,
        density,
      });
    };
    const press = (event: MouseEvent | KeyboardEvent) => {
      const target = event.target as Element;
      if (dialog.current?.contains(target)) return;
      if (event instanceof KeyboardEvent && (target.tagName !== 'IMG' || (event.key !== 'Enter' && event.key !== ' '))) return;
      const button = target.closest<HTMLElement>('.z-shot__open');
      const img = button ? button.querySelector('img') : plainPicture(target);
      if (!img) return;
      event.preventDefault();
      show(button ?? img, img, button ? 2 : 1);
    };
    document.addEventListener('click', press);
    document.addEventListener('keydown', press);
    return () => {
      document.removeEventListener('click', press);
      document.removeEventListener('keydown', press);
    };
  }, []);

  // Other pictures in the text can be reached and pressed with the keyboard too
  useEffect(() => {
    const mark = window.setTimeout(() => {
      document.querySelectorAll<HTMLImageElement>('.markdown img').forEach((img) => {
        if (!plainPicture(img)) return;
        img.tabIndex = 0;
        img.setAttribute('role', 'button');
        img.setAttribute('aria-label', `Enlarge the picture: ${img.alt}`);
        img.classList.add('z-zoomable');
      });
    }, 0);
    return () => window.clearTimeout(mark);
  }, [pathname]);

  useEffect(() => {
    const element = dialog.current;
    if (!element || !shown || element.open) return;
    // The page behind stays where it is: it stops scrolling (see look.css), and the room its scrollbar took is kept
    const root = document.documentElement;
    root.style.setProperty('--z-lock', `${window.innerWidth - root.clientWidth}px`);
    root.classList.add('z-zoom-open');
    element.showModal();
  }, [shown]);

  // At full size the picture starts with its middle in view
  useEffect(() => {
    const element = view.current;
    if (!element) return;
    element.scrollLeft = full ? (element.scrollWidth - element.clientWidth) / 2 : 0;
    element.scrollTop = 0;
  }, [full]);

  const closed = () => {
    document.documentElement.classList.remove('z-zoom-open');
    document.documentElement.style.removeProperty('--z-lock');
    setShown(undefined);
    opener.current?.focus({ preventScroll: true });
  };

  return (
    <dialog
      className="z-zoom"
      ref={dialog}
      aria-label={shown ? `Enlarged picture: ${shown.alt}` : undefined}
      onClose={closed}
      onPointerDownCapture={() => { dragged.current = false; }}
      onClick={(event) => {
        // Anything but the picture, the words under it and the buttons is outside. The end of a drag is not a press.
        if (dragged.current) dragged.current = false;
        else if (!(event.target as Element).closest('img, figcaption, button, .z-zoom__hint')) dialog.current?.close();
      }}
    >
      <div className="z-zoom__bar">
        {grows && (
          <button type="button" className="z-zoom__size" aria-pressed={full} onClick={() => setFull(!full)}>
            {full ? 'Fit to screen' : 'Full size'}
          </button>
        )}
        <button type="button" className="z-zoom__close" aria-label="Close the picture" onClick={() => dialog.current?.close()}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" /></svg>
        </button>
      </div>
      {shown && (
        <figure>
          <div
            className={`z-zoom__view${full ? ' z-zoom__view--full' : ''}`}
            ref={view}
            // At full size this area scrolls: the keyboard can stand on it, and it says what it is
            tabIndex={full ? 0 : undefined}
            role={full ? 'group' : undefined}
            aria-label={full ? 'The picture at full size. The arrow keys move it.' : undefined}
            onPointerDown={(event) => {
              if (!full || event.pointerType !== 'mouse' || event.button !== 0) return;
              const element = event.currentTarget;
              drag.current = { x: event.clientX, y: event.clientY, left: element.scrollLeft, top: element.scrollTop };
              element.setPointerCapture(event.pointerId);
            }}
            onPointerMove={(event) => {
              const from = drag.current;
              if (!from) return;
              const x = event.clientX - from.x, y = event.clientY - from.y;
              if (Math.abs(x) + Math.abs(y) > 3) dragged.current = true;
              event.currentTarget.scrollLeft = from.left - x;
              event.currentTarget.scrollTop = from.top - y;
            }}
            onPointerUp={() => { drag.current = null; }}
            onPointerCancel={() => { drag.current = null; }}
          >
            <img
              src={shown.src}
              alt={shown.alt}
              width={size?.[0]}
              height={size?.[1]}
              draggable={false}
              style={full && size ? { width: size[0] / shown.density } : undefined}
              onLoad={(event) => {
                const { naturalWidth, naturalHeight, clientWidth } = event.currentTarget;
                setSize([naturalWidth, naturalHeight]);
                setGrows(naturalWidth / shown.density > clientWidth * 1.05);
              }}
            />
          </div>
          <figcaption dangerouslySetInnerHTML={{ __html: shown.caption || shown.alt }} />
          {full && <p className="z-zoom__hint">Drag or scroll to move around.</p>}
        </figure>
      )}
    </dialog>
  );
}
