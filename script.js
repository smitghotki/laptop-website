/* =============================================
   APEX LAPTOPS — Main Script
   ============================================= */

// =============================================
// PRODUCT DATA
// =============================================
const products = [
  {
    id: 1,
    brand: "Apple",
    name: "MacBook Pro 16\" M3 Max",
    price: 3499,
    oldPrice: 3999,
    category: "creative",
    badge: "best",
    badgeLabel: "Best Seller",
    rating: 5,
    reviews: 4812,
    specs: ["M3 Max", "64GB RAM", "1TB SSD", "16.2\" Retina"],
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80"
  },
  {
    id: 2,
    brand: "Dell",
    name: "XPS 15 OLED Touch",
    price: 1899,
    oldPrice: 2199,
    category: "business",
    badge: "sale",
    badgeLabel: "Sale",
    rating: 4.5,
    reviews: 2341,
    specs: ["Intel i9-13900H", "32GB RAM", "512GB SSD", "15.6\" OLED"],
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&q=80"
  },
  {
    id: 3,
    brand: "ASUS",
    name: "ROG Zephyrus G16",
    price: 2299,
    oldPrice: null,
    category: "gaming",
    badge: "hot",
    badgeLabel: "Hot",
    rating: 4.8,
    reviews: 1983,
    specs: ["RTX 4080", "32GB RAM", "1TB SSD", "16\" QHD 240Hz"],
    image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&q=80"
  },
  {
    id: 4,
    brand: "Lenovo",
    name: "ThinkPad X1 Carbon Gen 12",
    price: 1699,
    oldPrice: 1999,
    category: "business",
    badge: "new",
    badgeLabel: "New",
    rating: 4.7,
    reviews: 3120,
    specs: ["Intel i7-1365U", "16GB RAM", "512GB SSD", "14\" IPS"],
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80"
  },
  {
    id: 5,
    brand: "HP",
    name: "Spectre x360 14",
    price: 1499,
    oldPrice: 1749,
    category: "business",
    badge: "sale",
    badgeLabel: "Sale",
    rating: 4.6,
    reviews: 1654,
    specs: ["Intel i7-1355U", "16GB RAM", "1TB SSD", "14\" OLED Touch"],
    image: "https://images.unsplash.com/photo-1544731612-de7f96afe55f?w=600&q=80"
  },
  {
    id: 6,
    brand: "Microsoft",
    name: "Surface Laptop Studio 2",
    price: 1999,
    oldPrice: null,
    category: "creative",
    badge: "new",
    badgeLabel: "New",
    rating: 4.5,
    reviews: 876,
    specs: ["Intel i7-13700H", "32GB RAM", "512GB SSD", "14.4\" Touch"],
    image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=600&q=80"
  },
  {
    id: 7,
    brand: "Razer",
    name: "Blade 16 Mercury White",
    price: 2799,
    oldPrice: 3199,
    category: "gaming",
    badge: "hot",
    badgeLabel: "Hot",
    rating: 4.9,
    reviews: 742,
    specs: ["RTX 4090", "32GB RAM", "1TB SSD", "16\" Mini-LED 240Hz"],
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&q=80"
  },
  {
    id: 8,
    brand: "Apple",
    name: "MacBook Air 15\" M3",
    price: 1299,
    oldPrice: 1499,
    category: "creative",
    badge: "best",
    badgeLabel: "Best Seller",
    rating: 4.8,
    reviews: 7654,
    specs: ["M3 Chip", "16GB RAM", "512GB SSD", "15.3\" Retina"],
    image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=600&q=80"
  },
  {
    id: 9,
    brand: "Acer",
    name: "Swift Go 16 AI",
    price: 849,
    oldPrice: 999,
    category: "budget",
    badge: "sale",
    badgeLabel: "Sale",
    rating: 4.3,
    reviews: 1230,
    specs: ["Intel i5-1335U", "16GB RAM", "512GB SSD", "16\" IPS"],
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=600&q=80"
  },
  {
    id: 10,
    brand: "LG",
    name: "Gram 17 Ultralight",
    price: 1399,
    oldPrice: 1599,
    category: "business",
    badge: "new",
    badgeLabel: "New",
    rating: 4.6,
    reviews: 934,
    specs: ["Intel i7-1360P", "16GB RAM", "1TB SSD", "17\" IPS"],
    image: "https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=600&q=80"
  },
  {
    id: 11,
    brand: "MSI",
    name: "Titan GT77 HX",
    price: 3299,
    oldPrice: null,
    category: "gaming",
    badge: "hot",
    badgeLabel: "Hot",
    rating: 4.7,
    reviews: 587,
    specs: ["RTX 4090", "64GB RAM", "2TB SSD", "17.3\" 4K 144Hz"],
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&q=80"
  },
  {
    id: 12,
    brand: "Samsung",
    name: "Galaxy Book4 Pro 360",
    price: 1799,
    oldPrice: 1999,
    category: "creative",
    badge: "new",
    badgeLabel: "New",
    rating: 4.5,
    reviews: 421,
    specs: ["Intel i7-1360P", "16GB RAM", "512GB SSD", "16\" AMOLED"],
    image: "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?w=600&q=80"
  }
];

// =============================================
// CART STATE
// =============================================
let cart = [];

// =============================================
// RENDER PRODUCTS
// =============================================
function renderProducts(filter = "all") {
  const grid = document.getElementById("productsGrid");
  grid.innerHTML = "";

  const filtered = filter === "all" ? products : products.filter(p => p.category === filter);

  filtered.forEach((product, index) => {
    const starsHtml = generateStars(product.rating);
    const oldPriceHtml = product.oldPrice
      ? `<span class="price-old">$${product.oldPrice.toLocaleString()}</span>`
      : "";

    const badgeColors = {
      new: "badge-new",
      hot: "badge-hot",
      sale: "badge-sale",
      best: "badge-best"
    };

    const card = document.createElement("div");
    card.className = "product-card";
    card.style.animationDelay = `${index * 0.06}s`;
    card.dataset.id = product.id;

    card.innerHTML = `
      <span class="product-badge ${badgeColors[product.badge]}">${product.badgeLabel}</span>
      <div class="product-img-wrap">
        <img src="${product.image}" alt="${product.name}" loading="lazy"/>
        <div class="product-overlay">
          <button class="quick-view-btn" onclick="showToast('${product.name} — Quick view coming soon!')">
            <i class="fa-regular fa-eye"></i> Quick View
          </button>
        </div>
      </div>
      <div class="product-body">
        <div class="product-brand">${product.brand}</div>
        <div class="product-name">${product.name}</div>
        <div class="product-specs">
          ${product.specs.map(s => `<span class="spec-tag">${s}</span>`).join("")}
        </div>
        <div class="product-rating">
          <span class="stars">${starsHtml}</span>
          <span class="rating-count">(${product.reviews.toLocaleString()})</span>
        </div>
        <div class="product-footer">
          <div class="product-price">
            <span class="price-current">$${product.price.toLocaleString()}</span>
            ${oldPriceHtml}
          </div>
          <button class="add-cart-btn" id="btn-${product.id}" onclick="addToCart(${product.id})" title="Add to cart">
            <i class="fa-solid fa-plus"></i>
          </button>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });
}

function generateStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return "★".repeat(full) + (half ? "½" : "") + "☆".repeat(empty);
}

// =============================================
// FILTER TABS
// =============================================
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts(btn.dataset.filter);
  });
});

// =============================================
// CART FUNCTIONS
// =============================================
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCartUI();
  showToast(`✓ ${product.name} added to cart`);

  // Button animation
  const btn = document.getElementById(`btn-${productId}`);
  if (btn) {
    btn.classList.add("added");
    btn.innerHTML = '<i class="fa-solid fa-check"></i>';
    setTimeout(() => {
      btn.classList.remove("added");
      btn.innerHTML = '<i class="fa-solid fa-plus"></i>';
    }, 1500);
  }
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCartUI();
}

function changeQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
  } else {
    updateCartUI();
  }
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  // Update count badge
  const countEl = document.getElementById("cartCount");
  countEl.textContent = totalItems;
  countEl.style.transform = "scale(1.3)";
  setTimeout(() => { countEl.style.transform = "scale(1)"; }, 200);

  // Update sidebar count
  document.getElementById("cartItemsCount").textContent = `(${totalItems} item${totalItems !== 1 ? "s" : ""})`;

  // Update total
  document.getElementById("cartTotal").textContent = `$${totalPrice.toLocaleString()}`;

  // Update items list
  const cartItemsEl = document.getElementById("cartItems");
  const cartEmptyEl = document.getElementById("cartEmpty");
  const cartFooterEl = document.getElementById("cartFooter");

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="cart-empty" id="cartEmpty">
        <i class="fa-solid fa-cart-xmark"></i>
        <p>Your cart is empty</p>
      </div>`;
    cartFooterEl.style.display = "none";
  } else {
    cartItemsEl.innerHTML = cart.map(item => `
      <div class="cart-item" id="cart-item-${item.id}">
        <img class="cart-item-img" src="${item.image}" alt="${item.name}"/>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">$${(item.price * item.qty).toLocaleString()}</div>
          <div class="cart-item-controls">
            <button class="qty-btn" onclick="changeQty(${item.id}, -1)"><i class="fa-solid fa-minus"></i></button>
            <span class="qty-display">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${item.id}, 1)"><i class="fa-solid fa-plus"></i></button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})" title="Remove">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
    `).join("");
    cartFooterEl.style.display = "block";
  }
}

// =============================================
// CART SIDEBAR TOGGLE
// =============================================
const cartSidebar = document.getElementById("cartSidebar");
const cartOverlay = document.getElementById("cartOverlay");

document.getElementById("cartToggle").addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

function openCart() {
  cartSidebar.classList.add("open");
  cartOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  cartSidebar.classList.remove("open");
  cartOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

// =============================================
// CHECKOUT
// =============================================
document.querySelector(".checkout-btn")?.addEventListener("click", () => {
  if (cart.length === 0) return;
  showToast("🎉 Order placed successfully! Thank you.");
  cart = [];
  updateCartUI();
  closeCart();
});

// =============================================
// TOAST
// =============================================
let toastTimeout;

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// =============================================
// HEADER SCROLL
// =============================================
window.addEventListener("scroll", () => {
  const header = document.getElementById("header");
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// =============================================
// INIT
// =============================================
renderProducts();
updateCartUI();