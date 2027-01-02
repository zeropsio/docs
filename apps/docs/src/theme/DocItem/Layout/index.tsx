import React, { useEffect } from 'react';
import clsx from 'clsx';
import Head from '@docusaurus/Head';
import { useLocation } from '@docusaurus/router';
import { useWindowSize } from '@docusaurus/theme-common';
import { useDoc } from '@docusaurus/theme-common/internal';
import DocItemPaginator from '@theme/DocItem/Paginator';
import DocVersionBanner from '@theme/DocVersionBanner';
import DocVersionBadge from '@theme/DocVersionBadge';
import DocItemTOCDesktop from '@theme/DocItem/TOC/Desktop';
import DocItemContent from '@theme/DocItem/Content';
import DocBreadcrumbs from '@theme/DocBreadcrumbs';
import Unlisted from '@theme/Unlisted';
import type { Props } from '@theme/DocItem/Layout';
import Footer from '@theme/Footer';
import { NavigationButtons } from "../../../components/NavigationButons";
import SectionPicker from '../../../components/SectionPicker';
import { CopyPageMenu } from '../../../components/CopyPageMenu';
import { showAddressed } from '../../../components/Fold';
import Lightbox from '../../../components/Lightbox';
import { watchScrollBoxes } from '../../../utils/scroll-boxes';


/**
 * Decide if the toc should be rendered, on mobile or desktop viewports
 */
function useDocTOC() {
  const { frontMatter, toc } = useDoc();
  const windowSize = useWindowSize();

  const hidden = frontMatter.hide_table_of_contents;
  const canRender = !hidden && toc.length > 0;

  const mobile = canRender ? <SectionPicker /> : undefined;

  const desktop =
    canRender && (windowSize === 'desktop' || windowSize === 'ssr') ? (
      <DocItemTOCDesktop />
    ) : undefined;

  return {
    hidden,
    mobile,
    desktop,
  };
}

export default function DocItemLayout({ children }: Props): JSX.Element {
  const docTOC = useDocTOC();
  const {
    metadata: { id, unlisted, previous, next },
  } = useDoc();
  const location = useLocation();
  const mdPath = `${location.pathname}.md`;

  // A page opened at a section shows that section, also when it is folded or the page was still loading
  useEffect(() => {
    showAddressed();
    // Pictures that load above the section push it down: look again, unless the reader has moved on
    const later = [400, 1500].map((after) => window.setTimeout(showAddressed, after));
    const stop = () => later.forEach((timer) => window.clearTimeout(timer));
    const moves = ['wheel', 'touchstart', 'keydown', 'mousedown'];
    moves.forEach((move) => window.addEventListener(move, stop, { once: true, passive: true }));
    // A link to the section the address already names changes nothing in the address: open it all the same
    const again = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.('a[href*="#"]') as HTMLAnchorElement | null;
      if (link && link.pathname === window.location.pathname && link.hash) window.setTimeout(showAddressed, 0);
    };
    document.addEventListener('click', again);
    return () => {
      stop();
      moves.forEach((move) => window.removeEventListener(move, stop));
      document.removeEventListener('click', again);
    };
  }, [location.pathname, location.hash]);

  // A table that scrolls sideways in its box can be moved by the keyboard
  useEffect(() => watchScrollBoxes(), [location.pathname]);

  return (
    <div className={clsx('z-doc', docTOC.desktop ? 'z-doc--toc' : 'z-doc--wide', id === 'homepage' && 'z-doc--home')}>
      <Head>
        <link rel="alternate" type="text/markdown" href={mdPath} title="Markdown Version" />
      </Head>
      <Lightbox />
      {/* Before the text, so that the keyboard reaches the contents of the page first */}
      {docTOC.desktop && (
        <div className="z-doc__toc toc-wrapper">{docTOC.desktop}</div>
      )}
      <div className={clsx('z-doc__body', id.startsWith('mate/') && id !== 'mate/overview' && 'mate-guide')}>
        <div>
          {unlisted && <Unlisted />}
          <DocVersionBanner />
          <div>
            <article>
              <DocBreadcrumbs />
              <DocVersionBadge />
              {docTOC.mobile}
              <DocItemContent>{children}</DocItemContent>
              {/* The end of the page: its tools, then the pages to turn to, in the order they are read */}
              <div className={clsx('z-end', previous && 'z-end--both')}>
                <div className="z-doc__tools"><CopyPageMenu /></div>
                <NavigationButtons
                  prevPage={
                    previous && {
                      href: previous.permalink,
                      title: previous.title,
                    }
                  }
                  nextPage={
                    next && {
                      href: next.permalink,
                      title: next.title,
                    }
                  }
                />
              </div>
            </article>
            <DocItemPaginator />
            <Footer />
          </div>
        </div>
      </div>
    </div>
  );
}
