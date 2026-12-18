import React, { Suspense, lazy, useState } from 'react';
import { BrowserRouter, Routes, Route, matchRoutes } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { REPS } from './data/reps';
import { theme } from "./utils/theme";
import './index.css';
import ErrorBoundary from './components/ErrorBoundary';
import Seo from './seo/Seo';

// Core components (loaded immediately)
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// A lazy page that can also be loaded ahead of time. Once a page's code has arrived it renders
// straight away with no loading spinner. Two callers rely on that: the build, which renders
// each page to static HTML, and main.jsx, which loads the current page before it replaces that
// static HTML so the visitor never sees a spinner in between.
function lazyPage(factory) {
  let Loaded = null;
  let pending = null;
  const load = () => {
    if (!pending) {
      pending = factory().then((module) => {
        Loaded = module.default;
        return module;
      });
    }
    return pending;
  };
  const Lazy = lazy(load);
  const Page = (props) => {
    // Decided once per mount, so a page never remounts (and loses form input) just because
    // its code finished loading.
    const [Component] = useState(() => Loaded || Lazy);
    return <Component {...props} />;
  };
  Page.preload = load;
  return Page;
}

// Lazy loaded components (split into chunks)
const ClaudeCohort = lazyPage(() => import('./components/ClaudeCohort'));
const Home = lazyPage(() => import('./components/Home'));
const Services = lazyPage(() => import('./components/Services'));
const About = lazyPage(() => import('./components/About'));
const SherpaSkill = lazyPage(() => import('./components/SherpaSkill'));
const TrainingPlan = lazyPage(() => import('./components/TrainingPlan'));
const SmallBusinesses = lazyPage(() => import('./components/SmallBusinesses'));
const PrivacyPolicy = lazyPage(() => import('./components/PrivacyPolicy'));
const TermsOfService = lazyPage(() => import('./components/TermsOfService'));
const ContactPage = lazyPage(() => import('./components/ContactPage'));
const Assessment = lazyPage(() => import('./features/assessment/components/Assessment'));
const TrainingApp = lazyPage(() => import('./components/TrainingApp'));
const OurWhyStatement = lazyPage(() => import('./components/OurWhyStatement'));
const VoiceAI = lazyPage(() => import('./components/VoiceAI'));
const CosSprint = lazyPage(() => import('./components/CosSprint'));
const October7 = lazyPage(() => import('./components/October7'));
const Next = lazyPage(() => import('./components/Next'));
const RepPage = lazyPage(() => import('./components/RepPage'));
const OnePager = lazyPage(() => import('./components/OnePager'));
const NotFound = lazyPage(() => import('./components/NotFound'));

// Every page on the site. Titles, descriptions and search settings for these paths live in
// src/seo/siteMeta.js.
const ROUTES = [
  { path: '/claude-cohort', Component: ClaudeCohort },
  { path: '/voice-ai', Component: VoiceAI },
  { path: '/cos', Component: CosSprint },
  { path: '/october-7', Component: October7 },
  { path: '/next', Component: Next },
  ...Object.values(REPS).flatMap((rep) => [
    { path: `/${rep.slug}`, Component: RepPage, props: { rep } },
    // The one-pager prints a QR code made for the rep, so it is routed only once that exists.
    ...(rep.onePagers
      ? [
          { path: `/${rep.slug}/one-pager`, Component: OnePager, props: { rep } },
          { path: `/${rep.slug}/one-pager/:product`, Component: OnePager, props: { rep } },
        ]
      : []),
  ]),
  { path: '/', Component: Home },
  { path: '/services', Component: Services },
  { path: '/about', Component: About },
  { path: '/contact', Component: ContactPage },
  { path: '/small-businesses', Component: SmallBusinesses },
  { path: '/sherpaskill', Component: SherpaSkill },
  { path: '/training', Component: TrainingPlan },
  { path: '/privacy', Component: PrivacyPolicy },
  { path: '/privacy-policy', Component: PrivacyPolicy },
  { path: '/terms', Component: TermsOfService },
  { path: '/terms-of-service', Component: TermsOfService },
  { path: '/assessment', Component: Assessment },
  { path: '/training-app/*', Component: TrainingApp },
  { path: '/our-why', Component: OurWhyStatement },
  { path: '*', Component: NotFound },
];

// Loads the code for whichever page answers this address.
export function preloadRoute(pathname) {
  const matches = matchRoutes(ROUTES.map(({ path }) => ({ path })), pathname) || [];
  const matched = matches.length ? ROUTES.find((r) => r.path === matches[matches.length - 1].route.path) : null;
  return matched ? matched.Component.preload() : Promise.resolve();
}

// Loading component
const LoadingSpinner = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
  </div>
);

// The whole site minus the router, so the build can render it for a fixed address
// (src/entry-server.jsx) and the browser can render it for the live one.
export const AppShell = () => {
  return (
    <ThemeProvider theme={theme}>
      <Seo />
      <ErrorBoundary>
        <div className="min-h-screen">
          <Navbar />
          <main style={{ minHeight: 'calc(100vh - 140px)' }}>
            <Suspense fallback={<LoadingSpinner />}>
              <Routes>
                {ROUTES.map(({ path, Component, props }) => (
                  <Route key={path} path={path} element={<Component {...props} />} />
                ))}
              </Routes>
            </Suspense>
          </main>
          <Footer />

        </div>
      </ErrorBoundary>
    </ThemeProvider>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
