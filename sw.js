// Deixa o site instalável como app e abrir mesmo sem internet (mostra a última versão vista).
// Sempre tenta a internet primeiro, então nada fica desatualizado.
const CACHE = "ojarlos-v7";
const BASE = ["./", "index.html", "dados.js", "firebase-config.js", "efeitos.js", "manifest.webmanifest", "img/herois.webp", "img/herois-pequena.webp", "img/avatar.webp", "img/avatar-rosto.webp", "img/icone-192.png", "fontes/bebasneue-400-latin.woff2", "fontes/barlow-400-latin.woff2", "fontes/barlow-600-latin.woff2", "fontes/barlow-700-latin.woff2"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).catch(() => {})); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then(k => k.put(r, c)); } return res; })
    .catch(() => caches.match(r).then(m => m || caches.match(u.pathname.includes("/rpg/") ? "rpg/index.html" : "index.html"))));
});
