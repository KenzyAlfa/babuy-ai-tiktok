/* Service worker Aplikasi Mars.
   1) Ketahanan jaringan lemah (19 Des 2026): app shell dari cache
      bila jaringan jelek/offline, network-first bila jaringan bagus
      supaya versi baru tetap masuk. version.json selalu jaringan.
   2) Notifikasi sistem mention/DM chat saat aplikasi terbuka.
   Push saat tertutup total butuh FCM di APK. */
var CACHE='mars-shell-v29-20261230-patch-github-anti-freeze';
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){
    return c.addAll(['./','./index.html','./manifest.webmanifest']).catch(function(){});
  }).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
  /* Eviksi cache atomik: hapus SEMUA cache lama dulu, baru claim klien,
     supaya tidak ada campuran shell lama/baru yang bikin freeze. */
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}));
  }).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET')return;
  var url=new URL(req.url);
  if(url.origin!==self.location.origin)return; /* Supabase/GitHub data: jaringan langsung, cache ditangani halaman */
  if(/version\.json/.test(url.pathname))return; /* penanda versi selalu segar */
  if(req.mode==='navigate'||/index\.html$/.test(url.pathname)||url.pathname.endsWith('/')){
    e.respondWith(fetch(req).then(function(res){
      var copy=res.clone();
      caches.open(CACHE).then(function(c){c.put('./index.html',copy)}).catch(function(){});
      return res;
    }).catch(function(){
      return caches.match('./index.html').then(function(r){return r||caches.match('./')});
    }));
    return;
  }
  e.respondWith(caches.match(req).then(function(hit){
    var net=fetch(req).then(function(res){
      if(res&&res.ok){var copy=res.clone();caches.open(CACHE).then(function(c){c.put(req,copy)}).catch(function(){})}
      return res;
    }).catch(function(){return hit});
    return hit||net;
  }));
});
self.addEventListener('notificationclick',function(e){
  e.notification.close();
  var data=e.notification.data||{};
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(list){
    for(var i=0;i<list.length;i++){
      if('focus' in list[i]){
        list[i].postMessage({type:'chat-open',room:data.room||'grup',sender_name:data.sender_name||''});
        return list[i].focus();
      }
    }
    if(self.clients.openWindow)return self.clients.openWindow('./');
  }));
});
