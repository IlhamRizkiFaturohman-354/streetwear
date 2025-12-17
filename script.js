 // Dark edition with snackbar and animated modal
const products = [
  { id: 1, title: 'Kaos Polos Hitam', price: 85000, img: 'kaos.jpg' },
  { id: 2, title: 'Kemeja Flanel', price: 145000, img: 'flanel.jpg' },
  { id: 3, title: 'Celana Chino', price: 210000, img: 'chino.jpeg' },
  { id: 4, title: 'Hoodie Oversize', price: 185000, img: 'hoddie.jpeg' },
  { id: 5, title: 'Topi Snapback', price: 65000, img: 'topi.jpeg' },
  { id: 6, title: 'Tas Slempang', price: 175000, img: 'tas slempang.jpg' },
  { id: 7, title: 'Kacamata', price: 250000, img: 'kacamata.png' },
  { id: 8, title: 'Sepatu NEW BALANCE', price: 1650000, img: 'SEPATU.jpeg' }
];

let cart = [];

// --- Utility ---
function formatRupiah(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

// --- Produk ---
function renderProducts() {
  const el = document.getElementById('products');
  el.innerHTML = '';
  products.forEach(p => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="imgwrap"><img src="${p.img}" alt="${p.title}"></div>
      <h4>${p.title}</h4>
      <p><small>Stok: tersedia</small></p>
      <div class="price-row">
        <div class="price">Rp ${formatRupiah(p.price)}</div>
        <button class="btn" data-id="${p.id}">Tambah</button>
      </div>
    `;
    el.appendChild(card);
  });
}

// --- Keranjang ---
function updateHeaderCart() {
  document.getElementById('cart-count').textContent = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cart-total').textContent = formatRupiah(cartTotal());
  document.getElementById('cart-total-bottom').textContent = formatRupiah(cartTotal());
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  const existing = cart.find(c => c.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ ...product, qty: 1 });
  updateHeaderCart();
  showSnackbar(`${product.title} ditambahkan ke keranjang`);
  renderCartItems();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  renderCartItems();
  updateHeaderCart();
}

function clearCart() {
  cart = [];
  renderCartItems();
  updateHeaderCart();
}

function cartTotal() {
  return cart.reduce((s, i) => s + i.price * i.qty, 0);
}

function renderCartItems() {
  const el = document.getElementById('cart-items');
  el.innerHTML = '';
  if (cart.length === 0) {
    el.innerHTML = '<p style="color:var(--muted)">Keranjang kosong.</p>';
    return;
  }
  cart.forEach(item => {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <img src="${item.img}" alt="${item.title}">
      <div class="meta">
        <h5>${item.title}</h5>
        <small>Rp ${formatRupiah(item.price)} × ${item.qty}</small>
      </div>
      <div style="margin-left:auto;text-align:right">
        <div style="margin-bottom:8px">Rp ${formatRupiah(item.price * item.qty)}</div>
        <div style="display:flex;gap:6px;justify-content:flex-end">
          <button class="clear-btn" data-dec="${item.id}">-</button>
          <button class="clear-btn" data-inc="${item.id}">+</button>
          <button class="clear-btn" data-remove="${item.id}">Hapus</button>
        </div>
      </div>
    `;
    el.appendChild(div);
  });
}

// --- Modal Keranjang ---
function openCart() {
  const modal = document.getElementById('cart-modal');
  modal.setAttribute('aria-hidden', 'false');
  renderCartItems();
}

function closeCart() {
  const modal = document.getElementById('cart-modal');
  modal.setAttribute('aria-hidden', 'true');
}

// --- Checkout ---
function openCheckout() {
  const modal = document.getElementById('checkout-form');
  modal.setAttribute('aria-hidden', 'false');
}

function closeCheckout() {
  const modal = document.getElementById('checkout-form');
  modal.setAttribute('aria-hidden', 'true');
}

// --- Snackbar ---
function showSnackbar(msg) {
  const el = document.getElementById('snackbar');
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2500);
}

// --- Events ---
function setupEvents() {
  document.getElementById('products').addEventListener('click', e => {
    if (e.target.matches('button[data-id]')) addToCart(Number(e.target.getAttribute('data-id')));
  });

  document.getElementById('cart-info').addEventListener('click', openCart);
  document.getElementById('close-cart').addEventListener('click', closeCart);

  document.getElementById('cart-items').addEventListener('click', e => {
    if (e.target.matches('button[data-remove]')) removeFromCart(Number(e.target.getAttribute('data-remove')));
    if (e.target.matches('button[data-inc]')) {
      const id = Number(e.target.getAttribute('data-inc'));
      const it = cart.find(i => i.id === id);
      if (it) { it.qty += 1; renderCartItems(); updateHeaderCart(); }
    }
    if (e.target.matches('button[data-dec]')) {
      const id = Number(e.target.getAttribute('data-dec'));
      const it = cart.find(i => i.id === id);
      if (it) {
        it.qty -= 1;
        if (it.qty <= 0) removeFromCart(id);
        else { renderCartItems(); updateHeaderCart(); }
      }
    }
  });

  document.getElementById('clear-cart').addEventListener('click', () => {
    if (confirm('Kosongkan keranjang?')) clearCart();
  });

  // tombol checkout
  document.getElementById('checkout').addEventListener('click', () => {
    closeCart();
    openCheckout();
  });

  document.getElementById('close-checkout').addEventListener('click', closeCheckout);

  // kirim data form checkout
  document.getElementById('formData').addEventListener('submit', (e) => {
    e.preventDefault();
    const nama = document.getElementById('nama').value;
    const alamat = document.getElementById('alamat').value;
    const nomor = document.getElementById('nomor').value;
    const total = cartTotal();

    alert(`Pesanan berhasil dikirim!\n\nNama: ${nama}\nAlamat: ${alamat}\nNomor: ${nomor}\nTotal: Rp ${formatRupiah(total)}`);
    clearCart();
    closeCheckout();
  });
}

// --- Init ---
renderProducts();
setupEvents();
updateHeaderCart();
