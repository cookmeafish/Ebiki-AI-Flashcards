import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import { runProbation, pageStore } from './components/updateProbation'
import { allChunkLoaders } from './features/registry'
import { apiFetch } from './platform'

let rendered = false
const render = () => {
  if (rendered) return
  rendered = true
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </React.StrictMode>
  )
}

// The update rollback (src/components/updateProbation.js): asked BEFORE the first render, because after a rollback
// the saved study session and chat must be cleared before App reads them. Never holds the page up for long: a slow
// or missing answer renders anyway.
const isOverlay = new URLSearchParams(window.location.search).has('overlay')
if (isOverlay) render()
else {
  setTimeout(render, 1500)
  const post = (body) => apiFetch('/api/update-health', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  const whenVisibleFor = (ms, fn) => {
    let seen = 0
    const step = 1000
    const id = setInterval(() => {
      if (document.visibilityState === 'visible') seen += step
      if (seen >= ms) { clearInterval(id); fn() }
    }, step)
  }
  runProbation({
    getHealth: () => Promise.race([
      apiFetch('/api/update-health').then((r) => (r.ok ? r.json() : null)),
      new Promise((resolve) => setTimeout(() => resolve(null), 1500)),
    ]),
    post,
    loaders: allChunkLoaders,
    // A browser refusing sessionStorage keeps the reload count in window.name (one tab, survives a reload).
    session: pageStore(() => window.sessionStorage, { get: () => window.name, set: (v) => { window.name = v } }),
    local: window.localStorage,
    reload: () => window.location.reload(),
    whenVisibleFor,
    loadedAgoMs: () => Math.round(performance.now()),
    ready: render,
  }).catch(render)
}
