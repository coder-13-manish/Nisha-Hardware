/**
 * NISHA HARDWARE - Shop Page JavaScript
 */

'use strict';

const PAGE_SIZE = 12;
let currentPage = 1;
let filteredProducts = [];
let activeFilters = {
  category: null,
  subcategory: null,
  search: null,
  minPrice: null,
  maxPrice: null,
  inStock: false,
  sort: '',
};

document.addEventListener('DOMContentLoaded', () => {
  const { CATEGORIES, DEMO_PRODUCTS, ProductUtils, Cart } = window.NH;
  const { buildProductCard, renderCartSidebar, initSearch, $ } = window.NH_UI;

  // Parse URL params
  const params = new URLSearchParams(window.location.search);
  const catParam  = params.get('cat');
  const subParam  = params.get('sub');
  const qParam    = params.get('q');
  const filterParam = params.get('filter');

  // Set initial filters
  if (catParam)  activeFilters.category = catParam;
  if (subParam)  activeFilters.subcategory = subParam;
  if (qParam)    activeFilters.search = qParam;
  if (filterParam === 'featured') activeFilters.featured = true;

  // Update page title/breadcrumb
  updatePageHeader();

  // Render category sidebar filters
  renderCategoryFilters();

  // Apply initial filters and render
  applyFilters();

  // Subscribe to cart
  Cart.subscribe(() => renderCartSidebar());
  renderCartSidebar();

  // Search
  initSearch(
    document.getElementById('search-input'),
    document.getElementById('search-autocomplete')
  );

  document.getElementById('search-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const q = document.getElementById('search-input')?.value.trim();
    if (q) { activeFilters.search = q; applyFilters(); }
  });

  // Mobile filter toggle
  if (window.innerWidth <= 768) {
    const filterBtn = document.getElementById('mobile-filter-btn');
    if (filterBtn) filterBtn.style.display = '';
  }
});

// ── Update page header based on active filters
function updatePageHeader() {
  const { CATEGORIES } = window.NH;
  const titleEl    = document.getElementById('page-title');
  const subtitleEl = document.getElementById('page-subtitle');
  const breadcrumb = document.getElementById('breadcrumb-current');

  if (activeFilters.search) {
    if (titleEl) titleEl.textContent = `Search: "${activeFilters.search}"`;
    if (subtitleEl) subtitleEl.textContent = 'Search results across all products';
    if (breadcrumb) breadcrumb.textContent = `Search: ${activeFilters.search}`;
    document.title = `Search: ${activeFilters.search} — Nisha Hardware`;
    return;
  }

  if (activeFilters.category) {
    const cat = CATEGORIES.find(c => c.id === activeFilters.category);
    if (cat) {
      if (titleEl) titleEl.textContent = cat.name;
      if (subtitleEl) {
        let sub = activeFilters.subcategory
          ? cat.subcategories.find(s => s.id === activeFilters.subcategory)?.name
          : null;
        subtitleEl.textContent = sub
          ? `Browse ${sub} in ${cat.name}`
          : `Browse all ${cat.name} products`;
      }
      if (breadcrumb) breadcrumb.textContent = cat.name;
      document.title = `${cat.name} — Nisha Hardware`;
    }
  }
}

// ── Render sidebar category filters
function renderCategoryFilters() {
  const { CATEGORIES } = window.NH;
  const container = document.getElementById('filter-categories');
  if (!container) return;

  const allLabel = `<label class="filter-checkbox">
    <input type="checkbox" name="cat-filter" value="all"
      ${!activeFilters.category ? 'checked' : ''} onchange="setCatFilter(null)">
    All Categories
    <span class="filter-checkbox__count">${window.NH.DEMO_PRODUCTS.length}</span>
  </label>`;

  const catLabels = CATEGORIES.map(cat => `
    <label class="filter-checkbox">
      <input type="checkbox" name="cat-filter" value="${cat.id}"
        ${activeFilters.category === cat.id ? 'checked' : ''} onchange="setCatFilter('${cat.id}')">
      ${cat.name}
      <span class="filter-checkbox__count">${window.NH.DEMO_PRODUCTS.filter(p => p.category === cat.id).length}</span>
    </label>`).join('');

  container.innerHTML = allLabel + catLabels;
}

// ── Apply all active filters and render
function applyFilters() {
  const { DEMO_PRODUCTS, ProductUtils } = window.NH;
  const { buildProductCard } = window.NH_UI;

  // Get sort
  const sortEl = document.getElementById('sort-select');
  if (sortEl) activeFilters.sort = sortEl.value;

  // Get inStock
  const inStockEl = document.getElementById('filter-instock');
  if (inStockEl) activeFilters.inStock = inStockEl.checked;

  // Start with all active products
  let products = DEMO_PRODUCTS.filter(p => p.isActive);

  // Category filter
  if (activeFilters.category) {
    products = products.filter(p => p.category === activeFilters.category);
  }

  // Subcategory filter
  if (activeFilters.subcategory) {
    products = products.filter(p => p.subcategory === activeFilters.subcategory);
  }

  // Search filter
  if (activeFilters.search) {
    const q = activeFilters.search.toLowerCase();
    products = products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.tags.some(t => t.includes(q)) ||
      p.model.toLowerCase().includes(q)
    );
  }

  // Featured filter
  if (activeFilters.featured) {
    products = products.filter(p => p.isFeatured);
  }

  // Price filters
  if (activeFilters.minPrice !== null) products = products.filter(p => p.price >= activeFilters.minPrice);
  if (activeFilters.maxPrice !== null) products = products.filter(p => p.price <= activeFilters.maxPrice);

  // In stock
  if (activeFilters.inStock) products = products.filter(p => p.stock > 0);

  // Sort
  products = ProductUtils.filter(products, { sort: activeFilters.sort });

  filteredProducts = products;
  currentPage = 1;

  renderActiveFilterPills();
  renderProducts();
  renderPagination();
  updateResultCount();
}

// ── Render products for current page
function renderProducts() {
  const { buildProductCard } = window.NH_UI;
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  const start = (currentPage - 1) * PAGE_SIZE;
  const pageProducts = filteredProducts.slice(start, start + PAGE_SIZE);

  if (!pageProducts.length) {
    grid.innerHTML = `
      <div style="grid-column:1/-1">
        <div class="empty-state">
          <div class="empty-state__icon">
            <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1" width="48" height="48">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </div>
          <h3 class="empty-state__title">No products found</h3>
          <p class="empty-state__desc">
            ${activeFilters.search
              ? `No products match "${activeFilters.search}". Try different keywords.`
              : 'No products in this category yet. Products will appear here once added via the Admin Dashboard.'}
          </p>
          <button class="btn btn--primary" onclick="clearAllFilters()">Clear Filters</button>
        </div>
      </div>`;
    return;
  }

  grid.innerHTML = pageProducts.map(p => buildProductCard(p)).join('');

  // Bind events
  grid.addEventListener('click', e => {
    const cartBtn = e.target.closest('.btn-add-to-cart');
    if (cartBtn && !cartBtn.disabled) { addToCart(cartBtn.dataset.productId); return; }

    const wishBtn = e.target.closest('.btn-wishlist');
    if (wishBtn) { toggleWishlist(wishBtn.dataset.productId); return; }

    const qvBtn = e.target.closest('.btn-quick-view');
    if (qvBtn) { window.location.href = `product.html?slug=${qvBtn.dataset.productSlug}`; }
  }, { once: true });
}

// ── Update result count
function updateResultCount() {
  const countEl = document.getElementById('result-count');
  const queryEl = document.getElementById('result-query');
  if (countEl) countEl.textContent = filteredProducts.length;
  if (queryEl && activeFilters.search) {
    queryEl.textContent = ` for "${activeFilters.search}"`;
  } else if (queryEl) {
    queryEl.textContent = '';
  }
}

// ── Render pagination
function renderPagination() {
  const paginationEl = document.getElementById('pagination');
  if (!paginationEl) return;

  const totalPages = Math.ceil(filteredProducts.length / PAGE_SIZE);
  if (totalPages <= 1) { paginationEl.innerHTML = ''; return; }

  let html = '';

  // Prev
  html += `<button class="pagination__btn pagination__btn--arrow" ${currentPage === 1 ? 'disabled' : ''} onclick="goToPage(${currentPage-1})" aria-label="Previous page">
    <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" width="16" height="16"><polyline points="15 18 9 12 15 6"/></svg>
  </button>`;

  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= currentPage-2 && i <= currentPage+2)) {
      html += `<button class="pagination__btn ${i === currentPage ? 'is-active' : ''}" onclick="goToPage(${i})" aria-label="Page ${i}" aria-current="${i === currentPage ? 'page' : 'false'}">${i}</button>`;
    } else if (i === currentPage-3 || i === currentPage+3) {
      html += `<span class="pagination__btn" style="cursor:default;color:var(--color-text-muted)">…</span>`;
    }
  }

  // Next
  html += `<button class="pagination__btn pagination__btn--arrow" ${currentPage === totalPages ? 'disabled' : ''} onclick="goToPage(${currentPage+1})" aria-label="Next page">
    <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" width="16" height="16"><polyline points="9 18 15 12 9 6"/></svg>
  </button>`;

  paginationEl.innerHTML = html;
}

function goToPage(page) {
  currentPage = page;
  renderProducts();
  renderPagination();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ── Active filter pills
function renderActiveFilterPills() {
  const container = document.getElementById('active-filters');
  if (!container) return;

  const pills = [];
  const { CATEGORIES } = window.NH;

  if (activeFilters.category) {
    const cat = CATEGORIES.find(c => c.id === activeFilters.category);
    if (cat) pills.push({ label: cat.name, clear: () => setCatFilter(null) });
  }
  if (activeFilters.search) {
    pills.push({ label: `"${activeFilters.search}"`, clear: () => { activeFilters.search = null; applyFilters(); } });
  }
  if (activeFilters.minPrice !== null) {
    pills.push({ label: `Min ₹${activeFilters.minPrice}`, clear: () => { activeFilters.minPrice = null; applyFilters(); } });
  }
  if (activeFilters.maxPrice !== null) {
    pills.push({ label: `Max ₹${activeFilters.maxPrice}`, clear: () => { activeFilters.maxPrice = null; applyFilters(); } });
  }
  if (activeFilters.inStock) {
    pills.push({ label: 'In Stock Only', clear: () => { activeFilters.inStock = false; document.getElementById('filter-instock').checked = false; applyFilters(); } });
  }

  if (!pills.length) {
    container.style.display = 'none';
    return;
  }

  container.style.display = 'flex';
  container.innerHTML = '<span style="font-size:var(--fs-xs);color:var(--color-text-muted);font-weight:var(--fw-medium)">Active filters:</span>' +
    pills.map((p, i) => `
      <span class="active-filter">
        ${p.label}
        <button class="active-filter__remove" onclick="clearFilterAt(${i})" aria-label="Remove filter ${p.label}">
          <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2.5" stroke-linecap="round" width="10" height="10"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </span>`).join('') +
    `<button class="clear-all-filters" onclick="clearAllFilters()">Clear all</button>`;

  // Store pill clear fns
  window._filterPillClearFns = pills.map(p => p.clear);
}

// ── Filter control functions (exposed globally)
window.setCatFilter = function(catId) {
  activeFilters.category = catId;
  activeFilters.subcategory = null;
  // Uncheck all others
  document.querySelectorAll('input[name="cat-filter"]').forEach(inp => {
    inp.checked = catId ? inp.value === catId : inp.value === 'all';
  });
  updatePageHeader();
  applyFilters();
};

window.applyPriceFilter = function() {
  const minEl = document.getElementById('price-min');
  const maxEl = document.getElementById('price-max');
  activeFilters.minPrice = minEl?.value ? Number(minEl.value) : null;
  activeFilters.maxPrice = maxEl?.value ? Number(maxEl.value) : null;
  applyFilters();
};

window.applyFilters = applyFilters;

window.clearAllFilters = function() {
  activeFilters = { category: null, subcategory: null, search: null, minPrice: null, maxPrice: null, inStock: false, sort: '' };
  document.querySelectorAll('input[name="cat-filter"]').forEach(inp => { inp.checked = inp.value === 'all'; });
  const minEl = document.getElementById('price-min');
  const maxEl = document.getElementById('price-max');
  const inStockEl = document.getElementById('filter-instock');
  const sortEl = document.getElementById('sort-select');
  if (minEl) minEl.value = '';
  if (maxEl) maxEl.value = '';
  if (inStockEl) inStockEl.checked = false;
  if (sortEl) sortEl.value = '';
  updatePageHeader();
  applyFilters();
};

window.clearFilterAt = function(index) {
  if (window._filterPillClearFns?.[index]) {
    window._filterPillClearFns[index]();
  }
};

window.setView = function(view) {
  const grid = document.getElementById('products-grid');
  const gridBtn = document.getElementById('grid-view-btn');
  const listBtn = document.getElementById('list-view-btn');
  if (!grid) return;
  if (view === 'list') {
    grid.style.gridTemplateColumns = '1fr';
    gridBtn?.classList.remove('is-active');
    listBtn?.classList.add('is-active');
  } else {
    grid.style.gridTemplateColumns = '';
    listBtn?.classList.remove('is-active');
    gridBtn?.classList.add('is-active');
  }
};

window.openSidebar = function() {
  const sidebar = document.getElementById('shop-sidebar');
  if (sidebar) { sidebar.classList.add('is-open'); document.body.style.overflow = 'hidden'; }
};

window.closeSidebar = function() {
  const sidebar = document.getElementById('shop-sidebar');
  if (sidebar) { sidebar.classList.remove('is-open'); document.body.style.overflow = ''; }
};
