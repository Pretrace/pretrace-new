// PRETRACE site — shared interactions
(function () {
  'use strict';

  // Mobile navigation toggle
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
      var spans = toggle.querySelectorAll('span');
      var open = nav.classList.contains('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      if (spans.length === 3) {
        spans[0].style.transform = open ? 'translateY(7px) rotate(45deg)' : '';
        spans[1].style.opacity = open ? '0' : '1';
        spans[2].style.transform = open ? 'translateY(-7px) rotate(-45deg)' : '';
      }
    });
  }

  // Contact form demo handler (replace with your form backend / WP plugin later)
  var form = document.querySelector('form[data-demo-form]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = document.getElementById('form-status');
      if (status) {
        status.style.display = 'block';
        status.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      form.reset();
    });
  }

  // Reveal-on-scroll (subtle)
  var reveal = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && reveal.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.style.opacity = '1';
          en.target.style.transform = 'translateY(0)';
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    reveal.forEach(function (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(22px)';
      el.style.transition = 'opacity .6s ease, transform .6s ease';
      io.observe(el);
    });
  }
  // Defer loading of hero slides 2-4 (LCP optimization)
  window.addEventListener('load', function () {
    setTimeout(function () {
      var s2 = document.querySelector('.hero-slide.s2');
      var s3 = document.querySelector('.hero-slide.s3');
      var s4 = document.querySelector('.hero-slide.s4');
      if (s2) s2.style.backgroundImage = "url('assets/img/hero-s2.webp')";
      if (s3) s3.style.backgroundImage = "url('assets/img/hero-s3.webp')";
      if (s4) s4.style.backgroundImage = "url('assets/img/tc58-detail.webp')";
    }, 1500);
  });
})();


/* ================= Audit pass: dropdown keyboard/touch, consent, events ================= */
(function () {
  'use strict';

  var self = document.currentScript;
  var root = self && self.src ? self.src.replace(/js\/main\.js.*$/, '') : '/';

  /* ---- Dropdown: keep aria-expanded honest, allow touch to open ---- */
  var parents = document.querySelectorAll('.main-nav .has-dropdown > a[aria-haspopup]');
  function closeAll(except) {
    for (var i = 0; i < parents.length; i++) {
      var li = parents[i].parentNode;
      if (li === except) continue;
      li.classList.remove('open');
      parents[i].setAttribute('aria-expanded', 'false');
    }
  }
  for (var i = 0; i < parents.length; i++) {
    (function (a) {
      var li = a.parentNode;
      var touch = window.matchMedia && window.matchMedia('(hover: none)').matches;

      a.addEventListener('click', function (e) {
        if (!touch || li.classList.contains('open')) return;   /* second tap follows the link */
        e.preventDefault();
        closeAll(li);
        li.classList.add('open');
        a.setAttribute('aria-expanded', 'true');
      });
      li.addEventListener('mouseenter', function () { a.setAttribute('aria-expanded', 'true'); });
      li.addEventListener('mouseleave', function () {
        if (!li.classList.contains('open')) a.setAttribute('aria-expanded', 'false');
      });
      li.addEventListener('focusin', function () { a.setAttribute('aria-expanded', 'true'); });
      li.addEventListener('focusout', function (e) {
        if (!li.contains(e.relatedTarget)) {
          li.classList.remove('open');
          a.setAttribute('aria-expanded', 'false');
        }
      });
    })(parents[i]);
  }
  document.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('.has-dropdown')) closeAll(null);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAll(null);
  });

  /* ---- Consent banner (analytics only) ---- */
  var stored = null;
  try { stored = localStorage.getItem('pretrace-consent'); } catch (err) {}
  if (!stored) {
    var bar = document.createElement('div');
    bar.className = 'consent-bar';
    bar.id = 'consent-bar';
    bar.setAttribute('role', 'dialog');
    bar.setAttribute('aria-label', 'Cookie notice');
    var privacyHref = root + (location.protocol === 'file:' ? 'privacy.html' : 'privacy');
    bar.innerHTML =
      '<div class="consent-inner">' +
        '<p>We use cookies for anonymous traffic measurement only. Accept or decline — the site works either way. ' +
        'Details in our <a href="' + privacyHref + '">Privacy Policy</a>.</p>' +
        '<div class="consent-actions">' +
          '<button type="button" class="btn btn-quiet" data-consent="denied">Decline</button>' +
          '<button type="button" class="btn btn-primary" data-consent="granted">Accept</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(bar);

    bar.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('[data-consent]') : null;
      if (!btn) return;
      var choice = btn.getAttribute('data-consent');
      try { localStorage.setItem('pretrace-consent', choice); } catch (err) {}
      if (typeof gtag === 'function') {
        gtag('consent', 'update', {
          ad_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied',
          analytics_storage: choice
        });
      }
      bar.remove();
    });
  }

  /* ---- Conversion events ---- */
  function track(name, params) {
    if (typeof gtag === 'function') gtag('event', name, params || {});
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';

    if (href.indexOf('/contact') === 0) {
      var q = href.split('?')[1] || '';
      var intent = (q.match(/intent=([^&]+)/) || [])[1] || 'none';
      var product = (q.match(/product=([^&]+)/) || [])[1] || '';
      track('quote_click', { intent: intent, product: product, page: location.pathname });
    } else if (/\.pdf(\?|$)/i.test(href)) {
      track('datasheet_download', { file: href.split('/').pop(), page: location.pathname });
    } else if (href.indexOf('tel:') === 0) {
      track('tel_click', { page: location.pathname });
    } else if (href.indexOf('mailto:') === 0) {
      track('mailto_click', { page: location.pathname });
    }
  });
})();

/* ---- Contact form prefill from URL (?product=TC58&intent=quote) ---- */
(function () {
  var f = document.getElementById('contact-form');
  if (!f) return;
  var q = location.search.replace(/^\?/, '');
  function val(k) {
    var m = q.match(new RegExp('(?:^|&)' + k + '=([^&]*)'));
    return m ? decodeURIComponent(m[1]) : '';
  }
  var intent = val('intent');
  if (intent) {
    var hi = document.getElementById('f-intent');
    if (hi) hi.value = intent;
  }
  var map = {
    TC56: 'TC56 Vehicle Tracker',
    TC58: 'TC58 OBD Tracker',
    TC59: 'TC59 Shark-Fin Tracker',
    TC86: 'TC86 Industrial Asset Tracker',
    TC88: 'TC88 IP68 Asset Tracker'
  };
  var code = val('product');
  if (code && map[code]) {
    var sel = f.querySelector('#product');
    if (sel) {
      for (var i = 0; i < sel.options.length; i++) {
        if (sel.options[i].value === map[code] || sel.options[i].text === map[code]) {
          sel.selectedIndex = i;
          break;
        }
      }
    }
  }
})();
