import React from 'react';
import Link from '@docusaurus/Link';

/** The Zerops frame, the name and "docs", drawn as on zerops.io. */
export default function NavbarLogo(): JSX.Element {
  return (
    <Link to="/" className="z-brand" aria-label="Zerops docs, home">
      <svg viewBox="0 0 43.2 51.4" width="22" height="26" fill="currentColor" fillRule="evenodd" aria-hidden="true">
        <path d="M0.46,11 A4,4 0 0 1 3,7.27 L20.19,0.7 A4,4 0 0 1 23,0.7 L40.2,7.27 A4,4 0 0 1 42.74,11 V40.41 A4,4 0 0 1 40.2,44.1 L23,50.67 A4,4 0 0 1 20.19,50.67 L3,44.1 A4,4 0 0 1 0.46,40.41 Z M8.36,13.7 V37.74 L21.6,42.75 L34.84,37.69 V13.71 L21.6,8.62 Z" />
      </svg>
      <span>
        <b>zerops</b> docs
      </span>
    </Link>
  );
}
