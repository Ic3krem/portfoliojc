/* portfolio.js — nav, reveals, smooth scroll, form */
(function () {
  // year
  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  // scroll reveals
  var reveals = document.querySelectorAll('.reveal');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  reveals.forEach(function (el) { io.observe(el); });

  // fallback: never leave in-view content hidden (covers environments where
  // IntersectionObserver doesn't fire, e.g. non-painted/offscreen frames)
  function revealVisible() {
    reveals.forEach(function (el) {
      if (el.classList.contains('in')) return;
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.95 && r.bottom > 0) {
        el.classList.add('in');
        // hard-set in case a transition can't progress (unpainted frames)
        el.style.transition = 'none';
        el.style.opacity = '1';
        el.style.transform = 'none';
      }
    });
  }
  window.addEventListener('load', function () { setTimeout(revealVisible, 200); });
  setTimeout(revealVisible, 1200);

  // hide nav on scroll down, show on scroll up
  var nav = document.getElementById('nav');
  var last = 0;
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    if (y > 120 && y > last) nav.classList.add('hidden');
    else nav.classList.remove('hidden');
    last = y;
  }, { passive: true });

  // mobile menu
  var burger = document.getElementById('burger');
  var menu = document.getElementById('mobileMenu');
  var closeBtn = document.getElementById('closeMenu');
  function toggle(open) { menu.classList.toggle('open', open); }
  if (burger) burger.addEventListener('click', function () { toggle(true); });
  if (closeBtn) closeBtn.addEventListener('click', function () { toggle(false); });
  menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { toggle(false); }); });

  // contact form (demo)
  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      form.classList.add('sent');
      var btn = form.querySelector('button[type=submit]');
      if (btn) { btn.textContent = 'Sent ✓'; btn.disabled = true; }
    });
  }
})();
