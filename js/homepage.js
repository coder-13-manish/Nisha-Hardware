/**
 * NISHA HARDWARE - Homepage JavaScript
 * Initializes all homepage components and interactions
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const { CATEGORIES, DEMO_PRODUCTS, ProductUtils, Cart, Wishlist, STORE_CONFIG } = window.NH;
  const {
    buildCategoryCard, buildProductCard, renderCartSidebar,
    initSearch, initScrollAnimations, svgIcon, $, $$
  } = window.NH_UI;

  // ── 1. Render Category Strip
  const stripEl = document.getElementById('cat-strip-inner');
  if (stripEl) {
    const allBtn = `<button class="cat-strip__item is-active" data-cat="all">
      <span class="cat-strip__item-icon">${svgIcon('grid')}</span>All Products
    </button>`;
    const catBtns = CATEGORIES.map(cat => `
      <button class="cat-strip__item" data-cat="${cat.id}">
        <span class="cat-strip__item-icon">${svgIcon(cat.icon)}</span>${cat.name}
      </button>`).join('');
    stripEl.innerHTML = allBtn + catBtns;
  }

  // ── 2. Render Category Grid
  const catGrid = document.getElementById('categories-grid');
  if (catGrid) {
    catGrid.innerHTML = CATEGORIES.map((cat, i) => buildCategoryCard(cat, i)).join('');
  }

  // ── 3. Render Products with Tabs
  const bestsellersGrid = document.getElementById('bestsellers-grid');
  const tabs = $$('.products-tab');

  function renderProductTab(cat) {
    if (!bestsellersGrid) return;
    let products = cat === 'all'
      ? DEMO_PRODUCTS.filter(p => p.isActive)
      : DEMO_PRODUCTS.filter(p => p.category === cat && p.isActive);
    if (!products.length) {
      bestsellersGrid.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;padding:var(--space-12);color:var(--color-text-muted)">
          <p style="font-size:var(--fs-lg)">No products in this category yet.</p>
          <p style="font-size:var(--fs-sm);margin-top:var(--space-2)">Add products via the Admin Dashboard.</p>
        </div>`;
    } else {
      bestsellersGrid.innerHTML = products.map(p => buildProductCard(p)).join('');
      bindProductCardEvents(bestsellersGrid);
    }
  }

  renderProductTab('all');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => { t.classList.remove('is-active'); t.setAttribute('aria-selected','false'); });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected','true');
      renderProductTab(tab.dataset.cat);
    });
  });

  // Category strip interaction
  $$('.cat-strip__item').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.dataset.cat === 'all') {
        $$('.cat-strip__item').forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        renderProductTab('all');
        // Also sync the tabs
        tabs.forEach(t => t.classList.remove('is-active'));
        const allTab = tabs.find(t => t.dataset.cat === 'all');
        if (allTab) allTab.classList.add('is-active');
      } else {
        window.location.href = `pages/shop.html?cat=${btn.dataset.cat}`;
      }
    });
  });

  // ── 4. Render Featured Products
  const featuredGrid = document.getElementById('featured-grid');
  if (featuredGrid) {
    const featured = ProductUtils.getFeatured();
    if (featured.length === 0) {
      featuredGrid.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;padding:var(--space-12);color:var(--color-text-muted)">
          <p>No featured products yet. Mark products as featured in the Admin Dashboard.</p>
        </div>`;
    } else {
      featuredGrid.innerHTML = featured.map(p => buildProductCard(p)).join('');
      bindProductCardEvents(featuredGrid);
    }
  }

  // ── 5. WhatsApp Links
  updateWhatsAppLinks();

  // ── 6. Contact Info from Config
  updateContactInfo();

  // ── 7. Cart Initialization
  renderCartSidebar();

  // Subscribe to cart changes
  Cart.subscribe(() => renderCartSidebar());
  Wishlist.subscribe(items => {
    const badge = document.querySelector('.header__action-badge--wishlist');
    if (badge) {
      badge.style.display = items.length > 0 ? '' : 'none';
      badge.textContent = items.length;
    }
  });

  // Initial wishlist badge
  if (Wishlist.count > 0) {
    const badge = document.querySelector('.header__action-badge--wishlist');
    if (badge) { badge.style.display = ''; badge.textContent = Wishlist.count; }
  }

  // ── 8. Search
  initSearch(
    document.getElementById('search-input'),
    document.getElementById('search-autocomplete')
  );

  document.getElementById('search-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const q = document.getElementById('search-input')?.value.trim();
    if (q) window.location.href = `pages/shop.html?q=${encodeURIComponent(q)}`;
  });

  // ── 9. Scroll Animations
  initScrollAnimations();

  // ── 10. Mobile subnav toggle (exposed globally)
  window.toggleMobileSubnav = (btn) => {
    const sub = btn.nextElementSibling;
    if (sub) {
      sub.classList.toggle('is-open');
      const chevron = btn.querySelector('svg');
      if (chevron) chevron.style.transform = sub.classList.contains('is-open') ? 'rotate(180deg)' : '';
    }
  };
});

// ── Product Card Event Delegation
function bindProductCardEvents(container) {
  container.addEventListener('click', e => {
    // Add to cart
    const cartBtn = e.target.closest('.btn-add-to-cart');
    if (cartBtn && !cartBtn.disabled) {
      addToCart(cartBtn.dataset.productId);
      return;
    }

    // Wishlist
    const wishBtn = e.target.closest('.btn-wishlist');
    if (wishBtn) {
      toggleWishlist(wishBtn.dataset.productId);
      return;
    }

    // Quick view
    const qvBtn = e.target.closest('.btn-quick-view');
    if (qvBtn) {
      window.location.href = `pages/product.html?slug=${qvBtn.dataset.productSlug}`;
    }
  });
}

// ── WhatsApp link builder
function updateWhatsAppLinks() {
  const { STORE_CONFIG } = window.NH;
  const wa = STORE_CONFIG.whatsapp;
  const msg = encodeURIComponent('Hello! I found your website and would like to inquire about your products.');

  const waLinks = [
    document.getElementById('whatsapp-main-link'),
    document.getElementById('whatsapp-contact-btn'),
    document.getElementById('whatsapp-offer-btn'),
    document.getElementById('footer-whatsapp'),
  ];

  waLinks.forEach(el => {
    if (!el) return;
    if (wa) {
      el.href = `https://wa.me/${wa.replace(/\D/g,'')}?text=${msg}`;
      el.target = '_blank';
      el.rel = 'noopener noreferrer';
    } else {
      el.href = 'pages/contact.html';
      el.title = 'Configure WhatsApp number in Admin Dashboard';
    }
  });

  const waSub = document.getElementById('whatsapp-sub');
  if (waSub) {
    waSub.textContent = wa
      ? `Available during business hours`
      : 'Set WhatsApp number via Admin Dashboard';
  }
}

// ── Contact Info updater
function updateContactInfo() {
  const { STORE_CONFIG } = window.NH;

  const phoneEl = document.getElementById('contact-phone-link');
  if (phoneEl && STORE_CONFIG.phone) {
    phoneEl.href = `tel:${STORE_CONFIG.phone.replace(/\s/g, '')}`;
    phoneEl.textContent = STORE_CONFIG.phone;
  }

  const emailEl = document.getElementById('contact-email-link');
  if (emailEl && STORE_CONFIG.email) {
    emailEl.href = `mailto:${STORE_CONFIG.email}`;
    emailEl.textContent = STORE_CONFIG.email;
  }

  const addrEl = document.getElementById('contact-address');
  if (addrEl && STORE_CONFIG.address) {
    addrEl.textContent = [STORE_CONFIG.address, STORE_CONFIG.pincode, STORE_CONFIG.city, STORE_CONFIG.state].filter(Boolean).join(', ');
  }

  const hoursEl = document.getElementById('contact-hours');
  if (hoursEl && STORE_CONFIG.businessHours) {
    hoursEl.textContent = STORE_CONFIG.businessHours;
  }

  const footerHours = document.getElementById('footer-hours');
  if (footerHours && STORE_CONFIG.businessHours) {
    footerHours.textContent = STORE_CONFIG.businessHours;
  }
}
