// booking-patch.js — fixes encoding-corrupted emoji data in booking.js
// Loaded AFTER booking.js to mutate broken properties

(function() {
  // Fix SERVICES icons and descriptions
  const cleanServices = [
    { id:'elec',  name:'Electrical',   desc:'Wiring, switchboards, MCB, fans',    icon:'\u26A1', price:599,  spec:'Electrical'   },
    { id:'plum',  name:'Plumbing',     desc:'Pipe leaks, taps, motors, tanks',     icon:'\uD83D\uDD27', price:499,  spec:'Plumbing'     },
    { id:'ac',    name:'AC Servicing', desc:'Gas refill, filter cleaning, repair', icon:'\u2744\uFE0F', price:899,  spec:'AC Servicing' },
    { id:'carp',  name:'Carpentry',    desc:'Doors, locks, hinges, furniture',     icon:'\uD83E\uDEDA', price:699,  spec:'Carpentry'    },
    { id:'clean', name:'Deep Cleaning',desc:'Full home, kitchen, bathroom',        icon:'\u2728', price:1499, spec:'Cleaning'     },
    { id:'paint', name:'Painting',     desc:'Touch-ups, full room, exterior',      icon:'\uD83C\uDFA8', price:2499, spec:'Painting'     },
  ];

  if (typeof SERVICES !== 'undefined') {
    SERVICES.forEach(s => {
      const clean = cleanServices.find(c => c.id === s.id);
      if (clean) {
        s.icon = clean.icon;
        s.desc = clean.desc;
        s.name = clean.name;
      }
    });
  }

  // Fix BTYPE_META icons and labels
  const cleanMeta = {
    standard:  { icon:'\uD83D\uDCCB', label:'Standard Service',       color:'cyan',  msg:'Smart auto-assignment \u2014 best matching pro will be allocated.' },
    preferred: { icon:'\u2B50',       label:'Preferred Serviceman',   color:'amber', msg:'Enter your preferred serviceman ID in Your Details step.' },
    instant:   { icon:'\u26A1',       label:'Instant Service (+\u20B910)', color:'green', msg:'Request broadcast to ALL matching servicemen \u2014 first available wins!' },
  };

  if (typeof BTYPE_META !== 'undefined') {
    Object.keys(cleanMeta).forEach(k => {
      if (BTYPE_META[k]) {
        BTYPE_META[k].icon = cleanMeta[k].icon;
        BTYPE_META[k].label = cleanMeta[k].label;
        BTYPE_META[k].msg = cleanMeta[k].msg;
      }
    });
  }

  // Re-render service grid with fixed icons
  const grid = document.getElementById('service-grid');
  if (!grid) return;

  const RATE_CARD_ISSUES_LOCAL = window.RATE_CARD_ISSUES || {};

  grid.innerHTML = (typeof SERVICES !== 'undefined' ? SERVICES : cleanServices).map(s => {
    const issues = RATE_CARD_ISSUES_LOCAL[s.spec] || [];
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
        <div class="svc-check">\u2713</div>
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

  // Re-attach service card click events
  document.querySelectorAll('.svc-card').forEach(card => {
    const inner = card.querySelector('.svc-card-inner');
    inner.addEventListener('click', () => {
      const isAct = card.classList.contains('expanded');
      document.querySelectorAll('.svc-card').forEach(c => c.classList.remove('expanded'));
      if (!isAct) card.classList.add('expanded');
    });

    card.querySelectorAll('.svc-issue-item').forEach(item => {
      item.addEventListener('click', e => {
        e.stopPropagation();
        document.querySelectorAll('.svc-issue-item').forEach(x => x.classList.remove('selected'));
        item.classList.add('selected');

        const svc = (typeof SERVICES !== 'undefined' ? SERVICES : cleanServices).find(s => s.id === card.dataset.sid);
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

  // Re-render BTYPE_META UI in step 1 if it's already rendered
  document.querySelectorAll('.btype-card').forEach(c => {
    const type = c.dataset.btype;
    if (cleanMeta[type]) {
      const icn = c.querySelector('.btype-icon');
      if (icn) icn.textContent = cleanMeta[type].icon;
    }
  });

  // Fix summary pill emojis
  const origUpdatePill = window.updatePill;
  if (origUpdatePill) {
    window.updatePill = function() {
      const visible = CS.step > 1 && CS.step < 6;
      DOM.pill.style.display = visible ? 'flex' : 'none';
      if (visible) {
        document.getElementById('sp-service').textContent = CS.serviceName || '\u2014';
        document.getElementById('sp-pin').textContent     = CS.pincode ? `\uD83D\uDCCD ${CS.pincode}` : 'Location';
        document.getElementById('sp-time').textContent    = CS.timeSlot ? `\uD83D\uDD50 ${CS.timeSlot}` : 'Time';
      }
    };
    // Re-run it immediately if pill is visible
    window.updatePill();
  }
})();
