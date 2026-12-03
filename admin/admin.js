/**
 * NISHA HARDWARE - Admin Portal JavaScript
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const { Auth, Orders, DEMO_PRODUCTS, STORE_CONFIG, saveStoreConfig, saveCustomProducts, getCustomProducts, ProductUtils, CATEGORIES } = window.NH;
  const { svgIcon, getRelPath, toast } = window.NH_UI;

  // Enforce Admin Authentication
  if (!Auth.isAdminLoggedIn()) {
    window.location.href = '../pages/login.html?role=admin';
    return;
  }

  const adminLogoutBtn = document.getElementById('btn-admin-logout');
  if (adminLogoutBtn) {
    adminLogoutBtn.addEventListener('click', () => {
      Auth.logoutAdmin();
      toast('Signed out of Admin Portal.', 'default');
      setTimeout(() => {
        window.location.href = '../pages/login.html?role=admin';
      }, 300);
    });
  }

  // 1. Navigation & View Switcher
  const navBtns = document.querySelectorAll('.admin-nav__item[data-view]');
  const views   = document.querySelectorAll('.admin-view');
  const headingEl = document.getElementById('page-heading');
  const subheadEl = document.getElementById('page-subheading');

  const viewHeadings = {
    overview: { title: 'Dashboard Overview', sub: 'Performance metrics, real-time sales, and recent orders' },
    products: { title: 'Products Catalog', sub: 'Add, edit, manage inventory, and feature hardware items' },
    orders:   { title: 'Customer Orders', sub: 'Manage order fulfillment, tracking status, and customer details' },
    settings: { title: 'Store Configuration', sub: 'Update official phone numbers, addresses, and delivery rules' },
  };

  function switchView(viewName) {
    navBtns.forEach(b => b.classList.toggle('is-active', b.dataset.view === viewName));
    views.forEach(v => v.style.display = (v.id === `view-${viewName}`) ? 'block' : 'none');

    const info = viewHeadings[viewName] || viewHeadings.overview;
    if (headingEl) headingEl.textContent = info.title;
    if (subheadEl) subheadEl.textContent = info.sub;

    if (viewName === 'overview') updateOverview();
    if (viewName === 'products') renderAdminProducts();
    if (viewName === 'orders')   renderAdminOrders();
    if (viewName === 'settings') loadSettingsForm();
  }

  navBtns.forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  window.switchAdminView = switchView;

  // 2. Overview Stats & Recent Orders
  function updateOverview() {
    const orders = Orders.getAll();
    const products = DEMO_PRODUCTS;

    const totalRev = orders.reduce((s, o) => s + (o.status !== 'Cancelled' ? o.total : 0), 0);
    const lowStock = products.filter(p => p.stock <= 10).length;

    const revEl  = document.getElementById('stat-revenue');
    const ordEl  = document.getElementById('stat-orders');
    const prodEl = document.getElementById('stat-products');
    const lowEl  = document.getElementById('stat-low-stock');
    const sOrdCount  = document.getElementById('sidebar-order-count');
    const sProdCount = document.getElementById('sidebar-product-count');

    if (revEl)  revEl.textContent  = ProductUtils.formatINR(totalRev);
    if (ordEl)  ordEl.textContent  = orders.length;
    if (prodEl) prodEl.textContent = products.length;
    if (lowEl)  lowEl.textContent  = lowStock;
    if (sOrdCount)  sOrdCount.textContent  = orders.length;
    if (sProdCount) sProdCount.textContent = products.length;

    // Recent orders table (top 5)
    const tbody = document.getElementById('overview-orders-tbody');
    if (tbody) {
      if (orders.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;color:#94a3b8;padding:2rem">No orders placed yet.</td></tr>`;
      } else {
        tbody.innerHTML = orders.slice(0, 5).map(o => `
          <tr>
            <td><strong>#${o.id}</strong></td>
            <td>${o.customer?.name || 'Customer'}</td>
            <td>${new Date(o.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</td>
            <td>${o.items.reduce((s, i) => s + i.qty, 0)} items</td>
            <td><strong>${ProductUtils.formatINR(o.total)}</strong></td>
            <td>${o.paymentMethod || 'COD'}</td>
            <td><span class="order-status order-status--${(o.status || '').toLowerCase()}">${o.status}</span></td>
            <td><button class="btn btn--ghost btn--sm" onclick="switchAdminView('orders')">Manage</button></td>
          </tr>`).join('');
      }
    }
  }

  // 3. Products Catalog Management
  let productSearchTerm = '';
  let productCatFilter = '';

  function renderAdminProducts() {
    const tbody = document.getElementById('admin-products-tbody');
    if (!tbody) return;

    let list = [...DEMO_PRODUCTS];
    if (productSearchTerm) {
      const q = productSearchTerm.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || (p.brand && p.brand.toLowerCase().includes(q)));
    }
    if (productCatFilter) {
      list = list.filter(p => p.category === productCatFilter);
    }

    if (list.length === 0) {
      tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;color:#94a3b8;padding:2rem">No products found matching filters.</td></tr>`;
      return;
    }

    tbody.innerHTML = list.map(p => {
      const catObj = CATEGORIES.find(c => c.id === p.category);
      const isLow = p.stock <= 10;
      const isOut = p.stock === 0;

      return `
        <tr>
          <td>
            <div style="display:flex;align-items:center;gap:var(--space-3)">
              <div style="width:38px;height:38px;background:#f8fafc;border-radius:var(--radius-md);display:flex;align-items:center;justify-content:center;color:var(--color-primary);flex-shrink:0;border:1px solid #e2e8f0">
                ${p.images && p.images[0] ? `<img src="${getRelPath(p.images[0])}" alt="${p.name}" style="width:100%;height:100%;object-fit:contain">` : svgIcon(catObj?.icon || 'tag')}
              </div>
              <div>
                <a href="../pages/product.html?slug=${p.slug}" target="_blank" style="font-weight:600;color:var(--color-primary);text-decoration:none">${p.name}</a>
                <div style="font-size:11px;color:#64748b">${p.model || p.id}</div>
              </div>
            </div>
          </td>
          <td><span class="badge badge--primary" style="font-size:10px">${catObj?.name || p.category}</span></td>
          <td>${p.brand || '—'}</td>
          <td>
            <strong>${ProductUtils.formatINR(p.price)}</strong>
            ${p.mrp > p.price ? `<div style="font-size:11px;color:#94a3b8;text-decoration:line-through">${ProductUtils.formatINR(p.mrp)}</div>` : ''}
          </td>
          <td>
            <span class="badge ${isOut ? 'badge--muted' : (isLow ? 'badge--warning' : 'badge--success')}" style="font-size:11px">
              ${p.stock} in stock
            </span>
          </td>
          <td>
            <button class="btn btn--ghost btn--sm" onclick="toggleProductFeatured('${p.id}')" title="Click to toggle featured on homepage">
              ${p.isFeatured ? '⭐ Yes' : '☆ No'}
            </button>
          </td>
          <td>
            <span class="badge ${p.isActive ? 'badge--success' : 'badge--muted'}" style="font-size:11px">
              ${p.isActive ? 'Active' : 'Hidden'}
            </span>
          </td>
          <td>
            <div style="display:flex;gap:var(--space-2)">
              <button class="btn btn--ghost btn--sm" onclick="editProduct('${p.id}')">Edit</button>
              <button class="btn btn--ghost btn--sm" onclick="deleteProduct('${p.id}')" style="color:var(--color-error)">Delete</button>
            </div>
          </td>
        </tr>`;
    }).join('');
  }

  // Search & Filter event listeners
  const prodSearchInput = document.getElementById('admin-product-search');
  const prodCatSelect   = document.getElementById('admin-product-cat-filter');

  if (prodSearchInput) {
    prodSearchInput.addEventListener('input', () => {
      productSearchTerm = prodSearchInput.value.trim();
      renderAdminProducts();
    });
  }
  if (prodCatSelect) {
    prodCatSelect.addEventListener('change', () => {
      productCatFilter = prodCatSelect.value;
      renderAdminProducts();
    });
  }

  // Add / Edit Product Modal
  window.openProductModal = (prodId = null) => {
    const modal = document.getElementById('product-modal');
    const title = document.getElementById('prod-modal-title');
    const form  = document.getElementById('product-modal-form');
    if (!modal || !form) return;

    form.reset();
    document.getElementById('edit-prod-id').value = '';

    if (prodId) {
      const p = DEMO_PRODUCTS.find(item => item.id === prodId);
      if (p) {
        title.textContent = 'Edit Product';
        document.getElementById('edit-prod-id').value = p.id;
        document.getElementById('m-prod-name').value = p.name;
        document.getElementById('m-prod-category').value = p.category;
        document.getElementById('m-prod-brand').value = p.brand || '';
        document.getElementById('m-prod-price').value = p.price;
        document.getElementById('m-prod-mrp').value = p.mrp || p.price;
        document.getElementById('m-prod-stock').value = p.stock;
        document.getElementById('m-prod-model').value = p.model || '';
        document.getElementById('m-prod-unit').value = p.unit || 'piece';
        document.getElementById('m-prod-image').value = (p.images && p.images[0]) || '';
        document.getElementById('m-prod-desc').value = p.description || '';
        document.getElementById('m-prod-featured').checked = !!p.isFeatured;
        document.getElementById('m-prod-active').checked = p.isActive !== false;
      }
    } else {
      title.textContent = 'Add New Product';
      document.getElementById('m-prod-stock').value = 25;
      document.getElementById('m-prod-active').checked = true;
    }

    modal.style.display = 'flex';
  };

  window.closeProductModal = () => {
    const modal = document.getElementById('product-modal');
    if (modal) modal.style.display = 'none';
  };

  window.editProduct = (id) => window.openProductModal(id);

  window.toggleProductFeatured = (id) => {
    const p = DEMO_PRODUCTS.find(item => item.id === id);
    if (!p) return;
    p.isFeatured = !p.isFeatured;
    persistProducts();
    renderAdminProducts();
    toast(`Product ${p.isFeatured ? 'featured on homepage' : 'removed from featured'}`, 'success');
  };

  window.deleteProduct = (id) => {
    const idx = DEMO_PRODUCTS.findIndex(item => item.id === id);
    if (idx === -1) return;
    if (confirm(`Are you sure you want to delete "${DEMO_PRODUCTS[idx].name}"?`)) {
      DEMO_PRODUCTS.splice(idx, 1);
      persistProducts();
      renderAdminProducts();
      updateOverview();
      toast('Product deleted', 'default');
    }
  };

  function persistProducts() {
    // Save any non-base products or overrides
    saveCustomProducts(DEMO_PRODUCTS.filter(p => p.id.startsWith('custom-') || p.isCustom));
  }

  const prodForm = document.getElementById('product-modal-form');
  if (prodForm) {
    prodForm.addEventListener('submit', e => {
      e.preventDefault();
      const editId = document.getElementById('edit-prod-id').value;
      const name   = document.getElementById('m-prod-name').value.trim();
      const cat    = document.getElementById('m-prod-category').value;
      const brand  = document.getElementById('m-prod-brand').value.trim();
      const price  = parseInt(document.getElementById('m-prod-price').value, 10);
      const mrp    = parseInt(document.getElementById('m-prod-mrp').value, 10);
      const stock  = parseInt(document.getElementById('m-prod-stock').value, 10);
      const model  = document.getElementById('m-prod-model').value.trim();
      const unit   = document.getElementById('m-prod-unit').value;
      const imgUrl = document.getElementById('m-prod-image').value.trim();
      const desc   = document.getElementById('m-prod-desc').value.trim();
      const isFeat = document.getElementById('m-prod-featured').checked;
      const isAct  = document.getElementById('m-prod-active').checked;

      if (editId) {
        const p = DEMO_PRODUCTS.find(item => item.id === editId);
        if (p) {
          Object.assign(p, {
            name, category: cat, brand, price, mrp, stock, model, unit,
            images: imgUrl ? [imgUrl] : (p.images || []),
            description: desc, isFeatured: isFeat, isActive: isAct
          });
          toast(`Updated "${name}" successfully!`, 'success');
        }
      } else {
        const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Date.now().toString().slice(-4);
        const newProd = {
          id: `custom-${Date.now()}`,
          isCustom: true,
          slug,
          name,
          category: cat,
          brand: brand || 'Nisha Hardware',
          model: model || 'NH-GEN-01',
          price,
          mrp: mrp || price,
          unit,
          images: imgUrl ? [imgUrl] : [],
          stock,
          rating: 4.8,
          reviewCount: 1,
          isFeatured: isFeat,
          isActive: isAct,
          description: desc || `${name} supplied with standard manufacturer warranty by Nisha Hardware.`,
          specs: { 'Category': cat, 'Brand': brand || 'Nisha Hardware', 'Model': model || 'NH-GEN-01' },
          variants: [],
          tags: [cat, brand.toLowerCase(), 'hardware']
        };
        DEMO_PRODUCTS.unshift(newProd);
        toast(`Added new product "${name}" to store!`, 'success');
      }

      persistProducts();
      window.closeProductModal();
      renderAdminProducts();
      updateOverview();
    });
  }

  // 4. Orders Management
  let orderStatusFilter = 'all';

  function renderAdminOrders() {
    const tbody = document.getElementById('admin-orders-tbody');
    if (!tbody) return;

    let orders = Orders.getAll();
    if (orderStatusFilter !== 'all') {
      orders = orders.filter(o => o.status === orderStatusFilter);
    }

    if (orders.length === 0) {
      tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;color:#94a3b8;padding:2rem">No orders found matching filter "${orderStatusFilter}".</td></tr>`;
      return;
    }

    tbody.innerHTML = orders.map(o => `
      <tr>
        <td>
          <strong>#${o.id}</strong>
          <div style="font-size:11px;color:#64748b">AWB: ${o.trackingNumber || '—'}</div>
        </td>
        <td>
          <strong>${o.customer?.name || 'Customer'}</strong>
          <div style="font-size:11px;color:#64748b">${o.customer?.address || ''}, ${o.customer?.city || ''}</div>
        </td>
        <td>${o.customer?.phone || '—'}</td>
        <td>${new Date(o.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
        <td>
          ${o.items.map(i => `<div style="font-size:12px">${i.name} (x${i.qty})</div>`).join('')}
        </td>
        <td><strong>${ProductUtils.formatINR(o.total)}</strong></td>
        <td><span class="order-status order-status--${(o.status || '').toLowerCase()}">${o.status}</span></td>
        <td>
          <select onchange="changeOrderStatus('${o.id}', this.value)" style="padding:0.4rem;border:1.5px solid #cbd5e1;border-radius:var(--radius-md);font-size:12px">
            <option value="Confirmed" ${o.status === 'Confirmed' ? 'selected' : ''}>Confirmed</option>
            <option value="Dispatched" ${o.status === 'Dispatched' ? 'selected' : ''}>Dispatched</option>
            <option value="Delivered" ${o.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
            <option value="Cancelled" ${o.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
          </select>
        </td>
      </tr>`).join('');
  }

  window.changeOrderStatus = (orderId, newStatus) => {
    Orders.updateStatus(orderId, newStatus);
    renderAdminOrders();
    updateOverview();
    toast(`Order #${orderId} marked as ${newStatus}`, 'success');
  };

  document.querySelectorAll('.order-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.order-filter-btn').forEach(b => {
        b.className = 'btn btn--ghost btn--sm order-filter-btn';
      });
      btn.className = 'btn btn--primary btn--sm order-filter-btn';
      orderStatusFilter = btn.dataset.status;
      renderAdminOrders();
    });
  });

  // 5. Store Settings Form
  function loadSettingsForm() {
    document.getElementById('set-name').value = STORE_CONFIG.name || '';
    document.getElementById('set-tagline').value = STORE_CONFIG.tagline || '';
    document.getElementById('set-phone').value = STORE_CONFIG.phone || '';
    document.getElementById('set-wa').value = STORE_CONFIG.whatsapp || '';
    document.getElementById('set-email').value = STORE_CONFIG.email || '';
    document.getElementById('set-gstin').value = STORE_CONFIG.gstin || '';
    document.getElementById('set-address').value = STORE_CONFIG.address || '';
    document.getElementById('set-city').value = STORE_CONFIG.city || '';
    document.getElementById('set-state').value = STORE_CONFIG.state || '';
    document.getElementById('set-pincode').value = STORE_CONFIG.pincode || '';
    document.getElementById('set-hours').value = STORE_CONFIG.businessHours || '';
    document.getElementById('set-announcement').value = STORE_CONFIG.announcement || '';
    document.getElementById('set-delivery').value = STORE_CONFIG.deliveryCharge || 99;
    document.getElementById('set-free-threshold').value = STORE_CONFIG.freeDeliveryAbove || 999;
    document.getElementById('set-pincodes').value = (STORE_CONFIG.servicePincodes || []).join(', ');
  }

  const btnSaveSettings = document.getElementById('btn-save-settings');
  if (btnSaveSettings) {
    btnSaveSettings.addEventListener('click', e => {
      e.preventDefault();
      const pinsRaw = document.getElementById('set-pincodes').value;
      const pins = pinsRaw.split(',').map(s => s.trim()).filter(s => /^\d{6}$/.test(s));

      const updated = {
        name: document.getElementById('set-name').value.trim(),
        tagline: document.getElementById('set-tagline').value.trim(),
        phone: document.getElementById('set-phone').value.trim(),
        whatsapp: document.getElementById('set-wa').value.trim(),
        email: document.getElementById('set-email').value.trim(),
        gstin: document.getElementById('set-gstin').value.trim(),
        address: document.getElementById('set-address').value.trim(),
        city: document.getElementById('set-city').value.trim(),
        state: document.getElementById('set-state').value.trim(),
        pincode: document.getElementById('set-pincode').value.trim(),
        businessHours: document.getElementById('set-hours').value.trim(),
        announcement: document.getElementById('set-announcement').value.trim(),
        deliveryCharge: parseInt(document.getElementById('set-delivery').value, 10) || 0,
        freeDeliveryAbove: parseInt(document.getElementById('set-free-threshold').value, 10) || 999,
        servicePincodes: pins.length ? pins : STORE_CONFIG.servicePincodes
      };

      saveStoreConfig(updated);
      toast('Store settings updated! Changes are live across storefront.', 'success');
    });
  }

  // Initial Load
  updateOverview();
});
