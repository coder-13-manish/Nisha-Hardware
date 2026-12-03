/**
 * NISHA HARDWARE - Contact & FAQ JavaScript
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const { STORE_CONFIG, Cart } = window.NH;
  const { renderCartSidebar, initSearch, toast } = window.NH_UI;

  // 1. Populate dynamic store info from config
  const phoneLink = document.getElementById('cnt-phone-link');
  const emailLink = document.getElementById('cnt-email-link');
  const waLink    = document.getElementById('cnt-wa-link');
  const addrText  = document.getElementById('cnt-address-text');
  const hoursText = document.getElementById('cnt-hours-text');

  if (phoneLink && STORE_CONFIG.phone) {
    phoneLink.href = `tel:${STORE_CONFIG.phone.replace(/\s/g, '')}`;
    phoneLink.textContent = STORE_CONFIG.phone;
  }

  if (emailLink && STORE_CONFIG.email) {
    emailLink.href = `mailto:${STORE_CONFIG.email}`;
    emailLink.textContent = STORE_CONFIG.email;
  }

  if (waLink && STORE_CONFIG.whatsapp) {
    const msg = encodeURIComponent('Hello Nisha Hardware! I would like to inquire about your products and services.');
    waLink.href = `https://wa.me/${STORE_CONFIG.whatsapp.replace(/\D/g, '')}?text=${msg}`;
  }

  if (addrText && STORE_CONFIG.address) {
    addrText.textContent = [STORE_CONFIG.address, STORE_CONFIG.pincode, STORE_CONFIG.city, STORE_CONFIG.state].filter(Boolean).join(', ');
  }

  if (hoursText && STORE_CONFIG.businessHours) {
    hoursText.textContent = STORE_CONFIG.businessHours;
  }

  // 2. FAQ Accordion
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const ans  = item.querySelector('.faq-answer');
      const icon = btn.querySelector('span:last-child');
      const isOpen = ans.style.display === 'block';

      // Close all other items
      document.querySelectorAll('.faq-answer').forEach(a => a.style.display = 'none');
      document.querySelectorAll('.faq-question span:last-child').forEach(s => s.textContent = '+');

      if (!isOpen) {
        ans.style.display = 'block';
        if (icon) icon.textContent = '−';
      }
    });
  });

  // 3. Contact Form Submission
  const form = document.getElementById('contact-inquiry-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('cnt-name')?.value.trim();
      const phone = document.getElementById('cnt-phone')?.value.trim();
      const subject = document.getElementById('cnt-subject')?.value;

      toast(`Thank you, ${name}! Your inquiry regarding "${subject}" has been received. Our team will call you shortly on ${phone}.`, 'success', 4000);
      form.reset();
    });
  }

  // 4. Cart & Search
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
