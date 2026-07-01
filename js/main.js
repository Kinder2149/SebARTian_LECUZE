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
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();

// ── Works filter (works.html) ────────────────────────────────────────────────
(function () {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const grid = document.querySelector('.works-grid');
  if (!filterBtns.length || !grid) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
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

// ── Works grid renderer (works.html) ─────────────────────────────────────────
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

function renderWorksGrid() {
  const grid = document.querySelector('.works-grid');
  if (!grid || typeof paintings === 'undefined') return;

  const lang = (typeof currentLang !== 'undefined') ? currentLang : (localStorage.getItem('lang') || 'fr');

  grid.innerHTML = paintings.map(p => {
    const title  = lang === 'fr' ? p.title_fr : p.title_en;
    const medium = lang === 'fr' ? p.medium_fr : p.medium_en;
    const available = lang === 'fr' ? 'Disponible' : 'Available';
    const sold      = lang === 'fr' ? 'Vendu' : 'Sold';
    const enquire   = lang === 'fr' ? 'Demander des informations' : 'Enquire';
    const badgeLabel = p.status === 'disponible' ? available : sold;
    const badgeClass = p.status === 'disponible' ? 'badge-available' : 'badge-sold';
    const mainImg = p.imgs ? p.imgs[0].src : p.img;
    const stripHtml = p.imgs ? buildPhotoStrip(p.imgs, lang) : '';

    return `
    <div class="work-card reveal" data-category="${p.category}" style="transition: opacity .3s, transform .3s;">
      <div class="work-card-img-wrap">
        <img src="${mainImg}" alt="${title}" loading="lazy">
        <div class="work-card-overlay">
          <span class="work-card-overlay-title">${title}</span>
          <span class="work-card-overlay-meta">${medium} · ${p.dimensions}</span>
        </div>
        <span class="work-badge ${badgeClass}">${badgeLabel}</span>
      </div>
      <div class="photo-strip">${stripHtml}</div>
      <div class="work-card-body">
        <h3 class="work-card-title">${title}</h3>
        <a href="mailto:contact@sebastianlecuze.art?subject=${encodeURIComponent((lang === 'fr' ? 'Renseignements — ' : 'Enquiry — ') + title)}" class="btn btn-outline btn-sm">${enquire}</a>
      </div>
    </div>`;
  }).join('');

  // Re-attach scroll reveal observer for dynamically added cards
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    grid.querySelectorAll('.reveal').forEach(el => el.classList.add('revealed'));
    return;
  }
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  grid.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

document.addEventListener('DOMContentLoaded', renderWorksGrid);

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
