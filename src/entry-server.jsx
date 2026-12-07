// Build-time entry. scripts/prerender.mjs loads the compiled version of this file and calls
// render() once per page to get that page's HTML. Nothing here runs in the browser.
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { ServerStyleSheet } from 'styled-components';
import { AppShell, preloadRoute } from './App.jsx';

export {
  SITE_URL,
  SITE_NAME,
  DEFAULT_DESCRIPTION,
  NOT_FOUND_META,
  getAllPages,
  getRouteMeta,
  canonicalUrl,
  renderHeadTags,
} from './seo/siteMeta.js';

export async function render(path) {
  await preloadRoute(path);
  const sheet = new ServerStyleSheet();
  try {
    const html = renderToString(
      sheet.collectStyles(
        <StaticRouter location={path}>
          <AppShell />
        </StaticRouter>,
      ),
    );
    return { html, styles: sheet.getStyleTags() };
  } finally {
    sheet.seal();
  }
}
