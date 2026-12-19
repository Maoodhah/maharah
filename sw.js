// عامل خدمة بسيط: لازم لتثبيت الصفحة كتطبيق، وما يخزّن شي
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
