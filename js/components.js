/**
 * NISHA HARDWARE - UI Components
 * Reusable component builders and DOM utilities
 */

'use strict';

// ═══════════════════════════════════════════════
// SVG ICON LIBRARY
// ═══════════════════════════════════════════════
const Icons = {
  search:    `<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>`,
  cart:      `<svg viewBox="0 0 24 24"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
  cartPlus:  `<svg viewBox="0 0 24 24"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/><line x1="12" y1="13" x2="12" y2="19"/><line x1="9" y1="16" x2="15" y2="16"/></svg>`,
  user:      `<svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  heart:     `<svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  heartFill: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  menu:      `<svg viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
  close:     `<svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  chevDown:  `<svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>`,
  chevRight: `<svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>`,
  chevLeft:  `<svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>`,
  mapPin:    `<svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  phone:     `<svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  mail:      `<svg viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
  clock:     `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  truck:     `<svg viewBox="0 0 24 24"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>`,
  shield:    `<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  star:      `<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  starEmpty: `<svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  check:     `<svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>`,
  info:      `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
  alert:     `<svg viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  grid:      `<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
  list:      `<svg viewBox="0 0 24 24"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>`,
  filter:    `<svg viewBox="0 0 24 24"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>`,
  trash:     `<svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
  eye:       `<svg viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
  zoomIn:    `<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>`,
  whatsapp:  `<svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M11.9 0C5.335 0 .007 5.328 0 11.893c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.688 1.448h.005c6.554 0 11.89-5.328 11.897-11.893 0-3.18-1.23-6.162-3.468-8.41A11.82 11.82 0 0 0 11.9 0z"/></svg>`,
  share:     `<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`,
  home:      `<svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  package:   `<svg viewBox="0 0 24 24"><line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
  tag:       `<svg viewBox="0 0 24 24"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>`,
  facebook:  `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path fill="none" stroke="white" stroke-width="2" d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line fill="none" stroke="white" stroke-width="2" x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
  youtube:   `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon fill="white" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></svg>`,

  // Category icons
  pump:    `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>`,
  pipe:    `<svg viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/><rect x="3" y="4" width="4" height="16" rx="1"/><rect x="17" y="4" width="4" height="16" rx="1"/></svg>`,
  fitting: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v6M12 16v6M2 12h6M16 12h6"/></svg>`,
  shower:  `<svg viewBox="0 0 24 24"><path d="M9 6l9 9"/><path d="M4.8 20.4A5 5 0 0 1 8 8h1"/><path d="M15 15h1a5 5 0 0 1 3.2 8.8L15 15z"/><line x1="12" y1="20" x2="12.01" y2="20"/><line x1="9" y1="23" x2="9.01" y2="23"/><line x1="15" y1="23" x2="15.01" y2="23"/></svg>`,
  wrench:  `<svg viewBox="0 0 24 24"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
  drop:    `<svg viewBox="0 0 24 24"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`,
  secure:  `<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`,
  quality: `<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>`,
  price:   `<svg viewBox="0 0 24 24"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
  support: `<svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
};

// ═══════════════════════════════════════════════
// SVG helper & Relative Path Helper
// ═══════════════════════════════════════════════
function getRelPath(target) {
  if (!target) return '';
  if (/^(https?:|data:|blob:|\/)/i.test(target)) return target;
  const isPages = window.location.pathname.includes('/pages/');
  const isAdmin = window.location.pathname.includes('/admin/');
  if (target === 'index.html') {
    return isPages || isAdmin ? '../index.html' : 'index.html';
  }
  if (target.startsWith('pages/')) {
    const pageFile = target.replace('pages/', '');
    if (isPages) return pageFile;
    if (isAdmin) return '../pages/' + pageFile;
    return target;
  }
  if (target.startsWith('admin/')) {
    const adminFile = target.replace('admin/', '');
    if (isAdmin) return adminFile;
    if (isPages) return '../admin/' + adminFile;
    return target;
  }
  if (target.startsWith('assets/')) {
    if (isPages || isAdmin) return '../' + target;
    return target;
  }
  return target;
}

function svgIcon(name, cls = '') {
  const svg = Icons[name] || Icons.tag;
  return svg.replace('<svg', `<svg class="icon ${cls}"`);
}

// ═══════════════════════════════════════════════
// STAR RATING BUILDER
// ═══════════════════════════════════════════════
function buildStars(rating, count = 5) {
  let html = '<span class="stars">';
  for (let i = 1; i <= count; i++) {
    if (i <= Math.floor(rating)) {
      html += svgIcon('star');
    } else if (i - 0.5 <= rating) {
      html += `<svg viewBox="0 0 24 24" class="icon"><defs><linearGradient id="half-${i}"><stop offset="50%" stop-color="#fbbf24"/><stop offset="50%" stop-color="#d1d5db"/></linearGradient></defs><polygon fill="url(#half-${i})" points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
    } else {
      html += `<svg viewBox="0 0 24 24" class="icon" style="color:#d1d5db">${Icons.star}</svg>`;
    }
  }
  html += '</span>';
  return html;
}

// ═══════════════════════════════════════════════
// PRODUCT CARD BUILDER
// ═══════════════════════════════════════════════
function buildProductCard(product) {
  const { ProductUtils, Cart, Wishlist } = window.NH;
  const discount = ProductUtils.discountPct(product.price, product.mrp);
  const inStock  = product.stock > 0;
  const isLowStock = product.stock > 0 && product.stock <= 5;
  const isWishlisted = Wishlist.has(product.id);

  const stockClass = !inStock ? 'out' : isLowStock ? 'low' : 'in';
  const stockLabel = !inStock ? 'Out of Stock' : isLowStock ? `Only ${product.stock} left` : 'In Stock';

  const hasImg = product.images?.length > 0;
  const prodImg = hasImg ? getRelPath(product.images[0]) : null;
  const prodUrl = getRelPath(`pages/product.html?slug=${product.slug}`);

  return `
<article class="product-card" data-product-id="${product.id}" role="article" aria-label="${product.name}">
  ${product.isDemoData ? `<div style="position:absolute;top:0;left:0;right:0;background:#f59e0b;color:white;font-size:9px;font-weight:700;padding:2px 8px;z-index:10;text-align:center;letter-spacing:0.05em;">DEMO DATA — Add real products via Admin</div>` : ''}
  <div class="product-card__media">
    <a href="${prodUrl}" class="product-card__media-link" aria-label="View ${product.name}">
      ${hasImg
        ? `<img class="product-card__img" src="${prodImg}" alt="${product.name}" loading="lazy">`
        : `<div class="product-card__media-placeholder">
            ${svgIcon(NH.CATEGORIES.find(c => c.id === product.category)?.icon || 'tag', 'icon--xl')}
            <span class="product-card__media-placeholder-label">${product.name.replace('[DEMO] ', '')}</span>
          </div>`
      }
    </a>
    <div class="product-card__badges">
      ${discount > 0 ? `<span class="badge badge--accent">${discount}% OFF</span>` : ''}
      ${product.isBestseller ? `<span class="badge badge--primary">Bestseller</span>` : ''}
      ${isLowStock && inStock ? `<span class="badge badge--warning">Low Stock</span>` : ''}
      ${!inStock ? `<span class="badge badge--muted">Out of Stock</span>` : ''}
    </div>
    <div class="product-card__actions">
      <button class="product-card__action-btn btn-wishlist"
        data-product-id="${product.id}"
        aria-label="${isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}"
        title="${isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}">
        ${isWishlisted ? svgIcon('heartFill') : svgIcon('heart')}
      </button>
      <button class="product-card__action-btn btn-quick-view"
        data-product-slug="${product.slug}"
        aria-label="Quick view ${product.name}"
        title="Quick view">
        ${svgIcon('eye')}
      </button>
    </div>
  </div>
  <div class="product-card__body">
    <p class="product-card__category">${NH.CATEGORIES.find(c => c.id === product.category)?.name || product.category}</p>
    <a href="${prodUrl}" class="product-card__name">${product.name}</a>
    <div class="product-card__rating">
      ${buildStars(product.rating)}
      <span class="product-card__rating-num">(${product.reviewCount})</span>
    </div>
    <div class="product-card__pricing">
      <span class="product-card__price">${ProductUtils.formatINR(product.price)}${product.unit !== 'piece' ? `<span style="font-size:0.65em;font-weight:500;color:var(--color-text-muted)">/${product.unit}</span>` : ''}</span>
      ${product.mrp > product.price ? `<span class="product-card__mrp">${ProductUtils.formatINR(product.mrp)}</span>` : ''}
      ${discount > 0 ? `<span class="product-card__discount">Save ${discount}%</span>` : ''}
    </div>
    <div class="product-card__footer">
      <span class="product-card__stock product-card__stock--${stockClass}">${stockLabel}</span>
      <button class="product-card__cart-btn btn-add-to-cart"
        data-product-id="${product.id}"
        ${!inStock ? 'disabled' : ''}
        aria-label="Add ${product.name} to cart">
        ${svgIcon('cartPlus')} Add
      </button>
    </div>
  </div>
</article>`;
}

// ═══════════════════════════════════════════════
// CATEGORY CARD BUILDER
// ═══════════════════════════════════════════════
function buildCategoryCard(cat, index) {
  const hasImg = !!cat.image;
  const catUrl = getRelPath(`pages/shop.html?cat=${cat.slug}`);
  const catImg = cat.image ? getRelPath(cat.image) : null;
  return `
<a href="${catUrl}"
   class="category-card animate-fade-in-up delay-${(index % 5 + 1) * 100}"
   aria-label="${cat.name}">
  ${hasImg
    ? `<img class="category-card__img" src="${catImg}" alt="${cat.name}" loading="lazy">`
    : `<div class="category-card__img" style="background:linear-gradient(135deg,var(--color-primary),var(--color-primary-light));display:flex;align-items:center;justify-content:center;width:100%;height:100%;aspect-ratio:1">${svgIcon(cat.icon, 'icon--category')}</div>`
  }
  <div class="category-card__overlay">
    <div class="category-card__icon">${svgIcon(cat.icon)}</div>
    <h3 class="category-card__name">${cat.name}</h3>
    <span class="category-card__count">
      ${cat.subcategories.length} types
    </span>
  </div>
  <div class="category-card__arrow">${svgIcon('chevRight')}</div>
</a>`;
}

// ═══════════════════════════════════════════════
// TOAST NOTIFICATIONS
// ═══════════════════════════════════════════════
function toast(message, type = 'default', duration = 3000) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const iconMap = { success: 'check', error: 'alert', warning: 'info', default: 'info' };
  const t = document.createElement('div');
  t.className = `toast toast--${type}`;
  t.innerHTML = `${svgIcon(iconMap[type] || 'info')}<span>${message}</span>`;
  container.appendChild(t);

  setTimeout(() => {
    t.style.animation = 'fadeIn 0.3s ease reverse both';
    setTimeout(() => t.remove(), 300);
  }, duration);
}

// ═══════════════════════════════════════════════
// CART SIDEBAR RENDERER
// ═══════════════════════════════════════════════
function renderCartSidebar() {
  const { Cart, ProductUtils } = window.NH;
  const itemsEl = document.getElementById('cart-items');
  const countEl = document.getElementById('cart-count');
  const subEl   = document.getElementById('cart-subtotal');
  const delivEl = document.getElementById('cart-delivery');
  const totalEl = document.getElementById('cart-total');
  const badgeEl = document.querySelector('.header__action-badge--cart');
  const mobileCountEl = document.querySelector('.mobile-cart-bar__count');
  const mobileTotalEl = document.querySelector('.mobile-cart-bar__total');

  // Update badges
  const count = Cart.count;
  if (badgeEl) badgeEl.textContent = count > 99 ? '99+' : count;
  if (countEl) countEl.textContent = count;
  if (mobileCountEl) mobileCountEl.textContent = `${count} item${count !== 1 ? 's' : ''}`;
  if (mobileTotalEl) mobileTotalEl.textContent = ProductUtils.formatINR(Cart.total);

  if (!itemsEl) return;

  if (Cart.items.length === 0) {
    const shopHref = getRelPath('pages/shop.html');
    itemsEl.innerHTML = `
      <div class="cart-sidebar__empty">
        <div class="cart-sidebar__empty-icon">${svgIcon('cart')}</div>
        <p class="cart-sidebar__empty-title">Your cart is empty</p>
        <p class="cart-sidebar__empty-sub">Add products to your cart to see them here.</p>
        <a href="${shopHref}" class="btn btn--primary btn--sm" onclick="closeCart()">Shop Now</a>
      </div>`;
  } else {
    itemsEl.innerHTML = Cart.items.map(item => `
      <div class="cart-item" data-key="${item.key}">
        <div class="cart-item__img">
          ${item.image ? `<img src="${getRelPath(item.image)}" alt="${item.name}" style="width:100%;height:100%;object-fit:contain;border-radius:var(--radius-md)">` : svgIcon('package')}
        </div>
        <div class="cart-item__body">
          <p class="cart-item__name">${item.name}</p>
          ${item.variantLabel ? `<p class="cart-item__variant">${item.variantLabel}</p>` : ''}
          <div class="cart-item__footer">
            <span class="cart-item__price">${ProductUtils.formatINR(item.price * item.qty)}</span>
            <div class="cart-item__qty">
              <button class="cart-item__qty-btn" onclick="cartQty('${item.key}',-1)" aria-label="Decrease quantity">−</button>
              <span class="cart-item__qty-num">${item.qty}</span>
              <button class="cart-item__qty-btn" onclick="cartQty('${item.key}',1)" aria-label="Increase quantity">+</button>
            </div>
            <button class="cart-item__remove" onclick="cartRemove('${item.key}')" aria-label="Remove item">${svgIcon('trash')}</button>
          </div>
        </div>
      </div>`).join('');
  }

  if (subEl)   subEl.textContent   = ProductUtils.formatINR(Cart.subtotal);
  if (delivEl) delivEl.textContent = Cart.deliveryCharge === 0 ? 'FREE' : ProductUtils.formatINR(Cart.deliveryCharge);
  if (totalEl) totalEl.textContent = ProductUtils.formatINR(Cart.total);
}

// ═══════════════════════════════════════════════
// CART UI CONTROLS
// ═══════════════════════════════════════════════
function openCart() {
  const sidebar = document.getElementById('cart-sidebar');
  if (sidebar) { sidebar.classList.add('is-open'); document.body.style.overflow = 'hidden'; }
}

function closeCart() {
  const sidebar = document.getElementById('cart-sidebar');
  if (sidebar) { sidebar.classList.remove('is-open'); document.body.style.overflow = ''; }
}

function cartQty(key, delta) {
  const { Cart } = window.NH;
  const item = Cart.items.find(i => i.key === key);
  if (item) { Cart.updateQty(key, item.qty + delta); renderCartSidebar(); }
}

function cartRemove(key) {
  window.NH.Cart.removeItem(key);
  renderCartSidebar();
  toast('Item removed from cart', 'default');
}

function addToCart(productId, variantId = null, qty = 1) {
  const { Cart, ProductUtils, DEMO_PRODUCTS } = window.NH;
  const product = DEMO_PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  Cart.addItem(product, qty, variantId);
  renderCartSidebar();
  toast(`${product.name.replace('[DEMO] ', '')} added to cart!`, 'success');
}

function toggleWishlist(productId) {
  window.NH.Wishlist.toggle(productId);
  const btn = document.querySelector(`.btn-wishlist[data-product-id="${productId}"]`);
  if (btn) {
    const isNow = window.NH.Wishlist.has(productId);
    btn.innerHTML = isNow ? svgIcon('heartFill') : svgIcon('heart');
    btn.style.color = isNow ? 'var(--color-error)' : '';
    toast(isNow ? 'Added to wishlist!' : 'Removed from wishlist', 'default');
  }
  // Update wishlist badge
  const wBadge = document.querySelector('.header__action-badge--wishlist');
  if (wBadge) wBadge.textContent = window.NH.Wishlist.count;
}

// ═══════════════════════════════════════════════
// MOBILE NAV
// ═══════════════════════════════════════════════
function openMobileNav() {
  const nav = document.getElementById('mobile-nav');
  if (nav) {
    nav.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    const toggle = document.querySelector('.header__menu-toggle');
    if (toggle) toggle.setAttribute('aria-expanded', 'true');
    const closeButton = nav.querySelector('.mobile-nav__close');
    if (closeButton) closeButton.focus();
  }
}

function closeMobileNav() {
  const nav = document.getElementById('mobile-nav');
  if (nav) {
    nav.classList.remove('is-open');
    document.body.style.overflow = '';
    const toggle = document.querySelector('.header__menu-toggle');
    if (toggle) {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.focus();
    }
  }
}

function ensureMobileNav() {
  const toggle = document.querySelector('.header__menu-toggle');
  const siteNav = document.querySelector('.site-nav');
  if (!toggle || !siteNav) return;

  let mobileNav = document.getElementById('mobile-nav');
  if (!mobileNav) {
    mobileNav = document.createElement('div');
    mobileNav.className = 'mobile-nav';
    mobileNav.id = 'mobile-nav';
    mobileNav.setAttribute('role', 'dialog');
    mobileNav.setAttribute('aria-label', 'Mobile navigation');
    mobileNav.setAttribute('aria-modal', 'true');

    const links = Array.from(siteNav.querySelectorAll('.site-nav__link'))
      .map(link => {
        const item = document.createElement('a');
        item.className = 'mobile-nav__link';
        item.href = link.getAttribute('href') || '#';
        item.textContent = link.textContent.trim();
        if (link.classList.contains('site-nav__link--offers')) {
          item.classList.add('mobile-nav__link--offers');
        }
        return item;
      });

    const shopLink = links.find(link => /shop/i.test(link.textContent));
    const search = document.createElement('form');
    search.className = 'mobile-nav__search';
    search.method = 'get';
    search.action = shopLink ? shopLink.getAttribute('href') : getRelPath('pages/shop.html');
    search.innerHTML = `
      <div class="search-form">
        <input class="search-form__input" type="search" name="q" placeholder="Search products..." aria-label="Search products">
        <button class="search-form__btn" type="submit" aria-label="Search">
          ${Icons.search}
        </button>
      </div>`;

    mobileNav.innerHTML = `
      <div class="mobile-nav__backdrop"></div>
      <div class="mobile-nav__panel">
        <div class="mobile-nav__header">
          <span class="mobile-nav__logo-text">Nisha <span>Hardware</span></span>
          <button type="button" class="mobile-nav__close" aria-label="Close navigation menu">${Icons.close}</button>
        </div>
        <div class="mobile-nav__links"></div>
        <div class="mobile-nav__footer"></div>
      </div>`;

    mobileNav.querySelector('.mobile-nav__links').append(...links);
    mobileNav.querySelector('.mobile-nav__header').after(search);
    document.body.appendChild(mobileNav);

    mobileNav.querySelector('.mobile-nav__backdrop').addEventListener('click', closeMobileNav);
    mobileNav.querySelector('.mobile-nav__close').addEventListener('click', closeMobileNav);
    mobileNav.querySelectorAll('.mobile-nav__link').forEach(link => {
      link.addEventListener('click', closeMobileNav);
    });
  }

  toggle.setAttribute('aria-haspopup', 'dialog');
  toggle.setAttribute('aria-controls', 'mobile-nav');
  if (!toggle.hasAttribute('aria-expanded')) toggle.setAttribute('aria-expanded', 'false');

  if (!mobileNav.querySelector('.mobile-nav__search')) {
    const shopLink = siteNav.querySelector('.site-nav__link[href*="shop"]');
    const search = document.createElement('form');
    search.className = 'mobile-nav__search';
    search.method = 'get';
    search.action = shopLink ? shopLink.getAttribute('href') : getRelPath('pages/shop.html');
    search.innerHTML = `
      <div class="search-form">
        <input class="search-form__input" type="search" name="q" placeholder="Search products..." aria-label="Search products">
        <button class="search-form__btn" type="submit" aria-label="Search">${Icons.search}</button>
      </div>`;
    mobileNav.querySelector('.mobile-nav__header').after(search);
  }
}

// ═══════════════════════════════════════════════
// SEARCH AUTOCOMPLETE
// ═══════════════════════════════════════════════
function initSearch(inputEl, resultsEl) {
  if (!inputEl || !resultsEl) return;
  const { ProductUtils, SEARCH_SUGGESTIONS } = window.NH;

  inputEl.addEventListener('input', debounce(() => {
    const q = inputEl.value.trim();
    if (q.length < 2) { resultsEl.classList.remove('is-open'); return; }

    const productResults = ProductUtils.search(q).slice(0, 4);
    const suggestionResults = SEARCH_SUGGESTIONS
      .filter(s => s.toLowerCase().includes(q.toLowerCase()))
      .slice(0, 3);

    if (!productResults.length && !suggestionResults.length) {
      resultsEl.classList.remove('is-open'); return;
    }

    resultsEl.innerHTML = [
      ...productResults.map(p => `
        <div class="search-autocomplete__item" onclick="window.location='${getRelPath(`pages/product.html?slug=${p.slug}`)}'">
          <span class="search-autocomplete__item-icon">${p.images?.[0] ? `<img src="${getRelPath(p.images[0])}" alt="" style="width:20px;height:20px;object-fit:contain;border-radius:3px">` : svgIcon('package')}</span>
          <span class="search-autocomplete__item-label">${p.name.replace('[DEMO] ','')}</span>
          <span class="search-autocomplete__item-cat">${NH.CATEGORIES.find(c=>c.id===p.category)?.name||''}</span>
        </div>`),
      ...suggestionResults.map(s => `
        <div class="search-autocomplete__item" onclick="doSearch('${s}')">
          <span class="search-autocomplete__item-icon">${svgIcon('search')}</span>
          <span class="search-autocomplete__item-label">${s}</span>
        </div>`),
    ].join('');

    resultsEl.classList.add('is-open');
  }, 200));

  document.addEventListener('click', e => {
    if (!inputEl.contains(e.target) && !resultsEl.contains(e.target)) {
      resultsEl.classList.remove('is-open');
    }
  });
}

function doSearch(query) {
  window.location.href = getRelPath(`pages/shop.html?q=${encodeURIComponent(query)}`);
}

// ═══════════════════════════════════════════════
// INTERSECTION OBSERVER (scroll animations)
// ═══════════════════════════════════════════════
function initScrollAnimations() {
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '';
        entry.target.style.transform = '';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.animate-fade-in-up, .animate-slide-left, .animate-slide-right').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    observer.observe(el);
  });
}

// ═══════════════════════════════════════════════
// UTILITIES
// ═══════════════════════════════════════════════
function debounce(fn, delay) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); };
}

function $(sel, ctx = document)  { return ctx.querySelector(sel); }
function $$(sel, ctx = document) { return [...ctx.querySelectorAll(sel)]; }

// ═══════════════════════════════════════════════
// HEADER AUTH UI & STOREFRONT CHROME
// ═══════════════════════════════════════════════
function updateHeaderAuthUI() {
  if (!window.NH || !window.NH.Auth) return;
  const { Auth, Wishlist, STORE_CONFIG } = window.NH;
  const actionsWrap = document.querySelector('.header__actions');
  const isLoggedIn = Auth.isLoggedIn();
  const user = Auth.getUser();

  if (actionsWrap) {
    const accountLink = actionsWrap.querySelector('#account-btn, a[href*="account.html"], a[href*="login.html"]');
    // Remove old injected auth pill if re-rendering
    const oldAuthWrap = actionsWrap.querySelector('.header__auth-wrap');
    if (oldAuthWrap) oldAuthWrap.remove();

    if (accountLink) {
      // Remove any previously injected Sign Up button
      const oldSignupBtn = actionsWrap.querySelector('.header__action-btn--signup');
      if (oldSignupBtn) oldSignupBtn.remove();

      if (isLoggedIn && user && user.name) {
        const firstName = user.name.trim().split(' ')[0];
        const initial = firstName.charAt(0).toUpperCase();
        accountLink.href = getRelPath('pages/account.html');
        accountLink.title = `Signed in as ${user.name}`;
        accountLink.setAttribute('aria-label', `My Account (${user.name})`);
        accountLink.classList.add('header__action-btn--authed');
        accountLink.innerHTML = `<span class="header__user-avatar">${initial}</span><span class="header__user-name">${firstName}</span>`;
      } else {
        accountLink.href = getRelPath('pages/login.html');
        accountLink.title = 'Login to your account';
        accountLink.setAttribute('aria-label', 'Login');
        accountLink.classList.remove('header__action-btn--authed');
        accountLink.innerHTML = `${Icons.user}<span class="header__user-name">Login</span>`;

        const signupLink = document.createElement('a');
        signupLink.href = getRelPath('pages/signup.html');
        signupLink.className = 'header__action-btn header__action-btn--signup';
        signupLink.title = 'Create Customer Account';
        signupLink.setAttribute('aria-label', 'Sign Up');
        signupLink.textContent = 'Sign Up';
        accountLink.insertAdjacentElement('afterend', signupLink);
      }
    }
  }

  // Update announcement bar text if element exists
  const annText = document.getElementById('announce-text');
  const annTextDup = document.getElementById('announce-text-dup');
  if (annText && STORE_CONFIG.announcement) annText.textContent = STORE_CONFIG.announcement;
  if (annTextDup && STORE_CONFIG.announcement) annTextDup.textContent = STORE_CONFIG.announcement;

  // Sync wishlist badge
  const wBadge = document.querySelector('.header__action-badge--wishlist');
  if (wBadge && Wishlist) {
    wBadge.textContent = Wishlist.count;
    wBadge.style.display = Wishlist.count > 0 ? '' : 'none';
  }

  // Sync mobile nav footer auth buttons
  const mobileFooter = document.querySelector('.mobile-nav__footer');
  if (mobileFooter) {
    if (isLoggedIn) {
      mobileFooter.innerHTML = `
        <a href="${getRelPath('pages/account.html')}" class="mobile-nav__footer-btn">
          ${Icons.user}
          My Account
        </a>
        <a href="${getRelPath('pages/account.html?tab=orders')}" class="mobile-nav__footer-btn">
          ${Icons.package}
          Track Orders
        </a>`;
    } else {
      mobileFooter.innerHTML = `
        <a href="${getRelPath('pages/login.html')}" class="mobile-nav__footer-btn">
          ${Icons.user}
          Login
        </a>
        <a href="${getRelPath('pages/signup.html')}" class="mobile-nav__footer-btn">
          ${Icons.check}
          Sign Up
        </a>`;
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  ensureMobileNav();
  document.body.classList.toggle('has-mobile-cart-bar', !!document.getElementById('mobile-cart-bar'));

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMobileNav();
  });

  if (!window.location.pathname.includes('/admin/')) {
    updateHeaderAuthUI();
    if (window.NH && window.NH.Auth) {
      window.NH.Auth.subscribe(() => updateHeaderAuthUI());
    }
  }
});

// ═══════════════════════════════════════════════
// GLOBAL EXPORTS
// ═══════════════════════════════════════════════
window.NH_UI = {
  Icons, svgIcon, getRelPath, buildStars, buildProductCard, buildCategoryCard,
  renderCartSidebar, openCart, closeCart, cartQty, cartRemove,
  addToCart, toggleWishlist, openMobileNav, closeMobileNav,
  initSearch, initScrollAnimations, updateHeaderAuthUI, toast, $, $$, debounce,
};

// Also expose cart controls globally for inline handlers
window.getRelPath = getRelPath;
window.openCart  = openCart;
window.closeCart = closeCart;
window.cartQty   = cartQty;
window.cartRemove = cartRemove;
window.addToCart = addToCart;
window.toggleWishlist = toggleWishlist;
window.openMobileNav  = openMobileNav;
window.closeMobileNav = closeMobileNav;
