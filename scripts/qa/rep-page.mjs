// Playwright QA for any rep page in src/data/reps.js. Run against a local preview:
//   npm run build, then npx vite preview --port 4173, then
//   node scripts/qa/rep-page.mjs julien
// Every HubSpot post is intercepted, so nothing reaches a live form. Screenshots go to screenshots/.
// Uses the installed Edge by default. Set PW_CHANNEL=chrome to use Chrome.

import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { REPS } from '../../src/data/reps.js';

const slug = process.argv[2];
const rep = REPS[slug];
if (!rep) {
  console.error(`Usage: node scripts/qa/rep-page.mjs <slug>. Known slugs: ${Object.keys(REPS).join(', ')}`);
  process.exit(1);
}

const ORIGIN = process.env.QA_ORIGIN || 'http://localhost:4173';
const PAGE_URL = `${ORIGIN}/${slug}?utm_source=rep&utm_medium=referral&utm_campaign=${slug}`;
const shot = (name) => fileURLToPath(new URL(`../../screenshots/${slug}-${name}.png`, import.meta.url));

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || 'msedge' });
const results = [];
const check = (name, ok, info = '') => results.push(`${ok ? 'PASS' : 'FAIL'}  ${name}${info ? '  (' + info + ')' : ''}`);

for (const [label, w, h] of [['390x844', 390, 844], ['1366x900', 1366, 900]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.goto(PAGE_URL, { waitUntil: 'networkidle' });
  await page.waitForSelector('#rep-form');
  const [sw, cw] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
  check(`${label} no horizontal scroll`, sw <= cw, `${sw}/${cw}`);
  const body = await page.textContent('body');
  check(`${label} hero headline`, (await page.textContent('h1')).includes('Every call answered. Every lead captured.'));
  check(`${label} rep pill and subhead`, body.split(`${rep.name} sent you here`).length - 1 >= 2);
  check(`${label} about card: name, location, bio`, body.includes(`Your contact, ${rep.location}`) && body.includes(rep.bio));
  check(`${label} footer names the rep`, body.includes(`${rep.name}, independent sales representative.`));
  check(`${label} no other rep named`, Object.values(REPS).every((r) => r.slug === slug || !body.includes(r.firstName)));
  check(`${label} tel link hero`, (await page.getAttribute('[data-cta="call"]', 'href')) === 'tel:+12029993475');
  check(`${label} tel link big number`, (await page.getAttribute('[data-cta="call-big"]', 'href')) === 'tel:+12029993475');
  check(`${label} booking link`, (await page.getAttribute('[data-cta="book"]', 'href')).includes('outlook.office.com/bookwithme'));
  check(`${label} noindex`, (await page.getAttribute('meta[name="robots"]', 'content')) === 'noindex, nofollow');
  check(`${label} prices`, ['$1,500', '$200', '100 minutes', '$500', '$50'].every((s) => body.includes(s)));
  check(`${label} minutes note`, body.includes('Call minutes beyond that are billed by the minute.'));
  check(`${label} faq count`, (await page.locator('details').count()) === 3);
  check(`${label} no banned words`, !/\u2014|Retell|Twilio|SMS|texting|per minute|\$0\.\d/i.test(body));
  const gutter = await page.evaluate(() => Math.round(document.querySelector('#rep-form').getBoundingClientRect().left));
  check(`${label} 16px gutter`, gutter >= 16, `${gutter}px`);
  check(`${label} pdf links match config`, (await page.locator('[data-cta="pdf"]').count()) === (rep.onePagers || []).length);
  await page.screenshot({ path: shot(label === '390x844' ? 'phone' : 'desktop'), fullPage: true });

  // Validation: an empty email blocks submit in the browser, and nothing is posted.
  let posted = false;
  page.on('request', (r) => {
    if (r.url().includes('hsforms.com')) posted = true;
  });
  await page.click('[data-cta="submit"]');
  const invalid = await page.evaluate(() => !document.querySelector('#rep-form').checkValidity());
  check(`${label} empty email blocked`, invalid && !posted);

  // Fallback: the post is aborted, the page offers the hosted form.
  await page.route(/hsforms\.com/, (route) => route.abort('failed'));
  await page.fill('input[name="email"]', 'qa@example.com');
  await page.click('[data-cta="submit"]');
  await page.waitForSelector('[role="alert"]', { timeout: 15000 });
  check(`${label} fallback shown`, (await page.textContent('[role="alert"]')).includes('That did not go through'));
  check(`${label} fallback links the hosted form`, (await page.getAttribute('[role="alert"] a', 'href')) === rep.hostedFormUrl);
  await page.locator('#lead').screenshot({ path: shot(`${label}-fallback`) });
  await page.close();
}

// Success state: intercept the post, check where it goes, what it carries and what the page says.
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
let payload = null;
let postedTo = '';
await page.route(/hsforms\.com/, (route) => {
  postedTo = route.request().url();
  payload = JSON.parse(route.request().postData());
  route.fulfill({ status: 200, contentType: 'application/json', body: '{"inlineMessage":"ok"}' });
});
await page.goto(PAGE_URL, { waitUntil: 'networkidle' });
await page.fill('input[name="firstname"]', 'QA');
await page.fill('input[name="email"]', 'qa@example.com');
await page.fill('input[name="company"]', 'ZZ Test Business');
await page.click('[data-cta="submit"]');
await page.waitForSelector('[role="status"]', { timeout: 15000 });
const msg = (await page.textContent('[role="status"]')).replace(/\s+/g, ' ');
check('success message', msg.includes(`Got it.Mark will reach out within one business day. ${rep.firstName} will check in too.`), msg.slice(0, 90));
const f = Object.fromEntries(payload.fields.map((x) => [x.name, x.value]));
check('post goes to this rep form', postedTo.endsWith(`/243001979/${rep.formId}`));
check('payload sales_rep', f.sales_rep === rep.salesRep, f.sales_rep);
check('payload rep_intro_date', /^\d{13}$/.test(f.rep_intro_date) && Number(f.rep_intro_date) % 86400000 === 0);
check('payload pageUri keeps utm', ['utm_source=rep', 'utm_medium=referral', `utm_campaign=${slug}`].every((s) => payload.context.pageUri.includes(s)));
check('payload pageName', typeof payload.context.pageName === 'string' && payload.context.pageName.length > 0);
await page.locator('#lead').screenshot({ path: shot('390x844-success') });
await page.close();

// One-pager route exists only for reps that have one.
const op = await browser.newPage();
await op.goto(`${ORIGIN}/${slug}/one-pager`, { waitUntil: 'networkidle' });
const opBody = await op.textContent('body');
check('one-pager routed only when configured', rep.onePagers ? opBody.includes(rep.name) : !opBody.includes('independent sales rep') && !opBody.includes('Independent sales rep'));
await browser.close();

console.log(results.join('\n'));
const passed = results.filter((r) => r.startsWith('PASS')).length;
console.log(`\n${slug}: ${passed}/${results.length} passed`);
process.exit(passed === results.length ? 0 : 1);
