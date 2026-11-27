// THE LOOPBACK HOST RULE (node only; tested in hostGuard.test.js and src/keys/api-guard.test.js). The server listens on loopback only, so every real
// request names a loopback Host (or, opt-in, an EBIKI_EXTRA_HOSTS proxy name). Plugin middlewares run BEFORE Vite's own allowedHosts check, so a DNS-rebound site
// (evil.example resolving to 127.0.0.1) reaches them with Host: evil.example; this rule refuses it. Shared by the /api
// guard (apiRequestAllowed, vite.config.js) and the built app (builtRequestAllowed, builtApp.js).
export const LOOPBACK_HOSTNAMES = new Set(['localhost', '127.0.0.1', '[::1]'])

// EXTRA HOSTS (opt-in, off by default): a server reached through a private reverse proxy, such as a tailnet-only
// `tailscale serve` HTTPS port, receives the proxy's public name as Host. EBIKI_EXTRA_HOSTS lists those names, each
// with its exact port ("box.example.ts.net:8444"; comma separated), and only those count as this server besides
// loopback. A name without a port means the default port only, never any port. The Origin rule is unchanged: an
// Origin must still equal the Host, so a page on another site is refused exactly as before.
export function extraHostKeys(value = typeof process !== 'undefined' ? process.env.EBIKI_EXTRA_HOSTS : '') {
  const out = new Set()
  for (const raw of String(value || '').split(',')) {
    const h = raw.trim()
    if (!h || h.includes('@') || h.includes('/')) continue
    try {
      const u = new URL(`http://${h}`)
      // A leading "." or a "*" would read as "every subdomain" to Vite's allowedHosts: refused.
      if (!u.hostname || u.hostname.startsWith('.') || u.hostname.includes('*') || LOOPBACK_HOSTNAMES.has(u.hostname)) continue
      // An HTTPS proxy on 443 is reached with a bare Host ("box.example.ts.net").
      out.add(u.port === '443' ? u.hostname : u.host)
    } catch { /* not a host name: ignored */ }
  }
  return out
}
export const EXTRA_HOSTS = extraHostKeys()
// The host names alone (for Vite's own allowedHosts check).
export const extraHostNames = (keys = EXTRA_HOSTS) => [...new Set([...keys].map((k) => new URL(`http://${k}`).hostname))]

// The Host header read the way the URL parser reads it (lowercased, default port dropped). `ok` = a loopback name with
// any port, or an exact EXTRA host; `key` = host[:port] as an Origin's `host` would spell it. Userinfo
// ("evil@localhost") is never a Host a browser sends: refused rather than read past.
export function parseHost(host, extra = EXTRA_HOSTS) {
  const h = String(host || '')
  if (!h) return { ok: false, empty: true, key: '' }
  let name = ''
  let key = ''
  try { const u = new URL(`http://${h}`); name = u.hostname; key = u.host } catch { /* malformed Host */ }
  const loop = LOOPBACK_HOSTNAMES.has(name)
  const viaExtra = !loop && !!key && extra.has(key)
  // `extra`: reached through a proxy name; the /api guard then requires an https: Origin (the proxy is HTTPS).
  return { ok: (loop || viaExtra) && !h.includes('@'), empty: false, key, extra: viaExtra && !h.includes('@') }
}

// Requests a browser makes on behalf of ANOTHER site (Sec-Fetch-Site). The app and overlay send "same-origin", a typed
// URL "none", Electron main / the launch scripts / curl send nothing.
export function crossSiteFetch(headers = {}) {
  const site = String(headers['sec-fetch-site'] || '').toLowerCase()
  return site === 'cross-site' || site === 'same-site'
}
