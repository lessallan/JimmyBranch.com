(() => {
  const illustration = document.querySelector('.service-oil');
  if (!illustration || !('IntersectionObserver' in window)) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  if (reducedMotion.matches) return;

  const can = illustration.querySelector('.oil-can');
  const smile = illustration.querySelector('.oil-smile');
  const motion = illustration.querySelector('.oil-motion');
  const puddle = illustration.querySelector('.oil-puddle');
  const drops = illustration.querySelector('.oil-drops');
  const splash = illustration.querySelector('.oil-splash');
  const eyes = illustration.querySelector('.oil-eyes');
  const bubbles = illustration.querySelector('.oil-bubbles');
  const clamp = value => Math.min(1, Math.max(0, value));
  const ease = value => (1 - Math.cos(Math.PI * clamp(value))) / 2;
  const circle = (x, y, r) => `M ${x - r} ${y} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0 Z`;
  const eyeDrops = [
    [1.29, 'M133 79c-3 3-2 7 3 7 5 0 7-3 4-6-2-2-5-3-7-1Z'],
    [1.64, 'M161 88c-4 3-3 8 3 9 6 1 13-2 13-6 0-5-10-7-16-3Z'],
    [1.88, 'M230 83c-4 3-4 6 0 8 6 2 16-1 16-6 0-5-11-6-16-2Z'],
    [2.26, 'M78 119c4-1 10 0 10 2s-7 3-12 2c-3-1-2-3 2-4Z']
  ];
  const bubbleSites = [[124, 108, 2.05, 5], [196, 124, 2.47, 6], [266, 113, 2.89, 5], [303, 101, 3.2, 4]];
  let frame = 0;
  let startTime;

  function puddleShape(spread) {
    const mix = (start, end) => start + (end - start) * spread;
    return [
      'M '+[mix(107, 84), mix(107, 96)].join(' '),
      'C '+[mix(110, 103), mix(102, 89), mix(115, 121), mix(103, 88), mix(119, 138), mix(107, 96)].join(' '),
      'C '+[mix(120, 156), mix(110, 105), mix(123, 166), mix(108, 111), mix(123, 187), mix(110, 112)].join(' '),
      'C '+[mix(125, 215), mix(108, 114), mix(125, 240), mix(109, 108), mix(124, 259), mix(113, 99)].join(' '),
      'C '+[mix(124, 277), mix(116, 90), mix(122, 285), mix(115, 79), mix(119, 307), mix(117, 77)].join(' '),
      'C '+[mix(116, 324), mix(119, 75), mix(112, 336), mix(119, 79), mix(109, 337), mix(117, 87)].join(' '),
      'C '+[mix(106, 338), mix(116, 97), mix(105, 322), mix(113, 104), mix(105, 304), mix(111, 112)].join(' '),
      'C '+[mix(104, 281), mix(110, 122), mix(104, 272), mix(109, 130), mix(104, 245), mix(107, 136)].join(' '),
      'C '+[mix(104, 215), mix(107, 142), mix(105, 186), mix(106, 143), mix(107, 158), mix(105, 137)].join(' '),
      'C '+[mix(108, 134), mix(106, 132), mix(104, 125), mix(107, 124), mix(104, 106), mix(107, 123)].join(' '),
      'C '+[mix(104, 87), mix(108, 122), mix(105, 71), mix(110, 119), mix(105, 71), mix(110, 110)].join(' '),
      'C '+[mix(105, 71), mix(108, 104), mix(106, 76), mix(109, 99), mix(107, 84), mix(107, 96)].join(' '),
      'Z'
    ].join(' ');
  }

  function finish() {
    observer.disconnect();
    cancelAnimationFrame(frame);
    can.removeAttribute('transform');
    smile.removeAttribute('visibility');
    motion.setAttribute('visibility', 'hidden');
    reducedMotion.removeEventListener('change', finish);
  }

  function draw(now) {
    startTime ??= now;
    const time = (now - startTime) / 1000;
    if (time >= 4) {
      finish();
      return;
    }

    const tilt = ease(time / .4) * (1 - ease((time - 1.95) / .65));
    can.setAttribute('transform', `rotate(${14 * tilt} 104 54)`);
    const spread = ease((time - .52) / 2.04);
    puddle.setAttribute('d', time < .52 ? '' : puddleShape(spread));
    puddle.setAttribute('opacity', ease((time - .52) / .11));

    let falling = '';
    let splashes = '';
    for (let i = 0; i < 8; i++) {
      const age = time - .13 - i * .19;
      if (age >= 0 && age < .39) {
        const progress = age / .39;
        const x = 104 + 7 * progress;
        const y = 54 + 56 * progress ** 2;
        const length = 3 + 4 * progress;
        falling += `M${x},${y - length}q5,${length + 2} 0,${length + 3}q-5,-1 0,-${length + 3}Z `;
      } else if (age >= .39 && age < .59 && i < 5) {
        const progress = (age - .39) / .2;
        const distance = 2 + 12 * progress;
        const height = 110 - 8 * Math.sin(progress * Math.PI);
        const radius = 1.8 * (1 - progress);
        splashes += circle(111 - distance, height, radius) + circle(111 + distance, height, radius);
      }
    }
    drops.setAttribute('d', falling);
    splash.setAttribute('d', splashes);
    eyes.setAttribute('d', eyeDrops.filter(([delay]) => time >= delay).map(([, path]) => path).join(' '));

    let bubblesPath = '';
    for (const [x, y, delay, size] of bubbleSites) {
      const age = time - delay;
      if (age > 0 && age < .44) {
        bubblesPath += circle(x, y, size * ease(age / .44));
      } else if (age >= .44 && age < .72) {
        const pop = (age - .44) / .28;
        const distance = size + pop * 9;
        for (let i = 0; i < 5; i++) {
          const angle = i * Math.PI * 2 / 5;
          bubblesPath += circle(x + Math.cos(angle) * distance, y + Math.sin(angle) * distance, 1.1 * (1 - pop));
        }
      }
    }
    bubbles.setAttribute('d', bubblesPath);
    frame = requestAnimationFrame(draw);
  }

  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    motion.removeAttribute('visibility');
    frame = requestAnimationFrame(draw);
  }, { rootMargin: `0px 0px -${Math.round(window.innerHeight * .09)}px 0px` });

  smile.setAttribute('visibility', 'hidden');
  reducedMotion.addEventListener('change', finish, { once: true });
  observer.observe(illustration);
})();
