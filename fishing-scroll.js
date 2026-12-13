(() => {
  const boat = document.querySelector('.experience-boat');
  if (!boat) return;

  const overlay = boat.querySelector('.experience-fishing');
  const line = overlay.querySelector('.fishing-line');
  const rod = overlay.querySelector('.fishing-rod');
  const float = overlay.querySelector('.fishing-float');
  const fish = overlay.querySelector('.fishing-fish');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const firstSwell = new IntersectionObserver(entries => {
    if (reducedMotion.matches || !entries.some(entry => entry.isIntersecting)) return;
    boat.classList.add('is-first-swell');
    firstSwell.disconnect();
  }, { rootMargin: '0px 0px -64px 0px', threshold: .7 });
  firstSwell.observe(boat);
  const clamp = value => Math.min(1, Math.max(0, value));
  const mix = (start, end, amount) => start + (end - start) * amount;
  const ease = value => (1 - Math.cos(Math.PI * clamp(value))) / 2;

  const handX = 249;
  const handY = 94;
  const waterY = 117;
  let frame = 0;
  let previousY = window.scrollY;
  let payingOut = false;
  let payout = 0;
  let catchStart = null;

  function draw(now) {
    frame = 0;
    const scrollY = window.scrollY;
    if (scrollY !== previousY) payingOut = scrollY < previousY;
    previousY = scrollY;

    const bounds = boat.getBoundingClientRect();
    // The top of the visible driver sits below the PNG's transparent margin.
    const boatTop = bounds.top + bounds.height * .38;
    const viewportHeight = document.documentElement.clientHeight;
    const progress = clamp(1 - boatTop / viewportHeight);
    // Keep the catch reachable even when the shorter contact panel limits scrolling.
    const remainingScroll = document.documentElement.scrollHeight - viewportHeight - scrollY;
    const catchZone = Math.max(viewportHeight * (window.innerWidth <= 900 ? .62 : .42),
      boatTop - remainingScroll + bounds.height * .35);
    const atTop = boatTop <= catchZone && boatTop >= -bounds.height * .26 && !payingOut;
    if (atTop) catchStart ??= now;
    else catchStart = null;

    if (boatTop > viewportHeight || bounds.bottom < 0) {
      overlay.setAttribute('hidden', '');
      payout = 0;
      return;
    }
    overlay.removeAttribute('hidden');

    const targetPayout = payingOut ? ease((1 - progress) / .75) : 0;
    payout = mix(payout, targetPayout, .28);
    if (Math.abs(payout - targetPayout) < .003) payout = targetPayout;

    const cast = ease(progress / .18);
    const retrieve = clamp((progress - .18) / .82);
    const lift = catchStart === null ? 0 : ease((now - catchStart) / 260);
    const twitch = Math.sin(retrieve * 36) * (1 - lift);
    const tipX = handX + mix(-28, 58, cast) + 19 * payout - 26 * lift;
    const tipY = handY + mix(-43, -22, cast) + 10 * payout - 18 * lift + 2 * twitch;
    const endX = handX + mix(mix(19, 137, cast), 70, retrieve) + 94 * payout - 15 * lift;
    const endY = waterY - Math.sin(Math.PI * cast) * 34 * (1 - payout) - 46 * lift;

    rod.setAttribute('d', `M ${handX} ${handY} Q ${mix(handX, tipX, .56)} ${mix(handY, tipY, .46)} ${tipX} ${tipY}`);
    line.setAttribute('d', `M ${tipX} ${tipY} Q ${(tipX + endX) / 2 + 8} ${endY - 8} ${endX} ${endY}`);
    const showingFish = atTop && lift > .08;
    fish.setAttribute('visibility', showingFish ? 'visible' : 'hidden');
    const fishAngle = 12 + 18 * Math.sin(lift * 9) * (1 - lift);
    fish.setAttribute('transform', `translate(${endX},${endY}) rotate(${fishAngle}) scale(1.25)`);
    float.setAttribute('visibility', showingFish ? 'hidden' : 'visible');
    float.setAttribute('cx', endX);
    float.setAttribute('cy', endY);

    if ((atTop && lift < 1) || payout !== targetPayout) schedule();
  }

  function schedule() {
    if (!frame && !reducedMotion.matches) frame = requestAnimationFrame(draw);
  }

  function syncMotionPreference() {
    const enabled = !reducedMotion.matches;
    document.documentElement.classList.toggle('fishing-scroll-enabled', enabled);
    if (enabled) schedule();
    else {
      cancelAnimationFrame(frame);
      frame = 0;
      catchStart = null;
      overlay.setAttribute('hidden', '');
    }
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('load', schedule, { once: true });
  reducedMotion.addEventListener('change', syncMotionPreference);
  syncMotionPreference();
})();
