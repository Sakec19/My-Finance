const CACHE='myfinance-web-shell-v16-member-contrast-card-visibility';
const SHELL=['./','./index.html','./family-ui.css','./member-sidebar.css','./firebase-config.js','./firebase-sync.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./icon-48.png','./apple-touch-icon.png'];
self.addEventListener('install', event=>{event.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate', event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('myfinance-web-shell-')&&k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch', event=>{
 const request=event.request;
 if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin)return;
 event.respondWith(fetch(request).then(resp=>{if(resp.ok&&SHELL.some(file=>new URL(file,self.registration.scope).href===request.url)){const copy=resp.clone();caches.open(CACHE).then(c=>c.put(request,copy));}return resp}).catch(()=>caches.match(request)));
});
