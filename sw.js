// 何もためこまず、いつもネットから最新を取る（ホーム画面に追加できるようにするためだけのもの）
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {});
