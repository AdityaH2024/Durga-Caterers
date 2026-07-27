/* ============================================================
   DURGA CATERERS — script.js
   Nav, reveal-on-scroll, counters, FAQ, back-to-top, contact form.
   ============================================================ */
(function () {
  'use strict';

  /* ── Mobile nav ── */
  var toggle = document.getElementById('navToggle');
  var mobile = document.getElementById('navMobile');
  var nav = document.getElementById('siteNav');

  if (toggle && mobile) {
    toggle.addEventListener('click', function () {
      var open = mobile.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    mobile.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        mobile.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ── Nav background on scroll ── */
  function updateNavState() {
    if (!nav) return;
    nav.classList.toggle('solid', window.scrollY > 40);
  }
  if (nav) {
    updateNavState();
    window.addEventListener('scroll', updateNavState, { passive: true });
  }

  /* ── Active link ── */
  var page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) a.classList.add('active');
  });

  /* ── Scroll reveal ── */
  var reveals = document.querySelectorAll('.reveal, .reveal-scale');
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
    reveals.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i % 4, 3) * 60 + 'ms';
      obs.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ── Counters ── */
  document.querySelectorAll('[data-count]').forEach(function (el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var suffix = el.getAttribute('data-suffix') || '';
    var decimals = el.getAttribute('data-decimals') ? parseInt(el.getAttribute('data-decimals'), 10) : 0;
    var done = false;
    if (!('IntersectionObserver' in window)) { el.textContent = target + suffix; return; }
    var cObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !done) {
          done = true;
          var duration = 1200, startTime = null;
          function step(ts) {
            if (!startTime) startTime = ts;
            var progress = Math.min((ts - startTime) / duration, 1);
            el.textContent = (target * progress).toFixed(decimals) + suffix;
            if (progress < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
          cObs.unobserve(el);
        }
      });
    }, { threshold: 0.4 });
    cObs.observe(el);
  });

  /* ── FAQ accordion ── */
  document.querySelectorAll('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = this.closest('.faq-item');
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (el) {
        el.classList.remove('open');
        el.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) { item.classList.add('open'); this.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* ── Menu page category accordion ── */
  document.querySelectorAll('.menu-cat-head').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var card = this.closest('.menu-cat-card');
      card.classList.toggle('open');
      this.setAttribute('aria-expanded', card.classList.contains('open') ? 'true' : 'false');
    });
  });

  /* ── Back to top ── */
  var backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      backToTop.classList.toggle('show', window.scrollY > 500);
    }, { passive: true });
  }

  /* ── Contact form → WhatsApp ── */
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('cName') || {}).value || '';
      var phone = (document.getElementById('cPhone') || {}).value || '';
      var msg = (document.getElementById('cMessage') || {}).value || '';
      var lines = [
        '*New Enquiry — Durga Caterers*',
        '*Name:* ' + name,
        '*Phone:* ' + phone,
        '*Message:* ' + msg
      ];
      window.open('https://wa.me/918308041799?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener,noreferrer');
      var successMsg = document.getElementById('contactSuccess');
      if (successMsg) successMsg.classList.add('visible');
      contactForm.reset();
    });
  }

})();
