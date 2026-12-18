/* Hotel Manas Dhabha — site behaviour. No dependencies. */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var BOOKING = {
    propertyId: '0b6cc98d-661e-412d-8371-36ff4232229d',
    base: 'https://digibooking.in/hotel/',
    shortLink: 'https://digibooking.in/H781'
  };
  var WHATSAPP = '919158551877';

  // ---- dates ------------------------------------------------------------
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function isoShift(days, from) {
    var d = from ? new Date(from + 'T00:00:00') : new Date();
    d.setDate(d.getDate() + days);
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function toEngineDate(iso) { var p = iso.split('-'); return p[2] + '-' + p[1] + '-' + p[0]; }
  function bookingUrl(o) {
    return BOOKING.base + BOOKING.propertyId +
      '?checkIn=' + toEngineDate(o.checkIn) +
      '&checkOut=' + toEngineDate(o.checkOut) +
      '&rooms=' + o.adults + '-0';
  }

  // ---- booking form -----------------------------------------------------
  var form = document.getElementById('booking-form');
  if (form) {
    var ci = form.elements.checkIn, co = form.elements.checkOut;
    ci.min = isoShift(0); ci.value = isoShift(0);
    co.min = isoShift(1); co.value = isoShift(1);
    ci.addEventListener('change', function () {
      var next = isoShift(1, ci.value);
      co.min = next;
      if (!co.value || co.value <= ci.value) co.value = next;
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (co.value <= ci.value) co.value = isoShift(1, ci.value);
      window.open(bookingUrl({ checkIn: ci.value, checkOut: co.value, adults: form.elements.adults.value }), '_blank', 'noopener');
    });
  }

  // ---- generic links ----------------------------------------------------
  document.querySelectorAll('[data-book]').forEach(function (a) {
    a.href = BOOKING.shortLink; a.target = '_blank'; a.rel = 'noopener';
  });
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    a.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(a.getAttribute('data-wa'));
    a.target = '_blank'; a.rel = 'noopener';
  });

  // ---- header -----------------------------------------------------------
  var top = document.querySelector('.top');
  function onScroll() { top.classList.toggle('scrolled', window.scrollY > 30); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // ---- room photo dots --------------------------------------------------
  document.querySelectorAll('[data-room]').forEach(function (room) {
    var strip = room.querySelector('.room-pics');
    var imgs = strip.querySelectorAll('img');
    if (imgs.length < 2) return;
    var dots = document.createElement('div'); dots.className = 'dots';
    imgs.forEach(function (_, i) {
      var b = document.createElement('button');
      b.setAttribute('aria-label', 'Photo ' + (i + 1));
      if (!i) b.className = 'on';
      b.addEventListener('click', function () { strip.scrollTo({ left: i * strip.clientWidth, behavior: 'smooth' }); });
      dots.appendChild(b);
    });
    strip.after(dots);
    strip.addEventListener('scroll', function () {
      var i = Math.round(strip.scrollLeft / strip.clientWidth);
      dots.querySelectorAll('button').forEach(function (b, j) { b.classList.toggle('on', i === j); });
    }, { passive: true });
  });

  // ---- reveal -----------------------------------------------------------
  var revealEls = document.querySelectorAll('.sec-head, .three-card, .room, .dishes figure, .venue, .facts li, .know dl > div, .event-cta');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }

  // ---- gallery filter + lightbox ---------------------------------------
  var grid = document.getElementById('grid');
  if (grid) {
    var tiles = Array.prototype.slice.call(grid.querySelectorAll('a'));
    document.querySelectorAll('.filters button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var f = btn.getAttribute('data-filter');
        document.querySelectorAll('.filters button').forEach(function (b) { b.classList.toggle('on', b === btn); });
        tiles.forEach(function (t) { t.hidden = !(f === 'all' || t.getAttribute('data-cat') === f); });
      });
    });

    var lb = document.getElementById('lightbox'), lbImg = lb.querySelector('img'), cur = 0;
    function visible() { return tiles.filter(function (t) { return !t.hidden; }); }
    function show(i) {
      var v = visible(); cur = (i + v.length) % v.length;
      lbImg.src = v[cur].href; lbImg.alt = v[cur].querySelector('img').alt;
    }
    tiles.forEach(function (t) {
      t.addEventListener('click', function (e) {
        e.preventDefault(); show(visible().indexOf(t)); lb.hidden = false; document.body.style.overflow = 'hidden';
      });
    });
    function close() { lb.hidden = true; document.body.style.overflow = ''; }
    lb.querySelector('.lb-close').addEventListener('click', close);
    lb.querySelector('.lb-prev').addEventListener('click', function () { show(cur - 1); });
    lb.querySelector('.lb-next').addEventListener('click', function () { show(cur + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) {
      if (lb.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(cur - 1);
      if (e.key === 'ArrowRight') show(cur + 1);
    });
  }

  // ---- floating buttons -------------------------------------------------
  var wa = document.createElement('a');
  wa.className = 'wa-float'; wa.setAttribute('aria-label', 'Chat on WhatsApp');
  wa.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent('Hello, I have a question about Hotel Manas Dhabha.');
  wa.target = '_blank'; wa.rel = 'noopener';
  wa.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>';
  document.body.appendChild(wa);

  var mb = document.createElement('a');
  mb.className = 'btn btn-chilli mobile-book'; mb.textContent = 'Book a room';
  mb.href = BOOKING.shortLink; mb.target = '_blank'; mb.rel = 'noopener';
  document.body.appendChild(mb);

  var yr = document.getElementById('yr'); if (yr) yr.textContent = new Date().getFullYear();
})();
