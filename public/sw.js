const C='kb-v1';
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['/','/manifest.json'])));
self.onfetch=e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/api'))return;
  e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy));return r}).catch(()=>caches.match(e.request)))};
self.onpush=e=>{const d=e.data.json();e.waitUntil(self.registration.showNotification(d.title,{body:d.body}))};
self.onnotificationclick=e=>{e.notification.close();e.waitUntil(clients.openWindow('/'))};
