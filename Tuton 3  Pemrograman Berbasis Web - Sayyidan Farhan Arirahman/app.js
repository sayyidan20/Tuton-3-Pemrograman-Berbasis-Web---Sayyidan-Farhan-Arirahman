
const dataSample = {"upbjjList": ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"], "kategoriList": ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"], "pengirimanList": [{"kode": "REG", "nama": "Reguler (3-5 hari)"}, {"kode": "EXP", "nama": "Ekspres (1-2 hari)"}], "paket": [{"kode": "PAKET-UT-001", "nama": "PAKET IPS Dasar", "isi": ["EKMA4116", "EKMA4115"], "harga": 120000}, {"kode": "PAKET-UT-002", "nama": "PAKET IPA Dasar", "isi": ["BIOL4201", "FISIP4001"], "harga": 140000}], "stok": [{"kode": "EKMA4116", "judul": "Pengantar Manajemen", "kategori": "MK Wajib", "upbjj": "Jakarta", "lokasiRak": "R1-A3", "harga": 65000, "qty": 28, "safety": 20, "catatanHTML": "<em>Edisi 2024, cetak ulang</em>"}, {"kode": "EKMA4115", "judul": "Pengantar Akuntansi", "kategori": "MK Wajib", "upbjj": "Jakarta", "lokasiRak": "R1-A4", "harga": 60000, "qty": 7, "safety": 15, "catatanHTML": "<strong>Cover baru</strong>"}, {"kode": "BIOL4201", "judul": "Biologi Umum (Praktikum)", "kategori": "Praktikum", "upbjj": "Surabaya", "lokasiRak": "R3-B2", "harga": 80000, "qty": 12, "safety": 10, "catatanHTML": "Butuh <u>pendingin</u> untuk kit basah"}, {"kode": "FISIP4001", "judul": "Dasar-Dasar Sosiologi", "kategori": "MK Pilihan", "upbjj": "Makassar", "lokasiRak": "R2-C1", "harga": 55000, "qty": 2, "safety": 8, "catatanHTML": "Stok <i>menipis</i>, prioritaskan reorder"}], "tracking": [{"DO2025-0001": {"nim": "123456789", "nama": "Rina Wulandari", "status": "Dalam Perjalanan", "ekspedisi": "JNE", "tanggalKirim": "2025-08-25", "paket": "PAKET-UT-001", "total": 120000, "perjalanan": [{"waktu": "2025-08-25 10:12:20", "keterangan": "Penerimaan di Loket: TANGSEL"}]}}, {"DO2025-0001": {"nim": "123456789", "nama": "Rina Wulandari", "status": "Dalam Perjalanan", "ekspedisi": "JNE", "tanggalKirim": "2025-08-25", "paket": "PAKET-UT-001", "total": 120000, "perjalanan": [{"waktu": "2025-08-25 10:12:20", "keterangan": "Penerimaan di Loket: TANGSEL"}]}}]};

const { createApp } = Vue;

createApp({
  data() {
    return {
      upbjjList: dataSample.upbjjList,
      kategoriList: dataSample.kategoriList,
      pengirimanList: dataSample.pengirimanList,
      paket: dataSample.paket,
      stok: dataSample.stok,
      tracking: dataSample.tracking,
      selectedUpbjj: '',
      filterKategori: '',
      searchText: '',
      cart: [],
      modalVisible: false,
      modalData: null,
      modalTitle: '',
      showOrderForm: false
    }
  },
  methods: {
    formatTitle(t) {
      return t;
    },
    showDetail(item) {
      this.modalData = item;
      this.modalTitle = 'Detail Bahan Ajar';
      this.modalVisible = true;
    },
    addToCart(item) {
      const found = this.cart.find(c => c.kode === item.kode);
      if(found) {
        if(item.qty > found.qty) {
          found.qty++;
        } else {
          alert('Stok tidak mencukupi');
        }
      } else {
        this.cart.push({ kode: item.kode, judul: item.judul, harga: item.harga, qty: 1 });
      }
    },
    removeFromCart(kode) {
      this.cart = this.cart.filter(c => c.kode !== kode);
    },
    addPaketToCart(p) {
      p.isi.forEach(code => {
        const st = this.stok.find(s=>s.kode===code);
        if(st) {
          this.cart.push({ kode: st.kode, judul: st.judul, harga: st.harga, qty:1 });
        }
      });
    },
    checkout(order) {
      alert('Checkout: ' + JSON.stringify(order));
      this.cart = [];
      this.showOrderForm = false;
    },
    focusSearch() {
      console.log('Enter pressed on search, current filter:', this.searchText);
    },
    placeOrder(payload) {
      console.log('placeOrder', payload);
      alert('Pesanan berhasil dibuat. Total: ' + this.$filters.currency(this.cartTotal));
      this.cart.forEach(it=>{
        const st = this.stok.find(s=>s.kode===it.kode);
        if(st) st.qty = Math.max(0, st.qty - it.qty);
      });
      this.cart = [];
      this.showOrderForm = false;
    }
  },
  computed: {
    filteredStok() {
      let res = this.stok.slice();
      if(this.selectedUpbjj) res = res.filter(s=>s.upbjj === this.selectedUpbjj);
      if(this.filterKategori) res = res.filter(s=>s.kategori === this.filterKategori);
      if(this.searchText) {
        const q = this.searchText.toLowerCase();
        res = res.filter(s=> (s.kode && s.kode.toLowerCase().includes(q)) || (s.judul && s.judul.toLowerCase().includes(q)));
      }
      return res;
    },
    cartTotal() {
      return this.cart.reduce((acc, it) => acc + (it.harga * it.qty), 0);
    }
  },
  watch: {
    selectedUpbjj(newVal, oldVal) {
      console.log('UPBJJ changed from', oldVal, 'to', newVal);
      this.searchText = '';
    },
    cart: {
      handler(newVal) {
        console.log('Cart updated, items:', newVal.length);
        if(newVal.length >= 5) {
          alert('Anda punya banyak item di keranjang!');
        }
      },
      deep: true
    }
  },
  beforeMount() {
    const app = this;
    app.$filters = {
      currency(v) {
        if(typeof v !== 'number') return v;
        return 'Rp ' + v.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
      },
      uppercase(v) {
        return (''+v).toUpperCase();
      }
    };
    this.$options.filters = app.$filters;
  }
})

.component('cart-component', {
  props: ['cart'],
  emits: ['remove','checkout'],
  template: `
    <div class="cart-list">
      <h3>Keranjang</h3>
      <div v-if="cart.length===0" class="empty">Keranjang kosong</div>
      <div v-else>
        <div class="cart-item" v-for="(c, i) in cart" :key="c.kode">
          <div>
            <div style="font-weight:600">{{ c.judul }}</div>
            <div class="muted">Qty: {{ c.qty }} · {{ $root.$filters.currency(c.harga) }}</div>
          </div>
          <div>
            <button @click="$emit('remove', c.kode)">Hapus</button>
          </div>
        </div>
        <div class="total">Total: {{ $root.$filters.currency(cart.reduce((a,b)=>a+b.price? a+(b.price*b.qty): a+(b.harga*b.qty) ,0)) }}</div>
      </div>
    </div>
  `
})

.component('paket-component', {
  props: ['paketList'],
  emits: ['addpaket'],
  template: `
    <div class="paket-card">
      <h3>Paket Promo</h3>
      <div v-for="p in paketList" :key="p.kode" class="paket-item">
        <div>
          <div style="font-weight:700">{{ p.nama }}</div>
          <div class="muted">Isi: {{ p.isi.join(', ') }}</div>
        </div>
        <div>
          <div style="font-weight:700">{{ $root.$filters.currency(p.harga) }}</div>
          <button @click="$emit('addpaket', p)" style="margin-top:6px;">Tambah Paket</button>
        </div>
      </div>
    </div>
  `
})

.component('order-form', {
  props: ['upbjjList','pengirimanList','cart'],
  emits: ['placeorder','cancel'],
  data() {
    return {
      form: {
        nama: '',
        nim: '',
        alamat: '',
        upbjj: '',
        ekspedisi: this.pengirimanList[0] ? this.pengirimanList[0].kode : '',
        total: 0
      },
      errors: {}
    }
  },
  mounted() {
    this.form.total = this.cart.reduce((acc, it)=>acc + (it.harga*it.qty), 0);
  },
  watch: {
    'form.nim'(nv) {
      if(nv && nv.length < 9) {
        this.errors.nim = 'NIM minimal 9 karakter';
      } else {
        delete this.errors.nim;
      }
    },
    cart: {
      handler(nv) {
        this.form.total = nv.reduce((acc, it)=>acc + (it.harga*it.qty), 0);
      },
      deep: true
    }
  },
  methods: {
    validate() {
      this.errors = {};
      if(!this.form.nama) this.errors.nama = 'Nama wajib diisi';
      if(!this.form.nim) this.errors.nim = 'NIM wajib diisi';
      if(!this.form.alamat) this.errors.alamat = 'Alamat wajib diisi';
      if(Object.keys(this.errors).length>0) return false;
      return true;
    },
    submit() {
      if(!this.validate()) return;
      const payload = {
        ...this.form,
        items: this.cart,
        total: this.form.total
      };
      this.$emit('placeorder', payload);
    }
  },
  template: `
    <div class="paket-card">
      <h3>Form Pemesanan</h3>
      <div class="form-row">
        <label>Nama</label>
        <input v-model="form.nama" />
        <div class="muted" v-if="errors.nama">{{ errors.nama }}</div>
      </div>
      <div class="form-row">
        <label>NIM</label>
        <input v-model="form.nim" />
        <div class="muted" v-if="errors.nim">{{ errors.nim }}</div>
      </div>
      <div class="form-row">
        <label>Alamat</label>
        <input v-model="form.alamat" />
      </div>
      <div class="form-row">
        <label>UPBJJ Tujuan</label>
        <select v-model="form.upbjj">
          <option value="">Pilih</option>
          <option v-for="u in upbjjList" :key="u" :value="u">{{ u }}</option>
        </select>
      </div>
      <div class="form-row">
        <label>Ekspedisi</label>
        <select v-model="form.ekspedisi">
          <option v-for="p in pengirimanList" :key="p.kode" :value="p.kode">{{ p.nama }}</option>
        </select>
      </div>
      <div class="form-row">
        <label>Total</label>
        <div>{{ $root.$filters.currency(form.total) }}</div>
      </div>
      <div style="display:flex;gap:8px;margin-top:8px;">
        <button class="btn primary" @click="submit">Kirim Pesanan</button>
        <button class="btn" @click="$emit('cancel')">Batal</button>
      </div>
    </div>
  `
})

.component('modal-component', {
  props: ['title'],
  emits: ['close'],
  template: `
    <div class="modal" @click.self="$emit('close')">
      <div class="modal-window">
        <div class="modal-header">
          <h3>{{ title }}</h3>
          <button class="close" @click="$emit('close')">Close</button>
        </div>
        <div>
          <slot name="body"></slot>
        </div>
      </div>
    </div>
  `
})

.mount('#app');
