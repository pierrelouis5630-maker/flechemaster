// Hors connexion : la page vient du réseau si possible, sinon de la copie locale.
const CACHE = "flechemaster-1";
const BASE = ["./", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(l => Promise.all(l.filter(k => k.startsWith("flechemaster-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const garder = async (cle, rep) => { if (rep.ok) await (await caches.open(CACHE)).put(cle, rep.clone()); return rep; };

self.addEventListener("fetch", e => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== "GET") return;
  if (q.mode === "navigate") {
    const reseau = fetch(q).then(r => garder("./", r));
    e.waitUntil(reseau.catch(() => {}));
    // Réseau trop lent : au bout de 3 s, on affiche la copie locale.
    const secours = new Promise(ok => setTimeout(ok, 3000)).then(() => caches.match("./")).then(r => r || reseau);
    e.respondWith(Promise.race([reseau, secours]).catch(() => caches.match("./")).then(r => r || Response.error()));
  } else if (u.origin === location.origin || /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    e.respondWith(caches.match(q).then(r => r || fetch(q).then(x => garder(q, x))));
  }
});
