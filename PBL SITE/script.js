/* ═══════════════════════════════════════════════════════
   PANCA BOTANI LESTARI — script.js
   Bilingual toggle · Navbar scroll · Reveal · Form · Utils
═══════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ─── State ─── */
  let currentLang = localStorage.getItem('pbl-lang') || 'id';

  /* ─────────────────────────────────────────────────────
     1. LANGUAGE TOGGLE
  ───────────────────────────────────────────────────── */
  function applyLang(lang) {
    currentLang = lang;
    document.documentElement.classList.remove('lang-id', 'lang-en');
    document.documentElement.classList.add('lang-' + lang);
    document.documentElement.lang = lang;
    localStorage.setItem('pbl-lang', lang);

    // Update placeholders
    document.querySelectorAll('[data-placeholder-' + lang + ']').forEach(el => {
      el.placeholder = el.getAttribute('data-placeholder-' + lang);
    });

    // Update select options visibility
    updateSelectOptions(lang);

    // Update page title
    document.title = lang === 'id'
      ? 'Panca Botani Lestari – Pertanian Hidroponik Modern'
      : 'Panca Botani Lestari – Modern Hydroponic Farming';
  }

  function updateSelectOptions(lang) {
    const selects = document.querySelectorAll('select');
    selects.forEach(select => {
      const currentValue = select.value;
      Array.from(select.options).forEach(opt => {
        const optLang = opt.getAttribute('data-lang');
        if (optLang) {
          opt.hidden = optLang !== lang;
        }
      });
      // Reset to placeholder if selected option is now hidden
      if (currentValue) select.value = currentValue;
    });
  }

  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      const next = currentLang === 'id' ? 'en' : 'id';
      applyLang(next);

      // Animate the button
      langToggle.style.transform = 'scale(0.9)';
      setTimeout(() => { langToggle.style.transform = ''; }, 200);
    });
  }

  /* ─────────────────────────────────────────────────────
     2. NAVBAR SCROLL BEHAVIOUR
  ───────────────────────────────────────────────────── */
  const navbar = document.getElementById('navbar');

  function handleNavScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll(); // run once on load

  /* ─────────────────────────────────────────────────────
     3. MOBILE MENU
  ───────────────────────────────────────────────────── */
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu    = document.getElementById('mobileMenu');
  let menuOpen = false;

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      menuOpen = !menuOpen;
      mobileMenu.classList.toggle('hidden', !menuOpen);
      // Animate hamburger lines
      const lines = mobileMenuBtn.querySelectorAll('.ham-line');
      if (menuOpen) {
        lines[0].style.transform = 'translateY(7px) rotate(45deg)';
        lines[1].style.opacity   = '0';
        lines[2].style.transform = 'translateY(-7px) rotate(-45deg)';
      } else {
        lines.forEach(l => { l.style.transform = ''; l.style.opacity = ''; });
      }
    });

    // Close menu on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuOpen = false;
        mobileMenu.classList.add('hidden');
        const lines = mobileMenuBtn.querySelectorAll('.ham-line');
        lines.forEach(l => { l.style.transform = ''; l.style.opacity = ''; });
      });
    });
  }

  /* ─────────────────────────────────────────────────────
     4. SMOOTH SCROLL (for [data-scroll] links)
  ───────────────────────────────────────────────────── */
  document.querySelectorAll('a[data-scroll]').forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const offset = navbar ? navbar.offsetHeight : 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ─────────────────────────────────────────────────────
     5. SCROLL REVEAL (Intersection Observer)
  ───────────────────────────────────────────────────── */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll(
    '.reveal-up, .reveal-left, .reveal-right, .reveal-on-scroll'
  ).forEach(el => {
    // Only observe elements not already in hero (those use CSS animation directly)
    const inHero = el.closest('#hero');
    if (!inHero) {
      el.classList.remove('reveal-up', 'reveal-left', 'reveal-right');
      el.classList.add('reveal-on-scroll');
      revealObserver.observe(el);
    }
  });

  /* ─────────────────────────────────────────────────────
     6. STAGGERED CARD REVEAL
  ───────────────────────────────────────────────────── */
  const staggerSelectors = [
    '.benefit-card',
    '.service-card',
    '.client-logo-card',
    '.stat-item',
  ];

  staggerSelectors.forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.style.transitionDelay = (i * 0.08) + 's';
      el.classList.add('reveal-on-scroll');
      revealObserver.observe(el);
    });
  });

  /* ─────────────────────────────────────────────────────
     7. BACK TO TOP
  ───────────────────────────────────────────────────── */
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ─────────────────────────────────────────────────────
     8. ACTIVE NAV LINK (highlight on scroll)
  ───────────────────────────────────────────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');

  function updateActiveNav() {
    const scrollPos = window.scrollY + 120;
    let currentId = '';

    sections.forEach(sec => {
      if (sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active-nav');
      if (link.getAttribute('href') === '#' + currentId) {
        link.classList.add('active-nav');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  /* ─────────────────────────────────────────────────────
     9. CONTACT FORM (demo submit)
  ───────────────────────────────────────────────────── */
  const contactForm  = document.getElementById('contactForm');
  const formSuccess  = document.getElementById('formSuccess');
  const submitBtn    = contactForm ? contactForm.querySelector('button[type="submit"]') : null;

  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();

      // Basic validation
      let valid = true;
      contactForm.querySelectorAll('[required]').forEach(field => {
        if (!field.value.trim()) {
          valid = false;
          field.style.borderColor = '#e53e3e';
          field.addEventListener('input', () => {
            field.style.borderColor = '';
          }, { once: true });
        }
      });

      if (!valid) {
        // Shake animation on submit button
        submitBtn.style.animation = 'shake .4s ease';
        setTimeout(() => { submitBtn.style.animation = ''; }, 500);
        return;
      }

      // Simulate sending
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.7';

      const originalHTML = submitBtn.innerHTML;
      submitBtn.innerHTML = `
        <svg class="w-4 h-4 mr-2 animate-spin" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
        </svg>
        <span data-lang="id">Mengirim...</span>
        <span data-lang="en">Sending...</span>
      `;
      applyLang(currentLang); // re-apply lang to new innerHTML

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.style.opacity = '';
        submitBtn.innerHTML = originalHTML;
        applyLang(currentLang);

        if (formSuccess) {
          formSuccess.classList.remove('hidden');
          formSuccess.style.animation = 'fadeUp .5s ease forwards';
        }

        contactForm.reset();

        setTimeout(() => {
          if (formSuccess) formSuccess.classList.add('hidden');
        }, 5000);
      }, 1600);
    });
  }

  /* ─────────────────────────────────────────────────────
     10. PARALLAX STRIP (subtle scroll effect)
  ───────────────────────────────────────────────────── */
  const stripBg = document.querySelector('.strip-bg');
  if (stripBg) {
    window.addEventListener('scroll', () => {
      const section = stripBg.closest('section');
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const speed = 0.25;
      const offset = -rect.top * speed;
      stripBg.style.transform = `translateY(${offset}px)`;
    }, { passive: true });
  }

  /* ─────────────────────────────────────────────────────
     INIT
  ───────────────────────────────────────────────────── */
  applyLang(currentLang);

  // Add CSS shake keyframe dynamically
  const styleSheet = document.styleSheets[0];
  try {
    styleSheet.insertRule(`
      @keyframes shake {
        0%,100%{ transform:translateX(0); }
        20%{ transform:translateX(-6px); }
        40%{ transform:translateX(6px); }
        60%{ transform:translateX(-4px); }
        80%{ transform:translateX(4px); }
      }
    `, styleSheet.cssRules.length);
  } catch(e) {}

  // CSS for active nav link
  try {
    styleSheet.insertRule(`
      .active-nav::after { width: 100% !important; }
      .active-nav { color: var(--leaf) !important; }
    `, styleSheet.cssRules.length);
  } catch(e) {}

})();
