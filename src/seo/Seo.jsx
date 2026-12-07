import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { buildHeadTags, buildJsonLd, getRouteMeta } from './siteMeta';

// Keeps the document head in step with the current route. The same tags are already in the
// static HTML for the page the visitor landed on (scripts/prerender.mjs); this covers moving
// between pages without a reload.

// Tags a self-managed page leaves to this component. The page sets the rest itself.
const ALWAYS_MANAGED = new Set(['robots', 'canonical', 'og:url']);

function upsert({ tag, attr, key, content }) {
  const selector = `${tag}[${attr}="${key}"]`;
  let el = document.head.querySelector(selector);
  if (content == null) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement(tag);
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute(tag === 'link' ? 'href' : 'content', content);
}

export function applyHead(meta) {
  if (!meta.selfManaged) document.title = meta.title;
  for (const entry of buildHeadTags(meta)) {
    if (meta.selfManaged && !ALWAYS_MANAGED.has(entry.key)) continue;
    upsert(entry);
  }
  let script = document.getElementById('seo-jsonld');
  if (!script) {
    script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'seo-jsonld';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(buildJsonLd(meta));
}

const Seo = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    applyHead(getRouteMeta(pathname));
  }, [pathname]);
  return null;
};

export default Seo;
