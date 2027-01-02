import React from 'react';

/** The one download of the brand's files: the docs' button, with what it does in its name. */
export default function BrandAssets() {
  return (
    <p className="z-deploy">
      <a className="z-button" href="/brand/zerops-assets.zip" download>
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M2.5 13.5h11" />
        </svg>
        Download Zerops Assets
      </a>
    </p>
  );
}
