import React from 'react';
import clsx from 'clsx';
import { flushSync } from 'react-dom';
import { prefersReducedMotion, useColorMode, useThemeConfig } from '@docusaurus/theme-common';
import type { Props } from '@theme/Navbar/ColorModeToggle';

/** The page fades from one theme to the other where the browser can do that. */
function fade(change: () => void) {
  const page = document as Document & { startViewTransition?: (update: () => void) => void };
  if (!page.startViewTransition || prefersReducedMotion()) {
    change();
    return;
  }
  page.startViewTransition(() => flushSync(change));
}

/** Shows the theme a press switches to: the moon on a light page, the sun on a dark one. */
export default function NavbarColorModeToggle({ className }: Props): JSX.Element | null {
  const disabled = useThemeConfig().colorMode.disableSwitch;
  const { colorMode, setColorMode } = useColorMode();

  if (disabled) {
    return null;
  }

  return (
    <button
      type="button"
      className={clsx('z-round', className)}
      aria-label="Switch between light and dark"
      title="Switch theme"
      onClick={() => fade(() => setColorMode(colorMode === 'dark' ? 'light' : 'dark'))}
    >
      <svg className="z-light" viewBox="0 0 20 20" aria-hidden="true">
        <path d="M16.8 12.3A7 7 0 0 1 7.7 3.2a7 7 0 1 0 9.1 9.1Z" />
      </svg>
      <svg className="z-dark" viewBox="0 0 20 20" aria-hidden="true">
        <circle cx="10" cy="10" r="3.2" />
        <path d="M10 2.4v1.4M10 16.2v1.4M17.6 10h-1.4M3.8 10H2.4M15.4 4.6l-1 1M5.6 14.4l-1 1M15.4 15.4l-1-1M5.6 5.6l-1-1" />
      </svg>
    </button>
  );
}
