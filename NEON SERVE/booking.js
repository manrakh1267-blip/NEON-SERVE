'use strict';
/* ============================================================
   NEONSERVE â€” BOOKING PAGE JS  (6-step + 3 booking modes)
   ============================================================ */

/* â”€â”€ DOM refs â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const DOM = {
  steps:      document.querySelectorAll('.bk-step'),
  indicators: document.querySelectorAll('.step-item'),
  lines:      document.querySelectorAll('.step-line'),
  pill:       document.getElementById('summary-pill'),
  svGrid:     document.getElementById('service-grid'),
  slotsGrid:  document.getElementById('slots-grid'),
};

/* â”€â”€ STATE â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
let CS = {
  step:        1,
  bookingType: '',          // 'standard' | 'preferred' | 'instant'
  prefSmId:    '',          // entered serviceman ID (preferred mode)
  prefSmObj:   null,        // resolved SM object
  serviceId:   null,
  serviceName: '',
  serviceIcon: '',
  issueId:     null,
  issueName:   '',
  price:       0,
  pincode:     '',
  city:        'Mumbai',
  area:        '',
  address:     '',
  date:        null,
  timeSlot:    null,
  user: { fname:'', lname:'', phone:'', email:'', note:'', source:'' },
  isAuth:      !!localStorage.getItem('ns_user'),
};

/* â”€â”€ SERVICEMEN DB â€” live from NSStore â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
let SERVICEMEN = [];
async function initBookingData() {
  if (typeof NSStore !== 'undefined') {
    SERVICEMEN = await NSStore.getActiveServicemen();
  }
}
initBookingData();


const RATE_CARD_ISSUES = {
  'Electrical': [
    { id: 'elec_1',  title: 'Ceiling Fan Installation',        priceRange: 'â‚¹300 â€“ â‚¹450',  defaultPrice: 375,  remark: 'Customer fan + basic wiring' },
    { id: 'elec_2',  title: 'Ceiling Fan Repair / Speed Fix',  priceRange: 'â‚¹200 â€“ â‚¹350',  defaultPrice: 275,  remark: 'Capacitor, bearing, wiring check' },
    { id: 'elec_3',  title: 'Wall Fan / Exhaust Fan Fitting',  priceRange: 'â‚¹250 â€“ â‚¹400',  defaultPrice: 325,  remark: 'Customer provided' },
    { id: 'elec_4',  title: 'Tube Light / LED Light Fitting',  priceRange: 'â‚¹120 â€“ â‚¹200 per light', defaultPrice: 160, remark: 'Simple point + fitting' },
    { id: 'elec_5',  title: 'Fancy Light / Chandelier Fitting',priceRange: 'â‚¹350 â€“ â‚¹700',  defaultPrice: 525,  remark: 'Size & height dependent' },
    { id: 'elec_6',  title: 'Switch / Socket Replacement',     priceRange: 'â‚¹80 â€“ â‚¹150 per piece', defaultPrice: 115, remark: '5A or 15A normal switch' },
    { id: 'elec_7',  title: 'New Switch Board Installation',   priceRange: 'â‚¹600 â€“ â‚¹1200', defaultPrice: 900,  remark: '4â€“8 switches (board by customer)' },
    { id: 'elec_8',  title: 'Power Point (15A) Installation',  priceRange: 'â‚¹350 â€“ â‚¹550',  defaultPrice: 450,  remark: 'For AC, geyser, fridge etc.' },
    { id: 'elec_9',  title: 'Fault Finding + Repair',          priceRange: 'â‚¹250 â€“ â‚¹500',  defaultPrice: 375,  remark: 'Per visit (fixed within 1 hour)' },
    { id: 'elec_10', title: 'Full Room Wiring (new points)',   priceRange: 'â‚¹900 â€“ â‚¹1800 per room', defaultPrice: 1350, remark: '4â€“6 points, labour only' },
    { id: 'elec_11', title: 'Inverter / Battery Connection',   priceRange: 'â‚¹600 â€“ â‚¹1200', defaultPrice: 900,  remark: 'Connection & testing' },
    { id: 'elec_12', title: 'MCB / Main Switch Change',        priceRange: 'â‚¹350 â€“ â‚¹650',  defaultPrice: 500,  remark: 'Customer MCB provided' },
    { id: 'elec_13', title: 'Geyser / AC Wiring & Point',     priceRange: 'â‚¹500 â€“ â‚¹900',  defaultPrice: 700,  remark: 'Heavy duty labour only' },
    { id: 'elec_14', title: 'Motor / Pump Connection',         priceRange: 'â‚¹400 â€“ â‚¹750',  defaultPrice: 575,  remark: 'Connection, testing & safety check' },
  ],
  'Plumbing': [
    { id: 'plum_1', title: 'Tap & Sink Leakage Fix', defaultPrice: 200 }, { id: 'plum_2', title: 'Motor Pump Install/Repair', defaultPrice: 700 }, 
    { id: 'plum_3', title: 'Drain/Pipe Unclogging', defaultPrice: 400 }, { id: 'plum_4', title: 'Flush/Commode Repair', defaultPrice: 350 },
    { id: 'plum_5', title: 'Bathroom Fittings Install', defaultPrice: 450 }, { id: 'plum_6', title: 'Water Tank Installation', defaultPrice: 1200 },
    { id: 'plum_7', title: 'Concealed Pipeline Work', defaultPrice: 1800 }
  ],
  'AC Servicing': [
    { id: 'ac_1', title: 'Split AC Regular Service', defaultPrice: 499 }, { id: 'ac_2', title: 'Window AC Regular Service', defaultPrice: 399 }, 
    { id: 'ac_3', title: 'AC Gas Refill', defaultPrice: 1200 }, { id: 'ac_4', title: 'PCB Circuit Repair', defaultPrice: 1500 },
    { id: 'ac_5', title: 'AC Install / Dismantle', defaultPrice: 800 }, { id: 'ac_6', title: 'Water Leakage Fix', defaultPrice: 400 },
    { id: 'ac_7', title: 'Compressor Replacement', defaultPrice: 2500 }
  ],
  'Carpentry':  [
    { id: 'carp_1', title: 'Door Lock/Hinge Fix', defaultPrice: 250 }, { id: 'carp_2', title: 'Furniture Assembly', defaultPrice: 600 },
    { id: 'carp_3', title: 'Bed / Sofa Repair', defaultPrice: 800 }, { id: 'carp_4', title: 'Window Mosquito Net Fix', defaultPrice: 400 },
    { id: 'carp_5', title: 'Custom Wardrobe Work', defaultPrice: 3500 }, { id: 'carp_6', title: 'Modular Kitchen Repairs', defaultPrice: 1200 },
    { id: 'carp_7', title: 'Wood Polishing', defaultPrice: 2000 }
  ],
  'Cleaning':   [
    { id: 'clean_1', title: '1 BHK Full Deep Clean', defaultPrice: 1499 }, { id: 'clean_2', title: '2 BHK Full Deep Clean', defaultPrice: 2199 },
    { id: 'clean_3', title: '3 BHK Full Deep Clean', defaultPrice: 2899 }, { id: 'clean_4', title: 'Sofa/Carpet Dry Clean', defaultPrice: 799 },
    { id: 'clean_5', title: 'Bathroom Deep Clean', defaultPrice: 599 }, { id: 'clean_6', title: 'Kitchen Deep Clean', defaultPrice: 899 },
    { id: 'clean_7', title: 'Pest Control Services', defaultPrice: 1100 }
  ],
  'Painting':   [
    { id: 'paint_1', title: 'Touch-up & Patch Repair', defaultPrice: 800 }, { id: 'paint_2', title: 'Single Room Custom Paint', defaultPrice: 2500 },
    { id: 'paint_3', title: '2 BHK Full Painting', defaultPrice: 8000 }, { id: 'paint_4', title: 'Exterior Wall Painting', defaultPrice: 12000 },
    { id: 'paint_5', title: 'Waterproofing Treatment', defaultPrice: 3500 }, { id: 'paint_6', title: 'Door/Window Enamel Paint', defaultPrice: 1500 }
  ]
};

/* â”€â”€ SERVICES â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const SERVICES = [
  { id:'elec',  name:'Electrical',   desc:'Wiring, switchboards, MCB, fans',     icon:'âš¡', price:599,  spec:'Electrical'   },
  { id:'plum',  name:'Plumbing',     desc:'Pipe leaks, taps, motors, tanks',      icon:'ðŸ”§', price:499,  spec:'Plumbing'     },
  { id:'ac',    name:'AC Servicing', desc:'Gas refill, filter cleaning, repair',  icon:'â„ï¸', price:899,  spec:'AC Servicing' },
  { id:'carp',  name:'Carpentry',    desc:'Doors, locks, hinges, furniture',      icon:'ðŸªš', price:699,  spec:'Carpentry'    },
  { id:'clean', name:'Deep Cleaning',desc:'Full home, kitchen, bathroom',         icon:'âœ¨', price:1499, spec:'Cleaning'     },
  { id:'paint', name:'Painting',     desc:'Touch-ups, full room, exterior',       icon:'ðŸŽ¨', price:2499, spec:'Painting'     },
];

const PINDATA = {}; // No longer used â€” India Post API handles all pincodes


/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   STEP NAVIGATION
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function goToStep(target, dir = 'forward') {
  DOM.steps.forEach(s => s.classList.remove('active', 'going-back'));
  const el = document.getElementById(`step-${target}`);
  if (!el) return;
  if (dir === 'back') el.classList.add('going-back');
  el.classList.add('active');
  if (typeof target === 'number') {
    CS.step = target;
    updateIndicators(target);
    updatePill();
    if (target === 6) renderSummary();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateIndicators(step) {
  DOM.indicators.forEach((ind, i) => {
    const s = i + 1;
    ind.classList.remove('active', 'done');
    if (s < step)      ind.classList.add('done');
    else if (s === step) ind.classList.add('active');
  });
  DOM.lines.forEach((line, i) => {
    i < step - 1 ? line.classList.add('done') : line.classList.remove('done');
  });
}

function updatePill() {
  const visible = CS.step > 1 && CS.step < 6;
  DOM.pill.style.display = visible ? 'flex' : 'none';
  if (visible) {
    document.getElementById('sp-service').textContent = CS.serviceName || 'â€”';
    document.getElementById('sp-pin').textContent     = CS.pincode    ? `ðŸ“ ${CS.pincode}` : 'Location';
    document.getElementById('sp-time').textContent    = CS.timeSlot   ? `ðŸ• ${CS.timeSlot}` : 'Time';
  }
}

/* Back buttons */
document.querySelectorAll('.btn-back').forEach(btn => {
  btn.addEventListener('click', () => goToStep(parseInt(btn.dataset.target), 'back'));
});

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   STEP 1 â€” BOOKING TYPE
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
const BTYPE_META = {
  standard:  { icon:'ðŸ“‹', label:'Standard Service',       color:'cyan',  msg:'Smart auto-assignment â€” best matching pro will be allocated.' },
  preferred: { icon:'â­', label:'Preferred Serviceman',   color:'amber', msg:'Enter your preferred serviceman ID in Your Details step.' },
  instant:   { icon:'âš¡', label:'Instant Service (+â‚¹10)', color:'green', msg:'Request broadcast to ALL matching servicemen â€” first available wins!' },
};

document.querySelectorAll('.btype-card').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.btype-card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    CS.bookingType = card.dataset.type;
    document.getElementById('s0-next').disabled = false;
    setTimeout(() => goToStep(2), 300);
  });
});

document.getElementById('s0-next').addEventListener('click', () => goToStep(2));

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   STEP 2 â€” SERVICE SELECTION
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
DOM.svGrid.innerHTML = SERVICES.map(s => {
  const issues = RATE_CARD_ISSUES[s.spec] || [];
  const issueHtml = issues.map(i => `
    <div class="svc-issue-item" data-iid="${i.id}" data-iname="${i.title}" data-iprice="${i.defaultPrice}">
      <div class="svc-i-content">
        <div class="svc-i-name">${i.title}</div>
        <div class="svc-i-remark">${i.remark || ''}</div>
      </div>
    </div>
  `).join('');

  return `
  <div class="svc-card toggle-card" data-sid="${s.id}">
    <div class="svc-card-inner">
      <div class="svc-check">âœ“</div>
      <div class="svc-icon">${s.icon}</div>
      <div class="svc-name">${s.name}</div>
      <div class="svc-desc">${s.desc}</div>
      <div class="svc-price">Price Varies by Pro</div>
    </div>
    <div class="svc-issues-drawer">
      <div class="svc-issues-t">Select your issue:</div>
      ${issueHtml}
    </div>
  </div>`;
}).join('');

document.querySelectorAll('.svc-card').forEach(card => {
  const inner = card.querySelector('.svc-card-inner');
  inner.addEventListener('click', () => {
    // toggle category open
    const isAct = card.classList.contains('expanded');
    document.querySelectorAll('.svc-card').forEach(c => c.classList.remove('expanded'));
    if (!isAct) card.classList.add('expanded');
  });

  // selecting an issue â€” clicking ANYWHERE on the label box selects it
  card.querySelectorAll('.svc-issue-item').forEach(item => {
    item.addEventListener('click', e => {
      e.stopPropagation();

      document.querySelectorAll('.svc-issue-item').forEach(x => x.classList.remove('selected'));
      item.classList.add('selected');

      const svc = SERVICES.find(s => s.id === card.dataset.sid);
      CS.serviceId   = svc.id;
      CS.serviceName = `${svc.icon} ${svc.name}`;
      CS.serviceIcon = svc.icon;
      CS.issueId     = item.dataset.iid;
      CS.issueName   = item.dataset.iname;
      CS.price       = parseInt(item.dataset.iprice, 10) || svc.price;
      document.getElementById('s1-next').disabled = false;

      document.querySelectorAll('.svc-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      setTimeout(() => goToStep(3), 300);
    });
  });
});
document.getElementById('s1-next').addEventListener('click', () => goToStep(3));

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   STEP 3 â€” LOCATION
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
const pinInput  = document.getElementById('bk-pincode');
const pinArea   = document.getElementById('pincode-area');
const pinLabel  = document.getElementById('pincode-label');
const areaInput = document.getElementById('bk-area');
const addrInput = document.getElementById('bk-address');
const s2Next    = document.getElementById('s2-next');

function checkS3() {
  const pinOk  = pinInput.value.length === 6 && /^\d+$/.test(pinInput.value);
  const addrOk = addrInput.value.trim().length > 5;
  const areaOk = !!(CS.area && CS.city);
  s2Next.disabled = !(pinOk && addrOk && areaOk);
}

pinInput.addEventListener('input', e => {
  const val = e.target.value.replace(/\D/g, '');
  e.target.value = val;
  CS.pincode = val;

  // Reset
  pinArea.className = 'pincode-area';
  pinLabel.textContent = 'Enter pincode to detect area';
  areaInput.value = '';
  CS.area = '';
  document.getElementById('bk-city').value = '';
  CS.city = '';
  checkS3(); updatePill();

  if (val.length === 6) {
    pinArea.className = 'pincode-area';
    pinLabel.textContent = 'ðŸ” Detecting areaâ€¦';

    fetch(`https://api.postalpincode.in/pincode/${val}`)
      .then(r => r.json())
      .then(data => {
        if (data[0].Status === 'Success' && data[0].PostOffice?.length > 0) {
          const po       = data[0].PostOffice[0];
          const areaName = po.Name;
          const city     = po.District || po.Block || po.Division;
          const state    = po.State;

          pinArea.className = 'pincode-area matched';
          pinLabel.textContent = `âœ“ ${areaName}, ${city}, ${state}`;

          areaInput.value = areaName;
          CS.area = areaName;
          document.getElementById('bk-city').value = city;
          CS.city = city;
        } else {
          pinArea.className = 'pincode-area error';
          pinLabel.textContent = 'âœ— Invalid PIN code â€” please check and try again';
        }
        checkS3(); updatePill();
      })
      .catch(() => {
        pinArea.className = 'pincode-area error';
        pinLabel.textContent = 'âš  Could not fetch area. Please fill manually.';
        checkS3();
      });
  }
});


document.querySelectorAll('.pchip').forEach(chip => {
  chip.addEventListener('click', () => {
    pinInput.value = chip.dataset.pin;
    pinInput.dispatchEvent(new Event('input'));
  });
});

addrInput.addEventListener('input', e => { CS.address = e.target.value; checkS3(); });
s2Next.addEventListener('click', () => goToStep(4));

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   STEP 4 â€” DATE & TIME
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
const s3Next = document.getElementById('s3-next');

function renderMockCal() {
  const daysEl = document.getElementById('bk-cal-days');
  let html = '';
  for (let i = 0; i < 3; i++) html += `<div class="mcd empty"></div>`;
  for (let d = 1; d <= 30; d++) {
    const isPast  = d < 18;
    const isToday = d === 18;
    const isSel   = CS.date === d;
    const cls = ['mcd', isPast ? 'past' : 'available', isToday ? 'today' : '', isSel ? 'selected' : ''].filter(Boolean).join(' ');
    html += `<div class="${cls}" data-d="${d}">${d}</div>`;
  }
  daysEl.innerHTML = html;
  document.querySelectorAll('.mcd.available').forEach(el => {
    el.addEventListener('click', () => {
      CS.date = parseInt(el.dataset.d);
      renderMockCal();
      renderSlots();
    });
  });
}
renderMockCal();

const ALL_SLOTS = [
  '08:00 AM','09:00 AM','10:00 AM','11:00 AM',
  '12:00 PM','01:00 PM','02:00 PM','03:00 PM',
  '04:00 PM','05:00 PM','06:00 PM','07:00 PM','08:00 PM'
];

function renderSlots() {
  document.getElementById('slot-avail-msg').style.display = 'none';
  if (!CS.date) return;
  DOM.slotsGrid.innerHTML = ALL_SLOTS.map((s) => {
    const isSel = CS.timeSlot === s;
    const cls = `slot-btn ${isSel ? 'selected' : 'available'}`;
    return `<button class="${cls}">${s}</button>`;
  }).join('');

  document.querySelectorAll('.slot-btn.available').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.slot-btn').forEach(x => x.classList.remove('selected'));
      b.classList.add('selected');
      CS.timeSlot = b.textContent;
      s3Next.disabled = false;
      updatePill();
    });
  });
}

s3Next.addEventListener('click', () => goToStep(5));

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   STEP 5 â€” YOUR DETAILS
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
const fnIn  = document.getElementById('bk-fname');
const lnIn  = document.getElementById('bk-lname');
const phIn  = document.getElementById('bk-phone');
const s4Next = document.getElementById('s4-next');
const prefSmGroup  = document.getElementById('pref-sm-group');
const prefSmInput  = document.getElementById('bk-pref-sm-id');
const prefSmResult = document.getElementById('pref-sm-result');

function checkS5() {
  const basicOk = fnIn.value.trim() && lnIn.value.trim() && phIn.value.length >= 10;
  let prefOk = true;
  if (CS.bookingType === 'preferred') {
    prefOk = !!CS.prefSmObj; // must have resolved a valid SM
  }
  s4Next.disabled = !(basicOk && prefOk);
}

// Show preferred SM field only for 'preferred' booking type
function updateDetailsStep() {
  if (CS.bookingType === 'preferred') {
    prefSmGroup.style.display = 'block';
  } else {
    prefSmGroup.style.display = 'none';
    CS.prefSmId  = '';
    CS.prefSmObj = null;
  }
  // Pre-fill from localStorage if logged in
  const stored = localStorage.getItem('ns_user');
  if (stored) {
    const u = JSON.parse(stored);
    if (u.firstName && !fnIn.value) fnIn.value = u.firstName;
    if (u.lastName  && !lnIn.value) lnIn.value = u.lastName;
    if (u.phone     && !phIn.value) phIn.value = u.phone;
  }
  checkS5(); // Re-evaluate button state after auto-fill
}

document.getElementById('s3-next')?.addEventListener('click', updateDetailsStep);
// Also triggered when navigating forward to step 5
const origGoToStep = goToStep;

[fnIn, lnIn].forEach(el => el.addEventListener('input', checkS5));
phIn?.addEventListener('input', e => {
  e.target.value = e.target.value.replace(/\D/g, ''); // restrict to numbers only
  checkS5();
});

/* Country Code Dropdown Logic */
const cSelect = document.getElementById('country-select');
const cDropdown = document.getElementById('country-dropdown');
const csFlag = document.getElementById('cs-flag');
const csCode = document.getElementById('cs-code');
let selectedCountryCode = '+91';

if (cSelect && cDropdown) {
  cSelect.addEventListener('click', (e) => {
    e.stopPropagation();
    cDropdown.classList.toggle('show');
  });

  document.querySelectorAll('.cd-item').forEach(item => {
    item.addEventListener('click', () => {
      csFlag.textContent = item.dataset.flag;
      csCode.textContent = item.dataset.code;
      selectedCountryCode = item.dataset.code;
      cDropdown.classList.remove('show');
    });
  });

  document.addEventListener('click', () => {
    cDropdown.classList.remove('show');
  });
}

/* Preferred SM ID live lookup */
prefSmInput?.addEventListener('input', e => {
  const val = e.target.value.trim().toUpperCase();
  CS.prefSmId = val;
  CS.prefSmObj = null;
  prefSmResult.className = 'pref-sm-result';

  if (!val) { checkS5(); return; }

  const match = SERVICEMEN.find(sm => sm.id === val);
  if (match) {
    CS.prefSmObj = match;
    prefSmResult.className = 'pref-sm-result found';
    prefSmResult.innerHTML = `
      âœ“ <strong>${match.name}</strong> â€” ${match.role}
      &nbsp;Â·&nbsp; â­ ${match.rating} &nbsp;Â·&nbsp; ${match.jobs} jobs
      &nbsp;Â·&nbsp; Covers: ${match.pincs.join(', ')}
    `;
  } else {
    prefSmResult.className = 'pref-sm-result error';
    prefSmResult.textContent = `âœ— No serviceman found with ID "${val}". Check your booking confirmation for the correct ID.`;
  }
  checkS5();
});

/* "How did you hear" chips */
document.querySelectorAll('.hchip').forEach(c => {
  c.addEventListener('click', () => {
    document.querySelectorAll('.hchip').forEach(x => x.classList.remove('active'));
    c.classList.add('active');
    CS.user.source = c.dataset.val;
  });
});

s4Next.addEventListener('click', () => {
  CS.user.fname = fnIn.value.trim();
  CS.user.lname = lnIn.value.trim();
  CS.user.phone = selectedCountryCode + ' ' + phIn.value.trim();
  CS.user.email = document.getElementById('bk-email').value.trim();
  CS.user.note  = document.getElementById('bk-note').value.trim();
  goToStep(6);
});

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   STEP 6 â€” SUMMARY & AUTH GATE
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
async function renderSummary() {
  const bMeta = BTYPE_META[CS.bookingType] || BTYPE_META.standard;

  /* Booking type banner */
  const banner = document.getElementById('btype-summary-banner');
  if (banner) {
    banner.className = `btype-summary-banner ${CS.bookingType}`;
    banner.innerHTML = `${bMeta.icon} <span>${bMeta.label}</span><span style="margin-left:auto;font-size:.75rem;font-weight:500;opacity:.8">${bMeta.msg}</span>`;
  }

  /* Summary rows */
  const sumDiv = document.getElementById('summary-rows');
  let prefRow = '';
  if (CS.bookingType === 'preferred' && CS.prefSmObj) {
    prefRow = `<div class="sum-row"><span class="sum-row-label">Preferred Pro</span><span class="sum-row-val" style="color:var(--amber)">â­ ${CS.prefSmObj.name} (${CS.prefSmObj.id})</span></div>`;
  }
  sumDiv.innerHTML = `
    <div class="sum-row"><span class="sum-row-label">Booking Type</span><span class="sum-row-val">${bMeta.icon} ${bMeta.label}</span></div>
    <div class="sum-row"><span class="sum-row-label">Service</span><span class="sum-row-val">${CS.serviceName}</span></div>
    <div class="sum-row"><span class="sum-row-label">Date &amp; Time</span><span class="sum-row-val">Apr ${CS.date}, 2026 at ${CS.timeSlot}</span></div>
    <div class="sum-row"><span class="sum-row-label">Address</span><span class="sum-row-val">${CS.address}<br>${CS.pincode} â€” ${CS.area}</span></div>
    <div class="sum-row"><span class="sum-row-label">Customer</span><span class="sum-row-val">${CS.user.fname} ${CS.user.lname}<br>${CS.user.phone}</span></div>
    ${prefRow}
  `;
  document.getElementById('summary-price').textContent = `â‚¹${CS.price}`;

  /* Instant â‚¹10 fee row */
  const feeRow = document.getElementById('instant-fee-row');
  if (feeRow) feeRow.style.display = CS.bookingType === 'instant' ? 'flex' : 'none';

  /* If already logged in, skip auth & show direct confirm */
  if (CS.isAuth || localStorage.getItem('ns_user')) {
    const authCard = document.querySelector('.auth-gate-card');
    const stored   = localStorage.getItem('ns_user');
    const userName = stored ? (JSON.parse(stored).firstName || CS.user.fname || 'User') : CS.user.fname;
    if (authCard) {
      authCard.innerHTML = `
        <div style="text-align:center;padding:28px 20px;">
          <div style="font-size:2rem;margin-bottom:12px;">ðŸ‘‹</div>
          <p style="color:var(--text-s);margin-bottom:20px;font-size:.9rem">
            Signed in as <strong style="color:var(--cyan)">${userName}</strong>
          </p>
          <button class="btn-confirm" id="final-confirm-btn">
            ${CS.bookingType === 'instant' ? 'âš¡ Confirm &amp; Broadcast (â‚¹10)' : 'Confirm Booking Now'}
          </button>
        </div>
      `;
      document.getElementById('final-confirm-btn').addEventListener('click', startAssignment);
    }
  }
}

/* Auth Gate Tabs */
const aTab = document.getElementById('agt-login-tab');
const bTab = document.getElementById('agt-signup-tab');
const aPan = document.getElementById('agp-login');
const bPan = document.getElementById('agp-signup');
const ind  = document.getElementById('agt-indicator');

function switchAuth(tab) {
  if (tab === 'login') {
    aTab?.classList.add('active');    bTab?.classList.remove('active');
    aPan?.classList.add('active');    bPan?.classList.remove('active');
    if (ind) ind.style.transform = 'translateX(0)';
  } else {
    bTab?.classList.add('active');    aTab?.classList.remove('active');
    bPan?.classList.add('active');    aPan?.classList.remove('active');
    if (ind) ind.style.transform = 'translateX(100%)';
  }
}
aTab?.addEventListener('click', () => switchAuth('login'));
bTab?.addEventListener('click', () => switchAuth('signup'));
document.getElementById('switch-to-signup')?.addEventListener('click', () => switchAuth('signup'));
document.getElementById('switch-to-login')?.addEventListener('click', () => switchAuth('login'));

document.getElementById('ag-login-btn')?.addEventListener('click', async e => {
  const btn = e.target;
  const email = document.getElementById('ag-l-email').value.trim();
  if (!email) { document.getElementById('ag-l-error').textContent = 'Please enter your email.'; return; }
  document.getElementById('ag-l-error').textContent = '';
  btn.textContent = 'Authenticatingâ€¦'; btn.disabled = true;
  await delay(900);
  const nameParts = email.split('@')[0].replace(/[._-]/g,' ').split(' ');
  localStorage.setItem('ns_user', JSON.stringify({
    firstName: cap(nameParts[0] || CS.user.fname || 'User'),
    lastName:  cap(nameParts[1] || CS.user.lname || ''),
    email, role: 'customer'
  }));
  CS.isAuth = true;
  startAssignment();
});

document.getElementById('ag-signup-btn')?.addEventListener('click', async e => {
  const btn  = e.target;
  const fn   = document.getElementById('ag-s-fn').value.trim();
  const ln   = document.getElementById('ag-s-ln').value.trim();
  const em   = document.getElementById('ag-s-email').value.trim();
  const ph   = document.getElementById('ag-s-phone').value.trim();
  const terms= document.getElementById('ag-s-terms').checked;
  const errEl= document.getElementById('ag-s-error');
  if (!fn || !em || !ph) { errEl.textContent = 'Please fill in all required fields.'; return; }
  if (!terms)            { errEl.textContent = 'Please accept the Terms of Service.';  return; }
  errEl.textContent = '';
  btn.textContent = 'Creating Accountâ€¦'; btn.disabled = true;
  await delay(1000);
  localStorage.setItem('ns_user', JSON.stringify({ firstName:fn, lastName:ln, email:em, phone:ph, role:'customer' }));
  CS.isAuth = true;
  startAssignment();
});

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   ASSIGNMENT ENGINE  (3 modes)
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
async function startAssignment() {
  // Show assignment animation
  DOM.steps.forEach(s => s.classList.remove('active'));
  document.getElementById('step-assign').classList.add('active');
  DOM.pill.style.display = 'none';

  const svc = SERVICES.find(s => s.id === CS.serviceId);
  document.getElementById('assign-service-icon').textContent = svc?.icon || 'ðŸ”§';

  const a1 = document.getElementById('acrit-1');
  const a2 = document.getElementById('acrit-2');
  const a3 = document.getElementById('acrit-3');

  // Customise labels based on booking mode
  if (CS.bookingType === 'preferred') {
    document.querySelector('.assign-title').textContent = 'Connecting you with your preferred proâ€¦';
    a1.querySelector('.acrit-label').textContent = 'Verifying Serviceman ID';
    a2.querySelector('.acrit-label').textContent = 'Confirming Pincode Coverage';
    a3.querySelector('.acrit-label').textContent = 'Checking Availability';
  } else if (CS.bookingType === 'instant') {
    document.querySelector('.assign-title').textContent = 'âš¡ Broadcasting to all matching prosâ€¦';
    a1.querySelector('.acrit-label').textContent = 'Matching Specialization';
    a2.querySelector('.acrit-label').textContent = 'Broadcasting to Area Pincodes';
    a3.querySelector('.acrit-label').textContent = 'First Available Respondingâ€¦';
    // change ring colors to green for instant
    document.querySelectorAll('.assign-ring').forEach(r => { r.style.borderColor = 'rgba(0,255,136,0.5)'; });
  } else {
    document.querySelector('.assign-title').textContent = 'Finding your best matchâ€¦';
    a1.querySelector('.acrit-label').textContent = 'Matching Specialization';
    a2.querySelector('.acrit-label').textContent = 'Checking Pincode Coverage';
    a3.querySelector('.acrit-label').textContent = 'Verifying Time Slot';
  }

  // Step-by-step animation
  [a1, a2, a3].forEach(el => el.classList.remove('checking', 'done'));

  a1.classList.add('checking');
  await delay(CS.bookingType === 'instant' ? 800 : 1200);
  a1.classList.replace('checking', 'done');

  a2.classList.add('checking');
  await delay(CS.bookingType === 'instant' ? 700 : 1300);
  a2.classList.replace('checking', 'done');

  a3.classList.add('checking');
  await delay(CS.bookingType === 'instant' ? 600 : 1500);
  a3.classList.replace('checking', 'done');

  await delay(500);
  showConfirmation();
}

async function showConfirmation() {
  DOM.steps.forEach(s => s.classList.remove('active'));
  document.getElementById('step-done').classList.add('active');

  // Reload SERVICEMEN in case async initBookingData() hadn't finished yet (race condition fix)
  if (SERVICEMEN.length === 0 && typeof NSStore !== 'undefined') {
    SERVICEMEN = await NSStore.getActiveServicemen();
  }

  const svc = SERVICES.find(s => s.id === CS.serviceId);
  let match = null;

  /* â”€â”€ MODE-SPECIFIC MATCHING LOGIC â”€â”€ */
  if (CS.bookingType === 'preferred' && CS.prefSmObj) {
    // Direct assign without checking pincode/slot (user trusts this pro)
    match = CS.prefSmObj;
    document.getElementById('done-sub').textContent =
      `${match.name} has been directly assigned per your preference.`;
    document.getElementById('asm-match-badge').innerHTML = `â­ Preferred Pro`;
    document.getElementById('asm-match-badge').style.background  = 'rgba(255,179,71,.12)';
    document.getElementById('asm-match-badge').style.color       = 'var(--amber)';
    document.getElementById('asm-match-badge').style.borderColor = 'rgba(255,179,71,.3)';

  } else if (CS.bookingType === 'instant') {
    // Broadcast: find ALL matching (spec + pincode) â€” assign highest-rated
    const candidates = SERVICEMEN.filter(sm =>
      sm.spec === svc.spec && sm.pincs.includes(CS.pincode)
    ).sort((a, b) => b.rating - a.rating);
    // Fallback: any matching spec
    match = candidates[0] || SERVICEMEN.find(sm => sm.spec === svc.spec) || null;
    if (match) {
      document.getElementById('done-sub').textContent =
        `âš¡ ${match.name} responded first from ${candidates.length || 1} matching professional${candidates.length > 1 ? 's' : ''}!`;
      document.getElementById('asm-match-badge').innerHTML = `âš¡ Instant Assign`;
      document.getElementById('asm-match-badge').style.background  = 'rgba(0,255,136,.12)';
      document.getElementById('asm-match-badge').style.color       = 'var(--green)';
      document.getElementById('asm-match-badge').style.borderColor = 'rgba(0,255,136,.3)';
    }

  } else {
    // Standard: strict 3-way match (spec + pincode + timeslot)
    match = SERVICEMEN.find(sm =>
      sm.spec === svc.spec &&
      sm.pincs.includes(CS.pincode) &&
      sm.slots.includes(CS.timeSlot)
    ) || null;

    // Fallback 1: same spec, any pincode/slot
    if (!match) match = SERVICEMEN.find(sm => sm.spec === svc.spec) || null;
    
    // We NO LONGER fall back to ANY serviceman to prevent Plumbing getting an Electrician
    if (match) {
      document.getElementById('done-sub').textContent = 'Your serviceman has been assigned. Expect a call before arrival.';
    }
  }

  // Remove fixed price assignment to allow Estimation flow
  CS.price = 0; 
  document.getElementById('summary-price').textContent = `Est. to be provided`;

  /* Populate confirmation card â€” hide SM identity until they accept */
  if (match) {
    document.getElementById('assigned-sm-card').style.display = 'block';
    document.getElementById('no-match-card').style.display    = 'none';

    // Show waiting state â€” do NOT reveal name/phone until SM accepts
    document.getElementById('asm-avatar').textContent  = 'ðŸ‘·';
    document.getElementById('asm-avatar').style.fontSize = '1.6rem';
    document.getElementById('asm-name').innerHTML =
      `Serviceman Assigned &nbsp;<span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--amber);box-shadow:0 0 8px var(--amber);animation:livePulse 1.5s ease-in-out infinite"></span>`;
    document.getElementById('asm-role').textContent  = 'Verified Professional Â· Awaiting Acceptance';
    document.getElementById('asm-rating').innerHTML  =
      `<span style="color:var(--amber);font-size:.82rem">â³ Waiting for pro to accept your requestâ€¦</span>`;
    document.getElementById('asm-phone').textContent = 'â€”â€”â€”â€”â€”â€”';
    document.getElementById('asm-area').textContent  = CS.area || 'Nearby';

    // Match badge â†’ "Pending Accept"
    document.getElementById('asm-match-badge').innerHTML      = 'â³ Pending Accept';
    document.getElementById('asm-match-badge').style.background  = 'rgba(255,179,71,.12)';
    document.getElementById('asm-match-badge').style.color       = 'var(--amber)';
    document.getElementById('asm-match-badge').style.borderColor = 'rgba(255,179,71,.3)';

    // Update done-sub message
    document.getElementById('done-sub').textContent =
      'A professional has been assigned. Their details will appear once they accept your request.';

    document.getElementById('asm-details').innerHTML = `
      <div class="asm-detail-cell"><div class="asm-detail-label">Service</div><div class="asm-detail-val">${svc.name} (${CS.issueName || 'General'})</div></div>
      <div class="asm-detail-cell"><div class="asm-detail-label">Date</div><div class="asm-detail-val">Apr ${CS.date}</div></div>
      <div class="asm-detail-cell"><div class="asm-detail-label">Time</div><div class="asm-detail-val" style="color:var(--cyan)">${CS.timeSlot}</div></div>
    `;

    const typeTag = CS.bookingType === 'instant'   ? 'âš¡ Instant Broadcast' :
                    CS.bookingType === 'preferred'  ? 'â­ Preferred Pro'     : 'ðŸŽ¯ Smart Match';
    document.getElementById('asm-tags').innerHTML = `
      <span class="asm-tag">${svc.name} Specialist</span>
      <span class="asm-tag" style="border-color:var(--cyan);color:var(--cyan)">Price: TBD</span>
      <span class="asm-tag">${typeTag}</span>
      <span class="asm-tag" id="waiting-tag" style="border-color:var(--amber);color:var(--amber)">Waiting for Accept</span>
    `;

  } else {
    document.getElementById('assigned-sm-card').style.display = 'none';
    document.getElementById('no-match-card').style.display    = 'flex';
    document.getElementById('done-sub').textContent           = 'Your booking is registered â€” our team will allocate a pro shortly.';
  }

  /* Booking ID */
  const bId = 'NB-' + Math.floor(1000 + Math.random() * 9000);
  document.getElementById('booking-id-text').textContent = bId;

  /* Persist booking to NSStore */
  const currentUser = NSStore.getCurrentCustomer();
  const typeLabel = CS.bookingType === 'instant' ? 'âš¡ Instant' :
                    CS.bookingType === 'preferred' ? 'â­ Preferred' : 'ðŸ“‹ Standard';
  const finalPrice = CS.bookingType === 'instant' ? CS.price + 10 : CS.price;

  // Also keep localStorage copy for backward-compat with dashboard
  const jobs = JSON.parse(localStorage.getItem('ns_active_jobs') || '[]');
  jobs.push({
    id:      bId,
    type:    typeLabel,
    service: `${CS.serviceName} - ${CS.issueName || 'General'}`,
    date:    `Apr ${CS.date}, 2026 Â· ${CS.timeSlot}`,
    status:  match ? 'Assigned' : 'Pending',
    pro:     match ? match.name : 'Allocatingâ€¦',
    price:   finalPrice,
  });
  localStorage.setItem('ns_active_jobs', JSON.stringify(jobs));

  // Persist to NSStore for cross-page visibility
  try {
    if (typeof NSStore !== 'undefined') {
      const custPhone = currentUser?.phone || CS.user.phone || '';
      await NSStore.createBooking({
        id:            bId,
        customerId:    currentUser?.id   || null,
        customerName:  currentUser ? `${currentUser.firstName} ${currentUser.lastName}`.trim() : (CS.user.fname + ' ' + CS.user.lname).trim(),
        customerPhone: custPhone,
        smId:          match?.id   || null,
        smName:        match?.name || 'Pending',
        service:       svc?.name   || CS.serviceName,
        issue:         CS.issueName || 'General',
        icon:          svc?.icon   || 'ðŸ ',
        type:          typeLabel,
        date:          `Apr ${CS.date}, 2026`,
        time:          CS.timeSlot || 'â€”',
        pincode:       CS.pincode,
        area:          CS.area,
        address:       CS.address,
        amount:        finalPrice,
      });
    }
  } catch(e) { 
    console.error('NSStore.createBooking failed:', e); 
    alert('Failed to save to database: ' + e.message);
  }
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   UTILITIES
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function delay(ms) { return new Promise(r => setTimeout(r, ms)); }
function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : ''; }

/* Show/hide password */
document.querySelectorAll('.pass-eye-bk').forEach(btn => {
  btn.addEventListener('click', () => {
    const input = document.getElementById(btn.dataset.target);
    if (!input) return;
    input.type = input.type === 'password' ? 'text' : 'password';
    btn.style.color = input.type === 'text' ? 'var(--cyan)' : 'var(--text-m)';
  });
});

/* Toast */
function showToast(msg, type = 'info') {
  const t = document.getElementById('bk-toast');
  t.textContent = msg;
  t.className = `bk-toast ${type}`;
  setTimeout(() => t.classList.add('show'), 10);
  setTimeout(() => t.classList.remove('show'), 3200);
}

/* Initialise step 5 (details) UI when navigating to it */
document.getElementById('s3-next')?.addEventListener('click', () => {
  setTimeout(updateDetailsStep, 50); // after goToStep renders
});

/* Auto-Select Service from URL Parameter */
document.addEventListener('DOMContentLoaded', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const serviceParam = urlParams.get('service');
  if (serviceParam) {
    const card = document.querySelector(`.svc-card[data-sid="${serviceParam}"]`);
    if (card) {
      // Expand the category
      card.querySelector('.svc-card-inner')?.click();
      
      // Scroll to the card slightly to ensure it's in view
      setTimeout(() => {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 300);
    }
  }
});

