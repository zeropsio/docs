import React, { useEffect } from 'react';
import Head from '@docusaurus/Head';
import ChangeTour from '../../components/mate/ChangeTour';

/**
 * The Mate tour alone, for the Mate app to show in a frame. The app picks the
 * theme with `?docusaurus-theme=` and hears two messages: `ready`, because it
 * can't see whether the page in the frame is the tour, and `close`, because
 * keys pressed in a frame never reach the page around it. They hold nothing private, so any origin may
 * hear them.
 */
export default function Tour() {
  useEffect(() => {
    if (window.parent === window) {
      return;
    }
    const tell = (event: 'ready' | 'close') =>
      window.parent.postMessage({ mateTour: event }, '*');
    function onKey(event: KeyboardEvent) {
      if (
        event.key === 'Escape' &&
        !event.defaultPrevented &&
        !document.fullscreenElement
      ) {
        tell('close');
      }
    }
    document.addEventListener('keydown', onKey);
    tell('ready');
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <Head>
        <title>Mate tour</title>
        <meta name="robots" content="noindex" />
      </Head>
      <ChangeTour embedded />
    </>
  );
}
