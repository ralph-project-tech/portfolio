// ===== Ralph Rayniel Z Villaos Portfolio — Interactions =====
document.addEventListener('DOMContentLoaded', () => {
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ---------- Year ---------- */
  $('#year').textContent = new Date().getFullYear();

  /* ---------- Navbar: shadow + progress + back-to-top ---------- */
  const navbar = $('#navbar'), progress = $('#scrollProgress'), backTop = $('#backTop');
  const onScroll = () => {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 30);
    backTop.classList.toggle('show', y > 600);
    const h = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    highlightSection();
  };
  addEventListener('scroll', onScroll, { passive: true });
  backTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- Mobile menu ---------- */
  const menuBtn = $('#menuBtn'), navLinks = $('#navLinks');
  menuBtn.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuBtn.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open);
  });
  $$('.nav-link').forEach(l => l.addEventListener('click', () => {
    navLinks.classList.remove('open'); menuBtn.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }));

  /* ---------- Active nav link on scroll ---------- */
  const sections = ['home','about','skills','projects','experience','contact']
    .map(id => document.getElementById(id)).filter(Boolean);
  function highlightSection() {
    const y = scrollY + 140;
    let current = sections[0];
    sections.forEach(s => { if (s.offsetTop <= y) current = s; });
    $$('.nav-link').forEach(l =>
      l.classList.toggle('active', l.getAttribute('href') === '#' + current.id));
  }
  highlightSection();

  /* ---------- Typing effect ---------- */
  const words = ['an IT', 'a Web Designer', 'a UI/UX Designer', 'a Front-End Developer', 'a React Native Developer', 'a Graphics Designer'];
  const typedEl = $('#typedText');
  let wi = 0, ci = 0, deleting = false;
  (function type() {
    const word = words[wi];
    typedEl.textContent = word.slice(0, ci);
    if (!deleting && ci < word.length) { ci++; setTimeout(type, 85); }
    else if (!deleting) { deleting = true; setTimeout(type, 1600); }
    else if (ci > 0) { ci--; setTimeout(type, 42); }
    else { deleting = false; wi = (wi + 1) % words.length; setTimeout(type, 350); }
  })();

  /* ---------- Reveal on scroll + counters + skill bars ---------- */
  const animateCount = el => {
    const target = +el.dataset.count, dur = 1400, t0 = performance.now();
    (function tick(t) {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  };

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('visible');
      $$('[data-count]', e.target).forEach(animateCount);
      $$('.skill', e.target).forEach(s => {
        s.querySelector('.bar span').style.width = s.dataset.progress + '%';
      });
      observer.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  $$('.reveal').forEach(el => observer.observe(el));

  // Skill bars live inside a .reveal container — also handle direct visibility
  const skillObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelector('.bar span').style.width = e.target.dataset.progress + '%';
        skillObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.4 });
  $$('.skill').forEach(s => skillObserver.observe(s));

  /* ---------- Project filter ---------- */
  const filterBtns = $$('.filter-btn'), cards = $$('.project-card');
  filterBtns.forEach(btn => btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    cards.forEach(card => {
      const show = f === 'all' || card.dataset.category === f;
      card.classList.toggle('hide', !show);
      if (show) { card.classList.remove('visible'); requestAnimationFrame(() => card.classList.add('visible')); }
    });
  }));

  /* ---------- Résumé buttons (print / save as PDF) ---------- */
  $$('[data-print-resume]').forEach(b =>
    b.addEventListener('click', () => window.print()));

  /* ---------- Top-right Resume button: force direct download ---------- */
  const saveBlob = (blob, filename) => {
    const objUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = objUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(objUrl), 60000);
  };
  const loadResumeBase64 = () => new Promise((resolve, reject) => {
    if (window.__RESUME_B64) return resolve(window.__RESUME_B64);
    const s = document.createElement('script');
    s.src = 'resume-data.js';
    s.onload = () => window.__RESUME_B64 ? resolve(window.__RESUME_B64) : reject(new Error('empty'));
    s.onerror = () => reject(new Error('load failed'));
    document.head.appendChild(s);
  });
  $$('[data-download-resume]').forEach(btn => {
    btn.addEventListener('click', async e => {
      e.preventDefault(); // never open/view — always download
      const url = btn.getAttribute('href');
      const filename = btn.getAttribute('download') || 'Resume.pdf';
      // 1) Normal case (http/https): fetch the PDF and save it as a file
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        saveBlob(await res.blob(), filename);
        return;
      } catch (err) { /* fall through to offline fallback */ }
      // 2) Offline / file:// fallback: decode the embedded base64 copy of the PDF
      try {
        const b64 = await loadResumeBase64();
        const bin = atob(b64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        saveBlob(new Blob([bytes], { type: 'application/pdf' }), filename);
        return;
      } catch (err) { /* fall through to last resort */ }
      // 3) Last resort: plain download link
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
    });
  });

  /* ---------- Contact form ---------- */
  const form = $('#contactForm');
  const setError = (input, msg) => {
    const g = input.closest('.form-group');
    g.querySelector('.error-text').textContent = msg;
    input.classList.toggle('invalid', !!msg);
    return !msg;
  };
  ['name','email','message'].forEach(id => {
    const el = document.getElementById(id);
    el.addEventListener('input', () => setError(el, ''));
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#name'), email = $('#email'), msg = $('#message'), subject = $('#subject').value;
    let ok = true;
    ok = setError(name, name.value.trim() ? '' : 'Please enter your name.') && ok;
    ok = setError(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? '' : 'Please enter a valid email.') && ok;
    ok = setError(msg, msg.value.trim().length >= 10 ? '' : 'Please write at least 10 characters.') && ok;
    if (!ok) { $('.invalid')?.focus(); return; }

    const btn = $('#submitBtn');
    const successEl = $('#formSuccess'), errorEl = $('#formError');
    btn.textContent = 'Sending…';
    btn.disabled = true;
    successEl.hidden = true;
    if (errorEl) errorEl.hidden = true;

    // Deliver the message to Ralph's email via FormSubmit (no server needed).
    // First-ever submission triggers a one-time activation email to
    // ralphrayniel@gmail.com, which must be confirmed before messages arrive.
    fetch('https://formsubmit.co/ajax/ralphrayniel@gmail.com', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        name: name.value.trim(),
        email: email.value.trim(),
        _replyto: email.value.trim(),
        _subject: `[Portfolio] ${subject}`,
        subject: subject,
        message: msg.value.trim(),
        _template: 'table',
        _captcha: 'false'
      })
    })
      .then(async response => {
        const data = await response.json().catch(() => ({}));
        // FormSubmit returns HTTP 200 even when not delivered yet (e.g. activation pending)
        if (!response.ok || data.success === false || data.success === 'false') {
          throw new Error(data.message || ('Send failed: ' + response.status));
        }
        successEl.hidden = false;
        form.reset();
      })
      .catch(err => {
        console.error('Contact form send failed:', err);
        if (errorEl) {
          const detail = errorEl.querySelector('.error-detail');
          if (detail && err && err.message) detail.textContent = ` (${err.message})`;
          errorEl.hidden = false;
        }
      })
      .finally(() => { btn.textContent = 'Send Message'; btn.disabled = false; });
  });

  /* ---------- IntelliBin details modal ---------- */
  const intellibinModal = $('#intellibinModal');
  if (intellibinModal) {
    const closeModal = () => { intellibinModal.hidden = true; document.body.style.overflow = ''; };
    const openModal = () => {
      intellibinModal.hidden = false;
      document.body.style.overflow = 'hidden';
      $('#intellibinClose')?.focus();
    };
    $$('[data-open-intellibin]').forEach(el => el.addEventListener('click', e => {
      if (e.target.closest('a[href^="http"]')) return; // let the GitHub link work normally
      openModal();
    }));
    $('#intellibinClose')?.addEventListener('click', closeModal);
    $('#intellibinCloseBtn')?.addEventListener('click', closeModal);
    intellibinModal.addEventListener('click', e => { if (e.target === intellibinModal) closeModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !intellibinModal.hidden) closeModal(); });
    if (location.hash === '#intellibin') openModal();
  }

  onScroll();
});
