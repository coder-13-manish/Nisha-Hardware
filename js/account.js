/**
 * NISHA HARDWARE - User Account & Orders JavaScript
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const { Auth, Orders, ProductUtils, Cart, Wishlist } = window.NH;
  const { svgIcon, getRelPath, renderCartSidebar, initSearch, toast } = window.NH_UI;

  // 0. Check customer authentication
  const authGate = document.getElementById('account-auth-gate');
  const layoutWrap = document.getElementById('account-layout-wrap');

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

  if (!Auth.isLoggedIn()) {
    if (authGate) authGate.style.display = 'block';
    if (layoutWrap) layoutWrap.style.display = 'none';
    return;
  }
  if (authGate) authGate.style.display = 'none';
  if (layoutWrap) layoutWrap.style.display = '';

  const logoutBtn = document.getElementById('btn-user-logout');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      Auth.logout();
      toast('Signed out successfully.', 'default');
      setTimeout(() => {
        window.location.href = 'login.html';
      }, 300);
    });
  }

  // 1. URL Tab parameter
  const params = new URLSearchParams(window.location.search);
  const activeTabParam = params.get('tab') || 'orders';

  function switchTab(tabName) {
    document.querySelectorAll('.account-nav__item[data-tab]').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.tab === tabName);
    });
    document.querySelectorAll('.account-tab-panel').forEach(panel => {
      panel.style.display = panel.id === `acc-panel-${tabName}` ? 'block' : 'none';
    });
  }

  document.querySelectorAll('.account-nav__item[data-tab]').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  switchTab(activeTabParam);

  // 2. Render Profile in Sidebar
  const user = Auth.getUser();

  function updateSidebarProfile() {
    const avatarEl = document.getElementById('user-avatar-char');
    const nameEl   = document.getElementById('user-display-name');
    const phoneEl  = document.getElementById('user-display-phone');

    if (avatarEl && user.name) avatarEl.textContent = user.name.charAt(0).toUpperCase();
    if (nameEl && user.name)   nameEl.textContent   = user.name;
    if (phoneEl && user.phone) phoneEl.textContent  = user.phone;
  }
  updateSidebarProfile();

  // 3. Render Orders List
  function renderOrders() {
    const container = document.getElementById('orders-list-container');
    const countBadge = document.getElementById('acc-order-count');
    if (!container) return;

    const orders = Orders.getByUser(user);
    if (countBadge) countBadge.textContent = orders.length;

    if (orders.length === 0) {
      container.innerHTML = `
        <div class="empty-state" style="background:white;border-radius:var(--radius-xl);border:1px solid var(--color-border);padding:var(--space-12) var(--space-6)">
          <div class="empty-state__icon">${svgIcon('package', 'icon--xl')}</div>
          <h3 class="empty-state__title">No Orders Yet</h3>
          <p class="empty-state__desc">You have not placed any orders yet. Once placed, your orders will appear here for easy tracking.</p>
          <a href="shop.html" class="btn btn--primary">Browse Catalog</a>
        </div>`;
      return;
    }

    container.innerHTML = orders.map(order => {
      const statusClass = (order.status || 'Confirmed').toLowerCase();
      const formattedDate = new Date(order.date).toLocaleDateString('en-IN', {
        day: 'numeric', month: 'short', year: 'numeric'
      });

      return `
        <article class="order-card" data-order-id="${order.id}">
          <div class="order-card__header">
            <div>
              <span class="order-card__id">Order #<strong>${order.id}</strong></span>
              <span class="order-card__date" style="margin-left:var(--space-3)">Placed on ${formattedDate}</span>
            </div>
            <div class="order-status order-status--${statusClass}">
              ${order.status}
            </div>
          </div>

          <div class="order-card__items">
            ${order.items.map(item => `
              <div class="order-card__item">
                <div class="order-card__item-img" style="display:flex;align-items:center;justify-content:center;color:var(--color-primary)">
                  ${item.image ? `<img src="${getRelPath(item.image)}" alt="${item.name}" style="width:100%;height:100%;object-fit:contain">` : svgIcon('package')}
                </div>
                <div class="order-card__item-name">
                  ${item.name}
                  <div class="order-card__item-meta">
                    Qty: ${item.qty} ${item.variantLabel ? `• ${item.variantLabel}` : ''}
                  </div>
                </div>
                <div class="order-card__item-price">${ProductUtils.formatINR(item.price * item.qty)}</div>
              </div>`).join('')}
          </div>

          <div class="order-card__footer">
            <div class="order-card__total">
              Payment: <strong>${order.paymentMethod}</strong> • Total: <strong>${ProductUtils.formatINR(order.total)}</strong>
            </div>
            <div class="order-card__actions">
              <button class="btn btn--ghost btn--sm" onclick="trackOrder('${order.id}')">
                <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" fill="none" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                Track Status
              </button>
              <button class="btn btn--outline-primary btn--sm" onclick="printInvoice('${order.id}')">
                <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" fill="none" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
                Tax Invoice
              </button>
            </div>
          </div>
        </article>`;
    }).join('');
  }
  renderOrders();

  // 4. Order Tracking Modal
  window.trackOrder = (orderId) => {
    const order = Orders.getById(orderId);
    if (!order) return;

    const modal = document.getElementById('tracking-modal');
    const title = document.getElementById('track-modal-title');
    const meta  = document.getElementById('track-modal-meta');
    const timeline = document.getElementById('track-timeline');

    if (title) title.textContent = `Tracking Order #${order.id}`;
    if (meta) meta.textContent = `AWB: ${order.trackingNumber || 'DEL-IN-8831920'} • Destination: ${order.customer.city || 'Barh'}`;

    const history = order.history || [
      { status: 'Order Placed', time: 'Day 1, 10:00 AM', note: 'Order verified' },
      { status: 'Confirmed', time: 'Day 1, 12:00 PM', note: 'Packed at store' },
    ];

    if (timeline) {
      timeline.innerHTML = history.map((h, i) => `
        <div style="display:flex;gap:var(--space-3);align-items:flex-start">
          <div style="display:flex;flex-direction:column;align-items:center">
            <div style="width:20px;height:20px;border-radius:50%;background:${i === history.length - 1 ? 'var(--color-accent)' : 'var(--color-success)'};color:white;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:bold">✓</div>
            ${i < history.length - 1 ? '<div style="width:2px;height:32px;background:var(--color-border);margin:2px 0"></div>' : ''}
          </div>
          <div>
            <strong style="color:var(--color-primary);font-size:var(--fs-sm)">${h.status}</strong>
            <span style="font-size:var(--fs-xs);color:var(--color-text-muted);margin-left:6px">${h.time}</span>
            <p style="font-size:var(--fs-xs);color:var(--color-text-secondary);margin-top:2px">${h.note || ''}</p>
          </div>
        </div>`).join('');
    }

    if (modal) modal.style.display = 'flex';
  };

  window.closeTrackingModal = () => {
    const modal = document.getElementById('tracking-modal');
    if (modal) modal.style.display = 'none';
  };

  window.printInvoice = (orderId) => {
    const order = Orders.getById(orderId);
    if (!order) return;
    window.print();
  };

  // 5. Profile Form
  const profName  = document.getElementById('prof-name');
  const profPhone = document.getElementById('prof-phone');
  const profEmail = document.getElementById('prof-email');
  const profForm  = document.getElementById('profile-form');

  if (profName && user.name)   profName.value  = user.name;
  if (profPhone && user.phone) profPhone.value = user.phone;
  if (profEmail && user.email) profEmail.value = user.email;

  if (profForm) {
    profForm.addEventListener('submit', e => {
      e.preventDefault();
      Auth.updateProfile({
        name: profName.value.trim(),
        phone: profPhone.value.trim(),
        email: profEmail.value.trim(),
      });
      updateSidebarProfile();
      toast('Profile updated successfully!', 'success');
    });
  }

  // 6. Saved Addresses
  function renderAddresses() {
    const container = document.getElementById('addresses-list-container');
    if (!container) return;

    const addresses = user.addresses || [];
    if (addresses.length === 0) {
      container.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;padding:var(--space-8);background:white;border-radius:var(--radius-xl);border:1px solid var(--color-border)">
          <p style="color:var(--color-text-muted)">No saved delivery addresses found.</p>
        </div>`;
      return;
    }

    container.innerHTML = addresses.map(addr => `
      <div style="background:var(--color-white);border:1px solid var(--color-border);border-radius:var(--radius-xl);padding:var(--space-5);position:relative">
        ${addr.isDefault ? `<span class="badge badge--primary" style="position:absolute;top:var(--space-4);right:var(--space-4)">Default</span>` : ''}
        <h4 style="font-weight:var(--fw-bold);color:var(--color-primary);font-size:var(--fs-sm);margin-bottom:var(--space-1)">${addr.name}</h4>
        <p style="font-size:var(--fs-xs);color:var(--color-text-secondary);line-height:var(--lh-normal);margin-bottom:var(--space-2)">
          ${addr.street}<br>
          ${addr.landmark ? `Landmark: ${addr.landmark}<br>` : ''}
          ${addr.city}, ${addr.state || 'Bihar'} - ${addr.pincode}
        </p>
        <p style="font-size:var(--fs-xs);color:var(--color-text-muted);margin-bottom:var(--space-4)">Phone: ${addr.phone}</p>
        <div style="display:flex;gap:var(--space-2)">
          <button class="btn btn--ghost btn--sm" onclick="deleteAddress('${addr.id}')" style="color:var(--color-error)">Delete</button>
        </div>
      </div>`).join('');
  }
  renderAddresses();

  window.openAddressModal = () => {
    const m = document.getElementById('address-modal');
    if (m) m.style.display = 'flex';
  };
  window.closeAddressModal = () => {
    const m = document.getElementById('address-modal');
    if (m) m.style.display = 'none';
  };

  window.deleteAddress = (addrId) => {
    Auth.deleteAddress(addrId);
    renderAddresses();
    toast('Address deleted', 'default');
  };

  const addrForm = document.getElementById('address-modal-form');
  if (addrForm) {
    addrForm.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('new-addr-name')?.value.trim();
      const phone = document.getElementById('new-addr-phone')?.value.trim();
      const street = document.getElementById('new-addr-street')?.value.trim();
      const pin = document.getElementById('new-addr-pin')?.value.trim();
      const city = document.getElementById('new-addr-city')?.value.trim();
      const isDef = document.getElementById('new-addr-default')?.checked;

      Auth.addAddress({ name, phone, street, pincode: pin, city, isDefault: isDef });
      renderAddresses();
      window.closeAddressModal();
      addrForm.reset();
      toast('Address added successfully!', 'success');
    });
  }

  // 7. Cart & Search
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
