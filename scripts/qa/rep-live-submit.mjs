// One REAL test submission through a rep page to its live HubSpot form. Creates or updates a
// contact in HubSpot, so run it on purpose, with a test address:
//   node scripts/qa/rep-live-submit.mjs julien test+julien@sherpatech.ai
// Needs a local preview on port 4173 (or QA_ORIGIN). Never deletes anything.

import { chromium } from 'playwright';
import { REPS } from '../../src/data/reps.js';

const [slug, email] = process.argv.slice(2);
const rep = REPS[slug];
if (!rep || !email || !/^test\+/.test(email)) {
  console.error('Usage: node scripts/qa/rep-live-submit.mjs <slug> <test+something@sherpatech.ai>');
  process.exit(1);
}

const ORIGIN = process.env.QA_ORIGIN || 'http://localhost:4173';
const url = `${ORIGIN}/${slug}?utm_source=rep&utm_medium=referral&utm_campaign=${slug}`;

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || 'msedge' });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
let response = null;
page.on('response', (r) => {
  if (r.url().includes('hsforms.com/submissions')) response = r;
});
await page.goto(url, { waitUntil: 'networkidle' });
await page.fill('input[name="firstname"]', 'Test');
await page.fill('input[name="lastname"]', `Rep ${rep.firstName}`);
await page.fill('input[name="email"]', email);
await page.fill('input[name="company"]', 'ZZ Test Business');
await page.fill('textarea', `QA test submission through /${slug}. Safe to remove.`);
await page.click('[data-cta="submit"]');
await page.waitForSelector('[role="status"], [role="alert"]', { timeout: 20000 });
const ok = (await page.locator('[role="status"]').count()) === 1;
console.log(`page: ${url}`);
console.log(`posted to: ${response ? response.url() : 'no request seen'}`);
console.log(`HubSpot status: ${response ? response.status() : 'none'}`);
console.log(`page shows: ${ok ? 'success message' : 'fallback message'}`);
await browser.close();
process.exit(ok ? 0 : 1);
