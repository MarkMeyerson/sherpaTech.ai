import React from 'react'
import ReactDOM from 'react-dom/client'
import { flushSync } from 'react-dom'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import App, { preloadRoute } from './App.jsx'
import './index.css'
import './utils/consoleErrorFilter.js'
import './utils/performanceOptimizations.js'

const container = document.getElementById('root')
const root = ReactDOM.createRoot(container)
const app = (
  <React.StrictMode>
    <App />
    <Analytics />
    <SpeedInsights />
  </React.StrictMode>
)

if (container.hasChildNodes()) {
  // The build already wrote this page's content into the HTML (scripts/prerender.mjs), so the
  // visitor is reading it now. Load the page's code first, then swap the static copy for the
  // live app in one step, so nothing flickers. The static copy's styles go once the app's own
  // styles are in place.
  const takeOver = () => {
    flushSync(() => root.render(app))
    document.querySelectorAll('style[data-prerender-styles]').forEach((el) => el.remove())
  }
  preloadRoute(window.location.pathname).then(takeOver, takeOver)
} else {
  root.render(app)
}
