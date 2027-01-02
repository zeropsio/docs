import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Translate, { translate } from '@docusaurus/Translate';
import { PageMetadata } from '@docusaurus/theme-common';
import type { Props } from '@theme/NotFound/Content';
import Heading from '@theme/Heading';
import { Mark } from '@site/src/components/Look';

/**
 * A page that is not there, in the frame of the docs: what happened, then the ways on, on the page's columns.
 * The tab says so too. The title is set here, since an address inside the docs shows this part without the page around it.
 */
export default function NotFoundContent({ className }: Props): JSX.Element {
  return (
    <main className={clsx('z-page z-lost markdown theme-doc-markdown', className)}>
      <PageMetadata title={translate({ id: 'theme.NotFound.title', message: 'Page not found' })} />
      <p className="z-label">404</p>
      <Heading as="h1">
        <Translate id="theme.NotFound.title" description="The title of the 404 page">
          Page not found
        </Translate>
      </Heading>
      <p className="z-lost__lead">
        Nothing is at this address. Search the docs, or start from one of the four sections.
      </p>
      <nav className="z-links" aria-label="Sections of the docs">
        <ul>
          <li>
            <Link to="/mate/overview">
              <Mark name="mate" size={20} />
              Mate
            </Link>
          </li>
          <li>
            <Link to="/cloud/overview">
              <Mark name="cloud" size={20} />
              Cloud
            </Link>
          </li>
          <li>
            <Link to="/zbox/overview">
              <Mark name="box" size={20} />
              Box
            </Link>
          </li>
          <li>
            <Link to="/features/infrastructure">
              <svg className="z-logo" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
                <path d="M3.5 3.5h5.5V9H3.5zM11 3.5h5.5V9H11zM3.5 11H9v5.5H3.5zM11 11h5.5v5.5H11z" />
              </svg>
              Building blocks
            </Link>
          </li>
        </ul>
      </nav>
      <p className="z-deploy">
        <Link className="z-button" to="/">
          Go to the docs home
        </Link>
      </p>
    </main>
  );
}
