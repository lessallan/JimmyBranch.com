const cartGuide = document.querySelector('#cart-guide');
const cartResult = document.querySelector('#cart-guide-result');

const onwardSchedules = {
  gas: {
    interval: 'Check oil level and tire pressure monthly. Change the oil and filter after the first 100 operating hours, then every 200 hours or once a year, whichever comes first.',
    source: 'https://www.clubcar.com/en-us/personal/maintenance-gas',
  },
  electric: {
    interval: 'Check tire pressure every 30 days. For flooded lead-acid batteries, check water levels monthly under average use and more often with heavy use.',
    source: 'https://www.clubcar.com/en-us/personal/maintenance-electric',
  },
};

const yamahaSchedules = {
  gas: {
    interval: 'Check the oil level, steering, and tire condition daily. Yamaha’s two-seater guide lists a drive belt inspection each month.',
    source: 'https://global.yamaha-motor.com/business/golfcar/support/maintenance/gasmodel/',
  },
  electric: {
    interval: 'Check the battery charge, steering, and tire condition daily. Yamaha’s two-seater guide lists an electrical connection check each month.',
    source: 'https://global.yamaha-motor.com/business/golfcar/support/maintenance/electricmodel/',
  },
};

const schedules = { onward: onwardSchedules, yamaha: yamahaSchedules };

const issues = {
  onward: {
    gas: ['Sluggish acceleration', 'Note whether it happens on hills or with passengers. Check tire pressure against the manual and describe any rough running when you request service.', onwardSchedules.gas.source],
    electric: ['Shorter range after charging', 'Note whether the charger reports a full charge and whether range dropped suddenly. Club Car lists tire pressure and battery condition among its regular checks.', onwardSchedules.electric.source],
  },
  rxv: {
    electric: ['Powers on but won’t move, or shows a charger fault', 'Note any warning or charger flash pattern. If the parking brake seems stuck, arrange an inspection before trying to move the cart.', 'https://ezgo.txtsv.com/sites/default/files/_media/content/pdfs/OwnersManuals/RXV%20ELiTE%20-%20August%202024.pdf'],
  },
  yamaha: {
    gas: ['Engine revs but the cart hesitates', 'Note if it happens from a stop or uphill. Jimmy can inspect the drive belt and clutch for wear.', 'https://global.yamaha-motor.com/ddi/ddi-manual/lsm/pdf/J0B_OM_en.pdf'],
    electric: ['Cart won’t power up or charge', 'Note the charge level and any charger lights. If your model has a Run/Tow switch, confirm its normal driving position in the manual.', 'https://global.yamaha-motor.com/business/golfcar/faq/'],
  },
};

cartGuide.hidden = false;
cartGuide.addEventListener('input', () => {
  cartResult.hidden = true;
  const usage = cartGuide.elements.usage;
  usage.max = cartGuide.elements.unit.value === 'hours' ? '168' : '';
});
cartGuide.elements.usage.max = '168';

cartGuide.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = new FormData(cartGuide);
  const cart = form.get('cart');
  const power = form.get('power');
  const unit = form.get('unit');
  const weeklyUse = cartGuide.elements.usage.valueAsNumber;
  const schedule = schedules[cart]?.[power];
  const selectedCart = cartGuide.elements.cart.selectedOptions[0];
  const sourceUrl = schedule?.source ?? selectedCart.parentElement.dataset.manual;

  const heading = document.createElement('h3');
  heading.textContent = cart === 'other' ? 'Checks for your cart' : `Checks for ${selectedCart.textContent}`;
  const checks = document.createElement('p');
  const checksByPower = {
    gas: 'Check the oil level and tire condition. Use your manual to schedule oil and filter service and drive belt inspections.',
    electric: 'Check tire condition and pay attention to charging and range. Follow the maintenance schedule for your battery type.',
    unsure: 'Check tire condition and pay attention to any changes in braking or steering. Find the model and serial number to identify the correct service schedule.',
  };
  checks.textContent = schedule?.interval ?? checksByPower[power];
  cartResult.replaceChildren(heading, checks);

  if (Number.isFinite(weeklyUse)) {
    const usage = document.createElement('p');
    const annualUse = (weeklyUse * 52).toLocaleString(undefined, { maximumFractionDigits: 1 });
    usage.textContent = `At that pace, you drive about ${annualUse} ${unit} per year.`;
    if (cart === 'onward' && power === 'gas' && unit === 'hours' && weeklyUse > 0) {
      const weeks = Math.min(52, Math.ceil(200 / weeklyUse));
      usage.textContent += ` After the first oil service, plan on a repeat service about every ${weeks} ${weeks === 1 ? 'week' : 'weeks'} if your usage stays steady.`;
    } else if (unit === 'miles' && cart === 'onward' && power === 'gas') {
      usage.textContent += ' Use your hour meter to track the Onward oil interval.';
    }
    cartResult.append(usage);
  }

  const issue = issues[cart]?.[power]
    ?? (selectedCart.parentElement.label === 'Yamaha' ? issues.yamaha[power] : undefined);
  if (issue) {
    const [label, description, reference] = issue;
    const issueHeading = document.createElement('h4');
    issueHeading.textContent = 'What to watch for';
    const detail = document.createElement('p');
    const symptom = document.createElement('strong');
    symptom.textContent = label + '. ';
    const link = document.createElement('a');
    link.href = reference;
    link.textContent = 'Manufacturer reference';
    detail.append(symptom, description, ' ', link);
    cartResult.append(issueHeading, detail);
  }

  const manual = document.createElement('p');
  manual.textContent = 'Confirm the schedule in the owner’s manual for your model year.';
  if (sourceUrl) {
    const source = document.createElement('a');
    source.href = sourceUrl;
    source.textContent = schedule ? 'Manufacturer maintenance guide' : 'Manufacturer manuals and maintenance';
    manual.append(' ', source);
  }
  cartResult.append(manual);
  cartResult.hidden = false;
  cartResult.focus();
});
