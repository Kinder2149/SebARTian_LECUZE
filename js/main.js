// ── Nav scroll ──────────────────────────────────────────────────────────────
(function () {
  const nav = document.querySelector('.site-nav');
  if (!nav) return;
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 60);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// ── Mobile menu ──────────────────────────────────────────────────────────────
(function () {
  const hamburger = document.querySelector('.nav-hamburger');
  const overlay   = document.querySelector('.nav-overlay');
  const close     = document.querySelector('.nav-overlay-close');
  if (!hamburger || !overlay) return;

  hamburger.addEventListener('click', () => {
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
  const closeMenu = () => {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  };
  if (close) close.addEventListener('click', closeMenu);
  overlay.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
})();

// ── Scroll reveal ────────────────────────────────────────────────────────────
function attachReveal(root) {
  const els = (root || document).querySelectorAll('.reveal:not(.revealed)');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach(el => el.classList.add('revealed'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => observer.observe(el));
}

// ── Cartes œuvres — template partagé ─────────────────────────────────────────
function getLang() {
  return (typeof currentLang !== 'undefined') ? currentLang : (localStorage.getItem('lang') || 'fr');
}

function buildPhotoStrip(imgs, lang) {
  const extraImgs = imgs.slice(1); // skip main image
  return extraImgs.map(img => {
    const label = lang === 'fr' ? img.label_fr : img.label_en;
    if (img.placeholder || !img.src) {
      return `<div class="photo-strip-placeholder">
        <span class="ph-icon">◻</span>
        <span class="ph-label">${label}</span>
      </div>`;
    }
    return `<div class="photo-strip-thumb">
      <img src="${img.src}" alt="${label}" loading="lazy">
    </div>`;
  }).join('');
}

function workCardHTML(p, lang, withStrip) {
  const title  = lang === 'fr' ? p.title_fr  : p.title_en;
  const medium = lang === 'fr' ? p.medium_fr : p.medium_en;
  const badgeLabel = p.status === 'disponible'
    ? (lang === 'fr' ? 'Disponible' : 'Available')
    : (lang === 'fr' ? 'Vendu' : 'Sold');
  const badgeClass = p.status === 'disponible' ? 'badge-available' : 'badge-sold';
  const enquire = lang === 'fr' ? 'Demander des informations' : 'Enquire';
  const mainImg = p.imgs ? p.imgs[0].src : p.img;
  const stripHtml = (withStrip && p.imgs) ? `<div class="photo-strip">${buildPhotoStrip(p.imgs, lang)}</div>` : '';

  return `
  <div class="work-card reveal" data-category="${p.category}" style="transition:opacity .3s,transform .3s;">
    <div class="work-card-img-wrap">
      <img src="${mainImg}" alt="${title}" loading="lazy">
      <div class="work-card-overlay">
        <span class="work-card-overlay-title">${title}</span>
        <span class="work-card-overlay-meta">${medium} · ${p.dimensions}</span>
      </div>
      <span class="work-badge ${badgeClass}">${badgeLabel}</span>
    </div>
    ${stripHtml}
    <div class="work-card-body">
      <h3 class="work-card-title">${title}</h3>
      <a href="mailto:contact@sebastienlecuze.art?subject=${encodeURIComponent((lang === 'fr' ? 'Renseignements — ' : 'Enquiry — ') + title)}" class="btn btn-outline btn-sm">${enquire}</a>
    </div>
  </div>`;
}

// ── Grille vedette (index.html — 3 œuvres, natures en premier) ───────────────
function renderFeaturedGrid() {
  const grid = document.getElementById('featured-grid');
  if (!grid || typeof paintings === 'undefined') return;
  const lang = getLang();
  const natures   = paintings.filter(p => p.category === 'nature');
  const portraits = paintings.filter(p => p.category === 'portraits');
  const featured  = [...natures, ...portraits].slice(0, 3);
  grid.innerHTML = featured.map(p => workCardHTML(p, lang, false)).join('');
  attachReveal(grid);
}

// ── Grille complète (works.html — photo strips inclus) ──────────────────────
function renderWorksGrid() {
  const grid = document.getElementById('works-grid');
  if (!grid || typeof paintings === 'undefined') return;
  const lang = getLang();
  grid.innerHTML = paintings.map(p => workCardHTML(p, lang, true)).join('');
  attachReveal(grid);
}

document.addEventListener('DOMContentLoaded', () => {
  renderFeaturedGrid();
  renderWorksGrid();
  attachReveal(document);
});

// ── Works filter (works.html) ────────────────────────────────────────────────
(function () {
  const filterBtns = document.querySelectorAll('.filter-btn');
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const grid = document.getElementById('works-grid');
      if (!grid) return;
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const cat = btn.dataset.filter;
      grid.querySelectorAll('.work-card').forEach(card => {
        const match = cat === 'all' || card.dataset.category === cat;
        card.style.opacity = '0';
        card.style.transform = 'translateY(12px)';
        setTimeout(() => {
          card.style.display = match ? '' : 'none';
          if (match) {
            requestAnimationFrame(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            });
          }
        }, 180);
      });
    });
  });
})();

// ── FAQ accordion (commissions.html) ─────────────────────────────────────────
(function () {
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-question');
    if (!q) return;
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
})();

// ── Marquee (pause on hover) ─────────────────────────────────────────────────
(function () {
  document.querySelectorAll('.marquee-track').forEach(track => {
    track.addEventListener('mouseenter', () => track.style.animationPlayState = 'paused');
    track.addEventListener('mouseleave', () => track.style.animationPlayState = 'running');
  });
})();

// ── Formulaire contact — mailto construit en JS (V1 sans backend) ────────────
(function () {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const lang    = getLang();
    const name    = (form.querySelector('#contact-name')    || {}).value || '';
    const email   = (form.querySelector('#contact-email')   || {}).value || '';
    const subjSel = form.querySelector('#contact-subject');
    const message = (form.querySelector('#contact-message') || {}).value || '';
    const subjectLabel = subjSel && subjSel.selectedIndex > 0
      ? subjSel.options[subjSel.selectedIndex].textContent
      : (lang === 'fr' ? 'Contact via le site' : 'Website enquiry');
    const subject = `${subjectLabel} — ${name}`;
    const body = `${message}\n\n—\n${name}\n${email}`;
    window.location.href = `mailto:contact@sebastienlecuze.art?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
})();

// ── Newsletter — mailto d'inscription (V1 sans backend) ─────────────────────
(function () {
  document.querySelectorAll('.newsletter-form').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const email = input ? input.value : '';
      const lang  = getLang();
      const subject = lang === 'fr' ? 'Inscription à la newsletter' : 'Newsletter subscription';
      const body = lang === 'fr'
        ? `Bonjour,\n\nJe souhaite être informé des nouvelles œuvres et disponibilités.\n\n${email}`
        : `Hello,\n\nI would like to hear about new works and availability.\n\n${email}`;
      window.location.href = `mailto:contact@sebastienlecuze.art?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  });
})();
