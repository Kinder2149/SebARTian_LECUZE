(() => {
  const scroller = document.getElementById('scroller');
  const scenes = Array.from(document.querySelectorAll('.scene'));
  const dots = Array.from(document.querySelectorAll('.scene-dots .dot'));
  const introHint = document.getElementById('introHint');
  const parallaxLayers = Array.from(document.querySelectorAll('.scene-bg-layer'));
  const PARALLAX_STRENGTH = 130; // px of travel across one viewport height

  let ticking = false;
  const updateParallax = () => {
    const viewportH = window.innerHeight;
    const viewportCenter = viewportH / 2;
    parallaxLayers.forEach((layer) => {
      const rect = layer.parentElement.getBoundingClientRect();
      const sceneCenter = rect.top + rect.height / 2;
      const progress = (sceneCenter - viewportCenter) / viewportH;
      const y = progress * PARALLAX_STRENGTH;
      layer.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    });
    ticking = false;
  };

  const requestParallax = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateParallax);
    }
  };

  updateParallax();
  scroller.addEventListener('scroll', requestParallax, { passive: true });
  window.addEventListener('resize', requestParallax);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && entry.intersectionRatio > 0.55) {
        const index = Number(entry.target.dataset.scene);
        entry.target.classList.add('is-active');
        dots.forEach((dot, i) => dot.classList.toggle('is-active', i === index));
      } else {
        entry.target.classList.remove('is-active');
      }
    });
  }, { root: scroller, threshold: [0, 0.55, 1] });

  scenes.forEach((scene) => observer.observe(scene));

  let hintDismissed = false;
  scroller.addEventListener('scroll', () => {
    if (!hintDismissed) {
      hintDismissed = true;
      introHint.classList.add('is-hidden');
    }
  }, { passive: true });
})();
