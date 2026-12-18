// Makes a rep's printable one-pager files: three QR codes and three PDFs.
//
//   node scripts/reps/make-one-pager.mjs qr  <slug>
//   node scripts/reps/make-one-pager.mjs pdf <slug> <yyyy-mm-dd> [extra folder to copy the PDFs to]
//
// Order for a new rep:
//   1. qr: writes public/qr/<slug>-one-pager[-receptionist|-assistant].svg
//   2. add the onePagers list to the rep in src/data/reps.js (this also turns the routes on)
//   3. npm run build, then npx vite preview --port 4173
//   4. pdf: prints /<slug>/one-pager and its two versions to public/one-pagers and sales
//   5. npm run build again so the PDFs ship with the site
//
// The QR generator is fetched by npx at a pinned version; it is not a project dependency.
// Playwright is not a project dependency either. Uses the installed Edge (PW_CHANNEL=chrome for Chrome).

import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { REPS } from '../../src/data/reps.js';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const ORIGIN = process.env.QA_ORIGIN || 'http://localhost:4173';
const NAVY = '1B365D';

// key '' is the both-products sheet. utm_content tells the versions apart in HubSpot.
const VERSIONS = [
  { suffix: '', path: '', content: null },
  { suffix: '-receptionist', path: '/receptionist', content: 'receptionist' },
  { suffix: '-assistant', path: '/assistant', content: 'assistant' },
];

export const qrTarget = (slug, content) =>
  `https://sherpatech.ai/${slug}?utm_source=rep&utm_medium=print&utm_campaign=${slug}${content ? `&utm_content=${content}` : ''}`;

const [command, slug, date, extraDir] = process.argv.slice(2);
const rep = REPS[slug];
if (!['qr', 'pdf'].includes(command) || !rep || (command === 'pdf' && !/^\d{4}-\d{2}-\d{2}$/.test(date || ''))) {
  console.error('Usage: make-one-pager.mjs qr <slug>   or   make-one-pager.mjs pdf <slug> <yyyy-mm-dd> [extra folder]');
  console.error(`Known slugs: ${Object.keys(REPS).join(', ')}`);
  process.exit(1);
}

if (command === 'qr') {
  mkdirSync(join(ROOT, 'public', 'qr'), { recursive: true });
  for (const v of VERSIONS) {
    const target = qrTarget(slug, v.content);
    const tmp = join(tmpdir(), `qr-${slug}${v.suffix}.svg`);
    // Medium error correction, one module of quiet zone, navy on white: same as the first set.
    execFileSync('npx', ['--yes', 'qrcode@1.5.4', '-t', 'svg', '-e', 'M', '-q', '1', '-d', `${NAVY}ff`, '-o', `"${tmp}"`, `"${target}"`], { stdio: 'pipe', shell: true });
    const svg = readFileSync(tmp, 'utf8').replace(/^<\?xml[^>]*\?>\s*/, '').replace(/^<!DOCTYPE[^>]*>\s*/, '').replace('#ffffff', '#FFFFFF').trim();
    const out = join('public', 'qr', `${slug}-one-pager${v.suffix}.svg`);
    writeFileSync(join(ROOT, out), svg + '\n');
    console.log(`${out}  ->  ${target}`);
  }
}

if (command === 'pdf') {
  const { chromium } = await import('playwright');
  const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || 'msedge' });
  for (const dir of ['public/one-pagers', 'sales', 'screenshots']) mkdirSync(join(ROOT, dir), { recursive: true });
  for (const v of VERSIONS) {
    const page = await browser.newPage({ viewport: { width: 1100, height: 1300 } });
    const url = `${ORIGIN}/${slug}/one-pager${v.path}`;
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.waitForSelector('.sheet');
    // The QR image must be loaded and the right one, or the sheet is not worth printing.
    const qr = await page.evaluate(() => {
      const img = document.querySelector('.sheet img');
      return { src: img.getAttribute('src'), loaded: img.complete && img.naturalWidth > 0 };
    });
    if (!qr.loaded || qr.src !== `/qr/${slug}-one-pager${v.suffix}.svg`) throw new Error(`QR code did not load on ${url}: ${JSON.stringify(qr)}`);
    const name = `${date}-${slug}-one-pager${v.suffix}.pdf`;
    const main = join(ROOT, 'public', 'one-pagers', name);
    await page.pdf({ path: main, preferCSSPageSize: true, printBackground: true });
    copyFileSync(main, join(ROOT, 'sales', name));
    if (extraDir) copyFileSync(main, join(extraDir, name));
    await page.locator('.sheet').screenshot({ path: join(ROOT, 'screenshots', `${slug}-one-pager${v.suffix || '-both'}.png`) });
    console.log(`${name}  ${Math.round(statSync(main).size / 1024)} KB  from ${url}`);
    await page.close();
  }
  await browser.close();
  console.log(`Written to public/one-pagers and sales${extraDir ? ` and ${extraDir}` : ''}.`);
}
