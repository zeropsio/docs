/**
 * How a search result opens. The index is built from the published docs, so between a release and the next run of
 * the indexer it still lists addresses this build no longer has. The server redirects each of them, the router in
 * the browser does not: a result opens inside the page only where its path is a page of this build, and with a
 * full page load everywhere else.
 */

/** A path the way the build writes it: no slash at its end, except for the home page. */
function normalizePath(pathname) {
  const path = String(pathname || '/').split(/[?#]/)[0];
  return path.length > 1 ? path.replace(/\/+$/, '') || '/' : '/';
}

/** True where the address (a path, with or without an anchor) is one of the given pages of this build. */
function opensInPage(to, pages) {
  return pages.has(normalizePath(to));
}

module.exports = { normalizePath, opensInPage };
