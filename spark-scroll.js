(() => {
  const plug = document.querySelector('.service-spark-plug');
  if (!plug) return;

  function startWhenVisible() {
    const { top, height, bottom } = plug.getBoundingClientRect();
    const viewport = document.documentElement.clientHeight;
    // The electrode is near the bottom of the illustration.
    if (bottom <= 0 || viewport - top < Math.max(viewport / 3, height * .82)) return;

    plug.classList.add('has-entered');
    window.removeEventListener('scroll', startWhenVisible);
    window.removeEventListener('resize', startWhenVisible);
    window.removeEventListener('load', startWhenVisible);
  }

  window.addEventListener('scroll', startWhenVisible, { passive: true });
  window.addEventListener('resize', startWhenVisible);
  window.addEventListener('load', startWhenVisible, { once: true });
  startWhenVisible();
})();
