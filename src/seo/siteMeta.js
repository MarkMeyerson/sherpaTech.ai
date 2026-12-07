// One source of truth for every page's title, description, canonical URL, robots rule,
// social tags and structured data.
//
// Two consumers read this file:
//   - scripts/prerender.mjs writes these tags into each page's static HTML at build time, so
//     crawlers and link previewers that never run JavaScript still see them.
//   - src/seo/Seo.jsx applies them in the browser when the visitor moves between pages.
//
// Adding a page: add a route in src/App.jsx and an entry in PAGES below.

import { REPS } from '../data/reps';

export const SITE_URL = 'https://www.sherpatech.ai';
export const SITE_NAME = 'SherpaTech.AI';
export const DEFAULT_IMAGE = `${SITE_URL}/mountain-ai.jpg`;
export const DEFAULT_TITLE = 'SherpaTech.AI | AI Strategy, Voice AI and Training for Small Businesses';
export const DEFAULT_DESCRIPTION =
  'SherpaTech.AI guides small and medium businesses through AI: strategy, implementation, voice AI agents and team training, based in Arlington, Virginia.';

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

// Entry fields:
//   path         route path, no trailing slash
//   title        <title> and social title
//   description  meta description and social description
//   summary      one line for llms.txt (falls back to description)
//   image        absolute URL for social previews (defaults to DEFAULT_IMAGE)
//   canonical    path this page should be credited to, when it is an alias of another page
//   noindex      keep the page out of search results
//   prerender    write the page's full content into its static HTML
//   sitemap      list the page in sitemap.xml and llms.txt
//   selfManaged  the page component sets its own title and description in the browser
//   pageType     schema.org type for the page (defaults to WebPage)
//   services     schema.org Service entries described on the page
const PAGES = [
  {
    path: '/',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    summary: 'Home page. What SherpaTech.AI does, four ways to get started, how it works with clients, and a contact form.',
    prerender: true,
    sitemap: true,
  },
  {
    path: '/services',
    title: 'AI Services for Small Businesses: Strategy, Implementation, Training | SherpaTech.AI',
    description:
      'AI strategy consultation, AI implementation, and AI training and support for small and medium businesses. A roadmap matched to your goals and budget.',
    summary: 'The three core services (AI strategy consultation, AI implementation, AI training and support), what each includes, and the phased approach for small businesses.',
    prerender: true,
    sitemap: true,
    services: [
      {
        name: 'AI Strategy Consultation',
        description: 'Develop a customized AI roadmap aligned with your business goals and budget.',
      },
      {
        name: 'AI Implementation',
        description: 'Seamlessly integrate AI tools into your existing workflows and systems.',
      },
      {
        name: 'AI Training & Support',
        description: 'Empower your team with the knowledge and skills to effectively use AI tools.',
      },
    ],
  },
  {
    path: '/voice-ai',
    title: 'Voice AI That Listens Like a Senior Consultant | SherpaTech.AI',
    description:
      'A voice agent interviews your stakeholders at scale: an operational diagnostic designed and delivered in weeks, not months. How it works, pricing, and three ways to start.',
    summary: 'Voice AI stakeholder interviews: why surveys fall short, how it works, when it fits, pricing, and ways to start.',
    prerender: true,
    sitemap: true,
    services: [
      {
        name: 'Voice AI',
        description:
          'A voice agent that conducts structured stakeholder interviews at scale, as an operational diagnostic designed and delivered in weeks.',
      },
    ],
  },
  {
    path: '/small-businesses',
    title: 'AI Solutions for Small Businesses: A Phased Approach | SherpaTech.AI',
    description:
      'A phased path to AI for small businesses: AI literacy for the owner, AI literacy for senior staff, then a needs assessment and implementation roadmap.',
    summary: 'The phased approach for small businesses: owner AI literacy, senior staff AI literacy, then needs assessment and implementation.',
    prerender: true,
    sitemap: true,
  },
  {
    path: '/sherpaskill',
    title: 'SherpaSkill: Master Microsoft Copilot in 5 Weeks | SherpaTech.AI',
    description:
      'SherpaSkill is a five-week program where non-technical professionals learn Microsoft Copilot hands-on, build real workflows, and create a first Copilot Studio agent.',
    summary: 'SherpaSkill, the five-week Microsoft Copilot program: what you learn, the weekly journey, who it is for, and FAQs.',
    prerender: true,
    sitemap: true,
  },
  {
    path: '/training',
    title: '5-Week AI Mastery Training for Small Business Owners | SherpaTech.AI',
    description:
      'A guided five-week AI training: five hours a week, a one-hour intake, five 30-minute weekly sessions and guided practice. Master prompting and create your own AI agent.',
    summary: 'The 5-Week AI Mastery Training: time commitment, structure, weekly journey, and outcome.',
    prerender: true,
    sitemap: true,
  },
  {
    path: '/assessment',
    title: 'AI Readiness Assessment for Your Business | SherpaTech.AI',
    description:
      'Answer a short set of questions to see how ready your business is for AI and where you stand today. An AI readiness assessment from SherpaTech.AI.',
    summary: 'A short AI readiness assessment you answer in the browser.',
    prerender: true,
    sitemap: true,
  },
  {
    path: '/about',
    title: 'About SherpaTech.AI: Your Guide Through the AI Landscape',
    description:
      'SherpaTech.AI helps small and medium businesses navigate artificial intelligence with practical, affordable solutions that deliver real business value.',
    summary: 'Who SherpaTech.AI is, founder Mark Meyerson, how the company works, and who it works with.',
    prerender: true,
    sitemap: true,
    pageType: 'AboutPage',
  },
  {
    path: '/our-why',
    title: 'Our Why: The Purpose Behind SherpaTech.AI',
    description:
      'Why SherpaTech.AI exists: the mission, the founder journey behind it, and an approach built on teaching you to use AI yourself.',
    summary: 'The mission, the founder journey, the teach-you-to-fish approach, and the vision.',
    prerender: true,
    sitemap: true,
    pageType: 'AboutPage',
  },
  {
    path: '/contact',
    title: 'Contact SherpaTech.AI: Start Your AI Journey',
    description:
      'Talk with SherpaTech.AI about AI strategy, implementation, voice AI or training for your business. Send a message or email info@sherpatech.ai.',
    summary: 'Contact form and email address.',
    prerender: true,
    sitemap: true,
    pageType: 'ContactPage',
  },
  {
    path: '/cos',
    title: 'The COS Sprint | SherpaTech.AI + TechClear',
    description:
      'A four-week, small-group cohort that helps you build an AI chief of staff that briefs you, drafts for you, and keeps you on track. $300. Starts October 2026.',
    prerender: true,
    sitemap: false,
  },
  {
    path: '/october-7',
    title: 'Build a Voice AI Agent Live | Free Workshop Oct 7, AWS Skills Center | SherpaTech.AI',
    description:
      'Free evening workshop for small business and nonprofit leaders. Watch two AI phone agents get built from scratch and tested live, then leave with the prompts to build your own. October 7, AWS Skills Center, Crystal City.',
    image: `${SITE_URL}/og-october-7.png`,
    prerender: true,
    sitemap: false,
  },
  {
    path: '/next',
    title: 'Pick how you want your phone answered | SherpaTech.AI',
    description:
      'You heard the voice agent demo. Choose what comes next: have it built for you, get coached while you build it, build it in a group, or just get the recording and the prompts.',
    // Follow-up page for people who heard the demo. Keep it out of search results.
    noindex: true,
    prerender: false,
    sitemap: false,
  },
  {
    path: '/claude-cohort',
    title: 'Claude Cohort by SherpaTech.AI',
    description: DEFAULT_DESCRIPTION,
    prerender: false,
    sitemap: false,
  },
  {
    path: '/privacy',
    title: 'Privacy Policy | SherpaTech.AI',
    description: 'How SherpaTech.AI collects, uses and protects your information.',
    prerender: true,
    sitemap: true,
  },
  { path: '/privacy-policy', canonical: '/privacy' },
  {
    path: '/terms',
    title: 'Terms of Service | SherpaTech.AI',
    description: 'The terms that apply when you use the SherpaTech.AI website and services.',
    prerender: true,
    sitemap: true,
  },
  { path: '/terms-of-service', canonical: '/terms' },
];

// Sales rep pages and their printable one-pagers. Private links a rep hands out, so they stay
// out of search results. The components set their own titles.
const REP_PAGES = Object.values(REPS).flatMap((rep) =>
  ['', '/one-pager', '/one-pager/receptionist', '/one-pager/assistant'].map((suffix) => ({
    path: `/${rep.slug}${suffix}`,
    title: 'Every call answered | SherpaTech.AI',
    description: `An AI receptionist on your existing number, set up by SherpaTech.AI. ${rep.blurb}.`,
    noindex: true,
    selfManaged: true,
    prerender: false,
    sitemap: false,
  })),
);

const byPath = new Map();
for (const page of [...PAGES, ...REP_PAGES]) byPath.set(page.path, page);
// Aliases inherit everything from the page they point at.
for (const page of byPath.values()) {
  if (page.canonical && !page.title) {
    byPath.set(page.path, { ...byPath.get(page.canonical), ...page, sitemap: false });
  }
}

export const NOT_FOUND_META = {
  path: '/404',
  title: 'Page not found | SherpaTech.AI',
  description: 'That page does not exist. Head back to the SherpaTech.AI home page.',
  noindex: true,
  prerender: true,
  sitemap: false,
};

// The training app keeps its own screens under one prefix.
const TRAINING_APP_META = {
  path: '/training-app',
  title: 'Training App | SherpaTech.AI',
  description: DEFAULT_DESCRIPTION,
  noindex: true,
  prerender: false,
  sitemap: false,
};

export function normalizePath(pathname) {
  const clean = (pathname || '/').split(/[?#]/)[0];
  return clean.length > 1 ? clean.replace(/\/+$/, '') || '/' : '/';
}

export function getRouteMeta(pathname) {
  const path = normalizePath(pathname);
  if (byPath.has(path)) return byPath.get(path);
  if (path === '/training-app' || path.startsWith('/training-app/')) {
    return { ...TRAINING_APP_META, path };
  }
  // Any other one-pager version falls back to the rep's main one-pager entry.
  const onePager = path.match(/^(\/[^/]+\/one-pager)\/[^/]+$/);
  if (onePager && byPath.has(onePager[1])) return { ...byPath.get(onePager[1]), path };
  return NOT_FOUND_META;
}

export function getAllPages() {
  return [...byPath.values()];
}

export function canonicalUrl(meta) {
  const path = meta.canonical || meta.path;
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

export function buildJsonLd(meta) {
  const url = canonicalUrl(meta);
  const graph = [
    {
      '@type': 'Organization',
      '@id': ORGANIZATION_ID,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/sherpa-logo.svg`,
      image: DEFAULT_IMAGE,
      description: DEFAULT_DESCRIPTION,
      email: 'info@sherpatech.ai',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Arlington',
        addressRegion: 'VA',
        addressCountry: 'US',
      },
      founder: { '@type': 'Person', name: 'Mark Meyerson', jobTitle: 'Founder' },
      sameAs: ['https://www.linkedin.com/company/sherpatech-ai'],
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      publisher: { '@id': ORGANIZATION_ID },
      inLanguage: 'en',
    },
  ];
  if (!meta.noindex) {
    graph.push({
      '@type': meta.pageType || 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: meta.title,
      description: meta.description,
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ORGANIZATION_ID },
      inLanguage: 'en',
    });
    for (const service of meta.services || []) {
      graph.push({
        '@type': 'Service',
        name: service.name,
        description: service.description,
        url,
        provider: { '@id': ORGANIZATION_ID },
        areaServed: 'US',
      });
    }
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

// The full list of tags for a page, as data. renderHeadTags turns it into HTML for the build;
// Seo.jsx applies the same list to the live document.
export function buildHeadTags(meta) {
  const url = canonicalUrl(meta);
  const image = meta.image || DEFAULT_IMAGE;
  const tags = [
    { tag: 'meta', attr: 'name', key: 'description', content: meta.description },
    { tag: 'meta', attr: 'name', key: 'robots', content: meta.noindex ? 'noindex, nofollow' : null },
    { tag: 'link', attr: 'rel', key: 'canonical', content: meta.noindex ? null : url },
    { tag: 'meta', attr: 'property', key: 'og:site_name', content: SITE_NAME },
    { tag: 'meta', attr: 'property', key: 'og:type', content: 'website' },
    { tag: 'meta', attr: 'property', key: 'og:title', content: meta.title },
    { tag: 'meta', attr: 'property', key: 'og:description', content: meta.description },
    { tag: 'meta', attr: 'property', key: 'og:url', content: url },
    { tag: 'meta', attr: 'property', key: 'og:image', content: image },
    { tag: 'meta', attr: 'name', key: 'twitter:card', content: 'summary_large_image' },
    { tag: 'meta', attr: 'name', key: 'twitter:title', content: meta.title },
    { tag: 'meta', attr: 'name', key: 'twitter:description', content: meta.description },
    { tag: 'meta', attr: 'name', key: 'twitter:image', content: image },
  ];
  return tags;
}

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export function renderHeadTags(meta) {
  const lines = [`<title>${escapeHtml(meta.title)}</title>`];
  for (const { tag, attr, key, content } of buildHeadTags(meta)) {
    if (content == null) continue;
    lines.push(
      tag === 'link'
        ? `<link ${attr}="${key}" href="${escapeHtml(content)}" />`
        : `<meta ${attr}="${key}" content="${escapeHtml(content)}" />`,
    );
  }
  // "<" is escaped so page text can never close the script element early.
  const json = JSON.stringify(buildJsonLd(meta)).replace(/</g, '\\u003c');
  lines.push(`<script type="application/ld+json" id="seo-jsonld">${json}</script>`);
  return lines.join('\n    ');
}
