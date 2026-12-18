# Voice AI Sales Rep Program: HubSpot reference

Status report and reference, started 2026-10-23. Covers everything created in HubSpot for the sales rep program (first rep: Omer Polanco, page sherpatech.ai/omer).

## Summary

Reps never get a HubSpot login. Credit is stamped on the contact by a hidden form field on the rep's page, or by the rep registering the lead on a hosted form. Commission lives on the deal.

| Rep | Page | Form | Commission |
|---|---|---|---|
| Omer Polanco | https://sherpatech.ai/omer | Rep Lead: Omer | $250 per paid AI Receptionist setup, $100 per paid Personal Assistant setup |
| Julien Fort | https://sherpatech.ai/julien | Rep Lead: Julien | Same deal as Omer. See the Julien section at the end. |

## How to rerun or add a rep

```
node scripts/hubspot/setup-rep-program.mjs --dry-run      # preview, no token needed
HUBSPOT_PRIVATE_APP_TOKEN=... node scripts/hubspot/setup-rep-program.mjs
```

The script is idempotent. To add a rep: add the name to the end of `REP_OPTIONS` and an entry to `REP_FORMS` in the script, rerun, then add the rep to `src/data/reps.js` with the form id and hosted link the script prints. No component changes. Check the page with `node scripts/qa/rep-page.mjs <slug>`.

## HubSpot reference (portal 243001979)

Status: **created 2026-10-23** by running the script locally in PowerShell. Property groups, six properties, both forms, and Omer's non-marketing flag all reported created. Hosted share links still to be copied from the form editor (steps below).

### Property group

| Object | Internal name | Label | Status |
|---|---|---|---|
| contacts | sales_rep_program | Sales Rep Program | created |
| deals | sales_rep_program | Sales Rep Program | created |

### Contact properties

| Internal name | Label | Type | Options / notes | Status |
|---|---|---|---|---|
| sales_rep | Sales Rep | Dropdown | Direct, Omer Polanco, Dr. Tom Campbell | created |
| rep_intro_date | Rep Intro Date | Date | Set by the rep page on submit, or by the rep on the registration form | created |

### Deal properties

| Internal name | Label | Type | Options / notes | Status |
|---|---|---|---|---|
| sales_rep | Sales Rep | Dropdown | Same options as contact | created |
| commission_amount | Commission Amount | Number | 250 or 100 | created |
| commission_status | Commission Status | Dropdown | Not owed, Owed, Paid | created |
| commission_paid_date | Commission Paid Date | Date | | created |

### Forms

Both are classic forms with no CAPTCHA and notifications to mark@sherpatech.ai, same pattern as "Voice AI next step (site)" (fdb57885-ec27-4f9e-a6c1-68ed0d3fecb4).

| Form | Fields | Form id | Hosted link | Status |
|---|---|---|---|---|
| Rep Lead: Omer | first name, last name, email (required), phone, business, what you would want handled, sales_rep (hidden, Omer Polanco), rep_intro_date (hidden, set by the page) | pending | pending | created |
| Rep Lead Registration | same fields, sales_rep as a visible required dropdown, rep_intro_date visible | pending | pending | created |

Share links come from the form's page in HubSpot: Actions, View, then copy the address of the tab that opens.

### Omer's own contact

| Item | Value |
|---|---|
| Contact | https://app.hubspot.com/contacts/243001979/record/0-1/565662794469 (djomerdmv@gmail.com) |
| sales_rep | left empty on purpose |
| Marketing status | still marketing. The script's API update returned success but HubSpot ignored it (hs_marketable_status is not writable this way). Set it by hand: open his record, Actions, Set as non-marketing. |

## Pipeline convention (no new stage)

- Closed Won = setup invoice paid. That is when Commission Status moves to Owed.
- Deal name: "Business name, AI Receptionist" or "Person name, Personal Assistant".
- Deal amount = setup fee only. Monthly goes in Monthly recurring revenue (hs_mrr).

## Code reference (repo MarkMeyerson/sherpaTech.ai)

| File | What it is |
|---|---|
| scripts/hubspot/setup-rep-program.mjs | Creates the property group, properties, both forms, and marks Omer non-marketing |
| src/data/reps.js | One entry per rep: name, slug, blurb, bio, photo, form id, hosted form link |
| src/components/RepPage.jsx | The rep page, rendered from a rep config |

## Where to copy the hosted share links

HubSpot does not return share links through the forms API. For each form:

1. In HubSpot go to Marketing, then Forms (left sidebar, or https://app.hubspot.com/forms/243001979).
2. Open the form ("Rep Lead: Omer" or "Rep Lead Registration").
3. Click Share in the top right of the editor, then the Share link tab.
4. Copy the link. It looks like https://40odiz.share-na2.hsforms.com/<code>, same shape as the /next hosted form.
5. Paste the "Rep Lead: Omer" link into `hostedFormUrl` in `src/data/reps.js` and both links into the forms table above.

## QA performed on /omer, 2026-10-23 (local preview, branch rep-program)

Playwright, Chromium, script in `scripts/qa/omer-page.mjs`. 35 checks, all pass.

| Check | 390x844 | 1366x900 |
|---|---|---|
| No horizontal scroll, 16px gutter at phone width | Pass | Pass |
| Headline, rep pill, prices, minutes note, proof line, three FAQs | Pass | Pass |
| Tap-to-call links (hero button and large number) point at tel:+12029993475 | Pass | Pass |
| Booking button opens Mark's 20-minute booking link | Pass | Pass |
| noindex, nofollow meta tag | Pass | Pass |
| No em dashes, vendor names, SMS, texting, or per-minute price in the rendered page | Pass | Pass |
| Empty email blocks submit, nothing posted | Pass | Pass |
| Failed post shows the fallback message | Pass | Pass |
| Success state copy ("Got it. Mark will reach out within one business day. Omer will check in too.") | Pass (mocked post) | |
| Submission payload: sales_rep = Omer Polanco, rep_intro_date = today at midnight UTC in ms, pageUri keeps utm_source, utm_medium, utm_campaign, pageName set | Pass | |
| /next, /october-7, /cos, /voice-ai still load | Pass | |

Real test submission, 2026-10-23, through the page to the live "Rep Lead: Omer" form:

| Item | Value |
|---|---|
| Contact | Test Rep, test+rep@sherpatech.ai, record id 575684944594 |
| Record | https://app.hubspot.com/contacts/243001979/record/0-1/575684944594 |
| sales_rep | Omer Polanco |
| rep_intro_date | 2026-10-23 |
| company | ZZ Test Business |
| Original source | Other campaigns, drill-down 1 "omer-test", drill-down 2 "rep / referral" (the utm values from the page URL) |

Not deleted. Mark removes it by hand.

## Open items for Mark

1. Delete test contact 575684944594 when done.
2. Set Omer's contact to non-marketing by hand (Actions, Set as non-marketing).
3. Send the "Rep Lead Registration" hosted link to Omer to bookmark on his phone.

## Julien

Second rep, added 2026-12-17. Same deal and same page as Omer. Built on branch `rep-julien`.

### What was added in HubSpot (portal 243001979)

Run on 2026-12-17 with `node scripts/hubspot/setup-rep-program.mjs`. A second run reported everything as existing and changed nothing.

| Item | Internal name or id | What happened |
|---|---|---|
| Contact property option | `sales_rep` = `Julien Fort` | Added to the end. Options are now Direct, Omer Polanco, Dr. Tom Campbell, Julien Fort. |
| Deal property option | `sales_rep` = `Julien Fort` | Added to the end. Same four options. |
| Form "Rep Lead: Julien" | `01b904a6-c9e8-4fbe-b8f1-52580281d396` | Created. Read back and compared field by field with "Rep Lead: Omer": identical apart from the rep name. |
| Form "Rep Lead Registration" | `926fd634-4874-423e-8761-e3ac4171fcf5` | Julien Fort added to the visible `sales_rep` dropdown. Nothing else on the form changed. |
| Form "Rep Lead: Omer" | `6e3ffc95-6c87-49d7-977e-1b4dba01c6af` | Not touched. |
| Omer's contact | 565662794469 | Not touched. That step now runs only with `--omer-contact`. |
| Julien as a contact | none | Not created. He is not in HubSpot as a contact. |

### Forms

| Form | Fields | Form id | Hosted link | Editor |
|---|---|---|---|---|
| Rep Lead: Julien | `firstname`, `lastname`, `email` (required), `phone`, `company`, `voice_ai__what_to_handle`, `sales_rep` (hidden, Julien Fort), `rep_intro_date` (hidden, set by the page) | 01b904a6-c9e8-4fbe-b8f1-52580281d396 | https://share-na2.hsforms.com/1AbkEpsnoT7648VJYAoHTlg40odiz | https://app.hubspot.com/forms/243001979/editor/01b904a6-c9e8-4fbe-b8f1-52580281d396/edit/form |
| Rep Lead Registration | same fields, `sales_rep` visible and required, `rep_intro_date` visible | 926fd634-4874-423e-8761-e3ac4171fcf5 | https://share-na2.hsforms.com/1km_WNEh0Qj6HYeOsQXH89Q40odiz | https://app.hubspot.com/forms/243001979/editor/926fd634-4874-423e-8761-e3ac4171fcf5/edit/form |

Settings on "Rep Lead: Julien": classic form, no CAPTCHA, notifications to mark@sherpatech.ai, thank-you message "Got it. Mark will reach out within one business day. Julien will check in too."

Hosted links no longer need copying from the editor. The script prints them. A link is `https://share-na2.hsforms.com/1`, then the form id's 16 bytes in URL-safe base64, then `40odiz`. The rule reproduces both of the older links exactly.

### The page

| Item | Value |
|---|---|
| Page | https://sherpatech.ai/julien |
| Link Julien shares | https://sherpatech.ai/julien?utm_source=rep&utm_medium=referral&utm_campaign=julien |
| Common misspelling | /julian redirects to /julien (`vercel.json`). The redirect runs on Vercel only, not in the local preview. |
| Config | `julien` entry in `src/data/reps.js` |
| Demo line | (202) 999-3475, shared with Omer |
| Photo | placeholder initials (JF) until he sends one |
| One-pager | /julien/one-pager, with /receptionist and /assistant versions. See "Julien's one-pager" below. |

Adding Julien needed no change to `RepPage.jsx`. Two small routing changes went with it: `src/App.jsx` and `src/seo/siteMeta.js` now create the one-pager routes only for a rep that has an `onePagers` list. Without that, /julien/one-pager would have shown Omer's QR code.

### QA on /julien, 2026-12-17 (local preview of the production build)

Playwright with Edge, `scripts/qa/rep-page.mjs julien`. 45 checks, all pass. The same script run for `omer` also passes 45 of 45. Every HubSpot post in this script is intercepted. The live submissions are in the next section.

| Check | 390x844 | 1366x900 |
|---|---|---|
| No horizontal scroll, 16px gutter at phone width | Pass | Pass |
| Pill and hero subhead read "Julien Fort sent you here" | Pass | Pass |
| About card: Julien Fort, "Your contact, Arlington", his bio | Pass | Pass |
| No other rep's name anywhere on the page | Pass | Pass |
| Tap-to-call links point at tel:+12029993475 | Pass | Pass |
| Booking button, prices, minutes note, three FAQs | Pass | Pass |
| noindex, nofollow meta tag | Pass | Pass |
| No em dashes, vendor names, SMS, texting, or per-minute price in the rendered page | Pass | Pass |
| Empty email blocks submit, nothing posted | Pass | Pass |
| Failed post shows the fallback with Julien's hosted form link | Pass | Pass |
| Success message "Got it. Mark will reach out within one business day. Julien will check in too." | Pass (mocked post) | |
| Post goes to form 01b904a6..., with sales_rep = Julien Fort, rep_intro_date = today at midnight UTC in ms, pageUri keeping all three utm values, pageName set | Pass | |
| /julien/one-pager is not routed | Pass | |

Screenshots: `screenshots/julien-phone.png`, `julien-desktop.png`, `julien-390x844-fallback.png`, `julien-1366x900-fallback.png`, `julien-390x844-success.png`.

Lint: `npm run lint` reports 45 problems on master before this work and the same 45 after it. None are in lines this work changed. Production build passes.

### Real test submissions, 2026-12-17 (evening, US Eastern)

Made with `scripts/qa/rep-live-submit.mjs`, through the local preview of each page to its live form. Both posts returned 200 and both pages showed the success message. Values below were read back from HubSpot through the API.

| Item | /julien | /omer |
|---|---|---|
| Email | test+julien@sherpatech.ai | test+rep@sherpatech.ai |
| Record id | 626569437938 | 626403450604 |
| Record | https://app.hubspot.com/contacts/243001979/record/0-1/626569437938 | https://app.hubspot.com/contacts/243001979/record/0-1/626403450604 |
| Name | Test Rep Julien | Test Rep Omer |
| company | ZZ Test Business | ZZ Test Business |
| sales_rep | Julien Fort (set by the form) | Omer Polanco (set by the form) |
| rep_intro_date | 2026-12-18 | 2026-12-18 |
| Form credited | Rep Lead: Julien | Rep Lead: Omer |
| Original source | Other campaigns, drill-down 1 "julien", drill-down 2 "rep / referral" | Other campaigns, drill-down 1 "omer", drill-down 2 "rep / referral" |

Neither was deleted. Mark removes them by hand.

Two things to know:

- The October test contact (575684944594) was no longer in HubSpot, so the /omer test created a new contact, 626403450604.
- rep_intro_date reads 2026-12-18 although the submissions were made on the evening of 2026-12-17 Eastern. The page stamps the UTC date, so a lead submitted after 7 PM Eastern (8 PM in summer) gets the next day's date. This is how the page has worked since October. It was left alone because changing it changes Omer's page too.

### Copy scan, 2026-12-17

Patterns: em dash, the two vendor names, SMS, texting or "text us / me / you" or "text message", and any per-minute price (per minute, /min, a dollar amount under one dollar).

| Where | Result |
|---|---|
| Built bundle for the rep pages (`RepPage` chunk, main `index` chunk, `dist/julien`, `dist/omer` and its one-pagers) | Zero hits on every pattern |
| Rep source files (`reps.js`, `RepPage.jsx`, `DemoCallPreview.jsx`, the setup script, `vercel.json`) | Zero hits in copy. The only match is the house-rules comment at the top of `RepPage.jsx`, which names the per-minute rule. |
| QA script and this document | Match only where they name the rules being checked |

The bare word "text" was not scanned on its own, because it matches CSS and code throughout (`text-align`, `textContent`). The scan looked for the texting meanings instead.

Outside the rep pages, and not changed by this work: em dashes exist in `ClaudeCohort.jsx`, `OurWhyStatement.jsx`, `TrainingPlan.jsx`, `WhoIsThisFor.jsx`, `STAIAnnouncementModal.tsx` and `sherpaskill/SignatureOutcomes.tsx`, and one vendor name appears in `public/prep.html`.

### Routes, 2026-12-17

| Route | Local preview of this branch | Live site before this ships (www.sherpatech.ai) |
|---|---|---|
| /omer | 200 | 200 |
| /omer/one-pager | 200 | not checked |
| /next | 200 | 200 |
| /october-7 | 200 | 200 |
| /cos | 200 | 200 |
| /voice-ai | 200 | 200 |
| /rep | Vercel redirect, not served locally | 307 to the registration form |
| /julien | 200 | 404, as expected until this ships |
| /julian | Vercel redirect, not served locally | 404, as expected until this ships |

sherpatech.ai without www answers every path with a 308 to www.sherpatech.ai and keeps the query string, so shared links and QR codes on the short host still carry their utm values.

### Live site, 2026-12-17

Pushed to master as `cb06151`. Vercel served it within a minute.

| Check on www.sherpatech.ai | Result |
|---|---|
| /julien | 200 |
| /julian | 307 to /julien |
| /julian with the three utm values | 307 to /julien with all three kept |
| sherpatech.ai/julien (no www) | 308 to www, query string kept |
| /omer, /omer/one-pager, /next, /october-7, /cos, /voice-ai | 200 |
| /rep | 307 to the registration form, unchanged |
| /julien/one-pager | 404, as intended until his one-pager exists |
| `scripts/qa/rep-page.mjs julien` against the live site (posts intercepted) | 45 of 45 pass |
| `scripts/qa/rep-page.mjs omer` against the live site (posts intercepted) | 45 of 45 pass |

To run the checks against production: set `QA_ORIGIN=https://www.sherpatech.ai` before the command.

### Still to do for Julien

1. Done 2026-12-17: pushed, /julien loads and /julian redirects on the live site.
   Done 2026-12-17: one-pager and PDFs built. They reach the live site with the next push.
2. Remove test contacts 626569437938 and 626403450604 in HubSpot.
3. Record the form id and hosted link in the Notion hub, "Update 2026-12-17".
4. His photo.

### Julien's one-pager, 2026-12-17

The one-pager now works for any rep in `src/data/reps.js`. `OnePager.jsx` used to name Omer's QR files directly; it now builds the path from the rep's slug (`/qr/<slug>-one-pager[-receptionist|-assistant].svg`). Omer's files already had those names, so his three sheets are unchanged: each still loads his own QR code and names only him.

| Version | Page | PDF | QR code points at |
|---|---|---|---|
| Both products | /julien/one-pager | 2026-12-17-julien-one-pager.pdf | https://sherpatech.ai/julien?utm_source=rep&utm_medium=print&utm_campaign=julien |
| AI Receptionist | /julien/one-pager/receptionist | 2026-12-17-julien-one-pager-receptionist.pdf | the same link plus `&utm_content=receptionist` |
| Personal AI Assistant | /julien/one-pager/assistant | 2026-12-17-julien-one-pager-assistant.pdf | the same link plus `&utm_content=assistant` |

Each sheet is one page, 8.5 by 11 inches, with the headline, three lines on what it does, the price cards, the demo number (202) 999-3475, the QR code, and Julien Fort, Arlington, Julienf578@gmail.com, (703) 582-0277.

Where the PDFs are:

| Place | Why |
|---|---|
| `public/one-pagers/` in the repo | Served by the site. /julien links all three under "Take it with you". |
| `sales/` in the repo | Same convention as Omer's. |
| `OneDrive - SherpaTech.AI\Documents\ClaudeCoWork\projects\SherpaTech-Marketing\sales\` | The project folder. All three copied there. |

Omer's PDFs were exported on 2026-10-23 and have only ever been in the repo (`public/one-pagers/` and `sales/`), never in the project folder. That is why they could not be found there.

How to make these for the next rep: `scripts/reps/make-one-pager.mjs`. The steps are at the top of the file. `qr <slug>` writes the three QR codes, `pdf <slug> <date> [folder]` prints the three PDFs and screenshots.

Checks:

| Check | Result |
|---|---|
| QR generator proven against the originals | Run for `omer`, it reproduces his three existing QR files with no content difference, so the link each code carries is known. Julien's were made by the same run with only the slug changed. |
| Each PDF | One page, 612 by 792 points (8.5 by 11 inches) |
| Text in the PDF | Read back: Julien's name, pill, prices, demo number, contact line. No other rep named. |
| QR image on each sheet | Loaded, and the file for that rep and version |
| Omer's three sheets | Still load his own QR codes, name Omer, do not mention Julien |
| `scripts/qa/rep-page.mjs` | julien 45 of 45 (now with three PDF links), omer 45 of 45 |
| Copy scan of the one-pager bundle and `dist/julien` | Zero hits |
| Lint on changed files, production build | Pass |

Not done: nobody has scanned the printed code with a phone yet. Worth one scan before printing a stack.

Screenshots: `screenshots/julien-one-pager-both.png`, `-receptionist.png`, `-assistant.png`.
