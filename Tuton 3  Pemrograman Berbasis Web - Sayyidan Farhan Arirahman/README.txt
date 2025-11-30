
SITTA - Demo Vue.js (no build tools)
===================================

Isi paket:
- index.html : halaman utama
- styles.css : styling
- app.js : logic Vue 3 dengan components (Options API)
- dataBahanAjar.json : data sample (dosen)
- README.txt : file ini

Cara menjalankan:
1. Extract ZIP ke folder
2. Buka index.html di browser (Chrome/Firefox). Karena menggunakan file local JSON, beberapa browser mungkin memblokir fetch due to CORS when opened via file://.
   Jika data tidak muncul, jalankan simple HTTP server di folder project:
   - Python 3: `python -m http.server 8000`
   - Lalu buka http://localhost:8000

Fitur yang diimplementasikan (sesuai instruksi):
- Struktur komponen Vue (global components) : cart-component, paket-component, order-form, modal-component
- Data binding (mustache, v-model, v-bind), directives (v-if, v-for, v-show via conditional usage)
- Watchers: watcher pada selectedUpbjj dan watcher deep pada cart; juga watcher di order-form untuk nim dan cart
- Computed properties: filteredStok, cartTotal
- Event handlers mouse + keyboard (click, keyup.enter)
- Formatting "filter" concept via $filters (currency, uppercase)
- Form validation sederhana di order-form
- CSS untuk tampilan rapi dan responsif sederhana

Catatan:
- Project dibuat tanpa bundler/build (Vue via CDN) agar mudah dijalankan.
