const stores = {
  Shopee: { mark: "S", className: "shopee", trust: 96, search: "https://shopee.sg/search?keyword=" },
  Lazada: { mark: "L", className: "lazada", trust: 94, search: "https://www.lazada.sg/catalog/?q=" },
  Amazon: { mark: "a", className: "amazon", trust: 98, search: "https://www.amazon.sg/s?k=" }
};

const products = [
  {
    id: "desk-lamp", name: "Mori touch table lamp", category: "Home", rating: 4.8, reviews: 284,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=720&q=82",
    alt: "Warm modern table lamp on a side table",
    offers: [{ store: "Shopee", price: 32.9 }, { store: "Lazada", price: 35.5 }, { store: "Amazon", price: 39.99 }]
  },
  {
    id: "headphones", name: "QuietTone wireless headphones", category: "Tech", rating: 4.7, reviews: 193,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=720&q=82",
    alt: "Over-ear headphones on a bright background",
    offers: [{ store: "Amazon", price: 58.9 }, { store: "Shopee", price: 61.2 }, { store: "Lazada", price: 64.9 }]
  },
  {
    id: "ceramic-vase", name: "Sora handmade ceramic vase", category: "Home", rating: 4.9, reviews: 76,
    image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=720&q=82",
    alt: "Sculptural ceramic vase in a neutral interior",
    offers: [{ store: "Lazada", price: 24.5 }, { store: "Shopee", price: 26.9 }, { store: "Amazon", price: 29.5 }]
  },
  {
    id: "water-bottle", name: "Everyday insulated bottle · 600ml", category: "Lifestyle", rating: 4.6, reviews: 512,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=720&q=82",
    alt: "Reusable stainless steel water bottle",
    offers: [{ store: "Shopee", price: 18.9 }, { store: "Amazon", price: 21.4 }, { store: "Lazada", price: 22.9 }]
  },
  {
    id: "face-serum", name: "Dewdrop daily hydration serum", category: "Beauty", rating: 4.8, reviews: 341,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=720&q=82",
    alt: "Minimal skincare bottle and soft botanical details",
    offers: [{ store: "Lazada", price: 16.8 }, { store: "Shopee", price: 17.9 }, { store: "Amazon", price: 20.25 }]
  },
  {
    id: "coffee-dripper", name: "Slow morning ceramic pour-over set", category: "Kitchen", rating: 4.7, reviews: 129,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=720&q=82",
    alt: "Fresh coffee being prepared in a bright kitchen",
    offers: [{ store: "Amazon", price: 27.5 }, { store: "Shopee", price: 29.9 }, { store: "Lazada", price: 31 }]
  },
  {
    id: "desk-organizer", name: "Modular oak desk organiser", category: "Lifestyle", rating: 4.5, reviews: 88,
    image: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=720&q=82",
    alt: "Organised desk with notebook and accessories",
    offers: [{ store: "Shopee", price: 22.9 }, { store: "Lazada", price: 25.4 }, { store: "Amazon", price: 28.1 }]
  },
  {
    id: "throw-blanket", name: "Cloud-soft cotton throw blanket", category: "Home", rating: 4.9, reviews: 207,
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=720&q=82",
    alt: "Soft neutral throw blanket in a calm living room",
    offers: [{ store: "Lazada", price: 39.9 }, { store: "Amazon", price: 42 }, { store: "Shopee", price: 44.5 }]
  },
  {
    id: "wireless-speaker", name: "Pebble mini Bluetooth speaker", category: "Tech", rating: 4.6, reviews: 156,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=720&q=82",
    alt: "Compact portable speaker on a table",
    offers: [{ store: "Amazon", price: 34.9 }, { store: "Lazada", price: 36.5 }, { store: "Shopee", price: 37.9 }]
  }
];

const state = {
  query: "",
  category: "All",
  stores: new Set(Object.keys(stores)),
  minPrice: null,
  maxPrice: null,
  sort: "featured",
  saved: new Set(),
  savedOnly: false
};

const productGrid = document.getElementById("productGrid");
const emptyState = document.getElementById("emptyState");
const resultCount = document.getElementById("resultCount");
const toast = document.getElementById("toast");
let toastTimer;

function formatPrice(price) {
  return `$${price.toFixed(2)}`;
}

function selectedOffers(product) {
  return product.offers
    .filter(offer => state.stores.has(offer.store))
    .sort((a, b) => a.price - b.price);
}

function productCard(product) {
  const offers = selectedOffers(product);
  const lowest = offers[0];
  const offerRows = offers.map((offer, index) => {
    const store = stores[offer.store];
    return `<div class="offer-row${index === 0 ? " lowest" : ""}">
      <span class="offer-store"><span class="store-mini ${store.className}">${store.mark}</span><span class="store-labels"><span class="offer-store-name">${offer.store}${index === 0 ? " · best price" : ""}</span><span class="trust-score" title="Fictional demo trustworthiness rating">Trust ${store.trust}/100</span></span></span>
      <span class="offer-price">${formatPrice(offer.price)}</span>
    </div>`;
  }).join("");
  const storeSearch = stores[lowest.store].search + encodeURIComponent(product.name);
  const isSaved = state.saved.has(product.id);

  return `<article class="product-card">
    <div class="product-image-wrap">
      <img src="${product.image}" alt="${product.alt}" loading="lazy">
      <span class="product-category">${product.category}</span>
      <button class="save-item${isSaved ? " saved" : ""}" data-save="${product.id}" aria-label="${isSaved ? "Remove" : "Save"} ${product.name}" aria-pressed="${isSaved}">${isSaved ? "♥" : "♡"}</button>
    </div>
    <div class="product-details">
      <h3 class="product-title">${product.name}</h3>
      <div class="rating-line"><span class="stars" aria-label="${product.rating} out of 5 stars">★★★★★</span><span>${product.rating.toFixed(1)} · ${product.reviews} reviews</span></div>
      <div class="offer-summary"><span>${offers.length} store offers · from</span><strong>${formatPrice(lowest.price)}</strong></div>
      <div class="offer-list">${offerRows}</div>
      <a class="view-offer" href="${storeSearch}" target="_blank" rel="noopener noreferrer">Search ${lowest.store} <span>↗</span></a>
    </div>
  </article>`;
}

function render() {
  const filtered = products.filter(product => {
    const queryMatch = `${product.name} ${product.category}`.toLowerCase().includes(state.query.toLowerCase());
    const categoryMatch = state.category === "All" || product.category === state.category;
    const offers = selectedOffers(product);
    if (!queryMatch || !categoryMatch || offers.length === 0) return false;
    const lowestPrice = offers[0].price;
    const priceMatch = (state.minPrice === null || lowestPrice >= state.minPrice) &&
      (state.maxPrice === null || lowestPrice <= state.maxPrice);
    return priceMatch && (!state.savedOnly || state.saved.has(product.id));
  });

  if (state.sort === "price-low") filtered.sort((a, b) => selectedOffers(a)[0].price - selectedOffers(b)[0].price);
  if (state.sort === "price-high") filtered.sort((a, b) => selectedOffers(b)[0].price - selectedOffers(a)[0].price);
  if (state.sort === "rating") filtered.sort((a, b) => b.rating - a.rating);

  productGrid.innerHTML = filtered.map(productCard).join("");
  emptyState.hidden = filtered.length !== 0;
  resultCount.textContent = `${filtered.length} ${filtered.length === 1 ? "find" : "finds"} to explore`;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

document.getElementById("searchForm").addEventListener("submit", event => {
  event.preventDefault();
  state.query = document.getElementById("searchInput").value.trim();
  render();
});

document.getElementById("searchInput").addEventListener("input", event => {
  state.query = event.target.value.trim();
  render();
});

document.getElementById("categoryList").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  state.category = button.dataset.category;
  document.querySelectorAll(".category-chip").forEach(chip => chip.classList.toggle("active", chip === button));
  render();
});

document.querySelector(".store-nav").addEventListener("click", event => {
  const link = event.target.closest("[data-store]");
  if (!link) return;
  event.preventDefault();
  const store = link.dataset.store;
  state.stores = new Set(store === "all" ? Object.keys(stores) : [store]);
  document.querySelectorAll(".store-nav-link").forEach(item => item.classList.toggle("active", item === link));
  document.querySelectorAll('input[name="retailer"]').forEach(input => {
    input.checked = state.stores.has(input.value);
  });
  render();
  document.getElementById("products").scrollIntoView({ behavior: "smooth", block: "start" });
});

document.querySelectorAll('input[name="retailer"]').forEach(input => {
  input.addEventListener("change", () => {
    state.stores = new Set([...document.querySelectorAll('input[name="retailer"]:checked')].map(checkbox => checkbox.value));
    document.querySelectorAll(".store-nav-link").forEach(link => {
      link.classList.toggle("active", link.dataset.store === "all" && state.stores.size === Object.keys(stores).length);
    });
    render();
  });
});

document.getElementById("applyPrice").addEventListener("click", () => {
  const min = document.getElementById("minPrice").value;
  const max = document.getElementById("maxPrice").value;
  state.minPrice = min === "" ? null : Number(min);
  state.maxPrice = max === "" ? null : Number(max);
  if (state.minPrice !== null && state.maxPrice !== null && state.minPrice > state.maxPrice) {
    showToast("Minimum price must be below maximum.");
    return;
  }
  render();
});

document.getElementById("sortSelect").addEventListener("change", event => {
  state.sort = event.target.value;
  render();
});

document.getElementById("clearFilters").addEventListener("click", () => {
  state.category = "All";
  state.stores = new Set(Object.keys(stores));
  state.minPrice = null;
  state.maxPrice = null;
  state.query = "";
  state.savedOnly = false;
  document.getElementById("searchInput").value = "";
  document.getElementById("minPrice").value = "";
  document.getElementById("maxPrice").value = "";
  document.querySelectorAll('input[name="retailer"]').forEach(input => { input.checked = true; });
  document.querySelectorAll(".store-nav-link").forEach(link => link.classList.toggle("active", link.dataset.store === "all"));
  document.querySelectorAll(".category-chip").forEach(chip => chip.classList.toggle("active", chip.dataset.category === "All"));
  document.getElementById("savedButton").classList.remove("selected");
  render();
});

document.getElementById("productGrid").addEventListener("click", event => {
  const button = event.target.closest("[data-save]");
  if (!button) return;
  const id = button.dataset.save;
  if (state.saved.has(id)) state.saved.delete(id);
  else state.saved.add(id);
  document.getElementById("savedCount").textContent = state.saved.size;
  render();
});

document.getElementById("savedButton").addEventListener("click", () => {
  state.savedOnly = !state.savedOnly;
  document.getElementById("savedButton").classList.toggle("selected", state.savedOnly);
  render();
});

document.getElementById("resetEmpty").addEventListener("click", () => {
  document.getElementById("clearFilters").click();
});

render();
