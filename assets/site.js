/* ideaZone — Tasarım 3 · etkileşimler */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement, body = doc.body;
  var EN = root.lang === 'en';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  var T = EN ? {
    req: 'This field is required.', mail: 'Enter a valid email address.', svc: 'Choose at least one service.',
    kvkk: 'Please tick the box to continue.', newsOk: 'Thank you, you are subscribed.'
  } : {
    req: 'Bu alan zorunlu.', mail: 'Geçerli bir e-posta adresi yazın.', svc: 'En az bir hizmet seçin.',
    kvkk: 'Devam etmek için kutuyu işaretleyin.', newsOk: 'Teşekkürler, bültene kaydoldunuz.'
  };

  /* ---------- preloader + hero intro ---------- */
  var hero = $('.hero');
  function heroIntro() {
    if (!hero) return;
    var row = $('.row1', hero), words = row ? $$('span', row) : [];
    var wide = window.innerWidth > 640 && words.length === 3 && !reduce;
    if (wide) {
      var wrap = row.parentElement.getBoundingClientRect();
      var cs = getComputedStyle(row.closest('.wrap'));
      var left = row.closest('.wrap').getBoundingClientRect().left + parseFloat(cs.paddingLeft);
      var right = row.closest('.wrap').getBoundingClientRect().right - parseFloat(cs.paddingRight);
      var r1 = words[0].getBoundingClientRect(), r3 = words[2].getBoundingClientRect();
      var dx1 = left - r1.left, dx3 = right - r3.right;
      words[0].animate([{ transform: 'translateX(' + dx1 + 'px)' }, { transform: 'none' }], { duration: 1600, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'both' });
      words[1].animate([{ transform: 'translateY(.04em)', opacity: .9 }, { transform: 'none', opacity: 1 }], { duration: 1600, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'both' });
      words[2].animate([{ transform: 'translateX(' + dx3 + 'px)' }, { transform: 'none' }], { duration: 1600, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'both' });
      setTimeout(function () { hero.classList.add('in'); }, 1050);
    } else {
      hero.classList.add('in');
    }
  }
  function holdHero() {
    if (!hero || reduce || window.innerWidth <= 640) return;
    var row = $('.row1', hero), words = row ? $$('span', row) : [];
    if (words.length !== 3) return;
    var w = row.closest('.wrap'), cs = getComputedStyle(w), wr = w.getBoundingClientRect();
    var left = wr.left + parseFloat(cs.paddingLeft), right = wr.right - parseFloat(cs.paddingRight);
    words[0].style.transform = 'translateX(' + (left - words[0].getBoundingClientRect().left) + 'px)';
    words[2].style.transform = 'translateX(' + (right - words[2].getBoundingClientRect().right) + 'px)';
  }
  function releaseHero() { if (hero) $$('.row1 span', hero).forEach(function (s) { s.style.transform = ''; }); }

  var pre = $('.pre');
  function startPage() { releaseHero(); heroIntro(); }
  if (pre && !root.classList.contains('no-pre') && !reduce) {
    body.style.overflow = 'hidden';
    holdHero();
    var nb = $('.pre-n b', pre), pp = $('.pre-p', pre), t0 = performance.now(), D = 1700;
    (function tick(now) {
      var p = Math.min(1, (now - t0) / D), e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      if (nb) nb.textContent = Math.round(e * 100);
      if (pp) pp.style.setProperty('--p', e.toFixed(4));
      if (p < 1) return requestAnimationFrame(tick);
      try { sessionStorage.setItem('iz-pre', '1'); } catch (x) {}
      setTimeout(function () {
        pre.classList.add('done'); body.style.overflow = '';
        setTimeout(startPage, 380);
        setTimeout(function () { pre.classList.add('gone'); }, 1100);
      }, 180);
    })(t0);
  } else {
    if (pre) pre.classList.add('gone');
    if (hero) { if (reduce) hero.classList.add('in'); else requestAnimationFrame(function () { holdHero(); requestAnimationFrame(startPage); }); }
  }

  /* ---------- header ---------- */
  var hdr = $('.hdr'), lastY = window.scrollY, ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY;
      if (hdr && !body.classList.contains('menu-open') && !$('.has-mega.open')) {
        if (y > 240 && y > lastY + 4) hdr.classList.add('hide');
        else if (y < lastY - 4 || y < 240) hdr.classList.remove('hide');
      }
      lastY = y; ticking = false;
    });
  }, { passive: true });

  /* mega menu */
  $$('.has-mega').forEach(function (li) {
    var btn = $('.nl', li), timer;
    function set(open) { li.classList.toggle('open', open); btn.setAttribute('aria-expanded', open ? 'true' : 'false'); }
    btn.addEventListener('click', function () { set(!li.classList.contains('open')); });
    li.addEventListener('mouseenter', function () { clearTimeout(timer); timer = setTimeout(function () { set(true); }, 80); });
    li.addEventListener('mouseleave', function () { clearTimeout(timer); timer = setTimeout(function () { set(false); }, 180); });
    li.addEventListener('keydown', function (e) { if (e.key === 'Escape') { set(false); btn.focus(); } });
    li.addEventListener('focusout', function (e) { if (!li.contains(e.relatedTarget)) set(false); });
    doc.addEventListener('click', function (e) { if (!li.contains(e.target)) set(false); });
  });

  /* mobile menu */
  var burger = $('.burger');
  if (burger) {
    burger.addEventListener('click', function () {
      var open = !body.classList.contains('menu-open');
      body.classList.toggle('menu-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (hdr) hdr.classList.remove('hide');
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && body.classList.contains('menu-open')) { body.classList.remove('menu-open'); burger.setAttribute('aria-expanded', 'false'); burger.focus(); }
    });
    window.addEventListener('resize', function () { if (window.innerWidth > 1100 && body.classList.contains('menu-open')) { body.classList.remove('menu-open'); burger.setAttribute('aria-expanded', 'false'); } });
  }

  /* ---------- reveal + counters ---------- */
  function count(el) {
    var to = parseFloat(el.getAttribute('data-count')), dec = (el.getAttribute('data-count').split('.')[1] || '').length;
    var suf = el.getAttribute('data-suffix') || '', pre = el.getAttribute('data-prefix') || '';
    if (reduce) { el.textContent = pre + to.toFixed(dec) + suf; return; }
    var t0 = performance.now(), D = 1700;
    (function f(now) {
      var p = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - p, 4);
      el.textContent = pre + (to * e).toFixed(dec).replace('.', EN ? '.' : ',') + suf;
      if (p < 1) requestAnimationFrame(f);
    })(t0);
  }
  var targets = $$('.rv, .jr-plot, .gc-chart, [data-count]');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        if (el.hasAttribute('data-count')) count(el); else el.classList.add('in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(function (el) { if (el.hasAttribute('data-count')) count(el); else el.classList.add('in'); });
  }

  /* ---------- service panels ---------- */
  var sp = $('.sp');
  if (sp) {
    var items = $$('.sp-i', sp), hoverT;
    var mobile = function () { return window.innerWidth <= 1100; };
    function activate(it, toggle) {
      var isOn = it.classList.contains('on');
      if (mobile() && toggle && isOn) { it.classList.remove('on'); $('.sp-btn', it).setAttribute('aria-expanded', 'false'); return; }
      items.forEach(function (o) {
        var on = o === it; o.classList.toggle('on', on);
        $('.sp-btn', o).setAttribute('aria-expanded', on ? 'true' : 'false');
      });
    }
    items.forEach(function (it) {
      $('.sp-btn', it).addEventListener('click', function () { activate(it, true); });
      it.addEventListener('mouseenter', function () {
        if (mobile()) return; clearTimeout(hoverT);
        hoverT = setTimeout(function () { activate(it); }, 140);
      });
      it.addEventListener('mouseleave', function () { clearTimeout(hoverT); });
    });
  }

  /* ---------- accordions ---------- */
  $$('[data-acc]').forEach(function (btn) {
    var panel = doc.getElementById(btn.getAttribute('aria-controls'));
    var item = btn.closest('.acc-i');
    var group = btn.closest('[data-acc-group]');
    function set(b, open) {
      var p = doc.getElementById(b.getAttribute('aria-controls')), i = b.closest('.acc-i');
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (p) p.classList.toggle('open', open);
      if (i) i.setAttribute('open-state', open ? '1' : '0');
    }
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      if (group && open) $$('[data-acc]', group).forEach(function (o) { if (o !== btn) set(o, false); });
      set(btn, open);
    });
  });

  /* ---------- clock ---------- */
  var clocks = $$('[data-clock]');
  if (clocks.length) {
    var fmt;
    try { fmt = new Intl.DateTimeFormat(EN ? 'en-GB' : 'tr-TR', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Istanbul', hour12: false }); } catch (x) {}
    var tickClock = function () {
      var s = fmt ? fmt.format(new Date()) : new Date().toTimeString().slice(0, 5);
      clocks.forEach(function (c) { c.textContent = s; });
    };
    tickClock(); setInterval(tickClock, 15000);
  }

  /* ---------- forms ---------- */
  var mailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  function setErr(wrap, msg) {
    if (!wrap) return;
    var m = $('.msg', wrap);
    wrap.classList.toggle('err', !!msg);
    if (m) m.textContent = msg || '';
    var inp = $('input, textarea', wrap);
    if (inp && inp.type !== 'checkbox') inp.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }
  function checkField(inp) {
    var wrap = inp.closest('.fld, .check'), v = (inp.value || '').trim();
    if (inp.type === 'checkbox') { setErr(wrap, inp.required && !inp.checked ? T.kvkk : ''); return !(inp.required && !inp.checked); }
    if (inp.required && !v) { setErr(wrap, T.req); return false; }
    if (inp.type === 'email' && v && !mailRe.test(v)) { setErr(wrap, T.mail); return false; }
    setErr(wrap, ''); return true;
  }
  function checkScope(scope) {
    var ok = true, first = null;
    $$('input[required], textarea[required], input[type=email]', scope).forEach(function (i) {
      if (!checkField(i)) { ok = false; first = first || i; }
    });
    var pick = $('.pick[data-required]', scope);
    if (pick) {
      var any = $$('input:checked', pick).length > 0;
      setErr(pick, any ? '' : T.svc);
      if (!any) { ok = false; first = first || $('input', pick); }
    }
    if (first) first.focus();
    return ok;
  }
  $$('form[data-contact]').forEach(function (f) {
    var steps = $$('.fstep', f), ind = $$('.steps-ind span', f), cur = 0;
    function show(i) {
      steps.forEach(function (s, k) { s.hidden = k !== i; });
      ind.forEach(function (s, k) { s.classList.toggle('on', k <= i); if (k === i) s.setAttribute('aria-current', 'step'); else s.removeAttribute('aria-current'); });
      cur = i;
      var h = $('[data-step-title]', steps[i]); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: false }); }
    }
    $$('[data-next]', f).forEach(function (b) { b.addEventListener('click', function () { if (checkScope(steps[cur])) show(cur + 1); }); });
    $$('[data-prev]', f).forEach(function (b) { b.addEventListener('click', function () { show(cur - 1); }); });
    $$('input, textarea', f).forEach(function (i) {
      i.addEventListener('blur', function () { if (i.closest('.err') || (i.value && i.type === 'email')) checkField(i); });
      i.addEventListener('change', function () { if (i.closest('.err')) { if (i.closest('.pick')) setErr(i.closest('.pick'), ''); else checkField(i); } });
    });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!checkScope(f)) return;
      window.location.href = f.getAttribute('data-next-page') || f.getAttribute('action');
    });
  });
  $$('form[data-news]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var em = $('input[type=email]', f), cb = $('input[type=checkbox]', f), msg = $('.msg', f), ok = $('.ok', f);
      var err = '';
      if (!em.value.trim() || !mailRe.test(em.value.trim())) err = T.mail;
      else if (cb && !cb.checked) err = T.kvkk;
      if (msg) msg.textContent = err;
      em.setAttribute('aria-invalid', err === T.mail ? 'true' : 'false');
      if (err) { (err === T.mail ? em : cb).focus(); return; }
      if (ok) ok.textContent = T.newsOk;
      f.reset();
    });
  });

  /* ---------- cookies ---------- */
  var K = 'iz-ck3', ban = $('.ck'), pan = $('.ckp'), lastFocus = null;
  var st = null; try { st = JSON.parse(localStorage.getItem(K)); } catch (x) {}
  function save(a, m) { try { localStorage.setItem(K, JSON.stringify({ a: !!a, m: !!m, t: Date.now() })); } catch (x) {} if (ban) ban.hidden = true; closePanel(); }
  function openPanel() {
    if (!pan) return; lastFocus = doc.activeElement;
    var s = null; try { s = JSON.parse(localStorage.getItem(K)); } catch (x) {}
    var a = $('[name=ck-a]', pan), m = $('[name=ck-m]', pan);
    if (a) a.checked = !!(s && s.a); if (m) m.checked = !!(s && s.m);
    pan.hidden = false; var h = $('h2', pan); if (h) { h.setAttribute('tabindex', '-1'); h.focus(); }
  }
  function closePanel() { if (pan && !pan.hidden) { pan.hidden = true; if (lastFocus) lastFocus.focus(); } }
  if (ban && !st) ban.hidden = false;
  $$('[data-ck="accept"]').forEach(function (b) { b.addEventListener('click', function () { save(true, true); }); });
  $$('[data-ck="reject"]').forEach(function (b) { b.addEventListener('click', function () { save(false, false); }); });
  $$('[data-ck="open"]').forEach(function (b) { b.addEventListener('click', openPanel); });
  $$('[data-ck="save"]').forEach(function (b) { b.addEventListener('click', function () { save($('[name=ck-a]', pan).checked, $('[name=ck-m]', pan).checked); }); });
  $$('[data-ck="close"]').forEach(function (b) { b.addEventListener('click', closePanel); });
  if (pan) {
    pan.addEventListener('click', function (e) { if (e.target === pan) closePanel(); });
    pan.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closePanel();
      if (e.key === 'Tab') {
        var f = $$('button, input, a[href]', pan).filter(function (x) { return !x.disabled; });
        if (!f.length) return;
        if (e.shiftKey && doc.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && doc.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
  }
})();
