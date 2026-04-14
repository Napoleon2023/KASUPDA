/* ============================================================
   KASUPDA Landing Page — main.js
   ============================================================ */

(function () {
  'use strict';

  /* ── MOBILE MENU ── */
  const mobileMenu = document.querySelector('.mobile-menu');
  const openBtn    = document.querySelector('.hamburger');
  const closeBtn   = document.querySelector('.mobile-close');
  const mobileLinks = document.querySelectorAll('.mobile-menu a');

  function openMenu()  { mobileMenu.classList.add('open');    document.body.style.overflow = 'hidden'; }
  function closeMenu() { mobileMenu.classList.remove('open'); document.body.style.overflow = ''; }

  if (openBtn)  openBtn.addEventListener('click', openMenu);
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);

  // Close when any mobile link is clicked
  mobileLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  // Close when clicking the backdrop (outside the menu links)
  if (mobileMenu) {
    mobileMenu.addEventListener('click', function (e) {
      if (e.target === mobileMenu) closeMenu();
    });
  }

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });


  /* ── STICKY NAV SHADOW ── */
  var nav = document.querySelector('nav');

  function handleNavScroll() {
    if (window.scrollY > 10) {
      nav.style.boxShadow = '0 4px 24px rgba(15,90,80,0.13)';
    } else {
      nav.style.boxShadow = '0 2px 20px rgba(15,90,80,0.07)';
    }
  }

  if (nav) {
    window.addEventListener('scroll', handleNavScroll, { passive: true });
  }


  /* ── SMOOTH SCROLL for anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        var navHeight = nav ? nav.offsetHeight : 0;
        var top = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 16;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });


  /* ── PAYMENT FORM VALIDATION ── */
  var paymentForm = document.querySelector('.payment-form-card');

  if (paymentForm) {
    var submitBtn = paymentForm.querySelector('.btn-form');

    if (submitBtn) {
      submitBtn.addEventListener('click', function (e) {
        e.preventDefault();
        var valid = validatePaymentForm();
        if (valid) {
          submitBtn.textContent = 'Processing…';
          submitBtn.disabled = true;
          submitBtn.style.opacity = '0.7';

          // Simulate submission delay
          setTimeout(function () {
            submitBtn.textContent = '✓ Payment Initiated';
            submitBtn.style.background = '#1a7a6e';
            submitBtn.style.opacity = '1';
            clearFormErrors();
          }, 1800);
        }
      });
    }
  }

  function validatePaymentForm() {
    clearFormErrors();
    var isValid = true;

    var rules = [
      { selector: 'select[name="payment-item"], .payment-form-card select:first-of-type', message: 'Please select a payment item.' },
      { selector: 'input[placeholder="Full name"]',         message: 'Payer name is required.' },
      { selector: 'input[placeholder="+234 ..."]',          message: 'Phone number is required.' },
      { selector: 'textarea',                               message: 'Payment description is required.' },
      { selector: 'input[type="number"]',                   message: 'Service amount is required.' },
    ];

    // Validate required text / number inputs and textarea
    paymentForm.querySelectorAll('input[type="text"], input[type="tel"], input[type="number"], textarea').forEach(function (field) {
      if (!field.value.trim()) {
        showError(field, 'This field is required.');
        isValid = false;
      }
    });

    // Validate selects
    paymentForm.querySelectorAll('select').forEach(function (sel) {
      if (!sel.value) {
        showError(sel, 'Please make a selection.');
        isValid = false;
      }
    });

    // Validate email format if filled
    var emailField = paymentForm.querySelector('input[type="email"]');
    if (emailField && emailField.value.trim() && !isValidEmail(emailField.value.trim())) {
      showError(emailField, 'Please enter a valid email address.');
      isValid = false;
    }

    return isValid;
  }

  function showError(field, message) {
    field.style.borderColor = '#e24b4a';
    var err = document.createElement('span');
    err.className = 'field-error';
    err.style.cssText = 'display:block;font-size:12px;color:#e24b4a;margin-top:5px;';
    err.textContent = message;
    field.parentNode.appendChild(err);
  }

  function clearFormErrors() {
    if (!paymentForm) return;
    paymentForm.querySelectorAll('.field-error').forEach(function (el) { el.remove(); });
    paymentForm.querySelectorAll('input, select, textarea').forEach(function (el) {
      el.style.borderColor = '';
    });
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }


  /* ── SCROLL REVEAL (Intersection Observer) ── */
  var revealEls = document.querySelectorAll(
    '.service-card, .feature-item, .hero-card, .about-main-block, .payment-form-card'
  );

  if ('IntersectionObserver' in window && revealEls.length) {
    revealEls.forEach(function (el) {
      el.style.opacity  = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity  = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealEls.forEach(function (el) { observer.observe(el); });
  }


  /* ── ACTIVE NAV LINK on scroll ── */
  var sections = document.querySelectorAll('section[id], footer[id]');
  var navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  function updateActiveLink() {
    var scrollPos = window.pageYOffset + (nav ? nav.offsetHeight + 20 : 80);

    sections.forEach(function (section) {
      var top    = section.offsetTop;
      var bottom = top + section.offsetHeight;

      if (scrollPos >= top && scrollPos < bottom) {
        navAnchors.forEach(function (a) { a.style.color = ''; });
        var active = document.querySelector('.nav-links a[href="#' + section.id + '"]');
        if (active && !active.classList.contains('nav-cta')) {
          active.style.color = 'var(--teal)';
        }
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });

})();