/* Service worker Aplikasi Mars: notifikasi sistem mention/DM chat.
   Hanya menampilkan notifikasi yang diminta halaman saat aplikasi
   terbuka/minimize. Push saat tertutup total butuh FCM di APK. */
self.addEventListener('install',function(e){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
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
