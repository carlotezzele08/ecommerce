// Stato globale dell'applicazione
let allProducts = [];
let cart = JSON.parse(localStorage.getItem('kikko_cart')) || [];

const FREE_SHIPPING_THRESHOLD = 50.00;
const SHIPPING_COST = 5.90;

// Riferimenti DOM
const productsGrid = document.getElementById('products-grid');
const resultsCount = document.getElementById('results-count');
const searchInput = document.getElementById('search-input');
const categoryFilter = document.getElementById('category-filter');
const sortFilter = document.getElementById('sort-filter');

const overlay = document.getElementById('overlay');
const productModal = document.getElementById('product-modal');
const modalBody = document.getElementById('modal-body');
const closeModalBtn = document.getElementById('close-modal-btn');

const cartDrawer = document.getElementById('cart-drawer');
const openCartBtn = document.getElementById('open-cart-btn');
const closeCartBtn = document.getElementById('close-cart-btn');
const cartBadge = document.getElementById('cart-badge');
const cartItemsContainer = document.getElementById('cart-items');
const shippingProgress = document.getElementById('shipping-progress');
const cartSubtotalEl = document.getElementById('cart-subtotal');
const cartShippingEl = document.getElementById('cart-shipping');
const cartTotalEl = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');

const checkoutModal = document.getElementById('checkout-modal');
const closeCheckoutBtn = document.getElementById('close-checkout-btn');
const checkoutForm = document.getElementById('checkout-form');

// Formattazione valuta
const formatPrice = (value) => value.toFixed(2).replace('.', ',') + ' €';

// 1. CARICAMENTO PRODOTTI DA JSON
async function loadProducts() {
  try {
    const response = await fetch('data/prodotti.json');
    if (!response.ok) throw new Error('Errore nel caricamento del catalogo');
    allProducts = await response.json();
    applyFilters();
  } catch (error) {
    productsGrid.innerHTML = `<p>Impossibile caricare i prodotti. Assicurati di aprire il sito con <strong>Live Server</strong>.</p>`;
    console.error(error);
  }
}

// 2. FILTRI E RICERCA IN TEMPO REALE
function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const sort = sortFilter.value;

  let filtered = allProducts.filter((product) => {
    const matchesCategory = category === 'Tutte' || product.categoria === category;
    const matchesSearch =
      product.nome.toLowerCase().includes(query) ||
      product.descrizioneBreve.toLowerCase().includes(query) ||
      product.categoria.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  if (sort === 'price-asc') {
    filtered.sort((a, b) => a.prezzo - b.prezzo);
  } else if (sort === 'price-desc') {
    filtered.sort((a, b) => b.prezzo - a.prezzo);
  }

  renderProducts(filtered);
}

// RENDER GRIGLIA PRODOTTI
function renderProducts(products) {
  resultsCount.textContent = `${products.length} prodott${products.length === 1 ? 'o' : 'i'} trovat${products.length === 1 ? 'o' : 'i'}`;

  if (products.length === 0) {
    productsGrid.innerHTML = `<p>Nessun prodotto KIKKO corrisponde ai criteri selezionati.</p>`;
    return;
  }

  productsGrid.innerHTML = products.map((product) => `
    <article class="product-card">
      <div class="card-img-wrapper">
        <img src="${product.immagine}" alt="${product.nome}" loading="lazy">
        <span class="badge-category">${product.categoria}</span>
        ${!product.disponibile ? '<span class="badge-soldout">Esaurito</span>' : ''}
      </div>
      <div class="card-body">
        <h3 class="card-title">${product.nome}</h3>
        <p class="card-desc">${product.descrizioneBreve}</p>
        <div class="card-footer">
          <span class="card-price">${formatPrice(product.prezzo)}</span>
          <button class="btn btn-outline" onclick="openProductModal(${product.id})">
            Dettagli
          </button>
        </div>
      </div>
    </article>
  `).join('');
}

// 3. MODALE DETTAGLIO PRODOTTO
function openProductModal(productId) {
  const product = allProducts.find((p) => p.id === productId);
  if (!product) return;

  const optionsHtml = product.opzioni
    .map((opt) => `<option value="${opt}">${opt}</option>`)
    .join('');

  modalBody.innerHTML = `
    <img src="${product.immagine}" alt="${product.nome}">
    <div class="modal-details">
      <span class="hero-tag">${product.categoria}</span>
      <h2 id="modal-title">${product.nome}</h2>
      <p class="modal-price">${formatPrice(product.prezzo)}</p>
      <p class="modal-desc">${product.descrizioneEstesa}</p>

      <label for="variant-select"><strong>${product.etichettaOpzione}:</strong></label>
      <select id="variant-select" class="option-select" ${!product.disponibile ? 'disabled' : ''}>
        ${optionsHtml}
      </select>

      <button id="add-to-cart-modal-btn" class="btn btn-primary btn-full" ${!product.disponibile ? 'disabled' : ''}>
        ${product.disponibile ? 'Aggiungi al Carrello' : 'Attualmente Esaurito'}
      </button>
    </div>
  `;

  if (product.disponibile) {
    document.getElementById('add-to-cart-modal-btn').addEventListener('click', () => {
      const selectedVariant = document.getElementById('variant-select').value;
      addToCart(product, selectedVariant);
      closeAllModals();
      openCart();
    });
  }

  overlay.classList.remove('hidden');
  productModal.classList.remove('hidden');
}

// 4. GESTIONE CARRELLO E LOCALSTORAGE
function saveCart() {
  localStorage.setItem('kikko_cart', JSON.stringify(cart));
  updateCartUI();
}

function addToCart(product, variant) {
  const itemKey = `${product.id}-${variant}`;
  const existingItem = cart.find((item) => item.key === itemKey);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      key: itemKey,
      id: product.id,
      nome: product.nome,
      prezzo: product.prezzo,
      immagine: product.immagine,
      variant: variant,
      quantity: 1
    });
  }
  saveCart();
}

function changeQuantity(itemKey, delta) {
  const item = cart.find((i) => i.key === itemKey);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    cart = cart.filter((i) => i.key !== itemKey);
  }
  saveCart();
}

function removeFromCart(itemKey) {
  cart = cart.filter((i) => i.key !== itemKey);
  saveCart();
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartBadge.textContent = totalItems;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p style="color: var(--text-muted); text-align: center; margin-top: 2rem;">Il tuo carrello KIKKO è vuoto.</p>`;
    shippingProgress.textContent = `Spedizione gratuita sopra i ${formatPrice(FREE_SHIPPING_THRESHOLD)}`;
    cartSubtotalEl.textContent = formatPrice(0);
    cartShippingEl.textContent = formatPrice(0);
    cartTotalEl.textContent = formatPrice(0);
    checkoutBtn.disabled = true;
    return;
  }

  checkoutBtn.disabled = false;

  cartItemsContainer.innerHTML = cart.map((item) => `
    <div class="cart-item">
      <img src="${item.immagine}" alt="${item.nome}">
      <div class="cart-item-info">
        <div class="cart-item-title">${item.nome}</div>
        <span class="cart-item-variant">${item.variant} • ${formatPrice(item.prezzo)}</span>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQuantity('${item.key}', -1)">-</button>
          <span>${item.quantity}</span>
          <button class="qty-btn" onclick="changeQuantity('${item.key}', 1)">+</button>
          <button class="remove-btn" onclick="removeFromCart('${item.key}')">Rimuovi</button>
        </div>
      </div>
    </div>
  `).join('');

  const subtotal = cart.reduce((sum, item) => sum + item.prezzo * item.quantity, 0);
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;

  if (shipping === 0) {
    shippingProgress.textContent = 'Hai ottenuto la SPEDIZIONE GRATUITA!';
  } else {
    const missing = FREE_SHIPPING_THRESHOLD - subtotal;
    shippingProgress.textContent = `Aggiungi ${formatPrice(missing)} per la spedizione gratuita`;
  }

  cartSubtotalEl.textContent = formatPrice(subtotal);
  cartShippingEl.textContent = shipping === 0 ? 'Gratuita' : formatPrice(shipping);
  cartTotalEl.textContent = formatPrice(total);
}

// APERTURA / CHIUSURA PANNELLI
function openCart() {
  overlay.classList.remove('hidden');
  cartDrawer.classList.add('open');
}

function closeAllModals() {
  overlay.classList.add('hidden');
  productModal.classList.add('hidden');
  checkoutModal.classList.add('hidden');
  cartDrawer.classList.remove('open');
}

// 5. CHECKOUT E VALIDAZIONE LATO CLIENTE
checkoutBtn.addEventListener('click', () => {
  cartDrawer.classList.remove('open');
  checkoutModal.classList.remove('hidden');
  overlay.classList.remove('hidden');
});

checkoutForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('customer-name').value.trim();
  const email = document.getElementById('customer-email').value.trim();
  const address = document.getElementById('customer-address').value.trim();
  const cap = document.getElementById('customer-cap').value.trim();
  const payment = document.getElementById('payment-method').value;

  // Reset errori
  document.querySelectorAll('.error-msg').forEach((el) => (el.textContent = ''));
  let isValid = true;

  if (name.length < 3) {
    document.getElementById('err-name').textContent = 'Inserisci nome e cognome validi.';
    isValid = false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    document.getElementById('err-email').textContent = 'Inserisci un indirizzo email valido.';
    isValid = false;
  }

  if (address.length < 5) {
    document.getElementById('err-address').textContent = 'Inserisci un indirizzo completo.';
    isValid = false;
  }

  if (!/^\d{5}$/.test(cap)) {
    document.getElementById('err-cap').textContent = 'Il CAP deve contenere esattamente 5 cifre.';
    isValid = false;
  }

  if (!payment) {
    document.getElementById('err-payment').textContent = 'Seleziona un metodo di pagamento.';
    isValid = false;
  }

  if (!isValid) return;

  // Conferma ordine e svuotamento carrello
  const orderNumber = 'KK-' + Math.floor(100000 + Math.random() * 900000);
  cart = [];
  saveCart();

  document.getElementById('checkout-content').innerHTML = `
    <div class="order-success">
      <h3>Ordine Confermato! (${orderNumber})</h3>
      <p>Grazie <strong>${name}</strong>, la torrefazione <strong>CREMA</strong> ha preso in carico il tuo ordine KIKKO.</p>
      <p style="margin: 1rem 0; color: var(--text-muted);">Riceverai una conferma a <strong>${email}</strong> con il tracking per <strong>${address} (${cap})</strong>.</p>
      <button class="btn btn-primary" onclick="location.reload()">Torna al Negozio</button>
    </div>
  `;
});

// EVENT LISTENERS
searchInput.addEventListener('input', applyFilters);
categoryFilter.addEventListener('change', applyFilters);
sortFilter.addEventListener('change', applyFilters);

openCartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeAllModals);
closeModalBtn.addEventListener('click', closeAllModals);
closeCheckoutBtn.addEventListener('click', closeAllModals);
overlay.addEventListener('click', closeAllModals);

// Avvio iniziale
loadProducts();
updateCartUI();