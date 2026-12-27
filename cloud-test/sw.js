// Falsafah 200: opens from the copy saved on the phone, then brings that copy up to date in the background.
// So a weak signal, or none, does not hold up an open. When the background copy turns out to be newer than the
// one on screen, the page is told ({ fn: 'update' }) and moves to it at a quiet moment (see build_cloud.py).
const CACHE = 'fn200-v2';       // this site's pages and icons
const LIB = 'fn200-lib-v1';     // the sign-in code and fonts from Google
const PAGES = ['/', '/en/'];
const FIXED = /^https:\/\/(www\.gstatic\.com\/firebasejs|fonts\.gstatic\.com)\//;   // the address carries the version, so these never change
const FONT_CSS = 'https://fonts.googleapis.com/';
const NEVER_VARY = { ignoreVary: true };

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin) {
    if (url.pathname.startsWith('/_vercel/')) return;
    const page = pageOf(url);
    if (req.mode !== 'navigate') e.respondWith(savedFirst(e, CACHE, req));
    else if (PAGES.includes(page)) e.respondWith(openPage(e, page));
    else e.respondWith(networkFirst(req));
  } else if (FIXED.test(req.url)) e.respondWith(savedFirst(e, LIB, req, true));
  else if (req.url.startsWith(FONT_CSS)) e.respondWith(savedFirst(e, LIB, new Request(req.url, { mode: 'cors', credentials: 'omit' })));
});

// The page asks for a check on a first visit (to save the page) and when it comes back after a while.
self.addEventListener('message', e => {
  // files loaded before this worker took over (fonts, sign-in code): keep those too, so the next open needs no network
  if (e.data && e.data.fn === 'keep') e.waitUntil(caches.open(LIB).then(c => Promise.all((e.data.urls || []).filter(u => FIXED.test(u) || u.startsWith(FONT_CSS)).map(async u => {
    if (await c.match(u, NEVER_VARY)) return;
    const res = await fetch(u, { mode: 'cors', credentials: 'omit' });
    if (res.ok) await c.put(u, res);
  }))).catch(() => {}));
  if (!e.data || e.data.fn !== 'check') return;
  const page = pageOf(new URL(e.source && e.source.url || self.location.href));
  if (PAGES.includes(page)) e.waitUntil(saved(page).then(old => refresh(page, old)).catch(() => {}));
});

const pageOf = url => url.pathname.replace(/index\.html$/, '');   // one saved copy per page, whatever follows ? or #
const saved = page => caches.open(CACHE).then(c => c.match(page, NEVER_VARY));

async function openPage(e, page) {
  const old = await saved(page);
  const fresh = refresh(page, old && old.clone());
  if (old) { e.waitUntil(fresh.catch(() => {})); return old; }
  return fresh;
}
async function refresh(page, old) {
  const res = await fetch(page, { cache: 'no-cache' });
  if (!res.ok || res.redirected) return res;
  const tag = res.headers.get('etag');
  if (old && tag && tag === old.headers.get('etag')) return res;   // nothing new
  const text = await res.clone().text();
  if (!text.includes('window.FN_LANG')) return res;                // not the app (a notice or an error page): keep the saved copy
  if (old && text === await old.text()) return res;
  await (await caches.open(CACHE)).put(page, res.clone());
  if (old) await tell(page);
  return res;
}
async function tell(page) {
  for (let i = 0; i < 10; i++) {   // the page may still be opening
    const open = (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).filter(c => pageOf(new URL(c.url)) === page);
    if (open.length) { open.forEach(c => c.postMessage({ fn: 'update' })); return; }
    await new Promise(r => setTimeout(r, 300));
  }
}
async function savedFirst(e, name, req, fixed) {
  const cache = await caches.open(name), old = await cache.match(req, NEVER_VARY);
  if (old && fixed) return old;
  const fresh = fetch(req).then(res => { if (res.ok) cache.put(req, res.clone()).catch(() => {}); return res; });
  if (old) { e.waitUntil(fresh.catch(() => {})); return old; }
  return fresh;
}
function networkFirst(req) {
  return fetch(req).then(res => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; })
    .catch(() => caches.match(req).then(m => m || caches.match('/')));
}
