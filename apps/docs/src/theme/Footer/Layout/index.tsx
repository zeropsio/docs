import React from 'react';
import clsx from 'clsx';
import type { Props } from '@theme/Footer/Layout';
import { ThemeConfig } from '@medusajs/docs';
import { useThemeConfig } from '@docusaurus/theme-common';
import SocialLinks from '@site/src/components/Footer/SocialLinks';
import { toTop } from '@site/src/utils/to-top';

export default function FooterLayout({
  style,
  links,
  logo,
  copyright,
}: Props): JSX.Element {
  const { socialLinks } = useThemeConfig() as ThemeConfig;

  return (
    <footer className={clsx('footer', 'z-foot', style === 'dark' && 'footer--dark')}>
      {/* The way back up where no button floats beside the text, see zerops.css */}
      <div className="z-foot__up">
        <a
          className="z-foot__top"
          href="#"
          onClick={(event) => {
            event.preventDefault();
            toTop();
          }}
        >
          Back to top
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 13V3M4 7l4-4 4 4" /></svg>
        </a>
      </div>
      {(logo || copyright) && (
        <div className="z-foot__owner">
          {logo}
          {copyright}
        </div>
      )}
      <div className="z-foot__links">
        {socialLinks && <SocialLinks links={socialLinks} />}
        {links}
      </div>
    </footer>
  );
}
