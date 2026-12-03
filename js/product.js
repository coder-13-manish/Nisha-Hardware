/**
 * NISHA HARDWARE - Product Detail Page JavaScript
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const { ProductUtils, Cart, Wishlist, Reviews, CATEGORIES, STORE_CONFIG } = window.NH;
  const { buildStars, buildProductCard, renderCartSidebar, initSearch, svgIcon, getRelPath, toast } = window.NH_UI;

  // Extract slug from URL query
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('slug');
  const id   = params.get('id');

  const loadingEl  = document.getElementById('product-loading');
  const notFoundEl = document.getElementById('product-not-found');
  const contentEl  = document.getElementById('product-content');
  const tabsEl     = document.getElementById('product-tabs-section');
  const relatedEl  = document.getElementById('related-section');

  const product = slug ? ProductUtils.getBySlug(slug) : (id ? ProductUtils.getById(id) : null);

  if (loadingEl) loadingEl.style.display = 'none';

  if (!product) {
    if (notFoundEl) notFoundEl.style.display = 'flex';
    document.title = 'Product Not Found — Nisha Hardware';
    return;
  }

  // Show page sections
  if (contentEl) contentEl.style.display = 'grid';
  if (tabsEl)    tabsEl.style.display = 'block';
  if (relatedEl) relatedEl.style.display = 'block';

  // 1. Update Head & Breadcrumbs
  document.title = `${product.name} — Nisha Hardware`;
  const catObj = CATEGORIES.find(c => c.id === product.category);
  const bcCat = document.getElementById('bc-category');
  const bcProd = document.getElementById('bc-product');
  if (bcCat && catObj) {
    bcCat.textContent = catObj.name;
    bcCat.href = `shop.html?cat=${catObj.slug}`;
  }
  if (bcProd) bcProd.textContent = product.name;

  // 2. Active State & Variants
  let selectedVariant = (product.variants && product.variants.length > 0) ? product.variants[0] : null;
  let currentQty = product.minOrderQty || 1;

  // 3. Render Product Info
  const brandEl = document.getElementById('p-brand');
  const nameEl  = document.getElementById('p-name');
  const modelEl = document.getElementById('p-model');
  const starsEl = document.getElementById('p-stars');
  const reviewLink = document.getElementById('p-review-link');
  const tabReviewCount = document.getElementById('tab-review-count');

  if (brandEl) brandEl.textContent = product.brand;
  if (nameEl)  nameEl.textContent  = product.name;
  if (modelEl) modelEl.textContent = product.model ? `Model: ${product.model}` : `ID: ${product.id}`;
  if (starsEl) starsEl.innerHTML   = buildStars(product.rating);
  if (reviewLink) reviewLink.textContent = `(${product.reviewCount || 0} Customer Reviews)`;
  if (tabReviewCount) tabReviewCount.textContent = product.reviewCount || 0;

  // Media & Placeholder
  const mediaContainer = document.getElementById('product-main-media');
  if (mediaContainer) {
    const hasImg = product.images && product.images.length > 0;
    const discountPct = ProductUtils.discountPct(product.price, product.mrp);
    const badgeHtml = discountPct > 0
      ? `<div class="product-gallery__badge-sale" id="product-badge-container"><span class="badge badge--accent">${discountPct}% OFF</span></div>`
      : '';
    if (hasImg) {
      mediaContainer.innerHTML = `${badgeHtml}<img class="product-gallery__main-img" src="${getRelPath(product.images[0])}" alt="${product.name}">`;
    } else {
      mediaContainer.innerHTML = `
        ${badgeHtml}
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:var(--space-3);color:var(--color-primary);width:100%;height:100%;min-height:360px">
          ${svgIcon(catObj?.icon || 'tag', 'icon--xl')}
          <span style="font-size:var(--fs-sm);font-weight:var(--fw-semibold);color:var(--color-text-muted);text-align:center;padding:0 var(--space-4)">
            ${product.name}
          </span>
        </div>`;
    }
  }

  // Price & Savings updater
  function updatePriceDisplay() {
    const price = selectedVariant ? selectedVariant.price : product.price;
    const mrp = product.mrp;
    const discount = ProductUtils.discountPct(price, mrp);

    const priceEl = document.getElementById('p-price');
    const mrpEl   = document.getElementById('p-mrp');
    const saveEl  = document.getElementById('p-saving');

    if (priceEl) {
      priceEl.innerHTML = `${ProductUtils.formatINR(price)}${product.unit !== 'piece' ? `<span style="font-size:0.5em;font-weight:400;color:var(--color-text-muted)"> / ${product.unit}</span>` : ''}`;
    }
    if (mrpEl) {
      if (mrp > price) {
        mrpEl.style.display = '';
        mrpEl.textContent = `MRP: ${ProductUtils.formatINR(mrp)}`;
      } else {
        mrpEl.style.display = 'none';
      }
    }
    if (saveEl) {
      if (discount > 0) {
        saveEl.style.display = '';
        saveEl.textContent = `Save ${discount}% (₹${mrp - price} OFF)`;
      } else {
        saveEl.style.display = 'none';
      }
    }
  }
  updatePriceDisplay();

  // Stock status updater
  function updateStockDisplay() {
    const stockEl = document.getElementById('p-stock-display');
    const textEl  = document.getElementById('p-stock-text');
    const addBtn  = document.getElementById('btn-add-cart');
    const buyBtn  = document.getElementById('btn-buy-now');

    const inStock = selectedVariant ? selectedVariant.inStock : (product.stock > 0);
    const isLow = product.stock > 0 && product.stock <= 5;

    if (!inStock) {
      if (stockEl) {
        stockEl.className = 'product-stock product-stock--out';
        stockEl.innerHTML = `<svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" fill="none" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg> <span>Currently Out of Stock</span>`;
      }
      if (addBtn) addBtn.disabled = true;
      if (buyBtn) buyBtn.disabled = true;
    } else {
      if (stockEl) {
        stockEl.className = isLow ? 'product-stock product-stock--low' : 'product-stock product-stock--in';
        stockEl.innerHTML = `<svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" fill="none" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> <span>${isLow ? `Hurry! Only ${product.stock} units left in stock` : 'In Stock — Ready for Fast Dispatch'}</span>`;
      }
      if (addBtn) addBtn.disabled = false;
      if (buyBtn) buyBtn.disabled = false;
    }
  }
  updateStockDisplay();

  // Variants selection
  const variantsContainer = document.getElementById('variants-container');
  const variantsList = document.getElementById('variants-list');
  const variantLabel = document.getElementById('selected-variant-label');

  if (product.variants && product.variants.length > 0) {
    variantsContainer.style.display = 'block';
    if (variantLabel && selectedVariant) variantLabel.textContent = selectedVariant.label;

    variantsList.innerHTML = product.variants.map((v, i) => `
      <button class="variant-btn ${i === 0 ? 'is-active' : ''} ${!v.inStock ? 'is-out' : ''}"
        data-variant-id="${v.id}"
        ${!v.inStock ? 'title="Out of stock"' : ''}>
        ${v.label} — ${ProductUtils.formatINR(v.price)}
      </button>`).join('');

    variantsList.addEventListener('click', e => {
      const btn = e.target.closest('.variant-btn');
      if (!btn) return;
      const vId = btn.dataset.variantId;
      const found = product.variants.find(v => v.id === vId);
      if (found) {
        selectedVariant = found;
        document.querySelectorAll('.variant-btn').forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        if (variantLabel) variantLabel.textContent = found.label;
        updatePriceDisplay();
        updateStockDisplay();
        updateWhatsAppLink();
      }
    });
  }

  // Quantity Controls
  const qtyInput = document.getElementById('input-qty');
  const btnMinus = document.getElementById('btn-qty-minus');
  const btnPlus  = document.getElementById('btn-qty-plus');
  const minQtyNote = document.getElementById('min-qty-note');

  if (product.minOrderQty && product.minOrderQty > 1) {
    currentQty = product.minOrderQty;
    if (qtyInput) qtyInput.value = currentQty;
    if (minQtyNote) {
      minQtyNote.style.display = 'inline';
      minQtyNote.textContent = `Minimum order quantity is ${product.minOrderQty} ${product.unit}s`;
    }
  }

  if (btnMinus) {
    btnMinus.addEventListener('click', () => {
      const min = product.minOrderQty || 1;
      if (currentQty > min) {
        currentQty--;
        qtyInput.value = currentQty;
      }
    });
  }

  if (btnPlus) {
    btnPlus.addEventListener('click', () => {
      if (currentQty < Math.min(product.stock || 99, 99)) {
        currentQty++;
        qtyInput.value = currentQty;
      }
    });
  }

  if (qtyInput) {
    qtyInput.addEventListener('change', () => {
      const min = product.minOrderQty || 1;
      const val = parseInt(qtyInput.value, 10);
      if (isNaN(val) || val < min) currentQty = min;
      else currentQty = Math.min(val, product.stock || 99);
      qtyInput.value = currentQty;
    });
  }

  // Add to Cart
  const btnAddCart = document.getElementById('btn-add-cart');
  if (btnAddCart) {
    btnAddCart.addEventListener('click', () => {
      Cart.addItem(product, currentQty, selectedVariant?.id);
      renderCartSidebar();
      window.NH_UI.openCart();
      toast(`Added ${currentQty} ${product.unit}${currentQty > 1 ? 's' : ''} to cart!`, 'success');
    });
  }

  // Buy Now
  const btnBuyNow = document.getElementById('btn-buy-now');
  if (btnBuyNow) {
    btnBuyNow.addEventListener('click', () => {
      Cart.addItem(product, currentQty, selectedVariant?.id);
      window.location.href = 'checkout.html';
    });
  }

  // Wishlist Button
  const btnWish = document.getElementById('btn-toggle-wish');
  function updateWishBtn() {
    if (!btnWish) return;
    const isW = Wishlist.has(product.id);
    btnWish.innerHTML = isW ? svgIcon('heartFill') : svgIcon('heart');
    btnWish.style.color = isW ? 'var(--color-error)' : '';
    btnWish.title = isW ? 'Remove from Wishlist' : 'Add to Wishlist';
  }
  updateWishBtn();

  if (btnWish) {
    btnWish.addEventListener('click', () => {
      Wishlist.toggle(product.id);
      updateWishBtn();
      const isW = Wishlist.has(product.id);
      toast(isW ? 'Added to your wishlist!' : 'Removed from wishlist', 'default');
      const badge = document.querySelector('.header__action-badge--wishlist');
      if (badge) {
        badge.style.display = Wishlist.count > 0 ? '' : 'none';
        badge.textContent = Wishlist.count;
      }
    });
  }

  // WhatsApp Inquire Link
  function updateWhatsAppLink() {
    const waBtn = document.getElementById('btn-whatsapp-inquire');
    if (!waBtn) return;
    const wa = STORE_CONFIG.whatsapp || '917667088102';
    const variantTxt = selectedVariant ? ` (Option: ${selectedVariant.label})` : '';
    const priceTxt = selectedVariant ? `₹${selectedVariant.price}` : `₹${product.price}`;
    const text = `Hello Nisha Hardware, I would like to inquire about *${product.name}*${variantTxt} listed for ${priceTxt}. Please let me know delivery timeline.`;
    waBtn.href = `https://wa.me/${wa.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
  }
  updateWhatsAppLink();

  // Pincode Delivery Check
  const pinInput = document.getElementById('pincode-input');
  const pinBtn   = document.getElementById('btn-check-pin');
  const pinResult = document.getElementById('pincode-result');

  function checkPin() {
    const val = pinInput.value.trim();
    const res = ProductUtils.checkPincode(val);
    if (!pinResult) return;
    pinResult.classList.add('is-visible');
    if (res.valid && res.serviceable) {
      pinResult.className = 'pincode-result is-visible pincode-result--success';
      pinResult.innerHTML = `<svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg> <span>${res.message}</span>`;
    } else {
      pinResult.className = 'pincode-result is-visible pincode-result--error';
      pinResult.innerHTML = `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg> <span>${res.message}</span>`;
    }
  }

  if (pinBtn) pinBtn.addEventListener('click', checkPin);
  if (pinInput) {
    pinInput.addEventListener('keypress', e => {
      if (e.key === 'Enter') { e.preventDefault(); checkPin(); }
    });
  }

  // 4. Description Tab
  const descEl = document.getElementById('p-desc-text');
  if (descEl) descEl.textContent = product.description;

  // 5. Specs Table
  const specsTable = document.getElementById('specs-table-body');
  if (specsTable && product.specs) {
    const rows = Object.entries(product.specs).map(([k, v]) => `
      <tr>
        <td>${k}</td>
        <td>${v}</td>
      </tr>`).join('');
    specsTable.innerHTML = rows;
  }

  // 6. Reviews Tab & List
  function renderReviews() {
    const container = document.getElementById('reviews-list-container');
    if (!container) return;
    const list = Reviews.getByProduct(product.id);
    if (tabReviewCount) tabReviewCount.textContent = list.length;
    if (reviewLink) reviewLink.textContent = `(${list.length} Customer Reviews)`;

    if (list.length === 0) {
      container.innerHTML = `
        <div style="text-align:center;padding:var(--space-8);color:var(--color-text-muted)">
          <p style="font-size:var(--fs-base)">No reviews yet for this product.</p>
          <p style="font-size:var(--fs-xs);margin-top:4px">Be the first to share your feedback!</p>
        </div>`;
    } else {
      container.innerHTML = list.map(r => `
        <div style="padding:var(--space-4) 0;border-bottom:1px solid var(--color-border)">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:var(--space-1)">
            <div style="display:flex;align-items:center;gap:var(--space-2)">
              <strong style="color:var(--color-primary)">${r.author}</strong>
              ${r.verified ? `<span class="badge badge--success" style="font-size:10px;padding:1px 6px">Verified Buyer</span>` : ''}
            </div>
            <span style="font-size:var(--fs-xs);color:var(--color-text-muted)">${r.date}</span>
          </div>
          <div style="margin-bottom:var(--space-2)">${buildStars(r.rating)}</div>
          <p style="font-weight:var(--fw-semibold);font-size:var(--fs-sm);color:var(--color-text-primary);margin-bottom:4px">${r.title}</p>
          <p style="font-size:var(--fs-sm);color:var(--color-text-secondary);line-height:var(--lh-normal)">${r.comment}</p>
        </div>`).join('');
    }
  }
  renderReviews();

  // Review Modal Events
  window.openReviewModal = () => {
    const m = document.getElementById('review-modal');
    if (m) m.style.display = 'flex';
  };
  window.closeReviewModal = () => {
    const m = document.getElementById('review-modal');
    if (m) m.style.display = 'none';
  };

  const reviewForm = document.getElementById('review-form');
  if (reviewForm) {
    reviewForm.addEventListener('submit', e => {
      e.preventDefault();
      const rating = parseInt(document.getElementById('review-rating').value, 10);
      const author = document.getElementById('review-author').value.trim();
      const title  = document.getElementById('review-title').value.trim();
      const comment= document.getElementById('review-comment').value.trim();

      Reviews.addReview(product.id, { author, rating, title, comment });
      renderReviews();
      if (starsEl) starsEl.innerHTML = buildStars(product.rating);
      window.closeReviewModal();
      reviewForm.reset();
      toast('Thank you! Your review has been published.', 'success');
    });
  }

  // Tab switching
  const tabs = document.querySelectorAll('.product-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => { t.classList.remove('is-active'); t.setAttribute('aria-selected', 'false'); });
      document.querySelectorAll('.product-tab-panel').forEach(p => p.classList.remove('is-active'));

      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      const panel = document.getElementById(`panel-${tab.dataset.tab}`);
      if (panel) panel.classList.add('is-active');
    });
  });

  window.scrollToReviews = () => {
    const revTab = document.querySelector('.product-tab[data-tab="reviews"]');
    if (revTab) revTab.click();
    document.getElementById('product-tabs-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  // 7. Related Products Grid
  const relatedGrid = document.getElementById('related-products-grid');
  if (relatedGrid) {
    const relatedList = ProductUtils.getRelated(product, 4);
    if (relatedList.length > 0) {
      relatedGrid.innerHTML = relatedList.map(p => buildProductCard(p)).join('');
      // Bind click events on related cards
      relatedGrid.addEventListener('click', e => {
        const cartBtn = e.target.closest('.btn-add-to-cart');
        if (cartBtn && !cartBtn.disabled) { Cart.addItem(ProductUtils.getById(cartBtn.dataset.productId)); renderCartSidebar(); toast('Added to cart!', 'success'); return; }
        const wishBtn = e.target.closest('.btn-wishlist');
        if (wishBtn) { Wishlist.toggle(wishBtn.dataset.productId); return; }
        const qvBtn = e.target.closest('.btn-quick-view');
        if (qvBtn) { window.location.href = `product.html?slug=${qvBtn.dataset.productSlug}`; }
      });
    } else {
      relatedEl.style.display = 'none';
    }
  }

  // 8. Footer & Cart initialization
  const fAddr  = document.getElementById('footer-store-address');
  const fPhone = document.getElementById('footer-store-phone');
  const fEmail = document.getElementById('footer-store-email');
  const fHours = document.getElementById('footer-store-hours');
  if (fAddr && STORE_CONFIG.address) {
    fAddr.textContent = `${STORE_CONFIG.address}, ${STORE_CONFIG.pincode}, ${STORE_CONFIG.city}, ${STORE_CONFIG.state}`;
  }
  if (fPhone && STORE_CONFIG.phone) fPhone.textContent = `Phone: ${STORE_CONFIG.phone}`;
  if (fEmail && STORE_CONFIG.email) fEmail.textContent = `Email: ${STORE_CONFIG.email}`;
  if (fHours && STORE_CONFIG.businessHours) fHours.textContent = STORE_CONFIG.businessHours;

  renderCartSidebar();
  Cart.subscribe(() => renderCartSidebar());

  initSearch(
    document.getElementById('search-input'),
    document.getElementById('search-autocomplete')
  );

  document.getElementById('search-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const q = document.getElementById('search-input')?.value.trim();
    if (q) window.location.href = `shop.html?q=${encodeURIComponent(q)}`;
  });
});
