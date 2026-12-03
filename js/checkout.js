/**
 * NISHA HARDWARE - Checkout JavaScript
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const { Cart, ProductUtils, Auth, Orders, applyCoupon, STORE_CONFIG } = window.NH;
  const { svgIcon, getRelPath, toast } = window.NH_UI;

  const emptyCartEl   = document.getElementById('checkout-empty-cart');
  const mainContentEl = document.getElementById('checkout-main-content');

  // Check cart items
  if (Cart.items.length === 0) {
    if (emptyCartEl)   emptyCartEl.style.display = 'flex';
    if (mainContentEl) mainContentEl.style.display = 'none';
    return;
  }

  // 1. Prefill User Profile Details
  const user = Auth.getUser();
  if (user) {
    const nameEl  = document.getElementById('cust-name');
    const phoneEl = document.getElementById('cust-phone');
    const emailEl = document.getElementById('cust-email');
    if (nameEl && user.name) nameEl.value = user.name;
    if (phoneEl && user.phone) phoneEl.value = user.phone.replace('+91 ', '');
    if (emailEl && user.email) emailEl.value = user.email;

    const defaultAddr = user.addresses?.find(a => a.isDefault) || user.addresses?.[0];
    if (defaultAddr) {
      const streetEl = document.getElementById('cust-street');
      const landEl   = document.getElementById('cust-landmark');
      const pinEl    = document.getElementById('cust-pincode');
      const cityEl   = document.getElementById('cust-city');
      const stateEl  = document.getElementById('cust-state');

      if (streetEl && defaultAddr.street) streetEl.value = defaultAddr.street;
      if (landEl && defaultAddr.landmark) landEl.value = defaultAddr.landmark;
      if (pinEl && defaultAddr.pincode) pinEl.value = defaultAddr.pincode;
      if (cityEl && defaultAddr.city) cityEl.value = defaultAddr.city;
      if (stateEl && defaultAddr.state) stateEl.value = defaultAddr.state;
    }
  }

  // 2. Render Order Summary Items
  let activeCoupon = null;

  function renderSummary() {
    const listEl   = document.getElementById('summary-items-list');
    const countEl  = document.getElementById('summary-item-count');
    const subEl    = document.getElementById('summary-subtotal');
    const delivEl  = document.getElementById('summary-delivery');
    const totalEl  = document.getElementById('summary-total');
    const discRow  = document.getElementById('summary-discount-row');
    const discEl   = document.getElementById('summary-discount');
    const couponCd = document.getElementById('summary-coupon-code');

    if (!listEl) return;

    countEl.textContent = `${Cart.count} item${Cart.count !== 1 ? 's' : ''}`;

    listEl.innerHTML = Cart.items.map(item => `
      <div class="order-summary-item">
        <div class="order-summary-item__img" style="display:flex;align-items:center;justify-content:center;color:var(--color-primary)">
          ${item.image ? `<img src="${getRelPath(item.image)}" alt="${item.name}" style="width:100%;height:100%;object-fit:contain">` : svgIcon('package', 'icon--md')}
        </div>
        <div class="order-summary-item__name">
          ${item.name}
          <div class="order-summary-item__qty">Qty: ${item.qty} ${item.variantLabel ? `• ${item.variantLabel}` : ''}</div>
        </div>
        <div class="order-summary-item__price">${ProductUtils.formatINR(item.price * item.qty)}</div>
      </div>`).join('');

    const subtotal = Cart.subtotal;
    let delivery = subtotal >= STORE_CONFIG.freeDeliveryAbove ? 0 : STORE_CONFIG.deliveryCharge;
    let discount = 0;

    if (activeCoupon) {
      if (activeCoupon.type === 'shipping') {
        delivery = 0;
        discount = STORE_CONFIG.deliveryCharge;
      } else {
        discount = activeCoupon.discount;
      }
      if (discRow) {
        discRow.style.display = 'flex';
        couponCd.textContent = activeCoupon.code;
        discEl.textContent = `-${ProductUtils.formatINR(discount)}`;
      }
    } else {
      if (discRow) discRow.style.display = 'none';
    }

    const finalTotal = Math.max(0, subtotal + delivery - (activeCoupon?.type === 'shipping' ? 0 : discount));

    subEl.textContent = ProductUtils.formatINR(subtotal);
    delivEl.textContent = delivery === 0 ? 'FREE' : ProductUtils.formatINR(delivery);
    if (delivery === 0) delivEl.className = 'total-line--free';
    totalEl.textContent = ProductUtils.formatINR(finalTotal);
  }

  renderSummary();

  // 3. Coupon Application
  const couponInput = document.getElementById('coupon-input');
  const couponBtn   = document.getElementById('btn-apply-coupon');
  const couponMsg   = document.getElementById('coupon-message');

  function tryApplyCoupon() {
    const code = couponInput?.value.trim();
    if (!code) return;
    const res = applyCoupon(code, Cart.subtotal);
    if (res.valid) {
      activeCoupon = res;
      if (couponMsg) {
        couponMsg.style.color = 'var(--color-success)';
        couponMsg.textContent = res.message;
      }
      renderSummary();
      toast(res.message, 'success');
    } else {
      if (couponMsg) {
        couponMsg.style.color = 'var(--color-error)';
        couponMsg.textContent = res.message;
      }
      toast(res.message, 'error');
    }
  }

  if (couponBtn) couponBtn.addEventListener('click', tryApplyCoupon);
  if (couponInput) {
    couponInput.addEventListener('keypress', e => {
      if (e.key === 'Enter') { e.preventDefault(); tryApplyCoupon(); }
    });
  }

  // 4. Payment Method Selection
  let selectedPayment = 'Cash on Delivery (COD)';
  const paymentMethods = [
    { el: document.getElementById('pm-cod'), name: 'Cash on Delivery (COD)' },
    { el: document.getElementById('pm-upi'), name: 'UPI (GPay / PhonePe / Paytm)' },
    { el: document.getElementById('pm-card'), name: 'Debit / Credit Card / NetBanking' },
  ];

  paymentMethods.forEach(pm => {
    if (!pm.el) return;
    pm.el.addEventListener('click', () => {
      paymentMethods.forEach(p => p.el?.classList.remove('is-selected'));
      pm.el.classList.add('is-selected');
      selectedPayment = pm.name;

      const upiDetails = document.getElementById('upi-details');
      if (upiDetails) {
        upiDetails.style.display = pm.name.includes('UPI') ? 'block' : 'none';
      }
    });
  });

  // 5. Place Order Action
  const btnPlaceOrder = document.getElementById('btn-place-order');
  if (btnPlaceOrder) {
    btnPlaceOrder.addEventListener('click', e => {
      e.preventDefault();

      const nameVal  = document.getElementById('cust-name')?.value.trim();
      const phoneVal = document.getElementById('cust-phone')?.value.trim();
      const emailVal = document.getElementById('cust-email')?.value.trim();
      const streetVal= document.getElementById('cust-street')?.value.trim();
      const pinVal   = document.getElementById('cust-pincode')?.value.trim();
      const cityVal  = document.getElementById('cust-city')?.value.trim();
      const stateVal = document.getElementById('cust-state')?.value.trim();
      const notesVal = document.getElementById('cust-notes')?.value.trim();

      // Basic validations
      if (!nameVal || !phoneVal || !emailVal || !streetVal || !pinVal || !cityVal) {
        toast('Please fill in all required delivery details.', 'error');
        document.getElementById('card-delivery-address')?.scrollIntoView({ behavior: 'smooth' });
        return;
      }

      if (!/^\d{10}$/.test(phoneVal.replace(/\D/g, ''))) {
        toast('Please enter a valid 10-digit mobile number.', 'error');
        return;
      }

      if (!/^\d{6}$/.test(pinVal)) {
        toast('Please enter a valid 6-digit PIN code.', 'error');
        return;
      }

      // Calculate totals
      const subtotal = Cart.subtotal;
      let delivery = subtotal >= STORE_CONFIG.freeDeliveryAbove ? 0 : STORE_CONFIG.deliveryCharge;
      let discount = 0;
      if (activeCoupon) {
        if (activeCoupon.type === 'shipping') delivery = 0;
        else discount = activeCoupon.discount;
      }
      const total = Math.max(0, subtotal + delivery - (activeCoupon?.type === 'shipping' ? 0 : discount));

      const orderPayload = {
        customer: {
          name: nameVal,
          phone: phoneVal,
          email: emailVal,
          address: streetVal,
          landmark: document.getElementById('cust-landmark')?.value.trim() || '',
          pincode: pinVal,
          city: cityVal,
          state: stateVal,
          notes: notesVal
        },
        items: Cart.items.map(i => ({
          id: i.productId,
          name: i.name,
          variantLabel: i.variantLabel,
          price: i.price,
          qty: i.qty,
          image: i.image
        })),
        paymentMethod: selectedPayment,
        paymentStatus: selectedPayment.includes('COD') ? 'Pending (Pay on Delivery)' : 'Paid Online',
        subtotal,
        deliveryCharge: delivery,
        discount,
        couponCode: activeCoupon ? activeCoupon.code : null,
        total
      };

      // Create Order
      const createdOrder = Orders.createOrder(orderPayload);

      // Save Address to profile if checked
      const saveCheck = document.getElementById('save-address-check');
      if (saveCheck && saveCheck.checked) {
        Auth.addAddress({
          name: nameVal,
          phone: phoneVal,
          street: streetVal,
          landmark: document.getElementById('cust-landmark')?.value.trim() || '',
          city: cityVal,
          state: stateVal,
          pincode: pinVal,
          isDefault: true
        });
      }

      // Clear cart
      Cart.clear();

      // Show Confirmation Screen
      if (mainContentEl) mainContentEl.style.display = 'none';
      const successScreen = document.getElementById('order-success-screen');
      if (successScreen) {
        successScreen.style.display = 'block';

        const ordIdEl   = document.getElementById('success-order-id');
        const trackEl   = document.getElementById('success-tracking');
        const custEl    = document.getElementById('success-customer-info');
        const payEl     = document.getElementById('success-payment-info');

        if (ordIdEl) ordIdEl.textContent = createdOrder.id;
        if (trackEl) trackEl.textContent = createdOrder.trackingNumber;
        if (custEl)  custEl.innerHTML = `<strong>${createdOrder.customer.name}</strong><br>${createdOrder.customer.address}, ${createdOrder.customer.city} - ${createdOrder.customer.pincode}<br>Phone: ${createdOrder.customer.phone}`;
        if (payEl)   payEl.innerHTML = `<strong>${createdOrder.paymentMethod}</strong><br>Total Amount: <strong>${ProductUtils.formatINR(createdOrder.total)}</strong><br>Status: <span class="badge badge--success">${createdOrder.status}</span>`;
      }

      // Update step indicator
      const step1 = document.getElementById('step-nav-1');
      const step2 = document.getElementById('step-nav-2');
      const step3 = document.getElementById('step-nav-3');
      if (step1) { step1.classList.remove('is-active'); step1.classList.add('is-done'); }
      if (step2) { step2.classList.remove('is-active'); step2.classList.add('is-done'); }
      if (step3) { step3.classList.add('is-active'); }

      window.scrollTo({ top: 0, behavior: 'smooth' });
      toast('Order placed successfully!', 'success');
    });
  }
});
