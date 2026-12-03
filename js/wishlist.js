/**
 * NISHA HARDWARE - Wishlist JavaScript
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const { Wishlist, Cart, ProductUtils } = window.NH;
  const { buildProductCard, renderCartSidebar, initSearch, toast } = window.NH_UI;

  const gridEl    = document.getElementById('wishlist-grid');
  const emptyEl   = document.getElementById('wishlist-empty');
  const toolbarEl = document.getElementById('wishlist-toolbar');
  const countText = document.getElementById('wishlist-count-text');
  const badgeEl   = document.getElementById('wishlist-badge');

  function renderWishlist() {
    const items = Wishlist.getAll();
    const count = items.length;

    if (countText) countText.textContent = count;
    if (badgeEl) {
      badgeEl.textContent = count;
      badgeEl.style.display = count > 0 ? '' : 'none';
    }

    if (count === 0) {
      if (emptyEl)   emptyEl.style.display = 'block';
      if (gridEl)    gridEl.style.display  = 'none';
      if (toolbarEl) toolbarEl.style.display = 'none';
      return;
    }

    if (emptyEl)   emptyEl.style.display = 'none';
    if (gridEl)    gridEl.style.display  = 'grid';
    if (toolbarEl) toolbarEl.style.display = 'flex';

    gridEl.innerHTML = items.map(p => buildProductCard(p)).join('');
  }

  renderWishlist();

  // Grid Event Delegation
  if (gridEl) {
    gridEl.addEventListener('click', e => {
      // Add to Cart
      const cartBtn = e.target.closest('.btn-add-to-cart');
      if (cartBtn && !cartBtn.disabled) {
        const prod = ProductUtils.getById(cartBtn.dataset.productId);
        if (prod) {
          Cart.addItem(prod, 1);
          renderCartSidebar();
          window.NH_UI.openCart();
          toast(`Added ${prod.name} to cart!`, 'success');
        }
        return;
      }

      // Wishlist Heart Toggle (removes from wishlist)
      const wishBtn = e.target.closest('.btn-wishlist');
      if (wishBtn) {
        const pId = wishBtn.dataset.productId;
        Wishlist.toggle(pId);
        renderWishlist();
        toast('Item removed from wishlist', 'default');
        return;
      }

      // Quick View
      const qvBtn = e.target.closest('.btn-quick-view');
      if (qvBtn) {
        window.location.href = `product.html?slug=${qvBtn.dataset.productSlug}`;
      }
    });
  }

  // Move All to Cart
  const btnMoveAll = document.getElementById('btn-move-all-cart');
  if (btnMoveAll) {
    btnMoveAll.addEventListener('click', () => {
      const items = Wishlist.getAll();
      let added = 0;
      items.forEach(p => {
        if (p.stock > 0) {
          Cart.addItem(p, 1);
          added++;
        }
      });
      if (added > 0) {
        renderCartSidebar();
        window.NH_UI.openCart();
        toast(`Moved ${added} in-stock product${added !== 1 ? 's' : ''} to cart!`, 'success');
      } else {
        toast('No in-stock items to add to cart.', 'default');
      }
    });
  }

  // Clear Wishlist
  const btnClear = document.getElementById('btn-clear-wishlist');
  if (btnClear) {
    btnClear.addEventListener('click', () => {
      if (confirm('Are you sure you want to clear all items from your wishlist?')) {
        Wishlist.clear();
        renderWishlist();
        toast('Wishlist cleared.', 'default');
      }
    });
  }

  // Cart & Search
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
