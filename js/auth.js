/**
 * NISHA HARDWARE - Login & Signup Authentication Controller
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const { Auth, Cart, STORE_CONFIG } = window.NH;
  const { renderCartSidebar, initSearch, toast } = window.NH_UI;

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

  const adminHelpEmail = document.getElementById('admin-help-email');
  if (adminHelpEmail && STORE_CONFIG.email) {
    adminHelpEmail.href = `mailto:${STORE_CONFIG.email}`;
    adminHelpEmail.textContent = STORE_CONFIG.email;
  }

  const params = new URLSearchParams(window.location.search);
  const initialRole = params.get('role') === 'admin' ? 'admin' : 'user';
  const redirectTarget = params.get('redirect') || '';

  const alertBox = document.getElementById('auth-alert');

  function showAlert(msg, type = 'error') {
    if (!alertBox) return;
    alertBox.textContent = msg;
    alertBox.className = `auth-alert is-visible auth-alert--${type}`;
  }

  function clearAlert() {
    if (!alertBox) return;
    alertBox.className = 'auth-alert';
    alertBox.textContent = '';
  }

  function resolveUserRedirect() {
    if (redirectTarget && !redirectTarget.includes('admin')) {
      return redirectTarget;
    }
    return 'account.html';
  }

  // Update cross-links to preserve ?redirect=
  if (redirectTarget) {
    const suLink = document.getElementById('link-to-signup');
    const liLink = document.getElementById('link-to-login');
    if (suLink) suLink.href = `signup.html?redirect=${encodeURIComponent(redirectTarget)}`;
    if (liLink) liLink.href = `login.html?redirect=${encodeURIComponent(redirectTarget)}`;
  }

  // Password visibility toggles
  document.querySelectorAll('[data-toggle-pwd]').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-toggle-pwd');
      const input = document.getElementById(targetId);
      if (!input) return;
      input.type = input.type === 'password' ? 'text' : 'password';
    });
  });

  // ── LOGIN PAGE LOGIC ──
  const userLoginForm = document.getElementById('user-login-form');
  const adminLoginForm = document.getElementById('admin-login-form');
  const roleTabs = document.querySelectorAll('.auth-tab[data-role]');
  const authHeading = document.getElementById('auth-heading');
  const authSub = document.getElementById('auth-sub');

  function switchRole(role) {
    clearAlert();
    roleTabs.forEach(tab => {
      const active = tab.dataset.role === role;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    if (role === 'admin') {
      if (userLoginForm) userLoginForm.style.display = 'none';
      if (adminLoginForm) adminLoginForm.style.display = 'flex';
      if (authHeading) authHeading.textContent = 'Admin Portal Login';
      if (authSub) authSub.textContent = 'Authorized store owner & manager access';
    } else {
      if (userLoginForm) userLoginForm.style.display = 'flex';
      if (adminLoginForm) adminLoginForm.style.display = 'none';
      if (authHeading) authHeading.textContent = 'Welcome Back';
      if (authSub) authSub.textContent = `Sign in to ${STORE_CONFIG.name} — ${STORE_CONFIG.address}, ${STORE_CONFIG.pincode}, ${STORE_CONFIG.city}`;
    }
  }

  if (roleTabs.length) {
    roleTabs.forEach(tab => {
      tab.addEventListener('click', () => switchRole(tab.dataset.role));
    });
    switchRole(initialRole);

    // If already logged in on the requested role, redirect smoothly
    if (initialRole === 'admin' && Auth.isAdminLoggedIn()) {
      window.location.href = '../admin/index.html';
      return;
    }
    if (initialRole === 'user' && Auth.isLoggedIn() && redirectTarget) {
      window.location.href = resolveUserRedirect();
      return;
    }
  }

  if (userLoginForm) {
    userLoginForm.addEventListener('submit', e => {
      e.preventDefault();
      clearAlert();
      const identifier = document.getElementById('login-user-id')?.value.trim();
      const password = document.getElementById('login-user-pwd')?.value;

      const res = Auth.loginUser(identifier, password);
      if (!res.ok) {
        showAlert(res.message, 'error');
        toast(res.message, 'error');
        return;
      }

      toast(`Welcome back, ${res.user.name}!`, 'success');
      setTimeout(() => {
        window.location.href = resolveUserRedirect();
      }, 350);
    });
  }

  if (adminLoginForm) {
    adminLoginForm.addEventListener('submit', e => {
      e.preventDefault();
      clearAlert();
      const identifier = document.getElementById('login-admin-id')?.value.trim();
      const password = document.getElementById('login-admin-pwd')?.value;

      const res = Auth.loginAdmin(identifier, password);
      if (!res.ok) {
        showAlert(res.message, 'error');
        toast(res.message, 'error');
        return;
      }

      toast('Admin authentication successful!', 'success');
      setTimeout(() => {
        window.location.href = '../admin/index.html';
      }, 350);
    });
  }

  // Forgot Password Modal
  const forgotBtn = document.getElementById('btn-forgot-pwd');
  const resetModal = document.getElementById('reset-pwd-modal');
  const resetForm = document.getElementById('reset-pwd-form');

  if (forgotBtn && resetModal) {
    forgotBtn.addEventListener('click', () => {
      resetModal.style.display = 'flex';
    });
  }
  window.closeResetModal = () => {
    if (resetModal) resetModal.style.display = 'none';
  };
  if (resetForm) {
    resetForm.addEventListener('submit', e => {
      e.preventDefault();
      const email = document.getElementById('reset-email')?.value.trim();
      const phone = document.getElementById('reset-phone')?.value.trim();
      const newPwd = document.getElementById('reset-new-pwd')?.value;
      const res = Auth.resetUserPassword(email, phone, newPwd);
      if (!res.ok) {
        toast(res.message, 'error');
        return;
      }
      window.closeResetModal();
      resetForm.reset();
      showAlert(res.message, 'success');
      toast(res.message, 'success');
    });
  }

  // ── SIGNUP PAGE LOGIC ──
  const signupForm = document.getElementById('signup-form');
  if (signupForm) {
    signupForm.addEventListener('submit', e => {
      e.preventDefault();
      clearAlert();

      const name = document.getElementById('su-name')?.value.trim();
      const phone = document.getElementById('su-phone')?.value.trim();
      const pincode = document.getElementById('su-pincode')?.value.trim();
      const email = document.getElementById('su-email')?.value.trim();
      const street = document.getElementById('su-address')?.value.trim();
      const city = document.getElementById('su-city')?.value.trim();
      const state = document.getElementById('su-state')?.value.trim();
      const password = document.getElementById('su-pwd')?.value;
      const confirmPwd = document.getElementById('su-pwd-confirm')?.value;

      if (password !== confirmPwd) {
        showAlert('Passwords do not match. Please re-enter.', 'error');
        toast('Passwords do not match.', 'error');
        return;
      }
      if (pincode && !/^\d{6}$/.test(pincode)) {
        showAlert('Please enter a valid 6-digit PIN code or leave it blank.', 'error');
        return;
      }

      const res = Auth.register({ name, phone, email, password, street, pincode, city, state });
      if (!res.ok) {
        showAlert(res.message, 'error');
        toast(res.message, 'error');
        return;
      }

      toast(`Account created! Welcome to ${STORE_CONFIG.name}, ${res.user.name}.`, 'success');
      setTimeout(() => {
        window.location.href = resolveUserRedirect();
      }, 400);
    });
  }
});
