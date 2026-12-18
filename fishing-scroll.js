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

  const handX = 284;
  const handY = 79;
  const waterY = 117;
  const desktopDepths = [62, 126, 78, 98];
  const desktop = matchMedia('(min-width:901px)');
  let frame = 0;
  let started = null;
  let visible = false;

  function draw(now) {
    started ??= now;
    const elapsed = now - started;
    const time = (elapsed % 7200) / 1000;
    const cast = ease(time / .9);
    const reel = ease((time - 2.2) / 2.2);
    const lift = ease((time - 4.4) / .9);
    const land = ease((time - 5.3) / 1.1);
    const tension = Math.sin(reel * Math.PI * 12) * Math.sin(reel * Math.PI);
    const tipX = handX + mix(-20, 60, cast) - 26 * lift - 54 * land;
    const tipY = handY - 44 + 23 * cast - 18 * lift - 5 * land + tension * 3;
    let endX = mix(269, 431, cast) - 59 * reel - 34 * lift - 69 * land;
    let endY = mix(89, waterY, cast) - Math.sin(Math.PI * cast) * 45
      + 2 * tension - 48 * lift + 20 * land - 16 * Math.sin(Math.PI * land);

    let fishX = endX;
    let fishY = endY;
    let showingFish = reel > .18 && land < .995;
    let fishAngle = 10 + 12 * tension + 38 * Math.sin(Math.PI * land);
    let fishScale = 1.25;

    if (desktop.matches) {
      // The school tuna swims up to the submerged bait before following the line.
      const sink = ease((time - .9) / 1.1);
      endX -= 74 * cast * (1 - reel);
      const depth = desktopDepths[Math.floor(elapsed / 7200) % desktopDepths.length];
      endY += depth * sink * (1 - reel);
      const approach = ease(time / 2.2);
      const swimming = time < 2.2;
      fishX = swimming ? mix(473, 357, approach) : endX;
      fishY = swimming ? (waterY + depth + 43 * (1 - approach)) + 4 * Math.sin(time * 6) * (1 - approach) : endY;
      fishAngle = swimming ? 6 * Math.sin(time * 5) * (1 - approach) : fishAngle * reel;
      fishScale = 1.12;
      showingFish = land < .995;
      fish.style.opacity = String(ease(time / .45));
    } else {
      fish.style.opacity = '';
    }

    rod.setAttribute('d', `M ${handX} ${handY} Q ${mix(handX, tipX, .56)} ${mix(handY, tipY, .46)} ${tipX} ${tipY}`);
    line.setAttribute('d', `M ${tipX} ${tipY} Q ${(tipX + endX) / 2 + 8} ${endY - 8} ${endX} ${endY}`);
    fish.setAttribute('visibility', showingFish ? 'visible' : 'hidden');
    fish.setAttribute('transform', `translate(${fishX},${fishY}) rotate(${fishAngle}) scale(${fishScale})`);
    float.setAttribute('visibility', (showingFish && (!desktop.matches || time >= 2.2)) || land > .99 || cast < .02 ? 'hidden' : 'visible');
    float.setAttribute('cx', endX);
    float.setAttribute('cy', endY);

    frame = requestAnimationFrame(draw);
  }

  function sync() {
    const active = visible && !document.hidden && !reducedMotion.matches;
    document.documentElement.classList.toggle('desktop-catch-active', active && desktop.matches);
    overlay.toggleAttribute('hidden', !active);
    if (active && !frame) frame = requestAnimationFrame(draw);
    if (!active) {
      cancelAnimationFrame(frame);
      frame = 0;
      started = null;
    }
  }

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(boat);
  document.addEventListener('visibilitychange', sync);
  desktop.addEventListener('change', sync);
  reducedMotion.addEventListener('change', sync);
})();
