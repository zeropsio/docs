import React from 'react';
import clsx from 'clsx';
import { translate } from '@docusaurus/Translate';
import { useBackToTopButton } from '@docusaurus/theme-common/internal';
import { toTop } from '../../utils/to-top';

/**
 * The way back to the top where it has room of its own: over the column of contents from 1200px, beside the page
 * block from 1560px. Elsewhere the bar of the page's contents (SectionPicker) and the foot lead up, see zerops.css.
 * The docs' square button, standing by the page block.
 */
export default function BackToTopButton(): JSX.Element {
  const { shown, scrollToTop } = useBackToTopButton({ threshold: 300 });

  return (
    <button
      type="button"
      aria-label={translate({
        id: 'theme.BackToTopButton.buttonAriaLabel',
        message: 'Scroll back to top',
        description: 'The ARIA label for the back to top button',
      })}
      className={clsx('z-square z-to-top', shown && 'z-to-top--shown')}
      // The button goes away at the top of the page: the keyboard goes on from the page's title
      onClick={() => toTop(scrollToTop)}
    >
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
