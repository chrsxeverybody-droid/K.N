// ===== LOGO SVG K.N (Inline agar langsung muncul di Preview) =====
    function getKNLogoSVG(size = 38) {
      return `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="${size}" height="${size}" class="shrink-0 rounded-xl">
          <rect width="120" height="120" rx="28" fill="#F1F7E7"/>
          <path d="M58 46C42 40 34 26 36 16C48 20 56 32 58 46Z" fill="#4A7C3B"/>
          <path d="M60 44C54 28 56 14 60 6C66 14 68 28 60 44Z" fill="#2E5A27"/>
          <path d="M62 46C78 40 86 26 84 16C72 20 64 32 62 46Z" fill="#5F8D4E"/>
          <path d="M72 60C88 54 98 62 104 72C90 76 78 70 72 60Z" fill="#A4BE7B"/>
          <text x="58" y="88" text-anchor="middle" font-family="'Playfair Display', Georgia, serif" font-weight="700" font-size="38" fill="#1E3E1A" letter-spacing="1">K.N</text>
        </svg>
      `;
    }

    const CATEGORY_COLORS = {
      'Makanan': 'bg-kn-peach text-kn-peachText',
      'Minuman': 'bg-kn-sageLight text-kn-primary',
      'Merch': 'bg-kn-lavender text-kn-lavenderText',
      'Thrift': 'bg-kn-butter text-kn-butterText',
    };

    const STATUS_STEPS = [
      { key: 'Menunggu Verifikasi', icon: 'clock', desc: 'Bukti transfermu sedang dicek penjual.' },
      { key: 'Diproses', icon: 'chef-hat', desc: 'Pesanan sedang disiapkan dengan rapi.' },
      { key: 'Siap Diambil', icon: 'shopping-bag', desc: 'Yuk ambil di Stand K.N – Kantin Pusat.' },
      { key: 'Selesai', icon: 'check-circle-2', desc: 'Terima kasih sudah jajan di K.N!' },
    ];

    function imgFallback(label) {
      return `https://placehold.co/400x300/E5EFE0/2E5A27?text=${encodeURIComponent(label)}`;
    }

    // ===== STATE APLIKASI =====
    const state = {
      role: 'buyer',
      buyerTab: 'home',
      sellerTab: 'dashboard',
      categoryFilter: 'Semua',
      searchQuery: '',
      poOpen: true,
      countdownSeconds: 3 * 3600 + 24 * 60 + 18,
      currentUser: null,
      cart: [],
      favorites: [],
      couponCode: '',
      discount: 0,
      hasUserCheckedOut: false,
      userOrderCodes: [],
      products: [
        {
          id: 'p1',
          name: 'Matcha Latte Oat',
          category: 'Minuman',
          price: 18000,
          quota: 15,
          sold: 11,
          rating: 4.9,
          desc: 'Matcha ceremonial Uji dengan oat milk creamy, tidak bikin eneg dan segar untuk menemani kuliah.',
          variants: ['Es (Less Sugar)', 'Es (Normal)', 'Hangat'],
          image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=600&q=80'
        },
        {
          id: 'p2',
          name: 'Rice Bowl Chicken Teriyaki',
          category: 'Makanan',
          price: 22000,
          quota: 20,
          sold: 14,
          rating: 4.8,
          desc: 'Nasi pulen hangat dengan ayam panggang saus teriyaki gurih manis, scrambled egg, dan wijen sangrai.',
          variants: ['Original', 'Pedas Manis', 'Extra Telur'],
          image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80'
        },
        {
          id: 'p3',
          name: 'Risoles Mayo Lumer (Isi 4)',
          category: 'Makanan',
          price: 15000,
          quota: 25,
          sold: 22,
          rating: 4.9,
          desc: 'Kulit renyah berisi smoked beef, telur rebus, keju cheddar, dan saus mayo racikan rumahan.',
          variants: ['Original Mayo', 'Spicy Mayo'],
          image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80'
        },
        {
          id: 'p4',
          name: 'Tote Bag Canvas K.N',
          category: 'Merch',
          price: 35000,
          quota: 10,
          sold: 4,
          rating: 4.7,
          desc: 'Kanvas drill tebal warna sage-cream dengan kantong dalam untuk botol minum dan muat laptop 14 inch.',
          variants: ['Broken White', 'Sage Green'],
          image: 'https://images.unsplash.com/photo-1597484661643-2f5fef640dd1?auto=format&fit=crop&w=600&q=80'
        },
        {
          id: 'p5',
          name: 'Kopi Susu Gula Aren',
          category: 'Minuman',
          price: 16000,
          quota: 18,
          sold: 18,
          rating: 4.8,
          desc: 'Espresso house blend dengan susu segar dan gula aren organik. Pas untuk begadang tugas.',
          variants: ['Es (Less Sweet)', 'Es (Normal)'],
          image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80'
        },
        {
          id: 'p6',
          name: 'Kardigan Rajut Thrift (Mint)',
          category: 'Thrift',
          price: 45000,
          quota: 1,
          sold: 0,
          rating: 5.0,
          desc: 'Kondisi 95% seperti baru, sudah dicuci wangi & disetrika uap. Ukuran fit to L.',
          variants: ['Fit to L (1 pcs)'],
          image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=600&q=80'
        }
      ],
      orders: [
        {
          code: 'KN-8421',
          buyer: 'Nadia Putri',
          time: '12 menit lalu',
          status: 'Siap Diambil',
          total: 33000,
          items: [
            { name: 'Matcha Latte Oat', qty: 1, variant: 'Es (Less Sugar)', price: 18000 },
            { name: 'Risoles Mayo Lumer (Isi 4)', qty: 1, variant: 'Original Mayo', price: 15000 }
          ]
        },
        {
          code: 'KN-8415',
          buyer: 'Raka Pratama',
          time: '4 menit lalu',
          status: 'Menunggu Verifikasi',
          total: 22000,
          items: [
            { name: 'Rice Bowl Chicken Teriyaki', qty: 1, variant: 'Pedas Manis', price: 22000 }
          ]
        }
      ],
      checkoutData: {
        name: '',
        phone: '',
        pickup: 'Batch Siang (12.00 - 13.30 WIB)',
        method: 'QRIS',
        proofUploaded: false,
        proofName: ''
      }
    };

    // ===== UTILITAS =====
    function formatRupiah(n) {
      return 'Rp' + Number(n || 0).toLocaleString('id-ID');
    }

    function showToast(msg, type = 'success') {
      const container = document.getElementById('toast-container');
      const colors = {
        success: 'bg-kn-primary text-white',
        warning: 'bg-[#9E5422] text-white',
        info: 'bg-kn-deep text-white'
      };
      const el = document.createElement('div');
      el.className = `pointer-events-auto px-4 py-2.5 rounded-2xl shadow-float text-xs font-semibold flex items-center gap-2 animate-slide-up ${colors[type] || colors.success}`;
      el.innerHTML = `<i data-lucide="${type === 'warning' ? 'alert-circle' : 'check-circle-2'}" class="w-4 h-4 shrink-0"></i><span>${msg}</span>`;
      container.appendChild(el);
      if (window.lucide) lucide.createIcons();
      setTimeout(() => el.remove(), 2800);
    }

    function triggerConfetti() {
      const layer = document.getElementById('confetti-layer');
      const palette = ['#2E5A27', '#5F8D4E', '#A4BE7B', '#F59E0B', '#FCE8EC'];
      for (let i = 0; i < 36; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.left = Math.random() * 100 + 'vw';
        piece.style.backgroundColor = palette[i % palette.length];
        piece.style.animationDelay = Math.random() * 0.6 + 's';
        layer.appendChild(piece);
        setTimeout(() => piece.remove(), 3200);
      }
    }

    function copyText(text, label = 'Disalin ke clipboard!') {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
      showToast(label, 'info');
    }

    function formatCountdown(sec) {
      const h = String(Math.floor(sec / 3600)).padStart(2, '0');
      const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
      const s = String(sec % 60).padStart(2, '0');
      return `${h}:${m}:${s}`;
    }

    function loadUser() {
      try {
        const saved = localStorage.getItem('kn_current_user');
        if (saved) state.currentUser = JSON.parse(saved);
      } catch (e) {}
    }

    function saveUser(user) {
      state.currentUser = user;
      try {
        if (user) localStorage.setItem('kn_current_user', JSON.stringify(user));
        else localStorage.removeItem('kn_current_user');
      } catch (e) {}
    }

    // ===== MODAL =====
    function showModalShell(html, maxWidth = 'max-w-md') {
      const root = document.getElementById('modal-root');
      root.className = 'fixed inset-0 z-40 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-kn-deep/45 backdrop-blur-[2px] animate-fade-in';
      root.innerHTML = `
        <div class="w-full ${maxWidth} max-h-[90vh] overflow-y-auto bg-kn-surface rounded-t-3xl sm:rounded-3xl shadow-float p-5 animate-slide-up relative">
          ${html}
        </div>
      `;
      root.onclick = (e) => { if (e.target === root) closeModal(); };
      if (window.lucide) lucide.createIcons();
    }

    function closeModal() {
      stopCamera();
      const root = document.getElementById('modal-root');
      root.className = 'hidden fixed inset-0 z-40';
      root.innerHTML = '';
    }

    // ===== AUTENTIKASI =====
    function openAuthModal(tab = 'login', afterLogin = null) {
      window._afterAuthCallback = afterLogin;
      const isLogin = tab === 'login';
      showModalShell(`
        <div class="flex items-center justify-between mb-4">
          <div class="flex items-center gap-2.5">
            ${getKNLogoSVG(34)}
            <div>
              <h3 class="font-bold text-base text-kn-deep">${isLogin ? 'Masuk ke K.N' : 'Daftar Akun K.N'}</h3>
              <p class="text-[11.5px] text-kn-muted">Nikmati kemudahan Pre-Order kampus</p>
            </div>
          </div>
          <button onclick="closeModal()" class="p-2 rounded-xl bg-kn-bgSoft text-kn-muted hover:text-kn-deep">
            <i data-lucide="x" class="w-4 h-4"></i>
          </button>
        </div>

        <div class="grid grid-cols-2 gap-1.5 bg-kn-bgSoft p-1 rounded-2xl mb-4">
          <button onclick="openAuthModal('login', window._afterAuthCallback)" class="py-2 rounded-xl text-xs font-bold transition ${isLogin ? 'bg-kn-surface text-kn-primary shadow-sm' : 'text-kn-muted'}">Masuk</button>
          <button onclick="openAuthModal('register', window._afterAuthCallback)" class="py-2 rounded-xl text-xs font-bold transition ${!isLogin ? 'bg-kn-surface text-kn-primary shadow-sm' : 'text-kn-muted'}">Daftar</button>
        </div>

        <form onsubmit="handleAuthSubmit(event, '${tab}')" class="space-y-3">
          ${!isLogin ? `
            <div>
              <label class="block text-xs font-semibold text-kn-deep mb-1">Daftar Sebagai</label>
              <div class="grid grid-cols-2 gap-2">
                <label class="cursor-pointer">
                  <input type="radio" name="authRole" value="buyer" checked onchange="toggleShopField(false)" class="peer sr-only" />
                  <div class="p-2.5 rounded-xl border border-kn-border peer-checked:border-kn-primary peer-checked:bg-kn-sageLight text-center text-xs font-bold text-kn-deep">Pembeli</div>
                </label>
                <label class="cursor-pointer">
                  <input type="radio" name="authRole" value="seller" onchange="toggleShopField(true)" class="peer sr-only" />
                  <div class="p-2.5 rounded-xl border border-kn-border peer-checked:border-kn-primary peer-checked:bg-kn-sageLight text-center text-xs font-bold text-kn-deep">Penjual</div>
                </label>
              </div>
            </div>
            <div>
              <label class="block text-xs font-semibold text-kn-deep mb-1">Nama Lengkap</label>
              <input name="name" required placeholder="Contoh: Nadia Putri" class="w-full px-3.5 py-2.5 rounded-xl border border-kn-border bg-kn-cream focus:outline-none focus:border-kn-primary text-sm" />
            </div>
            <div id="shop-field" class="hidden">
              <label class="block text-xs font-semibold text-kn-deep mb-1">Nama Toko / Lapak PO</label>
              <input name="shopName" placeholder="Contoh: Dapur Sanny" class="w-full px-3.5 py-2.5 rounded-xl border border-kn-border bg-kn-cream focus:outline-none focus:border-kn-primary text-sm" />
            </div>
          ` : ''}
          <div>
            <label class="block text-xs font-semibold text-kn-deep mb-1">Email / No. WhatsApp</label>
            <input name="email" required placeholder="nama@kampus.ac.id atau 0812..." class="w-full px-3.5 py-2.5 rounded-xl border border-kn-border bg-kn-cream focus:outline-none focus:border-kn-primary text-sm" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-kn-deep mb-1">Kata Sandi</label>
            <input name="password" type="password" required placeholder="Minimal 6 karakter" class="w-full px-3.5 py-2.5 rounded-xl border border-kn-border bg-kn-cream focus:outline-none focus:border-kn-primary text-sm" />
          </div>
          <button type="submit" class="btn-press w-full py-3 rounded-2xl bg-kn-primary hover:bg-kn-deep text-white font-bold text-sm shadow-soft mt-2">
            ${isLogin ? 'Masuk Sekarang' : 'Buat Akun Sekarang'}
          </button>
        </form>
      `);
    }

    function toggleShopField(show) {
      const el = document.getElementById('shop-field');
      if (el) el.classList.toggle('hidden', !show);
    }

    // ===== DATA AKUN (tersimpan di browser ini) =====
    function readStore(key) {
      try { return JSON.parse(localStorage.getItem(key)) || {}; } catch (e) { return {}; }
    }

    async function hashText(text) {
      if (!window.crypto?.subtle) return btoa(encodeURIComponent(text));
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
      return Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2, '0')).join('');
    }

    async function handleAuthSubmit(e, mode) {
      e.preventDefault();
      const form = e.target;
      const email = form.email.value.trim().toLowerCase();
      const password = form.password.value;
      const accounts = readStore('kn_accounts');
      const hash = await hashText(password);
      let user;

      if (mode === 'register') {
        if (accounts[email]) return showToast('Akun sudah terdaftar, silakan masuk.', 'warning');
        if (password.length < 6) return showToast('Kata sandi minimal 6 karakter.', 'warning');
        const role = form.authRole.value;
        const name = form.name.value.trim();
        const shopName = role === 'seller' ? (form.shopName.value.trim() || `Lapak ${name}`) : '';
        user = { name, email, role, shopName };
        accounts[email] = { ...user, hash };
        try { localStorage.setItem('kn_accounts', JSON.stringify(accounts)); }
        catch (err) { return showToast('Akun gagal disimpan di browser ini.', 'warning'); }
      } else {
        if (!accounts[email]) return showToast('Akun belum tersedia, silakan daftar terlebih dahulu.', 'warning');
        if (accounts[email].hash !== hash) return showToast('Kata sandi salah.', 'warning');
        const { hash: _, ...data } = accounts[email];
        user = data;
      }

      saveUser(user);
      state.favorites = readStore('kn_favorites')[email] || [];
      state.checkoutData.name = user.name;
      state.role = user.role;
      state.buyerTab = 'home';
      state.sellerTab = 'dashboard';
      closeModal();
      showToast(`Selamat datang, ${user.name}!`);
      render();

      if (typeof window._afterAuthCallback === 'function') {
        const cb = window._afterAuthCallback;
        window._afterAuthCallback = null;
        cb();
      }
    }

    function logoutUser() {
      saveUser(null);
      state.favorites = [];
      state.cart = [];
      state.role = 'buyer';
      state.buyerTab = 'home';
      showToast('Berhasil keluar. Sampai jumpa!', 'info');
      render();
    }

    // ===== NAVIGASI =====
    function switchRole(newRole) { state.role = newRole; render(); }
    function switchBuyerTab(tab) { state.buyerTab = tab; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    function switchSellerTab(tab) { state.sellerTab = tab; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }

    function updateChrome() {
      const desktopSlot = document.getElementById('desktop-logo-slot');
      if (desktopSlot && !desktopSlot.querySelector('svg')) {
        desktopSlot.insertAdjacentHTML('afterbegin', getKNLogoSVG(40));
      }
      const mobileSlot = document.getElementById('mobile-logo-slot');
      if (mobileSlot && !mobileSlot.querySelector('svg')) {
        mobileSlot.insertAdjacentHTML('afterbegin', getKNLogoSVG(36));
      }

      const badgeText = state.currentUser ? (state.role === 'seller' ? 'Penjual' : 'Pembeli') : 'Tamu';
      const roleBadge = document.getElementById('role-badge');
      const desktopRoleBadge = document.getElementById('desktop-role-badge');
      if (roleBadge) roleBadge.textContent = badgeText;
      if (desktopRoleBadge) desktopRoleBadge.textContent = badgeText;

      const subtitle = document.getElementById('header-subtitle');
      if (subtitle) {
        subtitle.textContent = state.role === 'seller'
          ? (state.currentUser?.shopName || 'Dasbor Pengelola PO')
          : 'Temukan PO kampus favoritmu';
      }

      const actions = document.getElementById('header-actions');
      if (actions) {
        if (!state.currentUser) {
          actions.innerHTML = `
            <button onclick="openAuthModal('login')" class="btn-press px-3 py-1.5 rounded-xl border border-kn-border bg-kn-surface text-kn-deep text-xs font-semibold hover:bg-kn-bgSoft">Masuk</button>
            <button onclick="openAuthModal('register')" class="btn-press px-3 py-1.5 rounded-xl bg-kn-primary text-white text-xs font-semibold hover:bg-kn-deep">Daftar</button>
          `;
        } else {
          const nextRole = state.role === 'buyer' ? 'seller' : 'buyer';
          actions.innerHTML = `
            <button onclick="switchRole('${nextRole}')" class="btn-press flex lg:hidden items-center gap-1.5 px-3 py-1.5 rounded-xl bg-kn-sageLight text-kn-primary text-xs font-bold">
              <i data-lucide="repeat" class="w-3.5 h-3.5"></i><span class="hidden sm:inline">${nextRole === 'seller' ? 'Mode Penjual' : 'Mode Pembeli'}</span>
            </button>
            <button onclick="logoutUser()" class="btn-press p-2 rounded-xl bg-kn-bgSoft text-kn-muted hover:text-kn-blushText" title="Keluar">
              <i data-lucide="log-out" class="w-4 h-4"></i>
            </button>
          `;
        }
      }

      const buyerItems = [
        { id: 'home', label: 'Beranda', icon: 'home' },
        { id: 'favorites', label: 'Favorit', icon: 'heart' },
        { id: 'track', label: 'Lacak', icon: 'package-search' },
        { id: 'profile', label: 'Akun', icon: 'user' }
      ];
      const sellerItems = [
        { id: 'dashboard', label: 'Dasbor', icon: 'layout-dashboard' },
        { id: 'orders', label: 'Pesanan', icon: 'clipboard-list' },
        { id: 'products', label: 'Produk', icon: 'shopping-bag' }
      ];
      const items = state.role === 'buyer' ? buyerItems : sellerItems;
      const activeId = state.role === 'buyer' ? state.buyerTab : state.sellerTab;

      const pageTitle = document.getElementById('desktop-page-title');
      const found = items.find(i => i.id === activeId);
      if (pageTitle && found) pageTitle.textContent = found.label;

      const dNav = document.getElementById('desktop-nav');
      if (dNav) {
        dNav.innerHTML = items.map(item => `
          <button onclick="${state.role === 'buyer' ? `switchBuyerTab('${item.id}')` : `switchSellerTab('${item.id}')`}"
            class="btn-press w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-semibold transition ${activeId === item.id ? 'bg-kn-primary text-white shadow-soft' : 'text-kn-muted hover:bg-kn-bgSoft hover:text-kn-deep'}">
            <i data-lucide="${item.icon}" class="w-4 h-4"></i>
            <span>${item.label}</span>
          </button>
        `).join('');
      }

      const dFoot = document.getElementById('desktop-sidebar-footer');
      if (dFoot) {
        dFoot.innerHTML = state.currentUser ? `
          <div class="p-3 rounded-2xl bg-kn-bgSoft">
            <p class="text-xs font-bold text-kn-deep truncate">${state.currentUser.name}</p>
            <p class="text-[11px] text-kn-muted truncate">${state.currentUser.email}</p>
          </div>
          <button onclick="switchRole('${state.role === 'buyer' ? 'seller' : 'buyer'}')" class="btn-press w-full py-2 rounded-xl bg-kn-sageLight text-kn-primary text-xs font-bold">
            Beralih ke ${state.role === 'buyer' ? 'Penjual' : 'Pembeli'}
          </button>
        ` : `
          <button onclick="openAuthModal('login')" class="btn-press w-full py-2.5 rounded-xl bg-kn-primary text-white text-xs font-bold">Masuk / Daftar</button>
        `;
      }

      const bNav = document.getElementById('bottom-nav');
      if (bNav) {
        bNav.innerHTML = items.map(item => {
          const isActive = activeId === item.id;
          return `
            <button onclick="${state.role === 'buyer' ? `switchBuyerTab('${item.id}')` : `switchSellerTab('${item.id}')`}"
              class="btn-press flex flex-col items-center gap-1 px-3 py-1.5 rounded-2xl transition ${isActive ? 'text-kn-primary bg-kn-sageLight/80' : 'text-kn-muted'}">
              <i data-lucide="${item.icon}" class="w-5 h-5"></i>
              <span class="text-[11px] font-semibold">${item.label}</span>
            </button>
          `;
        }).join('');
      }

      const cartBar = document.getElementById('floating-cart');
      const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
      const totalPrice = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
      if (cartBar) {
        if (state.role === 'buyer' && totalQty > 0) {
          cartBar.classList.remove('hidden');
          document.getElementById('cart-count-badge').textContent = totalQty;
          document.getElementById('cart-total-price').textContent = formatRupiah(Math.max(0, totalPrice - state.discount));
        } else {
          cartBar.classList.add('hidden');
        }
      }
    }

    function render() {
      updateChrome();
      const container = document.getElementById('app-content');
      if (!container) return;
      const view = state.role + (state.role === 'buyer' ? state.buyerTab : state.sellerTab) + state.categoryFilter;
      container.classList.toggle('view-enter', view !== window._view);
      window._view = view;
      const typing = document.activeElement?.matches('input[oninput]');
      const caret = typing ? document.activeElement.selectionStart : 0;

      if (state.role === 'buyer') {
        if (state.buyerTab === 'home') container.innerHTML = renderBuyerHome();
        else if (state.buyerTab === 'favorites') container.innerHTML = renderBuyerFavorites();
        else if (state.buyerTab === 'track') container.innerHTML = renderBuyerTrack();
        else container.innerHTML = renderBuyerProfile();
      } else {
        if (state.sellerTab === 'dashboard') container.innerHTML = renderSellerDashboard();
        else if (state.sellerTab === 'orders') container.innerHTML = renderSellerOrders();
        else container.innerHTML = renderSellerProducts();
      }
      if (window.lucide) lucide.createIcons();
      if (typing) {
        const input = container.querySelector('input[oninput]');
        input?.focus();
        input?.setSelectionRange(caret, caret);
      }
      const count = state.cart.reduce((s, i) => s + i.qty, 0);
      if (count > (window._count || 0)) {
        const bar = document.querySelector('#floating-cart button');
        bar.classList.remove('bump'); void bar.offsetWidth; bar.classList.add('bump');
      }
      window._count = count;
    }

    // ===== BERANDA =====
    function renderBuyerHome() {
      const greeting = state.currentUser ? `Hai, ${state.currentUser.name}!` : 'Hai, Sahabat K.N!';
      const categories = ['Semua', 'Makanan', 'Minuman', 'Merch', 'Thrift'];
      const filtered = state.products.filter(p => {
        const matchCat = state.categoryFilter === 'Semua' || p.category === state.categoryFilter;
        const matchSearch = p.name.toLowerCase().includes(state.searchQuery.toLowerCase());
        return matchCat && matchSearch;
      });
      const featured = state.products.slice(0, 3);

      return `
        <div class="px-4 lg:px-8 py-5 space-y-5">
          <div class="relative overflow-hidden rounded-3xl text-white p-5 sm:p-6 shadow-soft min-h-[190px] flex flex-col justify-between">
            <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80"
              onerror="this.src='${imgFallback('K.N PO Kilat')}'"
              alt="Banner PO Kampus K.N"
              class="absolute inset-0 w-full h-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-br from-[#1E3E1A]/90 via-[#2E5A27]/80 to-[#1E3E1A]/65"></div>

            <div class="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div class="space-y-1.5">
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-[11px] font-semibold">
                  <span class="w-2 h-2 rounded-full ${state.poOpen ? 'bg-[#A4BE7B] animate-pulse' : 'bg-red-300'}"></span>
                  ${state.poOpen ? 'PO Batch #12 Sedang Dibuka' : 'PO Batch #12 Ditutup'}
                </span>
                <h2 class="text-xl sm:text-2xl font-bold leading-snug drop-shadow-sm">${greeting}</h2>
                <p class="text-xs sm:text-sm text-white/90 max-w-md leading-relaxed">Pesan makanan, minuman, merch & thrift kampus lebih cepat tanpa takut kehabisan kuota.</p>
              </div>
              <div class="bg-white/18 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-3 text-center shrink-0">
                <p class="text-[11px] text-white/85 font-medium">Tutup Otomatis Dalam</p>
                <p id="po-countdown" class="font-bold text-lg tracking-wider mt-0.5">${formatCountdown(state.countdownSeconds)}</p>
              </div>
            </div>
          </div>

          <div class="space-y-3">
            <div class="relative">
              <i data-lucide="search" class="w-4 h-4 text-kn-muted absolute left-3.5 top-1/2 -translate-y-1/2"></i>
              <input value="${state.searchQuery}" oninput="state.searchQuery = this.value; render();" placeholder="Cari matcha, risoles, tote bag..."
                class="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-kn-surface border border-kn-border text-sm focus:outline-none focus:border-kn-primary shadow-sm" />
            </div>
            <div class="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              ${categories.map(cat => `
                <button onclick="state.categoryFilter = '${cat}'; render();"
                  class="btn-press shrink-0 px-4 py-2 rounded-2xl text-xs font-semibold transition ${state.categoryFilter === cat ? 'bg-kn-primary text-white shadow-soft' : 'bg-kn-surface text-kn-muted border border-kn-border hover:bg-kn-bgSoft'}">
                  ${cat}
                </button>
              `).join('')}
            </div>
          </div>

          ${state.categoryFilter === 'Semua' && !state.searchQuery ? `
            <div class="space-y-2.5">
              <div class="flex items-center justify-between">
                <h3 class="font-bold text-[15px] text-kn-deep flex items-center gap-1.5">
                  <i data-lucide="flame" class="w-4 h-4 text-amber-500"></i> Paling Laris Batch Ini
                </h3>
                <span class="text-[11.5px] font-medium text-kn-muted">Geser untuk lihat</span>
              </div>
              <div class="flex gap-3 overflow-x-auto no-scrollbar pb-1">
                ${featured.map(item => `
                  <div onclick="openProductModal('${item.id}')" class="btn-press shrink-0 w-60 bg-kn-surface border border-kn-border rounded-2xl p-2.5 flex items-center gap-3 shadow-card cursor-pointer">
                    <img src="${item.image}" onerror="this.src='${imgFallback(item.name)}'" alt="${item.name}" class="w-16 h-16 rounded-xl object-cover shrink-0" />
                    <div class="min-w-0 space-y-0.5">
                      <span class="text-[10.5px] font-bold text-kn-primary">${item.category}</span>
                      <p class="font-bold text-xs text-kn-deep truncate">${item.name}</p>
                      <p class="font-bold text-xs text-kn-mid">${formatRupiah(item.price)}</p>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <div class="space-y-2.5">
            <h3 class="font-bold text-[15px] text-kn-deep">Daftar Menu PO</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              ${filtered.length === 0 ? `
                <div class="col-span-full py-12 text-center bg-kn-surface/80 rounded-3xl border border-kn-border">
                  <p class="font-bold text-kn-deep">Produk tidak ditemukan</p>
                  <p class="text-xs text-kn-muted mt-1">Coba kata kunci atau kategori lain ya.</p>
                </div>
              ` : filtered.map(p => renderProductCard(p)).join('')}
            </div>
          </div>
        </div>
      `;
    }

    // ===== KARTU PRODUK =====
    function renderProductCard(p) {
      const remaining = Math.max(0, p.quota - p.sold);
      const isSoldOut = remaining === 0;
      const pct = Math.min(100, Math.round((p.sold / Math.max(1, p.quota)) * 100));
      const isFav = state.favorites.includes(p.id);

      return `
        <div class="product-card bg-kn-surface rounded-3xl border border-kn-border overflow-hidden shadow-card flex flex-col">
          <div class="relative h-44 bg-kn-bgSoft overflow-hidden cursor-pointer" onclick="openProductModal('${p.id}')">
            <img src="${p.image}" onerror="this.src='${imgFallback(p.name)}'" alt="${p.name}"
              class="w-full h-full object-cover ${isSoldOut ? 'grayscale opacity-65' : ''}" />
            <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold shadow-sm ${CATEGORY_COLORS[p.category] || 'bg-kn-sageLight text-kn-primary'}">${p.category}</span>
            <button onclick="event.stopPropagation(); toggleFavorite('${p.id}')" aria-label="Favorit"
              class="btn-press absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm">
              <i data-lucide="heart" class="w-4 h-4 ${isFav ? 'fill-rose-500 text-rose-500' : 'text-kn-muted'}"></i>
            </button>
            ${isSoldOut ? `
              <div class="absolute inset-0 bg-kn-deep/45 flex items-center justify-center">
                <span class="px-3.5 py-1 rounded-full bg-white text-kn-deep font-bold text-xs shadow">Kuota Penuh</span>
              </div>
            ` : ''}
          </div>
          <div class="p-4 flex-1 flex flex-col justify-between space-y-3">
            <div class="space-y-1 cursor-pointer" onclick="openProductModal('${p.id}')">
              <div class="flex items-start justify-between gap-2">
                <h4 class="font-bold text-sm text-kn-deep leading-snug">${p.name}</h4>
                <span class="inline-flex items-center gap-0.5 text-[11px] font-bold text-amber-600 shrink-0">
                  <i data-lucide="star" class="w-3 h-3 fill-amber-400 text-amber-400"></i> ${p.rating}
                </span>
              </div>
              <p class="text-[11.5px] text-kn-muted line-clamp-2 leading-relaxed">${p.desc}</p>
            </div>
            <div class="space-y-2.5">
              <div class="space-y-1">
                <div class="flex justify-between text-[11px] font-medium">
                  <span class="${remaining <= 3 && !isSoldOut ? 'text-kn-peachText font-bold' : 'text-kn-muted'}">
                    ${isSoldOut ? 'Habis dipesan' : `Sisa ${remaining} slot`}
                  </span>
                  <span class="text-kn-muted">${p.sold}/${p.quota}</span>
                </div>
                <div class="h-1.5 w-full rounded-full bg-kn-bgSoft overflow-hidden">
                  <div class="h-full rounded-full ${isSoldOut ? 'bg-kn-muted' : remaining <= 3 ? 'bg-[#D97706]' : 'bg-kn-mid'}" style="width: ${pct}%"></div>
                </div>
              </div>
              <div class="flex items-center justify-between pt-1">
                <span class="font-bold text-base text-kn-primary">${formatRupiah(p.price)}</span>
                <button ${isSoldOut || !state.poOpen ? 'disabled' : ''} onclick="openProductModal('${p.id}')"
                  class="btn-press px-3.5 py-2 rounded-xl text-xs font-bold transition ${isSoldOut || !state.poOpen ? 'bg-kn-bgSoft text-kn-muted cursor-not-allowed' : 'bg-kn-primary hover:bg-kn-deep text-white shadow-soft'}">
                  ${isSoldOut ? 'Penuh' : '+ Pesan'}
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function toggleFavorite(id) {
      if (!state.currentUser) {
        showToast('Silakan login dulu untuk menambahkan favorit.', 'warning');
        openAuthModal('login', () => { if (!state.favorites.includes(id)) toggleFavorite(id); });
        return;
      }
      if (state.favorites.includes(id)) {
        state.favorites = state.favorites.filter(x => x !== id);
        showToast('Dihapus dari favorit', 'info');
      } else {
        state.favorites.push(id);
        showToast('Disimpan ke favorit!');
      }
      try {
        const all = readStore('kn_favorites');
        all[state.currentUser.email] = state.favorites;
        localStorage.setItem('kn_favorites', JSON.stringify(all));
      } catch (e) {}
      render();
    }

    // ===== FAVORIT =====
    function renderBuyerFavorites() {
      const favProducts = state.products.filter(p => state.favorites.includes(p.id));
      return `
        <div class="px-4 lg:px-8 py-5 space-y-5">
          <div>
            <h2 class="text-xl font-bold text-kn-deep">Favorit Kamu</h2>
            <p class="text-xs text-kn-muted mt-0.5">Kumpulan menu PO yang kamu simpan untuk dipesan nanti.</p>
          </div>
          ${favProducts.length === 0 ? `
            <div class="bg-kn-surface/90 border border-kn-border rounded-3xl p-8 text-center shadow-card space-y-3">
              <div class="w-14 h-14 mx-auto rounded-2xl bg-kn-sageLight flex items-center justify-center text-kn-primary">
                <i data-lucide="heart" class="w-7 h-7"></i>
              </div>
              <div>
                <h3 class="font-bold text-base text-kn-deep">Belum Ada Favorit</h3>
                <p class="text-xs text-kn-muted mt-1 max-w-xs mx-auto">Kamu belum menambahkan barang ke dalam favorit. Tekan ikon hati pada menu yang kamu suka di Beranda.</p>
              </div>
              <button onclick="switchBuyerTab('home')" class="btn-press inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-kn-primary text-white text-xs font-bold">
                <i data-lucide="store" class="w-4 h-4"></i> Lihat Menu PO
              </button>
            </div>
          ` : `
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              ${favProducts.map(p => renderProductCard(p)).join('')}
            </div>
          `}
        </div>
      `;
    }

    // ===== LACAK PESANAN =====
    function renderBuyerTrack() {
      const userOrders = state.hasUserCheckedOut
        ? state.orders.filter(o => state.userOrderCodes.includes(o.code))
        : [];

      return `
        <div class="px-4 lg:px-8 py-5 space-y-5">
          <div>
            <h2 class="text-xl font-bold text-kn-deep">Lacak Pesanan</h2>
            <p class="text-xs text-kn-muted mt-0.5">Pantau status pesanan PO kamu secara real-time.</p>
          </div>
          ${userOrders.length === 0 ? `
            <div class="bg-kn-surface/90 border border-kn-border rounded-3xl p-8 text-center shadow-card space-y-3">
              <div class="w-14 h-14 mx-auto rounded-2xl bg-kn-bgSoft flex items-center justify-center text-kn-primary">
                <i data-lucide="package-open" class="w-7 h-7"></i>
              </div>
              <div>
                <h3 class="font-bold text-base text-kn-deep">Pesanan Belum Tersedia</h3>
                <p class="text-xs text-kn-muted mt-1 max-w-xs mx-auto">Silakan pilih menu favoritmu dan lakukan checkout terlebih dahulu untuk melacak status pesanan.</p>
              </div>
              <button onclick="switchBuyerTab('home')" class="btn-press inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-kn-primary text-white text-xs font-bold">
                <i data-lucide="shopping-bag" class="w-4 h-4"></i> Lihat Menu PO
              </button>
            </div>
          ` : userOrders.map(order => {
            const currentIdx = STATUS_STEPS.findIndex(s => s.key === order.status);
            return `
              <div class="bg-kn-surface rounded-3xl border border-kn-border p-5 shadow-card space-y-4">
                <div class="flex items-start justify-between gap-2">
                  <div>
                    <div class="flex items-center gap-2">
                      <span class="font-bold text-base text-kn-deep">${order.code}</span>
                      <span class="px-2.5 py-0.5 rounded-full bg-kn-sageLight text-kn-primary text-[11px] font-bold">${order.status}</span>
                    </div>
                    <p class="text-xs text-kn-muted mt-0.5">${order.buyer} · ${order.time}</p>
                  </div>
                  <button onclick="copyText('${order.code}', 'Kode pesanan disalin!')" class="btn-press p-2 rounded-xl bg-kn-bgSoft text-kn-muted hover:text-kn-deep">
                    <i data-lucide="copy" class="w-4 h-4"></i>
                  </button>
                </div>
                <div class="bg-kn-cream rounded-2xl p-3 space-y-1.5">
                  ${order.items.map(it => `
                    <div class="flex justify-between text-xs">
                      <span class="text-kn-deep font-medium">${it.qty}x ${it.name} <span class="text-kn-muted">(${it.variant})</span></span>
                      <span class="font-semibold text-kn-deep">${formatRupiah(it.price * it.qty)}</span>
                    </div>
                  `).join('')}
                </div>
                <div class="space-y-3 pl-1">
                  ${STATUS_STEPS.map((step, idx) => {
                    const done = idx <= currentIdx;
                    const active = idx === currentIdx;
                    return `
                      <div class="flex items-start gap-3">
                        <div class="w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${done ? 'bg-kn-primary text-white' : 'bg-kn-bgSoft text-kn-muted'}">
                          <i data-lucide="${done && !active ? 'check' : step.icon}" class="w-3.5 h-3.5"></i>
                        </div>
                        <div class="pt-0.5">
                          <p class="text-xs font-bold ${done ? 'text-kn-deep' : 'text-kn-muted'}">${step.key}</p>
                          ${active ? `<p class="text-[11.5px] text-kn-muted mt-0.5">${step.desc}</p>` : ''}
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    // ===== AKUN =====
    function renderBuyerProfile() {
      if (!state.currentUser) {
        return `
          <div class="px-4 lg:px-8 py-8 max-w-md mx-auto">
            <div class="bg-kn-surface rounded-3xl border border-kn-border p-7 text-center shadow-card space-y-4">
              <div class="mx-auto w-fit">${getKNLogoSVG(64)}</div>
              <div>
                <h2 class="text-lg font-bold text-kn-deep">Hai, Sahabat K.N!</h2>
                <p class="text-xs text-kn-muted mt-1">Masuk atau daftar akun agar proses checkout, pembayaran, dan pelacakan pesanan makin praktis.</p>
              </div>
              <div class="grid grid-cols-2 gap-2.5 pt-2">
                <button onclick="openAuthModal('login')" class="btn-press py-2.5 rounded-2xl border border-kn-border font-bold text-xs text-kn-deep">Masuk</button>
                <button onclick="openAuthModal('register')" class="btn-press py-2.5 rounded-2xl bg-kn-primary text-white font-bold text-xs">Daftar</button>
              </div>
            </div>
          </div>
        `;
      }
      return `
        <div class="px-4 lg:px-8 py-5 max-w-lg mx-auto space-y-4">
          <div class="bg-kn-surface rounded-3xl border border-kn-border p-5 shadow-card flex items-center gap-4">
            <div class="w-14 h-14 rounded-2xl bg-kn-sageLight flex items-center justify-center text-kn-primary font-bold text-xl">
              ${state.currentUser.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 class="font-bold text-base text-kn-deep">${state.currentUser.name}</h2>
              <p class="text-xs text-kn-muted">${state.currentUser.email}</p>
              <span class="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-kn-sageLight text-kn-primary text-[11px] font-bold">
                Akun ${state.currentUser.role === 'seller' ? 'Penjual' : 'Pembeli'}
              </span>
            </div>
          </div>
          <div class="bg-kn-surface rounded-3xl border border-kn-border p-2 shadow-card space-y-1">
            <button onclick="switchRole('seller')" class="btn-press w-full flex items-center justify-between px-4 py-3 rounded-2xl hover:bg-kn-bgSoft text-sm font-semibold text-kn-deep">
              <span class="flex items-center gap-3"><i data-lucide="store" class="w-4 h-4 text-kn-primary"></i> Buka Dasbor Penjual</span>
              <i data-lucide="chevron-right" class="w-4 h-4 text-kn-muted"></i>
            </button>
            <button onclick="logoutUser()" class="btn-press w-full flex items-center justify-between px-4 py-3 rounded-2xl hover:bg-kn-blush/50 text-sm font-semibold text-kn-blushText">
              <span class="flex items-center gap-3"><i data-lucide="log-out" class="w-4 h-4"></i> Keluar Akun</span>
            </button>
          </div>
        </div>
      `;
    }

    // ===== DETAIL PRODUK & CHECKOUT =====
    function openProductModal(id) {
      const p = state.products.find(x => x.id === id);
      if (!p) return;
      showModalShell(`
        <div class="space-y-4">
          <div class="relative h-52 rounded-2xl overflow-hidden bg-kn-bgSoft">
            <img src="${p.image}" onerror="this.src='${imgFallback(p.name)}'" class="w-full h-full object-cover" />
            <button onclick="closeModal()" class="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow">
              <i data-lucide="x" class="w-4 h-4 text-kn-deep"></i>
            </button>
          </div>
          <div>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${CATEGORY_COLORS[p.category]}">${p.category}</span>
            <h3 class="font-bold text-lg text-kn-deep mt-2">${p.name}</h3>
            <p class="font-bold text-base text-kn-primary mt-0.5">${formatRupiah(p.price)}</p>
            <p class="text-xs text-kn-muted mt-2 leading-relaxed">${p.desc}</p>
          </div>
          <form onsubmit="addToCartSubmit(event, '${p.id}')" class="space-y-3">
            <div>
              <label class="block text-xs font-bold text-kn-deep mb-1.5">Pilih Varian</label>
              <div class="flex flex-wrap gap-2">
                ${p.variants.map((v, i) => `
                  <label class="cursor-pointer">
                    <input type="radio" name="variant" value="${v}" ${i === 0 ? 'checked' : ''} class="peer sr-only" />
                    <span class="inline-block px-3 py-1.5 rounded-xl border border-kn-border peer-checked:border-kn-primary peer-checked:bg-kn-sageLight text-xs font-semibold text-kn-deep">${v}</span>
                  </label>
                `).join('')}
              </div>
            </div>
            <button type="submit" class="btn-press w-full py-3 rounded-2xl bg-kn-primary hover:bg-kn-deep text-white font-bold text-sm shadow-soft">
              Tambah ke Keranjang · ${formatRupiah(p.price)}
            </button>
          </form>
        </div>
      `);
    }

    function addToCartSubmit(e, id) {
      e.preventDefault();
      const p = state.products.find(x => x.id === id);
      const variant = e.target.variant.value;
      const existing = state.cart.find(c => c.id === id && c.variant === variant);
      if (existing) existing.qty += 1;
      else state.cart.push({ id: p.id, name: p.name, price: p.price, variant, qty: 1 });
      closeModal();
      showToast(`${p.name} masuk keranjang!`);
      render();
    }

    function openCheckoutModal(step = 1) {
      if (!state.currentUser) {
        showToast('Silakan masuk atau daftar terlebih dahulu sebelum checkout.', 'warning');
        openAuthModal('login', () => openCheckoutModal(1));
        return;
      }
      if (state.cart.length === 0) return;
      const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
      const total = Math.max(0, subtotal - state.discount);

      showModalShell(`
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="font-bold text-base text-kn-deep">Checkout PO · Langkah ${step}/2</h3>
            <button onclick="closeModal()" class="p-2 rounded-xl bg-kn-bgSoft"><i data-lucide="x" class="w-4 h-4"></i></button>
          </div>
          ${step === 1 ? `
            <div class="space-y-2 max-h-40 overflow-y-auto pr-1">
              ${state.cart.map((item, idx) => `
                <div class="flex items-center justify-between bg-kn-cream p-2.5 rounded-2xl text-xs">
                  <div>
                    <p class="font-bold text-kn-deep">${item.name}</p>
                    <p class="text-[11px] text-kn-muted">${item.variant} · ${item.qty}x</p>
                  </div>
                  <div class="flex items-center gap-2">
                    <span class="font-bold text-kn-primary">${formatRupiah(item.price * item.qty)}</span>
                    <button onclick="state.cart.splice(${idx},1); if(state.cart.length===0){closeModal();}else{openCheckoutModal(1);} render();" class="text-kn-muted hover:text-kn-blushText">
                      <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                    </button>
                  </div>
                </div>
              `).join('')}
            </div>
            <div class="flex gap-2">
              <input id="coupon-input" value="${state.couponCode}" placeholder="Kode promo (coba: KAMPUS)" class="flex-1 px-3 py-2 rounded-xl border border-kn-border text-xs" />
              <button onclick="applyCoupon()" class="btn-press px-3.5 py-2 rounded-xl bg-kn-sageLight text-kn-primary text-xs font-bold">Pakai</button>
            </div>
            <div class="border-t border-kn-border pt-3 flex justify-between text-sm font-bold">
              <span>Total Bayar</span>
              <span class="text-kn-primary">${formatRupiah(total)}</span>
            </div>
            <button onclick="openCheckoutModal(2)" class="btn-press w-full py-3 rounded-2xl bg-kn-primary text-white font-bold text-sm">Lanjut Pembayaran</button>
          ` : `
            <form onsubmit="submitOrder(event)" class="space-y-3">
              <div>
                <label class="block text-xs font-semibold text-kn-deep mb-1">Nama Pemesan</label>
                <input name="name" required value="${state.currentUser.name}" class="w-full px-3 py-2 rounded-xl border border-kn-border text-sm bg-kn-cream" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-kn-deep mb-1">Metode Pembayaran</label>
                <select name="method" class="w-full px-3 py-2 rounded-xl border border-kn-border text-sm bg-kn-cream">
                  <option>QRIS (Otomatis)</option>
                  <option>Transfer Bank / E-Wallet</option>
                </select>
              </div>
              <div class="p-3 rounded-2xl bg-kn-sageLight/70 border border-dashed border-kn-mid text-center">
                <p class="text-xs font-bold text-kn-primary">Simulasi Upload Bukti Transfer</p>
                <p class="text-[11px] text-kn-muted mt-0.5">Klik tombol di bawah untuk menyelesaikan pesanan sebesar ${formatRupiah(total)}</p>
              </div>
              <div class="grid grid-cols-3 gap-2 pt-1">
                <button type="button" onclick="openCheckoutModal(1)" class="btn-press py-3 rounded-2xl border border-kn-border text-xs font-bold">Kembali</button>
                <button type="submit" class="btn-press col-span-2 py-3 rounded-2xl bg-kn-primary text-white font-bold text-sm">Konfirmasi & Bayar</button>
              </div>
            </form>
          `}
        </div>
      `);
    }

    function applyCoupon() {
      const val = (document.getElementById('coupon-input')?.value || '').trim().toUpperCase();
      if (val === 'KAMPUS') {
        state.couponCode = 'KAMPUS';
        state.discount = 5000;
        showToast('Kupon KAMPUS diterapkan! Potongan Rp5.000');
      } else {
        state.couponCode = '';
        state.discount = 0;
        showToast('Kode kupon tidak valid', 'warning');
      }
      openCheckoutModal(1);
    }

    function submitOrder(e) {
      e.preventDefault();
      if (!state.currentUser) {
        openAuthModal('login', () => openCheckoutModal(2));
        return;
      }
      const code = 'KN-' + Math.floor(1000 + Math.random() * 9000);
      const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
      const total = Math.max(0, subtotal - state.discount);

      state.orders.unshift({
        code,
        buyer: e.target.name.value.trim(),
        time: 'Baru saja',
        status: 'Menunggu Verifikasi',
        total,
        items: [...state.cart]
      });
      state.userOrderCodes.unshift(code);
      state.hasUserCheckedOut = true;
      state.cart = [];
      state.discount = 0;
      state.couponCode = '';
      closeModal();
      triggerConfetti();
      showToast(`Pesanan ${code} berhasil dibuat!`);
      state.buyerTab = 'track';
      render();
    }

    // ===== MODE PENJUAL =====
    function renderSellerDashboard() {
      const omzet = state.orders.reduce((s, o) => s + o.total, 0);
      return `
        <div class="px-4 lg:px-8 py-5 space-y-5">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 class="text-xl font-bold text-kn-deep">Dasbor Penjual</h2>
              <p class="text-xs text-kn-muted">Ringkasan PO Kilat K.N hari ini.</p>
            </div>
            <button onclick="state.poOpen = !state.poOpen; showToast(state.poOpen ? 'PO dibuka kembali' : 'PO ditutup sementara', 'info'); render();"
              class="btn-press px-4 py-2 rounded-2xl text-xs font-bold ${state.poOpen ? 'bg-kn-sageLight text-kn-primary' : 'bg-kn-blush text-kn-blushText'}">
              Status: ${state.poOpen ? 'Buka' : 'Tutup'}
            </button>
          </div>
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div class="bg-kn-surface p-4 rounded-3xl border border-kn-border shadow-card">
              <p class="text-xs text-kn-muted">Total Pesanan</p>
              <p class="text-xl font-bold text-kn-deep mt-1">${state.orders.length}</p>
            </div>
            <div class="bg-kn-surface p-4 rounded-3xl border border-kn-border shadow-card">
              <p class="text-xs text-kn-muted">Estimasi Omzet</p>
              <p class="text-xl font-bold text-kn-primary mt-1">${formatRupiah(omzet)}</p>
            </div>
            <div class="bg-kn-surface p-4 rounded-3xl border border-kn-border shadow-card">
              <p class="text-xs text-kn-muted">Produk Aktif</p>
              <p class="text-xl font-bold text-kn-deep mt-1">${state.products.length}</p>
            </div>
            <div class="bg-kn-surface p-4 rounded-3xl border border-kn-border shadow-card">
              <p class="text-xs text-kn-muted">Perlu Cek</p>
              <p class="text-xl font-bold text-kn-peachText mt-1">${state.orders.filter(o => o.status === 'Menunggu Verifikasi').length}</p>
            </div>
          </div>
        </div>
      `;
    }

    function renderSellerOrders() {
      return `
        <div class="px-4 lg:px-8 py-5 space-y-4">
          <h2 class="text-xl font-bold text-kn-deep">Kelola Pesanan</h2>
          ${state.orders.map((o, idx) => `
            <div class="bg-kn-surface p-4 rounded-3xl border border-kn-border shadow-card space-y-3">
              <div class="flex items-center justify-between">
                <div>
                  <p class="font-bold text-sm text-kn-deep">${o.code} · ${o.buyer}</p>
                  <p class="text-xs text-kn-muted">${o.time} · ${formatRupiah(o.total)}</p>
                </div>
                <select onchange="state.orders[${idx}].status = this.value; showToast('Status ${o.code} diperbarui'); render();"
                  class="px-3 py-1.5 rounded-xl bg-kn-sageLight text-kn-primary text-xs font-bold border border-kn-border">
                  ${STATUS_STEPS.map(s => `<option ${o.status === s.key ? 'selected' : ''}>${s.key}</option>`).join('')}
                </select>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    }

    // ===== TAMBAH PRODUK (KHUSUS PENJUAL) =====
    let cameraStream = null;
    let cameraFacing = 'environment';
    let cameraRequest = 0;
    let productPhoto = '';

    function isSellerAccount() {
      return state.currentUser?.role === 'seller';
    }

    // Buang karakter yang bisa merusak tampilan HTML
    function cleanText(text) {
      return String(text).replace(/[<>\\]/g, '').replace(/["`]/g, '”').replace(/'/g, '’').trim();
    }

    function readProducts() {
      try {
        const list = JSON.parse(localStorage.getItem('kn_products'));
        return Array.isArray(list) ? list : [];
      } catch (e) { return []; }
    }

    function writeProducts(list) {
      try { localStorage.setItem('kn_products', JSON.stringify(list)); return true; }
      catch (e) { return false; }
    }

    function openAddProductModal() {
      if (!isSellerAccount()) return showToast('Fitur ini khusus akun Penjual.', 'warning');
      stopCamera();
      productPhoto = '';
      const field = 'w-full px-3.5 py-2.5 rounded-xl border border-kn-border bg-kn-cream focus:outline-none focus:border-kn-primary text-sm';
      const label = 'block text-xs font-semibold text-kn-deep mb-1';
      showModalShell(`
        <div class="flex items-center justify-between mb-4">
          <h3 class="font-bold text-base text-kn-deep">Tambah Produk</h3>
          <button type="button" onclick="closeModal()" aria-label="Tutup" class="p-2 rounded-xl bg-kn-bgSoft text-kn-muted"><i data-lucide="x" class="w-4 h-4"></i></button>
        </div>
        <form onsubmit="addProductSubmit(event)" class="space-y-3">
          <div class="space-y-2">
            <span class="${label}">Foto Produk</span>
            <div class="relative h-52 rounded-2xl overflow-hidden bg-kn-bgSoft border border-dashed border-kn-mid flex items-center justify-center">
              <p id="photo-empty" class="text-xs text-kn-muted text-center px-6">Ambil foto dengan kamera atau pilih dari galeri.</p>
              <img id="photo-preview" alt="Pratinjau foto produk" class="hidden absolute inset-0 w-full h-full object-cover" />
              <video id="camera-video" autoplay playsinline muted class="hidden absolute inset-0 w-full h-full object-cover bg-black"></video>
            </div>
            <div id="photo-buttons" class="grid grid-cols-2 gap-2">
              <button type="button" onclick="startCamera()" class="btn-press flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-kn-sageLight text-kn-primary text-xs font-bold">
                <i data-lucide="camera" class="w-4 h-4"></i> Kamera
              </button>
              <button type="button" onclick="document.getElementById('gallery-input').click()" class="btn-press flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-kn-sageLight text-kn-primary text-xs font-bold">
                <i data-lucide="image" class="w-4 h-4"></i> Galeri
              </button>
            </div>
            <div id="camera-buttons" class="hidden grid-cols-3 gap-2">
              <button type="button" onclick="stopCamera()" class="btn-press py-2.5 rounded-xl border border-kn-border text-xs font-bold">Batal</button>
              <button type="button" onclick="capturePhoto()" class="btn-press py-2.5 rounded-xl bg-kn-primary text-white text-xs font-bold">Jepret</button>
              <button type="button" onclick="switchCamera()" class="btn-press py-2.5 rounded-xl border border-kn-border text-xs font-bold">Balik Kamera</button>
            </div>
            <input id="gallery-input" type="file" accept="image/*" class="hidden" onchange="handlePhotoFile(this)" />
            <input id="native-camera-input" type="file" accept="image/*" capture="environment" class="hidden" onchange="handlePhotoFile(this)" />
          </div>
          <div>
            <label class="${label}">Nama Produk</label>
            <input name="productName" required maxlength="60" placeholder="Contoh: Brownies Lumer" class="${field}" />
          </div>
          <div>
            <label class="${label}">Kategori</label>
            <select name="category" class="${field}">${Object.keys(CATEGORY_COLORS).map(c => `<option>${c}</option>`).join('')}</select>
          </div>
          <div class="grid grid-cols-2 gap-2">
            <div>
              <label class="${label}">Harga (Rp)</label>
              <input name="price" type="number" inputmode="numeric" required min="500" step="1" placeholder="15000" class="${field}" />
            </div>
            <div>
              <label class="${label}">Kuota PO</label>
              <input name="quota" type="number" inputmode="numeric" required min="1" step="1" placeholder="20" class="${field}" />
            </div>
          </div>
          <div>
            <label class="${label}">Varian (pisahkan dengan koma)</label>
            <input name="variants" maxlength="120" placeholder="Original, Keju, Cokelat" class="${field}" />
          </div>
          <div>
            <label class="${label}">Deskripsi</label>
            <textarea name="desc" required rows="3" maxlength="200" placeholder="Ceritakan produkmu" class="${field}"></textarea>
          </div>
          <button type="submit" class="btn-press w-full py-3 rounded-2xl bg-kn-primary hover:bg-kn-deep text-white font-bold text-sm shadow-soft">Simpan Produk</button>
        </form>
      `);
    }

    function setCameraMode(on) {
      document.getElementById('camera-video')?.classList.toggle('hidden', !on);
      document.getElementById('photo-buttons')?.classList.toggle('hidden', on);
      const controls = document.getElementById('camera-buttons');
      controls?.classList.toggle('hidden', !on);
      controls?.classList.toggle('grid', on);
    }

    async function startCamera() {
      // Browser tanpa akses kamera langsung: pakai aplikasi kamera bawaan HP
      if (!navigator.mediaDevices?.getUserMedia) {
        document.getElementById('native-camera-input').click();
        return;
      }
      stopCamera();
      const request = cameraRequest;
      const video = document.getElementById('camera-video');
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: cameraFacing }, audio: false });
        // Form sudah ditutup atau ada permintaan baru selagi menunggu izin
        if (request !== cameraRequest || !video.isConnected) {
          stream.getTracks().forEach(t => t.stop());
          return;
        }
        cameraStream = stream;
        video.srcObject = stream;
        setCameraMode(true);
      } catch (err) {
        if (request !== cameraRequest) return;
        showToast(err.name === 'NotAllowedError'
          ? 'Izin kamera ditolak. Aktifkan lewat ikon di samping alamat situs, atau pakai Galeri.'
          : 'Kamera tidak bisa dibuka. Silakan pakai Galeri.', 'warning');
      }
    }

    function stopCamera() {
      cameraRequest++;
      cameraStream?.getTracks().forEach(t => t.stop());
      cameraStream = null;
      setCameraMode(false);
    }

    function switchCamera() {
      cameraFacing = cameraFacing === 'environment' ? 'user' : 'environment';
      startCamera();
    }

    // Perkecil foto agar muat disimpan di browser
    function compressImage(source, width, height) {
      const scale = Math.min(1, 800 / Math.max(width, height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL('image/jpeg', 0.8);
    }

    function setProductPhoto(dataUrl) {
      productPhoto = dataUrl;
      const img = document.getElementById('photo-preview');
      if (!img) return;
      img.src = dataUrl;
      img.classList.remove('hidden');
      document.getElementById('photo-empty').classList.add('hidden');
    }

    function capturePhoto() {
      const video = document.getElementById('camera-video');
      if (!video?.videoWidth) return showToast('Kamera belum siap, coba lagi.', 'warning');
      setProductPhoto(compressImage(video, video.videoWidth, video.videoHeight));
      stopCamera();
    }

    function handlePhotoFile(input) {
      const file = input.files?.[0];
      input.value = '';
      if (!file) return;
      if (!file.type.startsWith('image/')) return showToast('File harus berupa gambar.', 'warning');
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        setProductPhoto(compressImage(img, img.naturalWidth, img.naturalHeight));
        URL.revokeObjectURL(url);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        showToast('Format foto tidak didukung. Coba JPG atau PNG.', 'warning');
      };
      img.src = url;
    }

    function addProductSubmit(e) {
      e.preventDefault();
      if (!isSellerAccount()) return;
      if (!productPhoto) return showToast('Tambahkan foto produk dulu.', 'warning');
      const data = new FormData(e.target);
      const name = cleanText(data.get('productName'));
      const desc = cleanText(data.get('desc'));
      if (!name || !desc) return showToast('Nama dan deskripsi wajib diisi.', 'warning');
      const variants = cleanText(data.get('variants')).split(',').map(v => v.trim()).filter(Boolean);
      const product = {
        id: 'u' + Date.now(),
        owner: state.currentUser.email,
        name,
        category: data.get('category'),
        price: Number(data.get('price')),
        quota: Number(data.get('quota')),
        sold: 0,
        rating: 'Baru',
        desc,
        variants: variants.length ? variants : ['Original'],
        image: productPhoto
      };
      if (!writeProducts([...readProducts(), product])) {
        return showToast('Penyimpanan browser penuh. Hapus produk lama dulu.', 'warning');
      }
      state.products.push(product);
      closeModal();
      showToast(`${name} berhasil ditambahkan!`);
      render();
    }

    function deleteProduct(id) {
      const p = state.products.find(x => x.id === id);
      if (!p || !isSellerAccount() || p.owner !== state.currentUser.email) return;
      if (!confirm(`Hapus produk "${p.name}"?`)) return;
      if (!writeProducts(readProducts().filter(x => x.id !== id))) return showToast('Produk gagal dihapus.', 'warning');
      state.products = state.products.filter(x => x.id !== id);
      state.cart = state.cart.filter(c => c.id !== id);
      showToast('Produk dihapus', 'info');
      render();
    }

    function renderSellerProducts() {
      return `
        <div class="px-4 lg:px-8 py-5 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
          <h2 class="text-xl font-bold text-kn-deep">Daftar Produk PO</h2>
            ${isSellerAccount() ? `
              <button onclick="openAddProductModal()" class="btn-press flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-kn-primary text-white text-xs font-bold">
                <i data-lucide="plus" class="w-4 h-4"></i> Tambah Produk
              </button>
            ` : ''}
          </div>
          ${isSellerAccount() ? '' : '<p class="text-xs text-kn-muted">Daftar akun sebagai Penjual untuk menambah produk.</p>'}
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            ${state.products.map(p => `
              <div class="bg-kn-surface p-4 rounded-3xl border border-kn-border shadow-card flex gap-3 items-center">
                <img src="${p.image}" onerror="this.src='${imgFallback(p.name)}'" class="w-16 h-16 rounded-2xl object-cover shrink-0" />
                <div class="min-w-0">
                  <p class="font-bold text-sm text-kn-deep truncate">${p.name}</p>
                  <p class="text-xs text-kn-primary font-semibold">${formatRupiah(p.price)}</p>
                  <p class="text-[11px] text-kn-muted">Terjual ${p.sold} / ${p.quota}</p>
                </div>
                ${isSellerAccount() && p.owner === state.currentUser.email ? `
                  <button onclick="deleteProduct('${p.id}')" aria-label="Hapus produk" class="btn-press p-2 rounded-xl bg-kn-bgSoft text-kn-muted hover:text-kn-blushText shrink-0 ml-auto">
                    <i data-lucide="trash-2" class="w-4 h-4"></i>
                  </button>
                ` : ''}
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    // ===== INIT =====
    window.addEventListener('DOMContentLoaded', () => {
      loadUser();
      state.products.push(...readProducts());
      // sesi lama tanpa akun terdaftar dianggap belum login
      if (state.currentUser && !readStore('kn_accounts')[state.currentUser.email]) saveUser(null);
      if (state.currentUser) {
        state.role = state.currentUser.role;
        state.favorites = readStore('kn_favorites')[state.currentUser.email] || [];
      }
      render();
      setInterval(() => {
        if (state.poOpen && state.countdownSeconds > 0) {
          state.countdownSeconds--;
          const el = document.getElementById('po-countdown');
          if (el) el.textContent = formatCountdown(state.countdownSeconds);
        }
      }, 1000);
    });
  
// ===== BUNGA JATUH SAMAR =====
(function () {
  const layer = document.createElement('div');
  layer.className = 'flower-layer';
  layer.setAttribute('aria-hidden', 'true');
  const colors = ['#F4A7B9', '#F7C59F', '#C9B6E4', '#A4BE7B'];
  const total = window.innerWidth < 640 ? 14 : 28;
  const petals = [0, 72, 144, 216, 288]
    .map(a => `<ellipse cx="20" cy="10" rx="6.5" ry="10" transform="rotate(${a} 20 20)"/>`).join('');
  for (let i = 0; i < total; i++) {
    const size = 14 + Math.random() * 18;
    const time = 11 + Math.random() * 12;
    layer.insertAdjacentHTML('beforeend',
      `<svg viewBox="0 0 40 40" width="${size}" height="${size}" fill="${colors[i % 4]}"
        style="left:${Math.random() * 100}%;animation-duration:${time}s;animation-delay:-${Math.random() * time}s;--drift:${Math.random() * 160 - 80}px">
        ${petals}<circle cx="20" cy="20" r="5" fill="#FBE29A"/></svg>`);
  }
  document.getElementById('phone-frame').prepend(layer);
})();
