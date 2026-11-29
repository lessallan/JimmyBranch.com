(() => {
  const family = document.querySelector('.walking-tire-family');
  if (!family || !('IntersectionObserver' in window)) return;

  const tires = Array.from(family.querySelectorAll('.walking-tire'), element => ({
    element,
    pivot: Number(element.dataset.pivot)
  }));
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const entranceDuration = 3500;
  let visible = false;
  let enteredAt = 0;
  let lastScrollAt = -Infinity;
  let previousScroll = window.scrollY;
  let scrollPhase = 0;
  let frame = 0;

  function standStill() {
    for (const { element } of tires) element.removeAttribute('transform');
  }

  function draw(now) {
    frame = 0;
    if (!visible || reducedMotion.matches) return;

    const elapsed = now - enteredAt;
    const entering = elapsed < entranceDuration;
    const amplitude = entering
      ? Math.min(1, elapsed / 180, (entranceDuration - elapsed) / 250)
      : Math.max(0, 1 - (now - lastScrollAt) / 180) * .65;
    if (amplitude <= 0 && !entering) {
      standStill();
      return;
    }

    const phase = entering ? elapsed * Math.PI * 2 / 1350 : scrollPhase;
    for (const [index, { element, pivot }] of tires.entries()) {
      const step = phase + (tires.length - 1 - index) * .85;
      const sway = Math.sin(step) * amplitude;
      element.setAttribute('transform', `translate(${8 * sway} 0) rotate(${5.5 * sway} ${pivot} 299)`);
    }
    schedule();
  }

  function schedule() {
    if (visible && !reducedMotion.matches && !frame) frame = requestAnimationFrame(draw);
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    lastScrollAt = -Infinity;
    standStill();
  }

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting === visible) continue;
      visible = entry.isIntersecting;
      if (visible) {
        enteredAt = performance.now();
        scrollPhase = 0;
        schedule();
      } else {
        stop();
      }
    }
  }, { threshold: .15 });
  observer.observe(family);

  window.addEventListener('scroll', () => {
    const current = window.scrollY;
    const delta = current - previousScroll;
    previousScroll = current;
    const now = performance.now();
    if (!delta || !visible || now - enteredAt < entranceDuration) return;
    scrollPhase += Math.max(-45, Math.min(45, delta)) * .075;
    lastScrollAt = now;
    schedule();
  }, { passive: true });

  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) stop();
    else if (visible) {
      enteredAt = performance.now();
      schedule();
    }
  });
})();
