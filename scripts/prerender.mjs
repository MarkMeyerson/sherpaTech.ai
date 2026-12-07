// Turns the single-page build in dist/ into one real HTML file per page.
//
// Runs last in `npm run build`, after `vite build` (browser bundle, dist/) and
// `vite build --ssr` (dist-ssr/entry-server.js). For every page in src/seo/siteMeta.js it writes
// dist/<path>/index.html with that page's own title, description, canonical URL, social tags
// and structured data. Pages marked prerender also get their full content, so crawlers and AI
// tools that never run JavaScript can read them. It also writes 404.html, sitemap.xml and
// llms.txt.
//
// If a page fails to render, the build keeps going: that page ships with its tags but without
// its content, which is how every page behaved before this script existed.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// React's production build: quieter and faster than its development build.
process.env.NODE_ENV = 'production';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const serverEntry = path.join(root, 'dist-ssr', 'entry-server.js');

const {
  render,
  SITE_URL,
  SITE_NAME,
  DEFAULT_DESCRIPTION,
  NOT_FOUND_META,
  getAllPages,
  getRouteMeta,
  canonicalUrl,
  renderHeadTags,
} = await import(pathToFileURL(serverEntry).href);

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const EMPTY_ROOT = '<div id="root"></div>';
const TITLE = /<title>[\s\S]*?<\/title>/;
if (!template.includes(EMPTY_ROOT) || !TITLE.test(template)) {
  throw new Error('prerender: dist/index.html is missing <div id="root"></div> or <title>');
}

// The static copy must not look like a live form to HubSpot's embed script. The script fills
// any hs-form-frame it finds; the app replaces the static copy moments later and the script
// then fills the real one, exactly as it did before prerendering.
const neutralizeEmbeds = (html) =>
  html
    .replaceAll('hs-form-frame', 'hs-form-frame-prerender')
    .replaceAll(' data-form-id=', ' data-prerender-form-id=')
    .replaceAll(' data-portal-id=', ' data-prerender-portal-id=');

// styled-components would adopt a style tag carrying its own marker. This one belongs to the
// static copy only, so it gets a different marker and main.jsx removes it after takeover.
const markStyles = (styles) =>
  styles.replace(/<style data-styled="true"[^>]*>/g, '<style data-prerender-styles>');

function buildPage(meta, body) {
  let html = template.replace(TITLE, () => renderHeadTags(meta));
  if (body) {
    html = html
      .replace('</head>', () => `  ${markStyles(body.styles)}\n  </head>`)
      .replace(EMPTY_ROOT, () => `<div id="root">${neutralizeEmbeds(body.html)}</div>`);
  }
  return html;
}

function write(relativeFile, contents) {
  const file = path.join(dist, relativeFile);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, contents);
}

async function renderBody(routePath) {
  try {
    return await render(routePath);
  } catch (error) {
    console.warn(`prerender: ${routePath} could not be rendered, shipping tags only. ${error?.stack || error}`);
    return null;
  }
}

const results = [];
for (const meta of getAllPages()) {
  const body = meta.prerender ? await renderBody(meta.path) : null;
  const file = meta.path === '/' ? 'index.html' : path.join(meta.path.slice(1), 'index.html');
  write(file, buildPage(meta, body));
  results.push({ path: meta.path, content: body ? 'full' : meta.prerender ? 'FAILED, tags only' : 'tags only' });
}

// The training app owns every address under /training-app; vercel.json sends them all here.
write(path.join('training-app', 'index.html'), buildPage(getRouteMeta('/training-app'), null));
results.push({ path: '/training-app/*', content: 'tags only' });

// Served with a 404 status for any address that is not a file in dist/.
write('404.html', buildPage(NOT_FOUND_META, await renderBody('/404')));
results.push({ path: '404.html', content: 'full' });

// ── sitemap.xml ──────────────────────────────────────────────────────────────

const today = new Date().toISOString().slice(0, 10);
const listed = getAllPages().filter((page) => page.sitemap && !page.noindex);
// Static pages in public/ that are not part of the app.
const extraUrls = [`${SITE_URL}/prep`];
const sitemapUrls = [...listed.map(canonicalUrl), ...extraUrls];
write(
  'sitemap.xml',
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemapUrls.map((url) => `  <url><loc>${url}</loc><lastmod>${today}</lastmod></url>`),
    '</urlset>',
    '',
  ].join('\n'),
);

// ── llms.txt ─────────────────────────────────────────────────────────────────

write(
  'llms.txt',
  [
    `# ${SITE_NAME}`,
    '',
    `> ${DEFAULT_DESCRIPTION}`,
    '',
    '## Pages',
    '',
    ...listed.map((page) => `- [${page.title}](${canonicalUrl(page)}): ${page.summary || page.description}`),
    '',
    '## Contact',
    '',
    `- [Contact form](${SITE_URL}/contact)`,
    '- Email: info@sherpatech.ai',
    '',
  ].join('\n'),
);

console.log('prerender: wrote');
for (const { path: routePath, content } of results) console.log(`  ${routePath.padEnd(32)} ${content}`);
console.log(`  sitemap.xml (${sitemapUrls.length} URLs), llms.txt`);
