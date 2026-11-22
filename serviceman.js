
function smIconHTML(s, size) {
  size = size || '28px';
  const imgMap = {
    'Deep Cleaning':       'assets/icons/deep-cleaning.png',
    'Plumbing':            'assets/icons/plumbing.png',
    'Electrical':          'assets/icons/electrical.png',
    'Carpentry':           'assets/icons/carpentry.png',
    'AC Servicing':        'assets/icons/ac-service.png',
    'AC Service':          'assets/icons/ac-service.png',
    'Refrigerator Repair': 'assets/icons/refrigerator.png',
    'Geyser Repair':       'assets/icons/geyser.png',
    'Water Purifier Repair':'assets/icons/water-purifier.png',
    'Washing Machine Repair':'assets/icons/washing-machine.png',
    'Residential Relocation':'assets/icons/relocation.png',
    'Relocation':          'assets/icons/relocation.png',
    'Solar':               'assets/icons/solar.png',
  };
  const src = imgMap[s];
  if (src) {
    return '<img src="' + src + '" alt="' + s + '" style="width:' + size + ';height:' + size + ';object-fit:contain;border-radius:6px;display:block;">';
  }
  
  // Fallback to emoji map
  const emojiMap = {
    'Deep Cleaning':'🧹','Plumbing':'🔧','Electrical':'⚡',
    'Painting':'🎨','Carpentry':'🪚','AC Service':'❄️','AC Servicing':'❄️',
    'Refrigerator Repair':'🧊','Geyser Repair':'🚿',
    'Water Purifier Repair':'💧','Washing Machine Repair':'🫧',
    'Relocation':'🚚','Residential Relocation':'🚚','Solar':'☀️','Water Pump':'🚜'
  };
  return emojiMap[s] || '🏠';
}

'use strict';
/* ============================================================
   NEONSERVE — SERVICEMAN DASHBOARD JS
   ============================================================ */

/* ── 0. SPLASH ── */
(function () {
  const splash = document.getElementById('sm-splash');
  if (!splash) return;
  setTimeout(() => {
    splash.classList.add('fade-out');
    setTimeout(() => splash.remove(), 520);
  }, 1100);
})();

/* ── 1. THEME ── */
const html = document.documentElement;
const saved = localStorage.getItem('sm-theme') || 'light';
html.setAttribute('data-theme', saved);

document.getElementById('sm-theme-btn').addEventListener('click', () => {
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('sm-theme', next);
  updateThemeIcon();
});
function updateThemeIcon() {
  const btn = document.getElementById('sm-theme-btn');
  const dark = html.getAttribute('data-theme') === 'dark';
  btn.innerHTML = dark
    ? `<svg viewBox="0 0 20 20" fill="currentColor" width="17"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"/></svg>`
    : `<svg viewBox="0 0 20 20" fill="currentColor" width="17"><circle cx="10" cy="10" r="4" fill="currentColor"/><g stroke="currentColor" stroke-width="1.5"><line x1="10" y1="1" x2="10" y2="3"/><line x1="10" y1="17" x2="10" y2="19"/><line x1="1" y1="10" x2="3" y2="10"/><line x1="17" y1="10" x2="19" y2="10"/><line x1="3.5" y1="3.5" x2="5" y2="5"/><line x1="15" y1="15" x2="16.5" y2="16.5"/><line x1="16.5" y1="3.5" x2="15" y2="5"/><line x1="5" y1="15" x2="3.5" y2="16.5"/></g></svg>`;
}
updateThemeIcon();

/* ── 2. SERVICEMAN DATA ── */
let SM = {
  id: '',
  name: 'Serviceman',
  firstName: '',
  lastName: '',
  role: '',
  spec: '',
  initials: 'S',
  email: '',
  phone: '',
  pincs: [],
  slots: []
};

try {
  const storedSM = localStorage.getItem('ns_sm_user');
  if (storedSM) {
    const data = JSON.parse(storedSM);
    SM.id = data.id || '';
    SM.firstName = data.firstName || '';
    SM.lastName = data.lastName || '';
    SM.name = (SM.firstName || SM.lastName) ? `${SM.firstName} ${SM.lastName}`.trim() : (data.name || SM.name);
    SM.role = data.role || '';
    SM.spec = data.spec || data.role || '';
    SM.initials = SM.firstName ? SM.firstName.charAt(0).toUpperCase() : (SM.name ? SM.name.charAt(0).toUpperCase() : 'S');
    SM.email = data.email || '';
    SM.phone = data.phone || '';
    SM.pincs = data.pincs || [];
    SM.slots = data.slots || [];
  }
} catch(e) {}

setTimeout(() => {
  const fnEl = document.getElementById('pf-fn');
  if (fnEl) fnEl.value = SM.firstName;

  const lnEl = document.getElementById('pf-ln');
  if (lnEl) lnEl.value = SM.lastName;

  const catEl = document.getElementById('pf-cat');
  if (catEl && SM.spec) {
    let optionExists = Array.from(catEl.options).some(opt => opt.value === SM.spec);
    if (!optionExists) {
      const newOption = new Option(SM.spec, SM.spec);
      catEl.add(newOption);
    }
    catEl.value = SM.spec;
    catEl.disabled = true;
  }
  
  const emEl = document.getElementById('pf-em');
  if (emEl) emEl.value = SM.email;
  
  const phEl = document.getElementById('pf-ph');
  if (phEl) phEl.value = SM.phone;

  if (SM.slots && SM.slots.length > 0) {
    const slotsGrid = document.getElementById('pf-slots-grid');
    if (slotsGrid) {
      slotsGrid.querySelectorAll('input[type="checkbox"]').forEach(cb => {
        cb.checked = SM.slots.includes(cb.value);
      });
    }
  }

  if (SM.pincs && SM.pincs.length > 0) {
    const pinList = document.getElementById('pf-pincodes-list');
    // SM_PINDATA might be further down, but we define default if not found
    if (pinList) {
      pinList.innerHTML = '';
      // Try to get pincs_with_city from localStorage for city data
      const storedPwc = (() => {
        try { return JSON.parse(localStorage.getItem('ns_sm_user') || '{}').pincs_with_city || []; } catch(e) { return []; }
      })();
      SM.pincs.forEach(val => {
        const entry = Array.isArray(storedPwc) ? storedPwc.find(e => e && e.pincode === val) : null;
        const area = entry ? (entry.area || entry.city || (typeof SM_PINDATA !== 'undefined' && SM_PINDATA[val]) || 'Designated Area') : ((typeof SM_PINDATA !== 'undefined' && SM_PINDATA[val]) || 'Designated Area');
        const city = entry ? (entry.city || '') : '';
        const span = document.createElement('span');
        span.className = 'pf-pin-chip';
        span.dataset.pin = val;
        span.dataset.city = city;
        span.dataset.area = area;
        span.innerHTML = `${val} — ${area} <button type="button" class="rm-pin">✕</button>`;
        pinList.appendChild(span);
      });
    }
  }
}, 250);


/* Populate avatar/name/role */
['sm-avatar-sidebar','sm-topbar-avatar','prof-avatar'].forEach(id => setEl(id, SM.initials));
['sm-name-sidebar','ov-name','prof-name-disp','sp-name'].forEach(id => setEl(id, SM.name));
setEl('sm-role-sidebar', (SM.spec || SM.role || 'Service Professional') + '  Elite');
setEl('prof-role-disp', (SM.spec || SM.role || 'Service Professional') + '  Elite Member');

function setEl(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

/* Unified Boot Data Synchronization */
async function syncAllSMDataOnBoot() {
  try {
    if (!SM.id || typeof NSStore === 'undefined') return;
    const smData = await NSStore.getServicemanById(SM.id);
    if (smData) {
      SM.hostelUnlocked = smData.hostel_unlocked || false;
      SM.hostelUnlockStatus = smData.hostel_unlock_status || 'none';
      SM.pgUnlocked = smData.pg_unlocked || false;
      SM.pgUnlockStatus = smData.pg_unlock_status || 'none';
      
      if (smData.pincs) SM.pincs = smData.pincs;
      if (smData.slots) SM.slots = smData.slots;
      if (smData.spec) SM.spec = smData.spec;

      // ── Restore online/offline state from DB on every refresh ──
      const dbOnline = smData.is_online !== false; // treat null/undefined as online
      isOnline = dbOnline;
      const onlineToggleEl = document.getElementById('sm-online-toggle');
      const onlineLabelEl  = document.getElementById('sm-online-label');
      const availToggleEl  = document.getElementById('avail-toggle');
      const availTxtEl     = document.getElementById('avail-status-txt');
      if (onlineToggleEl) onlineToggleEl.classList.toggle('offline', !dbOnline);
      if (onlineLabelEl)  onlineLabelEl.textContent  = dbOnline ? 'Online' : 'Offline';
      if (availToggleEl)  availToggleEl.checked       = dbOnline;
      if (availTxtEl)     availTxtEl.textContent      = dbOnline ? 'Currently accepting new jobs' : 'Not accepting new jobs';

      // ── Profile card: real jobs, rating, experience, joined date ──
      const psmJobs = document.getElementById('psm-jobs');
      if (psmJobs) psmJobs.textContent = smData.jobs != null ? smData.jobs : '0';

      const psmRating = document.getElementById('psm-rating');
      if (psmRating) {
        const r = Number(smData.rating || 0);
        psmRating.textContent = r > 0 ? r.toFixed(1) + '⭐' : '—';
      }

      const psmExp = document.getElementById('psm-exp');
      if (psmExp) {
        const exp = smData.experience || smData.hourlyRate || '';
        // If stored as a plain number treat as years, else show as-is
        psmExp.textContent = exp ? (isNaN(exp) ? exp : exp + 'yr') : '—';
      }

      const psmJoined = document.getElementById('psm-joined');
      if (psmJoined && smData.joined) {
        // smData.joined stored as "15 Jun 2025" (en-IN locale) or ISO string
        try {
          const d = new Date(smData.joined);
          if (!isNaN(d.getTime())) {
            psmJoined.textContent = d.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
          } else {
            // Try parsing "15 Jun 2025" manually
            const parts = smData.joined.split(/[\s,]+/); // ["15","Jun","2025"]
            const rebuilt = parts.length >= 3 ? `${parts[1]} ${parts[2]}` : smData.joined;
            psmJoined.textContent = rebuilt;
          }
        } catch(e) {
          psmJoined.textContent = smData.joined;
        }
      }
      
      const stored = JSON.parse(localStorage.getItem('ns_sm_user') || '{}');
      stored.hostelUnlocked = SM.hostelUnlocked;
      stored.hostelUnlockStatus = SM.hostelUnlockStatus;
      stored.pgUnlocked = SM.pgUnlocked;
      stored.pgUnlockStatus = SM.pgUnlockStatus;
      stored.pincs = SM.pincs;
      stored.slots = SM.slots;
      stored.spec = SM.spec;
      localStorage.setItem('ns_sm_user', JSON.stringify(stored));

      // 1. Re-render the pincodes list in UI
      const pinList = document.getElementById('pf-pincodes-list');
      if (pinList && SM.pincs && SM.pincs.length > 0) {
        pinList.innerHTML = '';
        // Prefer pincs_with_city from DB for city data
        const pwc = Array.isArray(smData.pincs_with_city) ? smData.pincs_with_city : [];
        SM.pincs.forEach(val => {
          const entry = pwc.find(e => e && e.pincode === val);
          const area = entry ? (entry.area || entry.city || SM_PINDATA[val] || 'Designated Area') : (SM_PINDATA[val] || 'Designated Area');
          const city = entry ? (entry.city || '') : (SM_PINCITY_MAP[val] || (typeof NSStore !== 'undefined' && NSStore.resolveCityFromPincode ? NSStore.resolveCityFromPincode(val) : '') || '');
          const span = document.createElement('span');
          span.className = 'pf-pin-chip';
          span.dataset.pin = val;
          span.dataset.city = city;
          span.dataset.area = area;
          span.innerHTML = `${val} — ${area} <button type="button" class="rm-pin">✕</button>`;
          pinList.appendChild(span);
        });
      }

      // 2. Re-check slot checkboxes if slots grid exists
      const slotsGrid = document.getElementById('pf-slots-grid');
      if (slotsGrid && SM.slots && SM.slots.length > 0) {
        slotsGrid.querySelectorAll('input[type="checkbox"]').forEach(cb => {
          cb.checked = SM.slots.includes(cb.value);
        });
      }

      // 3. Re-render hostel/pg status layouts if they are active
      if (typeof showHostelSection === 'function') {
        const hPanel = document.getElementById('panel-hostel-jobs');
        if (hPanel && hPanel.classList.contains('active')) {
          showHostelSection();
        }
      }
      if (typeof showPgSection === 'function') {
        const pgPanel = document.getElementById('panel-pg-jobs');
        if (pgPanel && pgPanel.classList.contains('active')) {
          showPgSection();
        }
      }
    }
  } catch(e) {
    console.error('Failed to sync SM profile on boot:', e);
  }
}
setTimeout(syncAllSMDataOnBoot, 300);

let ISSUE_COMMISSION_RULES = [];

function normalizeText(val = '') {
  return String(val).trim().toLowerCase().replace(/\s+/g, ' ');
}

function normalizedIssue(issue = '') {
  return normalizeText(String(issue).replace(/^other:\s*/i, ''));
}

function parseJobCategory(job = {}) {
  return normalizeText((job.service || '').split(' — ')[0].split(' - ')[0]);
}

function parseJobIssue(job = {}) {
  return normalizedIssue(job.note || job.issue || ((job.service || '').split(' - ')[1] || ''));
}

function getServicemanPincodes() {
  const raw = SM_USER?.pincs;
  if (Array.isArray(raw)) return raw.map(v => String(v || '').trim()).filter(Boolean);
  if (typeof raw === 'string') {
    return raw.split(',').map(v => String(v || '').trim()).filter(Boolean);
  }
  return [];
}

function isStandardIssueRule(issueName = '') {
  const normalized = normalizedIssue(issueName);
  return normalized === 'standard' || normalized === 'default' || normalized === 'all' || normalized === '*';
}

async function refreshIssueCommissionRulesCache() {
  if (typeof NSStore === 'undefined' || !NSStore.supabase) return;
  try {
    const { data } = await NSStore.supabase
      .from('issue_commission_rules')
      .select('category_name, issue_name, pincode, commission_percent');
    ISSUE_COMMISSION_RULES = data || [];
  } catch (e) {
    ISSUE_COMMISSION_RULES = [];
  }
}

function resolveJobCommissionRate(job) {
  return resolveJobCommissionDetails(job).rate;
}

function resolveJobCommissionDetails(job) {
  const locked =
    job.base_commission_percent !== undefined &&
    job.base_commission_percent !== null &&
    job.base_commission_percent !== '';
  if (locked) {
    return {
      rate: Number(job.base_commission_percent),
      source: 'booking',
      isIssueSpecific: false,
    };
  }

  const fallbackRate = Number(job.base_commission_percent || 0);
  const category = parseJobCategory(job);
  const issue = parseJobIssue(job);
  const pin = String(job.pincode || '').trim();
  if (!category || !ISSUE_COMMISSION_RULES.length) {
    return { rate: fallbackRate, source: 'base', isIssueSpecific: false };
  }

  const categoryRules = ISSUE_COMMISSION_RULES.filter(r => normalizeText(r.category_name) === category);
  if (!categoryRules.length) {
    return { rate: fallbackRate, source: 'base', isIssueSpecific: false };
  }

  const pickRate = (rule, source, isIssueSpecific) => {
    if (!rule || rule.commission_percent === undefined || rule.commission_percent === null) return null;
    return { rate: Number(rule.commission_percent), source, isIssueSpecific };
  };

  const exactIssueForPin = categoryRules.find(r =>
    normalizedIssue(r.issue_name) === issue &&
    String(r.pincode || '').trim() === pin
  );
  const exactIssueForPinRate = pickRate(exactIssueForPin, 'issue-pincode', true);
  if (exactIssueForPinRate) return exactIssueForPinRate;

  const exactIssueStandard = categoryRules.find(r =>
    normalizedIssue(r.issue_name) === issue &&
    !String(r.pincode || '').trim()
  );
  const exactIssueStandardRate = pickRate(exactIssueStandard, 'issue-standard', true);
  if (exactIssueStandardRate) return exactIssueStandardRate;

  const categoryStandardForPin = categoryRules.find(r =>
    isStandardIssueRule(r.issue_name) &&
    String(r.pincode || '').trim() === pin
  );
  const categoryStandardForPinRate = pickRate(categoryStandardForPin, 'category-standard-pincode', false);
  if (categoryStandardForPinRate) return categoryStandardForPinRate;

  const categoryStandard = categoryRules.find(r =>
    isStandardIssueRule(r.issue_name) &&
    !String(r.pincode || '').trim()
  );
  const categoryStandardRate = pickRate(categoryStandard, 'category-standard', false);
  if (categoryStandardRate) return categoryStandardRate;

  if (issue) {
    const legacyStandardByIssue = categoryRules.find(r =>
      normalizedIssue(r.issue_name) === issue &&
      !String(r.pincode || '').trim()
    );
    const legacyStandardByIssueRate = pickRate(legacyStandardByIssue, 'issue-standard', true);
    if (legacyStandardByIssueRate) return legacyStandardByIssueRate;
  }

  return { rate: fallbackRate, source: 'base', isIssueSpecific: false };
}

function normalizeSpecKey(spec = '') {
  return String(spec).trim().toLowerCase().replace(/\s+/g, ' ');
}

const SM_CUSTOMER_REVEAL_STATUSES = new Set([
  'estimate_accepted',
  'awaiting_arrival_confirm',
  'arrival_disputed',
  'arrival_confirmed',
  'final_price_sent',
  'awaiting_completion',
  'upcoming',
  'ongoing',
  'completed',
]);

function smCanViewCustomerDetails(job) {
  if (job.type === 'Hostel Job' || job.type === 'PG Job') return true;
  return SM_CUSTOMER_REVEAL_STATUSES.has(job.status);
}

function smTravelPrice() {
  return 25;
}

function smEstimateTravel(est) {
  if (typeof NSStore !== 'undefined' && NSStore.estimateTravel) return NSStore.estimateTravel(est);
  return Number(est?.travel) || smTravelPrice();
}

function smEstimateMaterial(est) {
  if (typeof NSStore !== 'undefined' && NSStore.estimateMaterial) return NSStore.estimateMaterial(est);
  return Number(est?.material) || 0;
}

function smEstimateService(est) {
  if (typeof NSStore !== 'undefined' && NSStore.estimateService) return NSStore.estimateService(est);
  return Number(est?.service) || 0;
}

function smAgreedServiceCharge(job) {
  if (typeof NSStore !== 'undefined' && NSStore.resolveAgreedServiceCharge) {
    return NSStore.resolveAgreedServiceCharge(job);
  }
  return smEstimateService(job.estimate);
}

function smOrderTotalFromParts(travel, material, service) {
  return (Number(travel) || 0) + (Number(material) || 0) + (Number(service) || 0);
}

function jobCompletionPin(job) {
  const pin = String(job?.completion_pin || '').trim();
  return pin.length === 4 ? pin : null;
}

function promptJobCompletionPin(job) {
  const expected = jobCompletionPin(job);
  if (!expected) {
    showToast('Completion PIN not available. Ask customer to refresh their booking.', 'error');
    return null;
  }
  const input = prompt('Ask the customer for their 4-digit completion PIN:');
  if (!input) return null;
  if (String(input).trim() !== expected) {
    showToast('Incorrect PIN. Try again.', 'error');
    return null;
  }
  return expected;
}

async function refreshCommissionRateUI() {
  if (typeof NSStore === 'undefined' || typeof NSStore.getAdminSettings !== 'function') return;
  try {
    const settings = await NSStore.getAdminSettings();
    const commissions = settings.commissions || {};
    const mySpec = SM_USER?.spec || '';
    const specKey = normalizeSpecKey(mySpec);

    let myRate = commissions[mySpec];
    if (myRate === undefined) {
      const matchedKey = Object.keys(commissions).find(k => normalizeSpecKey(k) === specKey);
      if (matchedKey) myRate = commissions[matchedKey];
    }
    if (myRate === undefined) myRate = commissions.default;
    if (myRate === undefined) myRate = 3;

    const rateEl = document.getElementById('earn-my-comm-rate');
    if (rateEl) rateEl.textContent = myRate + '%';
    const rateSubEl = document.getElementById('earn-my-comm-rate-sub');
    if (rateSubEl) rateSubEl.textContent = 'NeonServe takes % of service charge only';

    const smCategory = normalizeText(SM_USER?.spec || SM?.spec || '');
    const smPins = getServicemanPincodes();
    const categoryRules = (ISSUE_COMMISSION_RULES || []).filter(r => normalizeText(r.category_name) === smCategory);
    const applicableRules = categoryRules.filter(r => {
      const pin = String(r.pincode || '').trim();
      if (!pin) return true;
      return smPins.includes(pin);
    });

    const issueWiseRules = applicableRules.filter(r => !isStandardIssueRule(r.issue_name));
    const standardRule = applicableRules.find(r => isStandardIssueRule(r.issue_name))
      || categoryRules.find(r => isStandardIssueRule(r.issue_name) && !String(r.pincode || '').trim());
    const standardRate = (standardRule && standardRule.commission_percent !== undefined && standardRule.commission_percent !== null)
      ? Number(standardRule.commission_percent)
      : Number(myRate);

    if (!issueWiseRules.length) {
      if (rateEl) rateEl.textContent = `${Number(standardRate).toFixed(2)}%`;
      if (rateSubEl) rateSubEl.textContent = 'NeonServe takes % of service charge only';
    } else {
      if (rateEl) rateEl.textContent = `${Number(standardRate).toFixed(2)}%`;
      if (rateSubEl) {
        const issueCount = issueWiseRules.length;
        const noun = issueCount === 1 ? 'issue' : 'issues';
        rateSubEl.textContent = `${issueCount} issue-wise rule${issueCount === 1 ? '' : 's'} active. For ${noun} without issue-wise %, NeonServe takes ${Number(standardRate).toFixed(2)}%.`;
      }
    }
  } catch (e) {
    console.warn('Failed to refresh commission rate UI', e);
  }
}

/* ── 3. JOBS DATA — live from NSStore ── */
const SM_USER = JSON.parse(localStorage.getItem('ns_sm_user') || 'null');
let JOBS = [];
let smMaterialsCatalog = {}; // initialized properly below after ns-store loads

async function initServicemanDashboard() {
  await refreshIssueCommissionRulesCache();
  // Show loading state on jobs grid immediately
  const grid = document.getElementById('jobs-grid');
  if (grid) grid.innerHTML = '<p style="color:var(--text-m);padding:20px;font-size:.875rem">⏳ Loading your jobs…</p>';

  if (SM_USER && SM_USER.id && typeof NSStore !== 'undefined') {
    console.log('[NeonServe] Loading jobs for SM:', SM_USER.id);
    try {
      const normalBookings = await NSStore.getBookingsForServiceman(SM_USER.id);
      
      // Fetch assigned hostel bookings
      let hostelBookings = [];
      if (typeof NSStore.getAllHostelBookings === 'function') {
         const allH = await NSStore.getAllHostelBookings();
         hostelBookings = allH.filter(b => b.assigned_sm_id === SM_USER.id).map(b => {
           const isPg = b.hostel_id && b.hostel_id.startsWith('PG-');
           return {
             id: b.id.toString(),
             service: b.service_type,
             icon: isPg ? '🏠' : '🏨',
             customerName: isPg ? (b.hostel_name || 'PG') : (b.hostel_name || 'Hostel'),
             customerPhone: isPg ? 'PG' : 'Hostel',
             address: b.hostel_pincode,
             date: new Date(b.created_at || Date.now()).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' }),
             time: b.preferred_time || 'Flexible',
             status: b.status,
             amount: 0,
             issue: b.description,
             type: isPg ? 'PG Job' : 'Hostel Job',
             assignedAt: b.created_at,
             completion_pin: b.completion_pin || null,
           };
         });
      }

      const storeBookings = [...normalBookings, ...hostelBookings];
      console.log('[NeonServe] Jobs from DB (Normal + Hostel):', storeBookings.length, storeBookings);
      storeBookings.forEach(o => {
        JOBS.push({
          id:       o.id,
          service:  o.service + (o.issue ? ' — ' + o.issue : ''),
          icon:     o.icon || '🏠',
          customer: o.customerName || 'Customer',
          phone:    o.customerPhone ? (o.customerPhone.startsWith('+') ? o.customerPhone : '+91 ' + o.customerPhone) : '+91 ——————',
          address:  (o.address || '') + (o.area ? ', ' + o.area : '') || 'Surat',
          date:     o.date,
          time:     o.time || '—',
          status:   o.status,
          amount:   o.amount || 0,
          note:     o.issue || 'No notes.',
          issue:    o.issue || '',
          pincode:  o.pincode || '',
          estimate: o.estimate,
          final_price: o.final_price || null,
          payment: o.payment || null,
          arrival_status: o.arrival_status || null,
          type:     o.type || 'Standard',
          base_commission_percent: o.base_commission_percent ?? null,
          bargainAmount:  o.bargainAmount,
          counterBargain: o.counterBargain,
          rejectionLog:   o.rejectionLog || [],
          cancelReason:   o.cancelReason || null,
          cancellation:   o.cancellation || null,
          cancellation_pin: o.cancellation_pin || null,
          assignedAt:     o.assignedAt || null,
          completedAt:    o.completedAt || o.completed_at || null,
          completion_pin: o.completion_pin || null,
          city_broadcast: o.city_broadcast || null,
        });
      });
      
      const smCodeEl = document.getElementById('sm-code-sidebar');
      if (smCodeEl && SM_USER.smcode) {
        smCodeEl.textContent = SM_USER.smcode;
      } else if (smCodeEl) {
        smCodeEl.textContent = 'NO CODE';
      }
    } catch(err) {
      console.error('[NeonServe] Failed to load jobs:', err);
    }
  } else {
    console.warn('[NeonServe] SM_USER not in session or NSStore unavailable. SM_USER:', SM_USER);
  }

  // Update badges
  const jobsBadge = document.getElementById('jobs-badge');
  if (jobsBadge) {
    const activeJobs = JOBS.filter(j => j.status !== 'completed' && j.status !== 'cancelled').length;
    jobsBadge.textContent = activeJobs;
    jobsBadge.style.display = activeJobs > 0 ? 'inline-flex' : 'none';
  }
  const msgBadge = document.getElementById('msg-badge');
  if (msgBadge) {
    const unread = typeof CONTACTS !== 'undefined' ? CONTACTS.reduce((sum, c) => sum + (c.unread || 0), 0) : 0;
    msgBadge.textContent = unread;
    msgBadge.style.display = unread > 0 ? 'inline-flex' : 'none';
  }

  // ✅ Render AFTER data is loaded — no race condition
  renderJobs();
  revealOverview();

  // Real-time listener for live job updates
  if (typeof NSStore !== 'undefined' && NSStore.supabase && !window.nsChannelSubscribed) {
    window.nsChannelSubscribed = true;
    NSStore.supabase
      .channel('serviceman-orders')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, payload => {
        const isNotifiedCB = payload.new?.status === 'city_broadcast' && Array.isArray(payload.new.city_broadcast?.notifiedSMs) && payload.new.city_broadcast.notifiedSMs.map(id => String(id).toLowerCase()).includes(String(SM_USER?.id).toLowerCase());
        if (payload.new && (payload.new.smId === SM_USER?.id || isNotifiedCB)) {
          showToast('Live Update Received ⚡', 'info');
          
          const o = payload.new;
          const mapped = {
            id:       o.id,
            service:  o.service + (o.issue ? ' — ' + o.issue : ''),
            icon:     o.icon || '🏠',
            customer: o.customerName || 'Customer',
            phone:    o.customerPhone ? (o.customerPhone.startsWith('+') ? o.customerPhone : '+91 ' + o.customerPhone) : '+91 ——————',
            address:  (o.address || '') + (o.area ? ', ' + o.area : '') || 'Surat',
            date:     o.date,
            time:     o.time || '—',
            status:   o.status,
            amount:   o.amount || 0,
            note:     o.issue || 'No notes.',
            issue:    o.issue || '',
            pincode:  o.pincode || '',
            estimate: o.estimate,
            final_price: o.final_price || null,
            bargainAmount:  o.bargainAmount,
            counterBargain: o.counterBargain,
            rejectionLog:   o.rejectionLog || [],
            cancelReason:   o.cancelReason || null,
            assignedAt:     o.assignedAt || null,
            completedAt:    o.completedAt || o.completed_at || null,
            payment:        o.payment || 'Pending',
            arrival_status: o.arrival_status || null,
            base_commission_percent: o.base_commission_percent ?? null,
            completion_pin: o.completion_pin || null,
            cancellation: o.cancellation || null,
            cancellation_pin: o.cancellation_pin || null,
            city_broadcast: o.city_broadcast || null,
          };

          const existingIdx = JOBS.findIndex(j => j.id === mapped.id);
          if (existingIdx > -1) {
             JOBS[existingIdx] = mapped;
          } else {
             JOBS.push(mapped);
          }
          
          renderJobs();
          renderTodayJobs();
          if (document.querySelector('[data-panel="earnings"]')?.classList.contains('active')) {
            renderTransactions();
          }
          
          // If modal is open for this booking, update it
          const jmIdEl = document.getElementById('jm-id');
          if (!document.getElementById('job-modal-backdrop').hidden && jmIdEl && jmIdEl.textContent === mapped.id) {
            openJobModal(mapped.id);
          }
          // Also update if modal title matches (fallback when jm-id is absent)
          const modalTitle = document.getElementById('modal-title');
          if (!document.getElementById('job-modal-backdrop').hidden && !jmIdEl && modalTitle && modalTitle.textContent.includes(mapped.id)) {
            openJobModal(mapped.id);
          }
        }
      })
      .subscribe();
  }

  // Real-time listener for admin commission updates
  if (typeof NSStore !== 'undefined' && NSStore.supabase && !window.nsCommissionChannelSubscribed) {
    window.nsCommissionChannelSubscribed = true;
    NSStore.supabase
      .channel('serviceman-commission-settings')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'settings' }, payload => {
        if (payload?.new?.id === 'commissions' || payload?.old?.id === 'commissions') {
          refreshCommissionRateUI();
          if (document.querySelector('[data-panel="earnings"]')?.classList.contains('active')) {
            renderTransactions();
          }
          showToast('Commission rate updated by admin', 'info');
        }
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'issue_commission_rules' }, async () => {
        await refreshIssueCommissionRulesCache();
        renderJobs();
        if (document.querySelector('[data-panel="earnings"]')?.classList.contains('active')) {
          renderTransactions();
        }
        showToast('Issue commission rules updated', 'info');
      })
      .subscribe();
  }
}


/* ── COMPLETION PIN MODAL ── */
function calcJobPin(id) {
  return String((parseInt(id) * 73 + 1234) % 10000).padStart(4, '0');
}

// PIN digit auto-advance
['pin-d1','pin-d2','pin-d3','pin-d4'].forEach((id, idx, arr) => {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener('input', () => {
    el.value = el.value.replace(/\D/g, '');
    if (el.value && idx < arr.length - 1) document.getElementById(arr[idx + 1]).focus();
  });
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Backspace' && !el.value && idx > 0) document.getElementById(arr[idx - 1]).focus();
  });
});

function showCompletionPinModal(jobId, onConfirmed, dbPin) {
  const modal   = document.getElementById('completion-pin-modal');
  const errMsg  = document.getElementById('pin-error-msg');
  const confirm = document.getElementById('pin-confirm-btn');
  const cancel  = document.getElementById('pin-cancel-btn');

  ['pin-d1','pin-d2','pin-d3','pin-d4'].forEach(id => {
    const el = document.getElementById(id);
    if (el) { el.value = ''; el.style.borderColor = 'rgba(0,245,255,0.25)'; }
  });
  document.getElementById('mcm-container').style.display = 'none';
  document.getElementById('mcm-overlay').style.display = 'none';

  if (errMsg) errMsg.style.display = 'none';
  confirm.disabled = false;
  confirm.textContent = 'Confirm Complete';
  modal.style.display = 'flex';
  document.getElementById('pin-d1').focus();

  // Require DB-stored random PIN only
  const expected = dbPin || window._pendingJobPin;
  window._pendingJobPin = null;
  if (!expected) {
    showToast('Completion PIN not available for this booking.', 'error');
    return;
  }

  const close = () => { modal.style.display = 'none'; };
  cancel.onclick = close;
  modal.onclick = (e) => { if (e.target === modal) close(); };

  confirm.onclick = () => {
    const entered = ['pin-d1','pin-d2','pin-d3','pin-d4'].map(i => document.getElementById(i).value).join('');
    if (entered !== expected) {
      if (errMsg) errMsg.style.display = 'block';
      ['pin-d1','pin-d2','pin-d3','pin-d4'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.borderColor = 'rgba(255,80,80,0.6)';
      });
      return;
    }
    close();
    onConfirmed();
  };
}


/* ── 4. SIDEBAR & PANEL NAVIGATION ── */

const panels  = document.querySelectorAll('.sm-panel');
const navItems = document.querySelectorAll('.sm-nav-item[data-panel]');
const topbarTitle = document.getElementById('sm-topbar-title');
const PANEL_TITLES = { overview:'Dashboard', jobs:'My Jobs', schedule:'Schedule', earnings:'Earnings', messages:'Messages', profile:'Profile Settings', 'pg-jobs':'PG Jobs', 'hostel-jobs':'Hostel Jobs' };

// On load: force-hide every panel that doesn't have the active class
panels.forEach(p => { if (!p.classList.contains('active')) p.style.display = 'none'; });

function switchPanel(name) {
  // Force-hide every panel with inline style (overrides any CSS)
  panels.forEach(p => {
    p.classList.remove('active');
    p.style.display = 'none';
  });
  navItems.forEach(n => n.classList.remove('active'));
  const target = document.getElementById('panel-' + name);
  const nav    = document.getElementById('snav-' + name);
  if (target) {
    target.classList.add('active');
    target.style.display = ''; // Let CSS (.sm-panel.active) take over
  }
  if (nav)    nav.classList.add('active');
  topbarTitle.textContent = PANEL_TITLES[name] || name;

  // Close sidebar + remove overlay + reset scroll lock
  document.getElementById('sm-sidebar').classList.remove('mobile-open');
  const overlay = document.getElementById('sm-sidebar-overlay');
  if (overlay) overlay.classList.remove('show');
  document.body.style.overflow = '';

  // Close mobile chat modal if open
  const mcModal = document.getElementById('mobile-chat-modal');
  if (mcModal && mcModal.classList.contains('open')) {
    mcModal.classList.remove('open');
    mcModal.setAttribute('aria-hidden', 'true');
  }

  if (name === 'earnings' && !window.__chartBuilt) buildChart();
  if (name === 'schedule') renderCalendar();
  if (name === 'pg-jobs' && typeof window.__showPgSection === 'function') window.__showPgSection();
  if (name === 'hostel-jobs' && typeof window.__showHostelSection === 'function') window.__showHostelSection();
}
navItems.forEach(btn => btn.addEventListener('click', () => switchPanel(btn.dataset.panel)));

/* ── MOBILE BOTTOM NAV — wire up ── */
(function() {
  const mobNavItems = document.querySelectorAll('.mob-nav-item[data-panel]');

  // Update bottom nav active state
  function syncMobNav(name) {
    mobNavItems.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.panel === name);
    });
  }

  // Tap on bottom nav → switch panel
  mobNavItems.forEach(btn => {
    btn.addEventListener('click', () => {
      const panel = btn.dataset.panel;
      switchPanel(panel);
      syncMobNav(panel);
    });
  });

  // Patch switchPanel to also update mobile nav
  const _orig = window.switchPanel || switchPanel;
  window.switchPanel = function(name) {
    _orig(name);
    syncMobNav(name);
  };

  // Mirror sidebar badges into mobile nav badges
  function mirrorBadge(sidebarId, mobId) {
    const src = document.getElementById(sidebarId);
    const mob = document.getElementById(mobId);
    if (!src || !mob) return;
    const obs = new MutationObserver(() => {
      mob.textContent = src.textContent;
      mob.style.display = src.style.display;
    });
    obs.observe(src, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ['style'] });
    // Initial sync
    mob.textContent = src.textContent;
    mob.style.display = src.style.display;
  }
  mirrorBadge('jobs-badge', 'mob-jobs-badge');
  mirrorBadge('msg-badge',  'mob-msg-badge');
})();

/* link-btn shortcuts */
document.querySelectorAll('.link-btn[data-panel], .btn[data-panel]').forEach(btn => {
  btn.addEventListener('click', () => switchPanel(btn.dataset.panel));
});

/* ── 5. SIDEBAR COLLAPSE ── */
const sidebar = document.getElementById('sm-sidebar');
document.getElementById('sm-collapse-btn').addEventListener('click', () => sidebar.classList.toggle('collapsed'));
document.getElementById('sm-menu-btn').addEventListener('click', () => {
  sidebar.classList.toggle('mobile-open');
  const overlay = document.getElementById('sm-sidebar-overlay');
  if (overlay) overlay.classList.toggle('show', sidebar.classList.contains('mobile-open'));
  if (sidebar.classList.contains('mobile-open')) {
    const nav = document.querySelector('.sm-nav');
    if (nav) nav.scrollTop = 0;
  }
});

/* ── 6. ONLINE / OFFLINE TOGGLE ── */
const onlineToggle = document.getElementById('sm-online-toggle');
let isOnline = true;
onlineToggle.addEventListener('click', async () => {
  isOnline = !isOnline;
  onlineToggle.classList.toggle('offline', !isOnline);
  document.getElementById('sm-online-label').textContent = isOnline ? 'Online' : 'Offline';
  onlineToggle.setAttribute('aria-checked', String(isOnline));
  const txt = document.getElementById('avail-status-txt');
  const chk = document.getElementById('avail-toggle');
  if (txt) txt.textContent = isOnline ? 'Currently accepting new jobs' : 'Not accepting new jobs';
  if (chk) chk.checked = isOnline;
  
  if (typeof NSStore !== 'undefined' && NSStore.supabase && typeof SM_USER !== 'undefined' && SM_USER && SM_USER.id) {
    try {
      await NSStore.supabase.from('servicemen').update({ is_online: isOnline }).eq('id', SM_USER.id);
    } catch (e) {
      console.error('Failed to update availability in Supabase', e);
    }
  }

  showToast(isOnline ? '✅ You are now Online — accepting jobs' : '⏸ You are now Offline', isOnline ? 'success' : 'warn');
});
document.getElementById('sm-notif-btn').addEventListener('click', () => {
  showToast('📥 You have 3 new notifications', 'info');
});

/* ── 7. OVERVIEW SKELETON → REVEAL ── */
async function revealOverview() {
  document.getElementById('skel-overview').style.display  = 'none';
  document.getElementById('overview-body').style.display  = '';

  // ── Live stats from JOBS array (already loaded from Supabase) ──
  const now = new Date();
  const thisMonth = now.getMonth();
  const thisYear  = now.getFullYear();

  const isThisMonth = j => {
    const d = getJobDate(j);
    return d && d.getMonth() === thisMonth && d.getFullYear() === thisYear;
  };

  // For completed jobs, prefer completedAt, then fall back to date field
  const isCompletedThisMonth = j => {
    if (j.status !== 'completed') return false;
    const completedDate = j.completedAt ? new Date(j.completedAt) : null;
    if (completedDate && !isNaN(completedDate.getTime())) {
      return completedDate.getMonth() === thisMonth && completedDate.getFullYear() === thisYear;
    }
    // Fallback: check the booking date string
    const d = getJobDate(j);
    return d && d.getMonth() === thisMonth && d.getFullYear() === thisYear;
  };

  const totalJobs     = JOBS.filter(isThisMonth).length;
  const completedJobs = JOBS.filter(isCompletedThisMonth).length;
  const activeJobs    = JOBS.filter(j => !['completed','cancelled'].includes(j.status)).length;
  const pendingAcc    = JOBS.filter(j => ['assigned', 'city_broadcast', 'pending'].includes(j.status)).length;
  const totalEarned   = JOBS.filter(j => j.status === 'completed').reduce((s, j) => s + (j.amount || 0), 0);
  const cancelledJobs = JOBS.filter(j => j.status === 'cancelled' && isThisMonth(j)).length;
  const todayEarnings = JOBS.filter(j => j.status === 'completed' && isSameDay(getJobDate(j), new Date()))
    .reduce((s, j) => s + (j.amount || 0), 0);

  // Monthly earnings = sum of completed jobs this month, minus NeonServe commission on service charge
  const monthlyGross = JOBS.filter(isCompletedThisMonth)
    .reduce((s, j) => s + (j.amount || 0), 0);
  const monthlyNet = JOBS.filter(isCompletedThisMonth)
    .reduce((s, j) => {
      const gross = j.amount || 0;
      const rate  = resolveJobCommissionRate(j); // % taken by NeonServe on service charge only
      const serviceCharge = j.estimate?.service || j.final_price || gross;
      const commission = Math.round((serviceCharge * rate) / 100);
      return s + gross - commission;
    }, 0);

  setEl('ov-total-jobs',     String(JOBS.length));
  setEl('ov-completed-jobs', String(JOBS.filter(j => j.status === 'completed').length));
  setEl('stat-completed',    String(JOBS.filter(j => j.status === 'completed').length));
  setEl('ov-active-jobs',    String(activeJobs));
  setEl('ov-pending-count',  String(pendingAcc));
  setEl('ov-earnings',       '₹' + totalEarned.toLocaleString('en-IN'));
  setEl('ms-jobs',           String(totalJobs));
  setEl('ms-done',           String(completedJobs));
  setEl('ms-cancelled',      String(cancelledJobs));
  setEl('ms-month-earnings', '₹' + monthlyNet.toLocaleString('en-IN'));
  setEl('stat-today', String(todayEarnings));
  setEl('stat-today-trend', todayEarnings > 0 ? `+₹${todayEarnings.toLocaleString('en-IN')} today` : 'No completed earning today');

  // Dynamic color formatting for Today's Earnings
  const todayEarnValEl = document.querySelector('.stat-val--earnings');
  const todayEarnIconEl = document.querySelector('.stat-icon-earnings');
  const todayEarnTrendEl = document.getElementById('stat-today-trend');

  if (todayEarnings === 0) {
    if (todayEarnValEl) { todayEarnValEl.style.color = '#BA7517'; todayEarnValEl.style.webkitTextFillColor = '#BA7517'; }
    if (todayEarnIconEl) { todayEarnIconEl.style.background = 'rgba(186, 117, 23, 0.12)'; todayEarnIconEl.style.color = '#BA7517'; }
    if (todayEarnTrendEl) { todayEarnTrendEl.className = 'stat-trend amber'; todayEarnTrendEl.style.color = '#BA7517'; todayEarnTrendEl.style.background = 'rgba(186, 117, 23, 0.12)'; }
  } else {
    if (todayEarnValEl) { todayEarnValEl.style.color = '#639922'; todayEarnValEl.style.webkitTextFillColor = '#639922'; }
    if (todayEarnIconEl) { todayEarnIconEl.style.background = 'rgba(99, 153, 34, 0.12)'; todayEarnIconEl.style.color = '#639922'; }
    if (todayEarnTrendEl) { todayEarnTrendEl.className = 'stat-trend up'; todayEarnTrendEl.style.color = '#639922'; todayEarnTrendEl.style.background = 'rgba(99, 153, 34, 0.12)'; }
  }

  // Safety score from customer reviews (out of 8)
  try {
    const smId = (typeof SM_USER !== 'undefined' && SM_USER?.id) || SM?.id;
    if (typeof NSStore !== 'undefined' && typeof NSStore.getServicemanReviewSummary === 'function' && smId) {
      const reviewSummary = await NSStore.getServicemanReviewSummary(smId);
      const avg = Number(reviewSummary.averageScore || 0);
      setEl('stat-rating', reviewSummary.totalReviews ? avg.toFixed(2) : '--');
      setEl('ov-rating', reviewSummary.totalReviews ? `${avg.toFixed(2)}/8` : 'No review score');
      const ratingTrendEl = document.getElementById('stat-rating-trend');
      const safetyValEl = document.querySelector('.stat-val--safety');
      const safetyIconEl = document.querySelector('.stat-icon-safety');

      if (!reviewSummary.totalReviews) {
        if (ratingTrendEl) { ratingTrendEl.textContent = 'Needs review data'; ratingTrendEl.className = 'stat-trend amber'; ratingTrendEl.style.color = '#BA7517'; ratingTrendEl.style.background = 'rgba(186, 117, 23, 0.12)'; }
        if (safetyValEl) { safetyValEl.style.color = '#BA7517'; safetyValEl.style.webkitTextFillColor = '#BA7517'; }
        if (safetyIconEl) { safetyIconEl.style.background = 'rgba(186, 117, 23, 0.12)'; safetyIconEl.style.color = '#BA7517'; }
      } else if (reviewSummary.isSafe) {
        if (ratingTrendEl) { ratingTrendEl.textContent = `Safe (>=5). ${reviewSummary.totalReviews} reviews`; ratingTrendEl.className = 'stat-trend up'; ratingTrendEl.style.color = '#639922'; ratingTrendEl.style.background = 'rgba(99, 153, 34, 0.12)'; }
        if (safetyValEl) { safetyValEl.style.color = '#639922'; safetyValEl.style.webkitTextFillColor = '#639922'; }
        if (safetyIconEl) { safetyIconEl.style.background = 'rgba(99, 153, 34, 0.12)'; safetyIconEl.style.color = '#639922'; }
      } else {
        if (ratingTrendEl) { ratingTrendEl.textContent = `Risk (<5). ${reviewSummary.lowScoreCount} low-score reviews`; ratingTrendEl.className = 'stat-trend amber'; ratingTrendEl.style.color = '#BA7517'; ratingTrendEl.style.background = 'rgba(186, 117, 23, 0.12)'; }
        if (safetyValEl) { safetyValEl.style.color = '#BA7517'; safetyValEl.style.webkitTextFillColor = '#BA7517'; }
        if (safetyIconEl) { safetyIconEl.style.background = 'rgba(186, 117, 23, 0.12)'; safetyIconEl.style.color = '#BA7517'; }
      }
    } else {
      setEl('stat-rating', '--');
    }
  } catch (e) {
    setEl('stat-rating', '--');
  }

  renderTodayJobs();
  if (typeof renderTransactions === 'function') renderTransactions();
}
// revealOverview() is now called from initServicemanDashboard() after DB data loads

/* ── MONTHLY REPORT PDF GENERATOR ── */
function generateMonthlyReportPDF() {
  const now        = new Date();
  const thisMonth  = now.getMonth();
  const thisYear   = now.getFullYear();
  const monthName  = now.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });

  // For completed jobs use completedAt first, then fall back to date field
  const isCompletedThisMonthPDF = j => {
    if (j.status !== 'completed') return false;
    const completedDate = j.completedAt ? new Date(j.completedAt) : null;
    if (completedDate && !isNaN(completedDate.getTime())) {
      return completedDate.getMonth() === thisMonth && completedDate.getFullYear() === thisYear;
    }
    const d = getJobDate(j);
    return d && d.getMonth() === thisMonth && d.getFullYear() === thisYear;
  };

  const isThisMonthPDF = j => {
    const d = getJobDate(j);
    return d && d.getMonth() === thisMonth && d.getFullYear() === thisYear;
  };

  const allMonthJobs = JOBS.filter(j => isThisMonthPDF(j) || isCompletedThisMonthPDF(j));
  const completed    = JOBS.filter(isCompletedThisMonthPDF);
  const cancelled    = JOBS.filter(j => j.status === 'cancelled' && isThisMonthPDF(j));
  const smName       = SM_USER?.name || SM?.name || 'Serviceman';
  const smId         = SM_USER?.id   || SM?.id   || '—';
  const smSpec       = SM_USER?.spec || SM?.spec  || '—';

  let grossTotal = 0, commTotal = 0, netTotal = 0;

  const rows = completed.map((j, i) => {
    const gross      = j.amount || 0;
    const rate       = resolveJobCommissionRate(j);
    const svcCharge  = j.estimate?.service != null ? Number(j.estimate.service)
                     : (j.final_price?.service != null ? Number(j.final_price.service) : gross);
    const commission = Math.round((svcCharge * rate) / 100);
    const net        = gross - commission;
    grossTotal += gross;
    commTotal  += commission;
    netTotal   += net;

    // Booking date (assigned/created)
    const bookingRaw = j.assignedAt || j.date;
    const bookingDate = bookingRaw
      ? (() => { const d = new Date(bookingRaw); return isNaN(d.getTime()) ? (j.date || '—') : d.toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' }); })()
      : '—';

    // Completion date
    const completionDate = j.completedAt
      ? (() => { const d = new Date(j.completedAt); return isNaN(d.getTime()) ? '—' : d.toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' }); })()
      : '—';

    // Issue / note
    const issueText = j.issue || j.note || '—';

    return `
      <tr style="border-bottom:1px solid #e5e7eb;">
        <td style="padding:8px 10px;font-size:12px;color:#6b7280;">${i + 1}</td>
        <td style="padding:8px 10px;font-size:12px;font-family:monospace;color:#1d4ed8;">${j.id}</td>
        <td style="padding:8px 10px;font-size:12px;">${(j.service || '—').split(' — ')[0]}</td>
        <td style="padding:8px 10px;font-size:12px;color:#6b7280;max-width:120px;">${issueText}</td>
        <td style="padding:8px 10px;font-size:12px;">${bookingDate}</td>
        <td style="padding:8px 10px;font-size:12px;color:#16a34a;">${completionDate}</td>
        <td style="padding:8px 10px;font-size:12px;text-align:right;">&#8377;${gross.toLocaleString('en-IN')}</td>
        <td style="padding:8px 10px;font-size:12px;text-align:right;color:#dc2626;">&#8377;${commission.toLocaleString('en-IN')}<br><span style="font-size:10px;color:#9ca3af;">${rate}% on svc</span></td>
        <td style="padding:8px 10px;font-size:12px;text-align:right;font-weight:700;color:#16a34a;">&#8377;${net.toLocaleString('en-IN')}</td>
      </tr>`;
  }).join('');

  const cancelledRows = cancelled.map(j => {
    const d = getJobDate(j);
    const dateStr = d ? d.toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' }) : '—';
    const issueText = j.issue || j.note || '—';
    return `
      <tr style="border-bottom:1px solid #fee2e2;background:#fff5f5;">
        <td style="padding:8px 10px;font-size:12px;font-family:monospace;color:#6b7280;" colspan="2">${j.id}</td>
        <td style="padding:8px 10px;font-size:12px;" colspan="2">${(j.service || '—').split(' — ')[0]} — <span style="color:#6b7280">${issueText}</span></td>
        <td style="padding:8px 10px;font-size:12px;">${dateStr}</td>
        <td style="padding:8px 10px;font-size:12px;color:#dc2626;font-weight:600;" colspan="4">Cancelled</td>
      </tr>`;
  }).join('');

  const totalMonthJobs = new Set([...completed, ...cancelled].map(j => j.id)).size;

  const html = `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8"/>
    <title>NeonServe Monthly Report — ${monthName}</title>
    <style>
      * { box-sizing: border-box; }
      body { font-family: Arial, sans-serif; color: #111; margin: 0; padding: 28px 32px; }
      .header { display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:20px; padding-bottom:16px; border-bottom:2px solid #f97316; }
      .brand  { font-size:24px; font-weight:800; color:#f97316; letter-spacing:-0.5px; }
      .title  { font-size:17px; font-weight:700; margin:4px 0 2px; }
      .sub    { font-size:12px; color:#555; }
      table   { width:100%; border-collapse:collapse; margin-bottom:24px; font-size:12px; }
      th      { background:#f3f4f6; padding:9px 10px; font-size:12px; text-align:left; border-bottom:2px solid #e5e7eb; color:#374151; }
      th.r    { text-align:right; }
      td      { vertical-align:top; }
      .summary-box { background:#f9fafb; border:1px solid #e5e7eb; border-radius:8px; padding:14px 20px; margin-bottom:20px; display:grid; grid-template-columns:1fr 1fr; gap:0; }
      .summary-row { display:flex; justify-content:space-between; padding:6px 12px 6px 0; font-size:13px; border-bottom:1px solid #e5e7eb; }
      .summary-row:nth-child(even) { padding-left:20px; border-left:1px solid #e5e7eb; }
      .summary-row:last-child, .summary-row:nth-last-child(2) { border-bottom:none; }
      .net-box { background:#EAF3DE; border:2px solid #639922; border-radius:8px; padding:14px 20px; margin-bottom:20px; display:flex; justify-content:space-between; align-items:center; }
      .net-label { font-size:15px; font-weight:700; color:#3A6010; }
      .net-amount { font-size:22px; font-weight:800; color:#639922; }
      .section-title { font-size:14px; font-weight:700; margin:20px 0 8px; color:#111; border-left:4px solid #D85A30; padding-left:10px; }
      .section-title.red { border-color:#A32D2D; }
      .total-row td { background:#EAF3DE; font-weight:700; border-top:2px solid #639922; }
      .footer { font-size:10px; color:#9ca3af; margin-top:32px; text-align:center; border-top:1px solid #e5e7eb; padding-top:14px; line-height:1.6; }
      @media print { body { padding:20px; } }
    </style>
  </head>
  <body>
    <div class="header">
      <div>
        <div class="brand">NeonServe</div>
        <div class="title">Monthly Earnings Report</div>
        <div class="sub">${monthName} &nbsp;|&nbsp; Generated on: ${now.toLocaleDateString('en-IN', { day:'2-digit', month:'long', year:'numeric' })}</div>
      </div>
      <div style="text-align:right;">
        <div style="font-weight:700;font-size:14px;">${smName}</div>
        <div class="sub" style="margin-top:3px;">Serviceman ID: ${smId}</div>
        <div class="sub">Specialization: ${smSpec}</div>
      </div>
    </div>

    <div class="summary-box">
      <div class="summary-row"><span>Total Jobs This Month</span><strong>${totalMonthJobs}</strong></div>
      <div class="summary-row"><span>Completed Jobs</span><strong style="color:#639922">${completed.length}</strong></div>
      <div class="summary-row"><span>Cancelled Jobs</span><strong style="color:#A32D2D">${cancelled.length}</strong></div>
      <div class="summary-row"><span>Gross Booking Amount</span><strong>&#8377;${grossTotal.toLocaleString('en-IN')}</strong></div>
      <div class="summary-row"><span>NeonServe Commission</span><strong style="color:#A32D2D">&#8377;${commTotal.toLocaleString('en-IN')}</strong></div>
      <div class="summary-row"><span>Commission Rate</span><strong>${SM_USER?.spec || smSpec}</strong></div>
    </div>

    <div class="net-box">
      <div class="net-label">Total Net Earnings (After Commission)</div>
      <div class="net-amount">&#8377;${netTotal.toLocaleString('en-IN')}</div>
    </div>

    ${completed.length ? `
    <div class="section-title">Completed Jobs — ${completed.length} booking${completed.length !== 1 ? 's' : ''}</div>
    <table>
      <thead>
        <tr>
          <th style="width:28px">#</th>
          <th>Booking ID</th>
          <th>Service</th>
          <th>Issue / Note</th>
          <th>Booking Date</th>
          <th>Completion Date</th>
          <th class="r">Booking Amt</th>
          <th class="r">NeonServe Takes</th>
          <th class="r">Net Earning</th>
        </tr>
      </thead>
      <tbody>
        ${rows}
        <tr class="total-row">
          <td colspan="6" style="padding:9px 10px;font-size:13px;font-weight:700;">TOTAL</td>
          <td style="padding:9px 10px;font-size:13px;text-align:right;font-weight:700;">&#8377;${grossTotal.toLocaleString('en-IN')}</td>
          <td style="padding:9px 10px;font-size:13px;text-align:right;font-weight:700;color:#dc2626;">&#8377;${commTotal.toLocaleString('en-IN')}</td>
          <td style="padding:9px 10px;font-size:13px;text-align:right;font-weight:800;color:#16a34a;">&#8377;${netTotal.toLocaleString('en-IN')}</td>
        </tr>
      </tbody>
    </table>` : '<p style="color:#888;font-size:13px;padding:12px 0;">No completed jobs this month.</p>'}

    ${cancelled.length ? `
    <div class="section-title red">Cancelled Jobs — ${cancelled.length}</div>
    <table>
      <thead>
        <tr>
          <th colspan="2">Booking ID</th>
          <th colspan="2">Service / Issue</th>
          <th>Date</th>
          <th colspan="4">Status</th>
        </tr>
      </thead>
      <tbody>${cancelledRows}</tbody>
    </table>` : ''}

    <div style="background:#FAEEDA;border:1px solid rgba(186,117,23,.35);border-radius:8px;padding:14px 18px;margin-top:8px;margin-bottom:4px;">
      <div style="font-size:13px;font-weight:700;color:#BA7517;margin-bottom:6px;">Earnings Summary</div>
      <div style="display:flex;gap:32px;flex-wrap:wrap;font-size:12px;color:#5F5E5A;">
        <span>Gross Booking Amount: <strong>&#8377;${grossTotal.toLocaleString('en-IN')}</strong></span>
        <span>NeonServe Commission: <strong style="color:#A32D2D;">- &#8377;${commTotal.toLocaleString('en-IN')}</strong></span>
        <span>Your Total Earnings: <strong style="color:#639922;font-size:14px;">&#8377;${netTotal.toLocaleString('en-IN')}</strong></span>
      </div>
    </div>

    <div class="footer">
      This report is auto-generated by NeonServe &nbsp;|&nbsp; Commission is deducted on service charge only (travel &amp; material are excluded).<br>
      For billing disputes or queries, contact <strong>support@neon-serve.vercel.app</strong>
    </div>
  </body>
  </html>`;

  // Open in new tab and trigger print (browser save-as-PDF)
  const win = window.open('', '_blank');
  if (!win) {
    showToast('Allow popups to generate PDF report', 'warn');
    return;
  }
  win.document.write(html);
  win.document.close();
  win.onload = () => win.print();
}

function renderTodayJobs() {
  // Match today's date flexibly
  const now = new Date();
  const todayStr = now.toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' });
  const todayUS = now.toLocaleDateString('en-US', { month:'short', day:'numeric', year:'numeric' });
  const curShortMonth = now.toLocaleString('en-US', { month: 'short' }).toLowerCase();
  const today = JOBS.filter(j => {
    if (j.status === 'completed' || j.status === 'cancelled') return false;
    if (SM_HAS_DUES && j.type?.toLowerCase().includes('priority') && (j.status === 'pending' || j.status === 'assigned')) return false;
    if (!j.date) return false;
    const d = j.date.toLowerCase().replace(/,/g,'').trim();
    return d.includes(todayStr.toLowerCase().replace(/,/g,'').trim()) ||
           d.includes(todayUS.toLowerCase().replace(/,/g,'').trim()) ||
           d.includes(now.toDateString().toLowerCase()) ||
           (d.includes(String(now.getDate())) && d.includes(curShortMonth));
  });
  const el = document.getElementById('today-jobs-list');
  if (!el) return;
  if (!today.length) {
    el.innerHTML = `<p style="color:var(--text-m);font-size:.875rem">No jobs scheduled for today 🎉</p>`;
    return;
  }
  el.innerHTML = today.map(j => `
    <div class="tj-item" onclick="openJobModal('${j.id}')">
      <div class="tj-icon" style="background:transparent;border:none;padding:0;display:flex;align-items:center;justify-content:center;">${smIconHTML(j.service.split(" — ")[0] || "", "32px") || j.icon}</div>
      <div class="tj-body">
        <div class="tj-title">${j.service} <span style="font-size:0.7rem;background:rgba(255,255,255,0.05);padding:1px 5px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);margin-left:6px;vertical-align:middle;font-weight:normal;color:var(--text-s)">${j.type || 'Standard'}</span></div>
        <div class="tj-meta">👤 ${j.customer} · 🕐 ${j.time}</div>
      </div>
      <span class="tj-status ${statusClass(j.status)}">${cap(j.status)}</span>
    </div>
  `).join('');
}

/* ── 8. MY JOBS ── */
let jobFilter = 'all';

function renderJobs() {
  const grid = document.getElementById('jobs-grid');
  let filtered = jobFilter === 'all' ? JOBS : JOBS.filter(j => {
    if (jobFilter === 'pending') {
      return j.status === 'pending' || j.status === 'city_broadcast';
    }
    return j.status === jobFilter;
  });
  
  // Exclude B2B jobs from the main My Jobs tab
  filtered = filtered.filter(j => j.type !== 'Hostel Job' && j.type !== 'PG Job');
  
  if (SM_HAS_DUES) {
    filtered = filtered.filter(j => !(j.type?.toLowerCase().includes('priority') && (j.status === 'pending' || j.status === 'assigned')));
  }
  
  if (!filtered.length) {
    grid.innerHTML = '<p style="color:var(--text-m);font-size:.875rem;padding:20px">No jobs in this category.</p>';
    return;
  }
  grid.innerHTML = filtered.map(j => jobCardHTML(j)).join('');
  attachJobActions();
}

function jobHasFinalPriceDecided(job) {
  const total = Number(job.final_price?.total);
  return Number.isFinite(total) && total > 0;
}

function jobCommissionBaseAmount(job) {
  if (jobHasFinalPriceDecided(job)) {
    const svc = Number(job.final_price?.service);
    if (Number.isFinite(svc) && svc >= 0) return svc;
  }
  return smAgreedServiceCharge(job);
}

function jobNeonServeTakeAmount(job) {
  const rate = resolveJobCommissionRate(job);
  const serviceCharge = jobCommissionBaseAmount(job);
  if (!serviceCharge) return 0;
  return Math.round((serviceCharge * (rate / 100)) * 100) / 100;
}

function formatCommissionRatePercent(rate) {
  const n = Number(rate);
  if (!Number.isFinite(n)) return '0';
  return Number.isInteger(n) ? String(n) : n.toFixed(2);
}

function jobCommissionBadgeText(job) {
  const rate = resolveJobCommissionRate(job);
  if (jobHasFinalPriceDecided(job)) {
    const neonCut = jobNeonServeTakeAmount(job);
    return `As per commission for this issue — NeonServe takes ₹${neonCut.toFixed(2)}`;
  }
  return `As per commission for this issue — NeonServe takes ${formatCommissionRatePercent(rate)}% of service charge`;
}

function jobCardHTML(j) {
  const actions = jobActions(j);
  const isStandard = j.type !== 'Hostel Job' && j.type !== 'PG Job';
  const freeJobs = SM_USER.free_commission_jobs || 0;
  
  let freeCommBadge = '';
  if (isStandard && freeJobs > 0) {
    freeCommBadge = `<div style="margin-top:10px;font-size:11px;color:var(--cyan);background:rgba(0,245,255,0.1);border:1px solid rgba(0,245,255,0.2);padding:4px 8px;border-radius:6px;display:inline-block;font-weight:600;">
      ✨ 0% Commission Applied (${freeJobs} free jobs left)
    </div>`;
  }
  const commissionBadge = isStandard
    ? `<div style="margin-top:8px;font-size:11px;color:var(--amber);background:rgba(255,179,71,0.1);border:1px solid rgba(255,179,71,0.25);padding:4px 8px;border-radius:6px;display:inline-block;font-weight:600;">
      ${jobCommissionBadgeText(j)}
    </div>`
    : '';

  const arrivalAlert = j.status === 'arrival_disputed'
    ? `<div style="margin-top:8px;font-size:11px;color:#ff9999;background:rgba(255,77,77,0.12);border:1px solid rgba(255,77,77,0.35);padding:6px 10px;border-radius:6px;line-height:1.4;">
        Customer declined that you arrived at the problem site. Are you at the problem site?
      </div>`
    : '';

  const didMiss = j.status === 'city_broadcast' && 
                  Array.isArray(j.rejectionLog) && 
                  j.rejectionLog.some(r => r.smId === SM_USER.id);
  const missedTimerAlert = didMiss 
    ? `<div style="margin-top:8px;font-size:11px;color:var(--amber);background:rgba(255,179,71,0.12);border:1px solid rgba(255,179,71,0.35);padding:6px 10px;border-radius:6px;line-height:1.4;">
        You got that service but you didnt accepted this service within time limit.
      </div>`
    : '';

  return `
  <div class="job-card" id="jcard-${j.id}">
    <div class="job-card-head">
      <div class="job-service">
        <div class="job-icon" style="background:transparent;border:none;padding:0;display:flex;align-items:center;justify-content:center;">${smIconHTML(j.service.split(" — ")[0] || "", "32px") || j.icon}</div>
        <div style="display: flex; flex-direction: column; gap: 4px;">
          <div class="job-service-name" style="line-height: 1.3;">${j.service} <br><span style="display:inline-block;margin-top:4px;font-size:0.75rem;padding:2px 8px;border-radius:10px;border:1px solid;vertical-align:middle;font-weight:600;${
  (j.type || '').includes('Preferred') || (j.type || '').includes('⭐')
    ? 'background:rgba(255,179,71,.15);border-color:rgba(255,179,71,.45);color:#d97706;'
    : (j.type || '').includes('Instant') || (j.type || '').includes('⚡')
    ? 'background:rgba(22,163,74,.12);border-color:rgba(22,163,74,.4);color:#16a34a;'
    : 'background:rgba(255,255,255,0.05);border-color:rgba(255,255,255,0.1);color:var(--text-s);font-weight:normal;'
}">${j.type || '✅ Standard'}</span></div>
          <div class="job-id">${j.id}</div>
        </div>
      </div>
      <span class="badge-pill ${statusBadge(j.status)}">${statusLabel(j.status)}</span>
    </div>
    ${freeCommBadge}
    ${commissionBadge}
    ${arrivalAlert}
    ${missedTimerAlert}
    ${(j.guarantee_required === true && j.guarantee_status !== 'ACTIVATED') ? `<div style="margin-top:8px;font-size:11px;color:#10b981;background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.25);padding:4px 8px;border-radius:6px;display:inline-block;font-weight:600;">🛡️ Guarantee Applicable</div>` : ''}
    <div class="job-card-actions">${actions}</div>
  </div>`;
}

function jobActions(j) {
  // --- Special flow for Hostel Jobs (No estimate, no bargaining) ---
  if (j.type === 'Hostel Job') {
    if (j.status === 'assigned' || j.status === 'pending') {
      return `
        <div style="font-weight:600;color:var(--cyan);margin-bottom:8px;font-size:0.8rem;text-align:center">🏨 Assigned Hostel Job</div>
        <button class="btn btn-accept" data-action="accept-hostel" data-id="${j.id}">✓ Accept</button><button class="btn btn-reject" data-action="reject-hostel" data-id="${j.id}">✗ Reject</button><button class="btn btn-ghost" data-action="detail" data-id="${j.id}">Details</button>
      `;
    }
    if (j.status === 'upcoming') {
      return `<button class="btn btn-primary" data-action="start-hostel" data-id="${j.id}">▶ Start Job</button><button class="btn btn-ghost" data-action="detail" data-id="${j.id}">Details</button>`;
    }
    if (j.status === 'ongoing') {
      return `<button class="btn btn-complete" data-action="complete-hostel" data-id="${j.id}">✔ Mark Complete</button><button class="btn btn-ghost" data-action="detail" data-id="${j.id}">📋 View Summary</button>`;
    }
    if (j.status === 'completed') {
      return `<button class="btn btn-ghost" data-action="detail" data-id="${j.id}">📋 View Summary</button>`;
    }
    return '';
  }

  if (j.status === 'city_broadcast') {
    const cb = j.city_broadcast || {};
    const estimates = Array.isArray(cb.estimates) ? cb.estimates : [];
    const alreadyBid = estimates.some(e => String(e.smId).toLowerCase() === String(SM_USER.id).toLowerCase());
    if (alreadyBid) {
      return `<button class="btn btn-ghost" onclick="openJobModal('${j.id}')" style="width:100%">Estimate Sent (Awaiting Customer)</button>`;
    } else {
      return `<button class="btn btn-primary" onclick="openJobModal('${j.id}')" style="width:100%">📡 Submit Estimate</button>`;
    }
  }

  // --- Normal flow for regular customers ---
  if (j.status === 'pending' || j.status === 'assigned') {
    const isInstant = j.type?.includes('Instant') || j.type === 'Instant Service (+₹10)';
    const isPreferred = j.type?.includes('Preferred') || j.type?.includes('⭐');
    const timerWindow = isPreferred ? 30 : 10;
    const timerHtml = !isInstant
      ? `<div style="font-weight:600;color:var(--amber);margin-bottom:8px;font-size:0.8rem;text-align:center" class="sm-timer" data-id="${j.id}" data-assigned-at="${j.assignedAt}" data-window="${timerWindow}">⏳ ${timerWindow}:00</div>`
      : `<div style="font-weight:600;color:var(--cyan);margin-bottom:8px;font-size:0.8rem;text-align:center">⚡ Instant — Accept Now!</div>`;
    return `
      ${timerHtml}
      <button class="btn btn-accept" data-action="accept" data-id="${j.id}">✓ Accept</button><button class="btn btn-reject" data-action="reject" data-id="${j.id}">✗ Reject</button><button class="btn btn-ghost" onclick="openJobModal('${j.id}')">Details</button>
    `;
  }
  if (j.status === 'accepted_by_sm') {
    return `<button class="btn btn-primary" onclick="openJobModal('${j.id}')">Provide Estimate</button>`;
  }
  if (j.status === 'estimated' || j.status === 'counter_bargaining') {
    return `<button class="btn btn-ghost" onclick="openJobModal('${j.id}')">Waiting for Customer</button>`;
  }
  if (j.status === 'bargaining') {
    return `<button class="btn btn-accept" onclick="openJobModal('${j.id}')">Review Offer</button>`;
  }
  if (j.status === 'estimate_accepted') {
    return `<button class="btn btn-primary" onclick="openJobModal('${j.id}')">📍 Arrived at Home</button>`;
  }
  if (j.status === 'awaiting_arrival_confirm') {
    return `<button class="btn btn-ghost" onclick="openJobModal('${j.id}')" disabled style="opacity:0.7">⏳ Waiting for customer…</button>`;
  }
  if (j.status === 'arrival_disputed') {
    return `<button class="btn btn-primary" onclick="openJobModal('${j.id}')">📍 I'm at the Site</button>`;
  }
  if (j.status === 'arrival_confirmed') {
    return `<button class="btn btn-primary" onclick="openJobModal('${j.id}')">💰 Submit Final Price</button>`;
  }
  if (j.status === 'final_price_sent') {
    if (j.guarantee_required === true && j.guarantee_status !== 'ACTIVATED') {
      return `
        <div style="display:flex;flex-direction:column;gap:8px;">
          <div style="padding:10px;background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.3);border-radius:8px;font-size:0.8rem;color:#10b981;text-align:center;font-weight:600;">
            🛡️ Scan QR sticker before payment
          </div>
          <button class="btn" style="background:linear-gradient(135deg,#10b981,#059669);color:#fff;font-weight:700;" onclick="openGuaranteeScanner(${JSON.stringify(j).replace(/"/g,'&quot;')})" data-guarantee-job-id="${j.id}">📷 Scan Guarantee QR Code</button>
          <button class="btn btn-ghost" onclick="openJobModal('${j.id}')" disabled style="opacity:0.5;font-size:0.8rem;">⏳ Awaiting payment</button>
        </div>`;
    }
    return `<button class="btn btn-ghost" onclick="openJobModal('${j.id}')" disabled style="opacity:0.7">⏳ Awaiting payment</button>`;
  }
  if (j.status === 'awaiting_cancellation_payment') {
    return `<button class="btn btn-reject" onclick="openJobModal('${j.id}')">🚫 Confirm Cancel PIN</button>`;
  }
  if (j.status === 'awaiting_completion') {
    return `<button class="btn btn-complete" data-action="complete" data-id="${j.id}">✔ Complete (Enter PIN)</button><button class="btn btn-ghost" onclick="openJobModal('${j.id}')">Details</button>`;
  }
  if (j.status === 'upcoming') {
    return `<button class="btn btn-primary" data-action="start" data-id="${j.id}">▶ Start Job</button><button class="btn btn-ghost" onclick="openJobModal('${j.id}')">Details</button>`;
  }
  if (j.status === 'ongoing') {
    return `<button class="btn btn-complete" data-action="complete" data-id="${j.id}">✔ Mark Complete</button><button class="btn btn-ghost" onclick="openJobModal('${j.id}')">Details</button>`;
  }
  if (j.status === 'completed') {
    return `<button class="btn btn-ghost" onclick="openJobModal('${j.id}')">📋 View Summary</button>`;
  }
  return '';
}

let actionsAttached = false;
function attachJobActions() {
  if (actionsAttached) return;
  actionsAttached = true;
  document.addEventListener('click', async e => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    console.log('[NeonServe Click Debug] Clicked data-action element:', btn);
    e.stopPropagation();
      const id = btn.dataset.id;
      const action = btn.dataset.action;
      const job = JOBS.find(j => j.id === id);
      console.log('[NeonServe Click Debug] Action:', action, 'ID:', id, 'Found job:', job);
      if (!job) {
        console.warn('[NeonServe Click Debug] Job not found in JOBS list for ID:', id);
        return;
      }
      if (action === 'accept') {
        if (typeof NSStore !== 'undefined' && NSStore.acceptJob) await NSStore.acceptJob(id);
        job.status = 'accepted_by_sm';
        showToast(`✅ Job ${id} accepted! Please provide estimate.`, 'success');
        renderJobs(); renderTodayJobs();
      } else if (action === 'accept-hostel') {
        // Hostel job flow: Skip estimate, go straight to upcoming
        if (typeof NSStore !== 'undefined' && NSStore.updateHostelBookingStatus) await NSStore.updateHostelBookingStatus(id, 'upcoming');
        job.status = 'upcoming';
        showToast(`✅ Hostel Job accepted! Added to your schedule.`, 'success');
        renderJobs(); renderTodayJobs();
      } else if (action === 'reject-hostel') {
        if (typeof NSStore !== 'undefined' && NSStore.rejectHostelBooking) await NSStore.rejectHostelBooking(id);
        JOBS.splice(JOBS.indexOf(job), 1);
        showToast('❌ Hostel Job rejected.', 'error');
        renderJobs(); renderTodayJobs();
      } else if (action === 'start-hostel') {
        if (typeof NSStore !== 'undefined' && NSStore.updateHostelBookingStatus) await NSStore.updateHostelBookingStatus(id, 'ongoing');
        job.status = 'ongoing';
        showToast(`▶ Hostel Job started! Status is now ongoing.`, 'info');
        renderJobs(); renderTodayJobs();
      } else if (action === 'complete-hostel') {
        const expectedOTP = jobCompletionPin(job);
        if (!expectedOTP) { showToast('Completion PIN missing on booking.', 'error'); return; }
        const inputOTP = prompt('Please ask the customer for the 4-digit Verification PIN to complete this job:');
        
        if (!inputOTP) return;
        
        if (inputOTP !== expectedOTP) {
          showToast('❌ Incorrect Verification PIN. Try again.', 'error');
          return;
        }

        if (typeof NSStore !== 'undefined' && NSStore.updateHostelBookingStatus) await NSStore.updateHostelBookingStatus(id, 'completed');
        job.status = 'completed';
        showToast(`🎉 Hostel Job marked complete!`, 'success');
        renderJobs(); renderTodayJobs();
        showToast(`🎉 Hostel Job marked complete!`, 'success');
        renderJobs(); renderTodayJobs();
      } else if (action === 'reject') {
        const reason = prompt('Reason for declining this job? (required)');
        if (reason === null) return; // user cancelled the dialog
        const trimmedReason = reason.trim();
        if (!trimmedReason) {
          showToast('Please provide a reason to reject the job.', 'error');
          return;
        }
        btn.disabled = true;
        try {
          const resp = await fetch('/api/reject-job', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ orderId: id, smId: SM_USER ? SM_USER.id : 'sm', reason: trimmedReason }),
          });
          const text = await resp.text();
          let data = {};
          try { data = JSON.parse(text); } catch { throw new Error(`API not reachable (${resp.status}). Please redeploy.`); }
          if (!resp.ok) throw new Error(data.error || `Server error ${resp.status}`);
          const idx = JOBS.indexOf(job);
          if (idx !== -1) JOBS.splice(idx, 1);
          showToast(`❌ Job ${id} rejected and reassigned.`, 'error');
          renderJobs(); renderTodayJobs();
          setEl('jobs-badge', String(JOBS.filter(j => j.status === 'pending' || j.status === 'assigned').length));
        } catch (err) {
          console.error('Reject job error:', err);
          showToast(`Failed to reject job: ${err.message}`, 'error');
          btn.disabled = false;
        }
      } else if (action === 'start') {
        if (typeof NSStore !== 'undefined' && NSStore.updateOrderStatus) await NSStore.updateOrderStatus(id, {status:'ongoing'});
        job.status = 'ongoing';
        showToast(`▶ Job started! Status is now ongoing.`, 'info');
        renderJobs(); renderTodayJobs();
      } else if (action === 'complete') {
        if (job.status === 'final_price_sent') {
          showToast('Customer must pay first. You will get the PIN after payment.', 'error');
          return;
        }
        if (!['awaiting_completion', 'ongoing', 'upcoming'].includes(job.status)) {
          showToast('Complete this job from Details after customer payment.', 'info');
          openJobModal(id);
          return;
        }
        const expectedOTP = jobCompletionPin(job);
        if (!expectedOTP) { showToast('Completion PIN missing on booking.', 'error'); return; }
        const inputOTP = prompt('Please ask the customer for the 4-digit Verification PIN to complete this job:');
        
        if (!inputOTP) return;
        
        if (inputOTP !== expectedOTP) {
          showToast('❌ Incorrect Verification PIN. Try again.', 'error');
          return;
        }

        if (typeof NSStore !== 'undefined' && NSStore.updateOrderStatus) await NSStore.updateOrderStatus(id, {status:'completed'});
        job.status = 'completed';
        showToast(`Job ${id} marked complete! Rs${job.amount} earned.`, 'success');
        renderJobs(); renderTodayJobs();
        // Generate commission if due (every 5 completed services)
        if (typeof NSStore !== 'undefined' && NSStore.checkAndGenerateCommission) {
          const smUser = JSON.parse(localStorage.getItem('ns_sm_user') || '{}');
          await NSStore.checkAndGenerateCommission(smUser.id, `${smUser.firstName||''} ${smUser.lastName||''}`.trim(), job);
          checkDuesBadge();
        }
      } else if (action === 'detail') {
        openJobModal(id);
      }

      if (typeof activeOrder !== 'undefined' && activeOrder?.orderId === id) {
        activeOrder.status = job.status;
        openChat(id, activeOrder.customerName, activeOrder.initials, job.status);
        initMessages();
      }
    });
}

document.querySelectorAll('.jf-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.jf-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    jobFilter = tab.dataset.jfilter;
    renderJobs();
  });
});

// ✅ BOOT: Load all jobs from Supabase then render
// Must be called AFTER all tab/filter listeners are attached above
initServicemanDashboard();

const SM_PRICE_INPUT_STYLE =
  'width:80px;padding:5px 8px;border-radius:5px;background:var(--bg-s, rgba(255,255,255,0.1));border:1px solid var(--border);color:var(--text, #fff);text-align:right;box-sizing:border-box';

function smPriceFormRow(label, rightHtml) {
  return `<div class="sm-est-row" style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:0.85rem;align-items:center;gap:12px">
    <span>${label}</span>${rightHtml}
  </div>`;
}

function getMaterialCategoryForJob(job) {
  if (!job) return null;
  const issueTitle = (job.issue || job.note || '').trim();
  if (!issueTitle) return null;

  // Use already-loaded catalog (populated async at page load + refreshed before modal open)
  const catalog = (smMaterialsCatalog && Object.keys(smMaterialsCatalog).length > 0)
    ? smMaterialsCatalog
    : (window.DEFAULT_MATERIALS_CATALOG || {});

  // Resolve issue ID from title
  let issueId = getIssueIdByTitle(issueTitle);

  // Fallback: split service string if issue alone didn't match
  if (!issueId && job.service) {
    const parts = job.service.split(/[—\-–]{1,3}/);
    if (parts.length > 1) issueId = getIssueIdByTitle(parts[parts.length - 1].trim());
  }

  if (issueId && catalog[issueId]) return catalog[issueId];

  // Last resort: check DEFAULT directly
  if (issueId && window.DEFAULT_MATERIALS_CATALOG && window.DEFAULT_MATERIALS_CATALOG[issueId]) {
    return window.DEFAULT_MATERIALS_CATALOG[issueId];
  }

  return null;
}

function getJobFixedPrice(job) {
  if (!job) return 350;
  if (job.service_price && Number(job.service_price) > 0) return Number(job.service_price);
  if (job.fixedPrice && Number(job.fixedPrice) > 0) return Number(job.fixedPrice);
  if (job.rawAmount && Number(job.rawAmount) > 0) return Number(job.rawAmount);
  if (typeof job.amount === 'number' && job.amount > 0) return job.amount;
  if (typeof job.amount === 'string') {
    const num = parseInt(job.amount.replace(/\D/g, ''), 10);
    if (!isNaN(num) && num > 0) return num;
  }
  const fullSvc = job.service || '';
  const parts = fullSvc.split(/—|-/);
  const cat = parts[0] ? parts[0].trim() : '';
  const iss = parts[1] ? parts[1].trim() : (job.issue || '');
  if (cat && window.NS_RATE_CARD_ISSUES && window.NS_RATE_CARD_ISSUES[cat]) {
    const found = window.NS_RATE_CARD_ISSUES[cat].find(i => 
      (iss && i.title.toLowerCase().includes(iss.toLowerCase())) ||
      (iss && iss.toLowerCase().includes(i.title.toLowerCase()))
    );
    if (found && (found.defaultPrice || found.fixedPrice)) return found.defaultPrice || found.fixedPrice;
  }
  return 350;
}

function buildEstimateFormHTML(job) {
  const travel = smTravelPrice();
  const fixedSvc = getJobFixedPrice(job);
  let matCat = getMaterialCategoryForJob(job);
  
  let matRow = smPriceFormRow('Material Cost (₹):', `<input type="number" id="est-mat" min="0" placeholder="0" oninput="updateEstimateLivePreview(${fixedSvc}, ${travel})" style="${SM_PRICE_INPUT_STYLE}">`);
  if (matCat && (matCat.materials.length > 0 || matCat.manufacturers.length > 0)) {
    let matOpts = '<option value="">Select Material...</option>';
    matCat.materials.forEach(m => matOpts += `<option value="${m}">${m}</option>`);
    matOpts += '<option value="Other">Other (Specify)</option>';
    
    let manOpts = '<option value="">Select Manufacturer/Brand...</option>';
    matCat.manufacturers.forEach(m => manOpts += `<option value="${m}">${m}</option>`);
    manOpts += '<option value="Other">Other (Specify)</option>';
    
    matRow = `
      <div style="margin-bottom:12px; font-size:0.85rem;">
        <div style="margin-bottom:6px;">Material:</div>
        <select id="est-mat-select" class="sm-input" style="width:100%; padding:8px; margin-bottom:6px; border-radius:6px; border:1px solid var(--border); background:rgba(0,0,0,0.2); color:white;" onchange="if(this.value==='Other'){document.getElementById('est-mat-other').style.display='block';}else{document.getElementById('est-mat-other').style.display='none';}">
          ${matOpts}
        </select>
        <input type="text" id="est-mat-other" class="sm-input" placeholder="Specify Material Name" style="width:100%; padding:8px; margin-bottom:6px; border-radius:6px; border:1px solid var(--border); background:rgba(0,0,0,0.2); color:white; display:none;">
        
        <div style="margin-bottom:6px; margin-top:8px;">Manufacturer/Brand:</div>
        <select id="est-man-select" class="sm-input" style="width:100%; padding:8px; margin-bottom:6px; border-radius:6px; border:1px solid var(--border); background:rgba(0,0,0,0.2); color:white;" onchange="if(this.value==='Other'){document.getElementById('est-man-other').style.display='block';}else{document.getElementById('est-man-other').style.display='none';}">
          ${manOpts}
        </select>
        <input type="text" id="est-man-other" class="sm-input" placeholder="Specify Manufacturer/Brand Name" style="width:100%; padding:8px; margin-bottom:10px; border-radius:6px; border:1px solid var(--border); background:rgba(0,0,0,0.2); color:white; display:none;">
        
        ${smPriceFormRow('Material Cost (₹):', `<input type="number" id="est-mat" min="0" placeholder="0" oninput="updateEstimateLivePreview(${fixedSvc}, ${travel})" style="${SM_PRICE_INPUT_STYLE}">`)}
      </div>
    `;
  }
  
  return `
    <div class="sm-price-form" style="margin-top:20px;padding:16px;background:rgba(255,255,255,0.03);border-radius:12px;border:1px solid var(--border)">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <h4 style="font-size:0.95rem;font-weight:700;color:#fff;margin:0;">Provide Estimate</h4>
        <span style="font-size:0.72rem;background:rgba(0,255,136,0.12);border:1px solid rgba(0,255,136,0.3);color:var(--green);padding:3px 9px;border-radius:12px;font-weight:700;">Admin Fixed Price</span>
      </div>

      <div style="padding:12px 14px;background:rgba(0,255,136,0.06);border:1.5px solid rgba(0,255,136,0.3);border-radius:10px;margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:0.86rem;font-weight:600;color:#fff;">🛠️ Service &amp; Labour Price:</span>
          <span style="font-size:1.15rem;font-weight:800;color:var(--green);font-family:'Space Grotesk',sans-serif;">₹${fixedSvc} <span style="font-size:0.68rem;padding:2px 6px;border-radius:6px;background:rgba(0,255,136,0.2);color:var(--green);font-weight:700;">Locked Rate</span></span>
        </div>
        <div style="font-size:0.72rem;color:var(--text-s);margin-top:3px;">Service &amp; labour fee decided by Admin. Customer is charged this fixed fee.</div>
        <input type="hidden" id="est-svc" value="${fixedSvc}">
      </div>

      ${smPriceFormRow('Travel Cost (Fixed):', `<span>₹${travel}</span><input type="hidden" id="est-travel" value="${travel}">`)}

      <div style="margin-top:14px;padding:12px 14px;background:rgba(255,255,255,0.02);border:1px solid var(--border);border-radius:10px;margin-bottom:12px;">
        <div style="font-size:0.85rem;font-weight:700;color:#fff;margin-bottom:4px;">🔩 Additional Materials Cost (on MRP Basis):</div>
        <div style="font-size:0.72rem;color:var(--text-m);margin-bottom:8px;">Enter cost only if replacement spare parts are needed. Billed strictly on manufacturer MRP.</div>
        ${matRow}
      </div>

      <div style="padding:12px 14px;background:rgba(0,245,255,0.05);border:1.5px solid rgba(0,245,255,0.25);border-radius:10px;display:flex;justify-content:space-between;align-items:center;">
        <div>
          <div style="font-size:0.75rem;font-weight:700;color:var(--cyan);text-transform:uppercase;">Total Customer Estimate:</div>
          <div style="font-size:0.7rem;color:var(--text-m);margin-top:1px;">= Fixed Service (₹${fixedSvc}) + Additional Materials (MRP) + Travel (₹${travel})</div>
        </div>
        <div id="est-total-preview" style="font-size:1.35rem;font-weight:800;color:var(--cyan);font-family:'Space Grotesk',sans-serif;">₹${fixedSvc + travel}</div>
      </div>
    </div>`;
}

function buildCityBroadcastEstimateFormHTML(job) {
  const travel = smTravelPrice();
  const fixedSvc = getJobFixedPrice(job);
  let matCat = getMaterialCategoryForJob(job);
  
  let matRow = smPriceFormRow('Material Cost (₹):', `<input type="number" id="est-mat" min="0" placeholder="0" oninput="updateEstimateLivePreview(${fixedSvc}, ${travel})" style="${SM_PRICE_INPUT_STYLE}">`);
  if (matCat && (matCat.materials.length > 0 || matCat.manufacturers.length > 0)) {
    let matOpts = '<option value="">Select Material...</option>';
    matCat.materials.forEach(m => matOpts += `<option value="${m}">${m}</option>`);
    matOpts += '<option value="Other">Other (Specify)</option>';
    
    let manOpts = '<option value="">Select Manufacturer/Brand...</option>';
    matCat.manufacturers.forEach(m => manOpts += `<option value="${m}">${m}</option>`);
    manOpts += '<option value="Other">Other (Specify)</option>';
    
    matRow = `
      <div style="margin-bottom:12px; font-size:0.85rem;">
        <div style="margin-bottom:6px;">Material:</div>
        <select id="est-mat-select" class="sm-input" style="width:100%; padding:8px; margin-bottom:6px; border-radius:6px; border:1px solid var(--border); background:rgba(0,0,0,0.2); color:white;" onchange="if(this.value==='Other'){document.getElementById('est-mat-other').style.display='block';}else{document.getElementById('est-mat-other').style.display='none';}">
          ${matOpts}
        </select>
        <input type="text" id="est-mat-other" class="sm-input" placeholder="Specify Material Name" style="width:100%; padding:8px; margin-bottom:6px; border-radius:6px; border:1px solid var(--border); background:rgba(0,0,0,0.2); color:white; display:none;">
        
        <div style="margin-bottom:6px; margin-top:8px;">Manufacturer/Brand:</div>
        <select id="est-man-select" class="sm-input" style="width:100%; padding:8px; margin-bottom:6px; border-radius:6px; border:1px solid var(--border); background:rgba(0,0,0,0.2); color:white;" onchange="if(this.value==='Other'){document.getElementById('est-man-other').style.display='block';}else{document.getElementById('est-man-other').style.display='none';}">
          ${manOpts}
        </select>
        <input type="text" id="est-man-other" class="sm-input" placeholder="Specify Manufacturer/Brand Name" style="width:100%; padding:8px; margin-bottom:10px; border-radius:6px; border:1px solid var(--border); background:rgba(0,0,0,0.2); color:white; display:none;">
        
        ${smPriceFormRow('Material Cost (₹):', `<input type="number" id="est-mat" min="0" placeholder="0" oninput="updateEstimateLivePreview(${fixedSvc}, ${travel})" style="${SM_PRICE_INPUT_STYLE}">`)}
      </div>
    `;
  }

  return `
    <div class="sm-price-form" style="margin-top:20px;padding:16px;background:rgba(255,255,255,0.03);border-radius:12px;border:1px solid var(--border)">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <h4 style="font-size:0.95rem;font-weight:700;color:#fff;margin:0;">Provide Estimate (City Broadcast)</h4>
        <span style="font-size:0.72rem;background:rgba(0,255,136,0.12);border:1px solid rgba(0,255,136,0.3);color:var(--green);padding:3px 9px;border-radius:12px;font-weight:700;">Admin Fixed Price</span>
      </div>

      <div style="padding:12px 14px;background:rgba(0,255,136,0.06);border:1.5px solid rgba(0,255,136,0.3);border-radius:10px;margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:0.86rem;font-weight:600;color:#fff;">🛠️ Service &amp; Labour Price:</span>
          <span style="font-size:1.15rem;font-weight:800;color:var(--green);font-family:'Space Grotesk',sans-serif;">₹${fixedSvc} <span style="font-size:0.68rem;padding:2px 6px;border-radius:6px;background:rgba(0,255,136,0.2);color:var(--green);font-weight:700;">Locked Rate</span></span>
        </div>
        <div style="font-size:0.72rem;color:var(--text-s);margin-top:3px;">Service charge decided by Admin rate card. Non-negotiable.</div>
        <input type="hidden" id="est-svc" value="${fixedSvc}">
      </div>

      ${smPriceFormRow('Travel Cost (₹):', `<span>₹${travel}</span><input type="hidden" id="est-travel" value="${travel}">`)}

      <div style="margin-top:14px;padding:12px 14px;background:rgba(255,255,255,0.02);border:1px solid var(--border);border-radius:10px;margin-bottom:12px;">
        <div style="font-size:0.85rem;font-weight:700;color:#fff;margin-bottom:4px;">🔩 Additional Materials Cost (on MRP Basis):</div>
        <div style="font-size:0.72rem;color:var(--text-m);margin-bottom:8px;">Enter cost only if replacement spare parts are needed. Billed strictly on manufacturer MRP.</div>
        ${matRow}
      </div>

      <div style="padding:12px 14px;background:rgba(0,245,255,0.05);border:1.5px solid rgba(0,245,255,0.25);border-radius:10px;display:flex;justify-content:space-between;align-items:center;">
        <div>
          <div style="font-size:0.75rem;font-weight:700;color:var(--cyan);text-transform:uppercase;">Total Customer Estimate:</div>
          <div style="font-size:0.7rem;color:var(--text-m);margin-top:1px;">= Fixed Service (₹${fixedSvc}) + Additional Materials (MRP) + Travel (₹${travel})</div>
        </div>
        <div id="est-total-preview" style="font-size:1.35rem;font-weight:800;color:var(--cyan);font-family:'Space Grotesk',sans-serif;">₹${fixedSvc + travel}</div>
      </div>
    </div>`;
}

window.updateEstimateLivePreview = function(fixedSvc, travel) {
  const matInp = document.getElementById('est-mat');
  const matVal = parseInt(matInp?.value, 10) || 0;
  const prev = document.getElementById('est-total-preview');
  if (prev) {
    prev.textContent = '₹' + (fixedSvc + travel + matVal);
  }
};

function buildFinalPriceFormHTML(lockedService, defaultMaterial) {
  const travel = smTravelPrice();
  const svc = Math.max(0, Number(lockedService) || 0);
  const mat = Math.max(0, Number(defaultMaterial) || 0);
  return `
    <div id="final-price-form" class="sm-price-form" style="margin-top:16px;padding:15px;background:rgba(255,255,255,0.03);border-radius:10px;border:1px solid var(--border)">
      <h4 style="margin-bottom:10px;font-size:0.9rem">Provide Final Price</h4>
      ${smPriceFormRow('Travel Cost (Fixed):', `<span>₹${travel}</span>`)}
      ${smPriceFormRow('Material Cost (₹):', `<input type="number" id="fp-mat" min="0" placeholder="0" value="${mat || ''}" style="${SM_PRICE_INPUT_STYLE}">`)}
      ${smPriceFormRow('Service Cost (₹):', `<input type="number" id="fp-service" min="0" value="${svc}" readonly title="Locked from agreed estimate" style="${SM_PRICE_INPUT_STYLE};opacity:0.92;cursor:not-allowed">`)}
      <div style="font-size:0.72rem;color:#5F5E5A;background:#F1EFE8;padding:3px 8px;border-radius:4px;margin-top:-4px;margin-bottom:4px;text-align:right">Agreed service charge — locked</div>
      <div id="fp-material-details-wrap" style="margin-top:10px;padding-top:10px;border-top:1px dashed var(--border)">
        <div style="font-size:0.78rem;color:var(--text-s);margin-bottom:8px">Material line items (optional — name &amp; warranty)</div>
        <div id="fp-materials-list"></div>
        <button type="button" class="btn btn-ghost" id="fp-add-material" style="width:100%;margin-top:6px;font-size:0.78rem">+ Add material line</button>
      </div>
      <div style="margin-top:12px;padding-top:10px;border-top:1px dashed var(--border);display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:0.9rem">
        <span>Total</span><span id="fp-total-preview" style="color:#185FA5;font-size:1.1rem;font-weight:700">₹${(travel + mat + svc).toFixed(2)}</span>
      </div>
    </div>`;
}

function initFinalPriceForm() {
  const list = document.getElementById('fp-materials-list');
  if (!list) return;

  const syncMaterialTotalFromLines = () => {
    let sum = 0;
    list.querySelectorAll('.fp-mat-detail-group').forEach(group => {
      sum += parseFloat(group.querySelector('.fp-mat-price')?.value || 0) || 0;
    });
    const matInput = document.getElementById('fp-mat');
    if (matInput && list.querySelectorAll('.fp-mat-detail-group').length > 0) {
      matInput.value = sum > 0 ? sum : '';
    }
    updateFinalPricePreview();
  };

  const addRow = () => {
    const group = document.createElement('div');
    group.className = 'fp-mat-detail-group';
    group.style.cssText = 'margin-bottom:10px;padding:10px;border-radius:8px;background:rgba(255,255,255,0.02);border:1px solid var(--border)';
    group.innerHTML = `
      ${smPriceFormRow('Material name:', `<input type="text" class="fp-mat-name" placeholder="e.g. Pipe" style="${SM_PRICE_INPUT_STYLE};width:120px;text-align:left">`)}
      ${smPriceFormRow('Price (₹):', `<input type="number" class="fp-mat-price" min="0" placeholder="0" style="${SM_PRICE_INPUT_STYLE}">`)}
      ${smPriceFormRow('Warranty:', `<input type="text" class="fp-mat-warranty" placeholder="e.g. 30 days" style="${SM_PRICE_INPUT_STYLE};width:120px;text-align:left">`)}
      <button type="button" class="btn btn-reject fp-mat-remove" style="width:100%;margin-top:4px;font-size:0.75rem;padding:6px">Remove line</button>`;
    group.querySelector('.fp-mat-remove').onclick = () => { group.remove(); syncMaterialTotalFromLines(); };
    group.querySelectorAll('input').forEach(inp => inp.addEventListener('input', syncMaterialTotalFromLines));
    list.appendChild(group);
    syncMaterialTotalFromLines();
  };

  document.getElementById('fp-add-material')?.addEventListener('click', addRow);
  document.getElementById('fp-mat')?.addEventListener('input', updateFinalPricePreview);
}

function collectFinalPriceData() {
  const travel = smTravelPrice();
  const materials = [];
  document.querySelectorAll('#fp-materials-list .fp-mat-detail-group').forEach(group => {
    const name = group.querySelector('.fp-mat-name')?.value?.trim();
    const price = parseFloat(group.querySelector('.fp-mat-price')?.value || 0) || 0;
    const warranty = group.querySelector('.fp-mat-warranty')?.value?.trim() || '';
    if (name || price > 0) materials.push({ name: name || 'Material', price, warranty });
  });
  const detailSum = materials.reduce((s, m) => s + m.price, 0);
  const matInputVal = parseFloat(document.getElementById('fp-mat')?.value || 0) || 0;
  const materialTotal = detailSum > 0 ? detailSum : matInputVal;
  const service = parseFloat(document.getElementById('fp-service')?.value || 0) || 0;
  const total = travel + materialTotal + service;
  return { travel, materials, service, materialTotal, total };
}

function updateFinalPricePreview() {
  const el = document.getElementById('fp-total-preview');
  if (!el) return;
  el.textContent = '₹' + collectFinalPriceData().total.toFixed(2);
}

/* ── 9. JOB MODAL ── */
window.openJobModal = async function(id) {
  console.log('[NeonServe Modal Debug] openJobModal called for ID:', id);
  try {
  const j = JOBS.find(x => x.id === id);
  console.log('[NeonServe Modal Debug] Found job:', j ? JSON.stringify({id:j.id, status:j.status, type:j.type, city_broadcast: !!j.city_broadcast}) : 'NOT FOUND');
  if (!j) {
    console.warn('[NeonServe Modal Debug] Job not found in JOBS list for ID:', id);
    return;
  }
  document.getElementById('modal-title').textContent = `${j.service} — ${j.id}`;
  
  let rejLogHtml = '';
  if (j.rejectionLog && j.rejectionLog.length > 0) {
    const lastRej = j.rejectionLog[j.rejectionLog.length - 1];
    rejLogHtml = `<div class="modal-row" style="background:#FCEBEB;padding:10px;border-radius:8px;margin-bottom:10px;display:block;border-left:3px solid #A32D2D;">
      <span style="color:#A32D2D;font-weight:700;font-size:0.8rem">⚠️ Transferred Job</span><br>
      <span style="font-size:0.8rem;color:#5F5E5A">Previous Pro (${lastRej.smName}) declined because: "${lastRej.reason}"</span>
    </div>`;
  }

  let amountHtml = '';
  if (j.status === 'assigned') {
     amountHtml = `<span class="modal-row-val" style="color:var(--text-s)">TBD (Accept Job First)</span>`;
  } else if (j.status === 'accepted_by_sm') {
     amountHtml = `<span class="modal-row-val" style="color:var(--text-s)">Pending Estimate</span>`;
  } else if (j.status === 'city_broadcast') {
     const myCb = (j.city_broadcast || {});
     const myEst = (Array.isArray(myCb.estimates) ? myCb.estimates : []).find(e => String(e.smId).toLowerCase() === String(SM_USER.id).toLowerCase());
     amountHtml = myEst
       ? `<span class="modal-row-val" style="color:#185FA5;font-weight:700">Your estimate: ₹${myEst.total} (Travel ₹${myEst.travel} + Material ₹${myEst.material} + Service ₹${myEst.service})</span>`
       : `<span class="modal-row-val" style="color:#BA7517;font-weight:700">📡 Submit your estimate — customer will choose</span>`;
  } else if (j.status === 'estimated') {
     const est = j.estimate || {};
     amountHtml = `<span class="modal-row-val" style="color:#185FA5;font-weight:700">₹${est.total || 0} (Travel ₹${smEstimateTravel(est)} + Material ₹${smEstimateMaterial(est)} + Service ₹${smEstimateService(est)})</span>`;
  } else if (j.status === 'bargaining') {
     const est = j.estimate || {};
     const travel = smEstimateTravel(est);
     const mat = smEstimateMaterial(est);
     const svcOffer = Number(j.bargainAmount) || 0;
     amountHtml = `<span class="modal-row-val" style="color:#BA7517;font-weight:700">Service ₹${svcOffer} → Total ₹${smOrderTotalFromParts(travel, mat, svcOffer)} (customer offer)</span>`;
  } else if (j.status === 'counter_bargaining') {
     const est = j.estimate || {};
     const travel = smEstimateTravel(est);
     const mat = smEstimateMaterial(est);
     const svcCounter = Number(j.counterBargain) || 0;
     amountHtml = `<span class="modal-row-val" style="color:#185FA5;font-weight:700">Your counter: service ₹${svcCounter} → Total ₹${smOrderTotalFromParts(travel, mat, svcCounter)}</span>`;
  } else if (['estimate_accepted', 'awaiting_arrival_confirm', 'arrival_disputed', 'arrival_confirmed'].includes(j.status)) {
     const agreedTotal = j.amount || j.estimate?.total || smOrderTotalFromParts(smEstimateTravel(j.estimate), smEstimateMaterial(j.estimate), smAgreedServiceCharge(j));
     amountHtml = `<span class="modal-row-val" style="color:#639922;font-weight:700">₹${agreedTotal} agreed (service ₹${smAgreedServiceCharge(j)} locked)</span>`;
  } else if (j.status === 'final_price_sent' || j.status === 'awaiting_completion') {
     const tot = j.final_price?.total || j.amount || 0;
     amountHtml = `<span class="modal-row-val" style="color:#185FA5;font-weight:700">₹${tot} (Final — awaiting approval)</span>`;
  } else {
     amountHtml = `<span class="modal-row-val" style="color:#639922;font-weight:700">₹${j.amount}</span>`;
  }

  const canSeeCustomer = smCanViewCustomerDetails(j);
  const customerHtml = canSeeCustomer
    ? `<span class="modal-row-val">👤 ${j.customer} · ${j.phone}</span>`
    : `<span class="modal-row-val" style="color:var(--text-s)">🔒 Shown after customer accepts your estimate</span>`;
  const addressHtml = canSeeCustomer
    ? `<span class="modal-row-val">📍 ${j.address}</span>`
    : `<span class="modal-row-val" style="color:var(--text-s)">🔒 Full address after estimate is accepted</span>`;
  const pincodeHtml = canSeeCustomer
    ? `<span class="modal-row-val">📌 ${j.pincode || '—'}</span>`
    : `<span class="modal-row-val" style="color:var(--text-s)">🔒 Pincode after estimate is accepted</span>`;

  document.getElementById('modal-body').innerHTML = `
    ${rejLogHtml}
    <div class="modal-row"><span class="modal-row-label">Customer</span>${customerHtml}</div>
    <div class="modal-row"><span class="modal-row-label">Service</span><span class="modal-row-val" style="display:flex;align-items:center;gap:8px;">${smIconHTML(j.service.split(" — ")[0] || "", "24px")} <span>${j.service}</span></span></div>
    <div class="modal-row"><span class="modal-row-label">Address</span>${addressHtml}</div>
    <div class="modal-row"><span class="modal-row-label">Pincode</span>${pincodeHtml}</div>
    <div class="modal-row"><span class="modal-row-label">Date & Time</span><span class="modal-row-val">📅 ${j.date} at ${j.time}</span></div>
    <div class="modal-row"><span class="modal-row-label">Amount</span>${amountHtml}</div>
    <div class="modal-row"><span class="modal-row-label">Status</span><span class="badge-pill ${statusBadge(j.status)}">${statusLabel(j.status)}</span></div>
    ${(j.status === 'ongoing' || j.status === 'completed' || j.status === 'upcoming' || j.status === 'awaiting_completion' || j.status === 'final_price_sent') && j.payment ? `<div class="modal-row"><span class="modal-row-label">Payment</span><span class="modal-row-val" style="color:${j.payment.includes('Paid (Online)') ? 'var(--green)' : 'var(--amber)'};font-weight:700">${j.payment.includes('Paid (Online)') ? '💳 Paid Online' : (j.payment.includes('Offline') ? '💵 Offline' : j.payment)}</span></div>` : ''}
    <div class="modal-row"><span class="modal-row-label">Note</span><span class="modal-row-val" style="color:var(--text-s)">${j.note}</span></div>
  `;
  const actDiv = document.getElementById('modal-actions');
  actDiv.innerHTML = '';
  
  if (j.type === 'Hostel Job') {
    if (j.status === 'assigned' || j.status === 'pending') {
      const a = makeBtn('btn-accept','Accept Job'); 
      a.onclick = async () => { 
        if (typeof NSStore !== 'undefined' && NSStore.updateHostelBookingStatus) await NSStore.updateHostelBookingStatus(j.id, 'upcoming');
        j.status = 'upcoming';
        closeModal(); renderJobs(); showToast(`✅ Hostel Job accepted! Added to schedule.`, 'success'); 
      };
      const r = makeBtn('btn-reject','Reject');    
      r.onclick = async () => { 
        if (typeof NSStore !== 'undefined' && NSStore.rejectHostelBooking) await NSStore.rejectHostelBooking(j.id);
        JOBS.splice(JOBS.indexOf(j), 1);
        closeModal(); renderJobs(); showToast('Hostel Job rejected.', 'error');
      };
      actDiv.append(a, r);
    } else if (j.status === 'upcoming') {
      const s = makeBtn('btn-primary','▶ Start Job'); 
      s.onclick = async () => { 
        if (typeof NSStore !== 'undefined' && NSStore.updateHostelBookingStatus) await NSStore.updateHostelBookingStatus(j.id, 'ongoing');
        j.status = 'ongoing';
        closeModal(); renderJobs(); showToast(`▶ Hostel Job started!`, 'info');
      };
      actDiv.append(s);
    } else if (j.status === 'ongoing') {
      const c = makeBtn('btn-complete','✔ Mark Complete'); 
      c.onclick = async () => { 
        if (!promptJobCompletionPin(j)) return;
        if (typeof NSStore !== 'undefined' && NSStore.updateHostelBookingStatus) await NSStore.updateHostelBookingStatus(j.id, 'completed');
        j.status = 'completed';
        closeModal(); renderJobs(); showToast(`🎉 Hostel Job marked complete!`, 'success');
      };
      actDiv.append(c);
    }
  } else if (j.status === 'city_broadcast') {
     // Always re-fetch fresh city_broadcast data before rendering modal
     try {
       const { data: freshOrder } = await NSStore.supabase.from('orders').select('city_broadcast').eq('id', j.id).single();
       if (freshOrder && freshOrder.city_broadcast) {
         j.city_broadcast = freshOrder.city_broadcast;
         console.log('[NeonServe Modal Debug] Refreshed city_broadcast data for', j.id);
       }
     } catch(e) {
       console.warn('[NeonServe Modal Debug] Could not refresh city_broadcast:', e);
     }
     const cbData = j.city_broadcast || {};
     const cbEstimates = Array.isArray(cbData.estimates) ? cbData.estimates : [];
     const myEstimate = cbEstimates.find(e => String(e.smId).toLowerCase() === String(SM_USER.id).toLowerCase());

     if (myEstimate) {
       // Already submitted — show status
       appendToModalBody(`
         <div style="margin-top:14px;padding:12px;background:rgba(0,212,255,0.07);border:1px solid rgba(0,212,255,0.25);border-radius:10px;font-size:0.82rem;">
           <div style="font-weight:700;color:var(--cyan);margin-bottom:6px;">📤 Your Estimate Submitted</div>
           <div style="color:var(--text-s);">Travel ₹${myEstimate.travel} + Material ₹${myEstimate.material} + Service ₹${myEstimate.service} = <strong style="color:var(--cyan)">₹${myEstimate.total}</strong></div>
           <div style="color:var(--text-s);margin-top:4px;">⏳ Waiting for customer to review all estimates and select you.</div>
         </div>`);
       const wd = makeBtn('btn-reject', '✗ Withdraw Estimate');
       wd.onclick = async () => {
         wd.disabled = true;
         try {
           await NSStore.rejectCityBroadcastEstimate(j.id, SM_USER.id);
           const cb2 = j.city_broadcast || {};
           cb2.estimates = (Array.isArray(cb2.estimates) ? cb2.estimates : []).filter(e => String(e.smId).toLowerCase() !== String(SM_USER.id).toLowerCase());
           j.city_broadcast = cb2;
           closeModal(); renderJobs();
           showToast('Estimate withdrawn. You can re-submit.', 'info');
         } catch (e) {
           showToast('Error withdrawing estimate', 'error');
           wd.disabled = false;
         }
       };
       actDiv.append(wd);
     } else {
       // Not yet submitted — show estimate form
       if (!smMaterialsCatalog || Object.keys(smMaterialsCatalog).length === 0) {
         try { const fresh = await NSStore.getMaterialsCatalog(); if (fresh && Object.keys(fresh).length > 0) smMaterialsCatalog = fresh; } catch(e) {}
         if (!smMaterialsCatalog || Object.keys(smMaterialsCatalog).length === 0) smMaterialsCatalog = window.DEFAULT_MATERIALS_CATALOG || {};
       }
       appendToModalBody(buildCityBroadcastEstimateFormHTML(j));
       const s = makeBtn('btn-primary', '📡 Submit Estimate to Customer');
       s.onclick = async () => {
         s.disabled = true;
         const travelVal  = parseInt(document.getElementById('est-travel')?.value) || smTravelPrice();
         const matVal     = parseInt(document.getElementById('est-mat')?.value)   || 0;
         const svcVal     = parseInt(document.getElementById('est-svc')?.value)   || getJobFixedPrice(j);
         const tot        = travelVal + matVal + svcVal;
         if (svcVal <= 0) { showToast('Please enter a service cost greater than ₹0', 'error'); s.disabled = false; return; }
         try {
           await NSStore.submitCityBroadcastEstimate(j.id, SM_USER.id, SM_USER.firstName + ' ' + (SM_USER.lastName||''), travelVal, matVal, svcVal);
           const cb2 = j.city_broadcast || {};
           cb2.estimates = cb2.estimates || [];
           cb2.estimates.push({ smId: SM_USER.id, smName: SM_USER.firstName + ' ' + (SM_USER.lastName||''), travel: travelVal, material: matVal, service: svcVal, total: tot });
           j.city_broadcast = cb2;
           closeModal(); renderJobs();
           showToast(`✅ Estimate of ₹${tot} sent! Customer will review and choose.`, 'success');
         } catch (e) {
           showToast(e.message || 'Error submitting estimate', 'error');
           s.disabled = false;
         }
       };
       const d = makeBtn('btn-reject', '✗ Not Interested');
       d.onclick = async () => {
         d.disabled = true;
         try {
           // Mark self as rejected so we don't keep getting notified
           const cb2 = j.city_broadcast || {};
           cb2.rejectedSmIds = Array.isArray(cb2.rejectedSmIds) ? cb2.rejectedSmIds : [];
           if (!cb2.rejectedSmIds.includes(SM_USER.id)) cb2.rejectedSmIds.push(SM_USER.id);
           await NSStore.supabase.from('orders').update({ city_broadcast: cb2 }).eq('id', j.id);
           const idx = JOBS.indexOf(j);
           if (idx !== -1) JOBS.splice(idx, 1);
           closeModal(); renderJobs();
           showToast('Removed from broadcast.', 'info');
         } catch (e) {
           showToast('Error declining job', 'error');
           d.disabled = false;
         }
       };
       actDiv.append(s, d);
     }
  } else if (j.status === 'assigned') {
    const a = makeBtn('btn-accept','Accept Job'); 
    a.onclick = async () => { 
      await NSStore.acceptJob(j.id);
      j.status = 'accepted_by_sm';
      closeModal(); renderJobs(); showToast(`✅ ${j.service} accepted! Please provide estimate.`, 'success'); 
    };
    const r = makeBtn('btn-reject','Reject');    
    r.onclick = async () => { 
      const reason = prompt('Reason for declining this job? (required)');
      if (reason === null) return;
      const trimmedReason = reason.trim();
      if (!trimmedReason) { showToast('Please provide a reason to reject the job.', 'error'); return; }
      r.disabled = true;
      try {
        const resp = await fetch('/api/reject-job', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ orderId: j.id, smId: SM_USER.id, reason: trimmedReason }),
        });
        const text = await resp.text();
        let data = {};
        try { data = JSON.parse(text); } catch { throw new Error(`API not reachable (${resp.status}). Please redeploy.`); }
        if (!resp.ok) throw new Error(data.error || `Server error ${resp.status}`);
        const idx = JOBS.indexOf(j);
        if (idx !== -1) JOBS.splice(idx, 1);
        closeModal(); renderJobs(); showToast('Job rejected and transferred.', 'error');
      } catch (err) {
        console.error('Reject job error:', err);
        showToast(`Failed to reject job: ${err.message}`, 'error');
        r.disabled = false;
      }
    };
    actDiv.append(a, r);
  } else if (j.status === 'accepted_by_sm') {
    // Refresh catalog so getMaterialCategoryForJob has latest data
    try {
      const fresh = await NSStore.getMaterialsCatalog();
      if (fresh && Object.keys(fresh).length > 0) smMaterialsCatalog = fresh;
    } catch(e) {}
    if (!smMaterialsCatalog || Object.keys(smMaterialsCatalog).length === 0) {
      smMaterialsCatalog = window.DEFAULT_MATERIALS_CATALOG || {};
    }
    appendToModalBody(buildEstimateFormHTML(j));
    const s = makeBtn('btn-primary','Submit Estimate'); 
    s.onclick = async () => { 
      const travel = smTravelPrice();
      const mat = parseInt(document.getElementById('est-mat')?.value) || 0;
      const svc = parseInt(document.getElementById('est-svc')?.value) || getJobFixedPrice(j);
      const tot = travel + mat + svc;
      if (svc <= 0) { showToast('Please enter a service cost greater than ₹0', 'error'); return; }
      s.disabled = true;
      try {
        const matDetails = getSelectedMaterialDetails();
        const payload = { travel, material: mat, service: svc, total: tot };
        if (matDetails) payload.materialDetails = matDetails;
        await NSStore.submitEstimate(j.id, payload);
        j.status = 'estimated'; j.estimate = { travel, material: mat, service: svc, total: tot };
        closeModal(); renderJobs(); showToast(`Estimate of ₹${tot} sent to customer!`, 'success');
      } catch (err) {
        console.error('Submit estimate error:', err);
        showToast(err.message || 'Failed to submit estimate. Please try again.', 'error');
        s.disabled = false;
      }
    };
    actDiv.append(s);
  } else if (j.status === 'bargaining') {
    const est = j.estimate || {};
    const travel = smEstimateTravel(est);
    const mat = smEstimateMaterial(est);
    const originalSvc = smEstimateService(est);
    const customerSvc = Number(j.bargainAmount) || 0;
    const a = makeBtn('btn-primary','Accept Offer'); 
    a.onclick = async () => { 
      await NSStore.acceptEstimate(j.id);
      j.status = 'estimate_accepted';
      const agreedSvc = smAgreedServiceCharge(j);
      j.estimate = { ...est, service: agreedSvc, total: smOrderTotalFromParts(travel, mat, agreedSvc), agreed_service_locked: true };
      j.amount = j.estimate.total;
      closeModal(); renderJobs(); showToast(`Service fee ₹${agreedSvc} accepted (total ₹${j.amount}).`, 'success');
    };
    const c = makeBtn('btn-secondary', 'Counter Bargain');
    c.onclick = async () => {
      const modal = document.getElementById('sm-bargain-modal');
      const desc = document.getElementById('sm-bargain-desc');
      const custVal = document.getElementById('sm-bargain-cust-val');
      const origVal = document.getElementById('sm-bargain-orig-val');
      const input = document.getElementById('sm-bargain-input');
      const hint = document.getElementById('sm-bargain-hint');
      const confirmBtn = document.getElementById('sm-bargain-btn-confirm');
      const cancelBtn = document.getElementById('sm-bargain-btn-cancel');

      if (!modal || !desc || !custVal || !origVal || !input || !hint || !confirmBtn || !cancelBtn) return;

      desc.textContent = `Customer offered a service fee of ₹${customerSvc} (total ₹${smOrderTotalFromParts(travel, mat, customerSvc)}). Submit a counter offer to negotiate.`;
      custVal.textContent = `₹${customerSvc}`;
      origVal.textContent = `₹${originalSvc}`;
      hint.textContent = `Counter service fee must be between ₹${customerSvc + 1} and ₹${originalSvc - 1}`;
      
      input.value = '';
      input.placeholder = Math.round((customerSvc + originalSvc) / 2);
      input.min = customerSvc + 1;
      input.max = originalSvc - 1;

      modal.style.display = 'flex';

      return new Promise((resolve) => {
        const cleanup = () => {
          confirmBtn.removeEventListener('click', onConfirm);
          cancelBtn.removeEventListener('click', onCancel);
          modal.style.display = 'none';
        };

        const onConfirm = async () => {
          const amtStr = input.value.trim();
          if (!amtStr) {
            showToast('Enter a counter service fee.', 'error');
            return;
          }
          const amt = parseInt(amtStr, 10);
          if (isNaN(amt) || amt <= 0) {
            showToast('Enter a valid service fee.', 'error');
            return;
          }
          if (amt >= originalSvc) {
            showToast(`Counter must be less than your service fee (₹${originalSvc}).`, 'error');
            return;
          }
          if (amt <= customerSvc) {
            showToast(`Counter must be higher than customer's service offer (₹${customerSvc}).`, 'error');
            return;
          }

          confirmBtn.disabled = true;
          confirmBtn.textContent = 'Sending...';

          try {
            await NSStore.submitCounterBargain(j.id, amt);
            j.status = 'counter_bargaining';
            j.counterBargain = amt;
            closeModal();
            renderJobs();
            showToast(`Counter service fee ₹${amt} sent (total ₹${smOrderTotalFromParts(travel, mat, amt)}).`, 'success');
            cleanup();
            resolve(true);
          } catch(e) {
            showToast('Failed to submit counter: ' + e.message, 'error');
          } finally {
            confirmBtn.disabled = false;
            confirmBtn.textContent = 'Send Counter';
          }
        };

        const onCancel = () => {
          cleanup();
          resolve(false);
        };

        confirmBtn.addEventListener('click', onConfirm);
        cancelBtn.addEventListener('click', onCancel);
      });
    };
    const r = makeBtn('btn-reject','Decline & Release');    
    r.onclick = async () => { 
      const reason = prompt('Reason for declining? (Customer service offer ₹' + customerSvc + ')');
      if (reason === null) return;
      const trimmedReason = reason.trim();
      if (!trimmedReason) { showToast('Please provide a reason.', 'error'); return; }
      r.disabled = true;
      try {
        const resp = await fetch('/api/reject-job', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ orderId: j.id, smId: SM_USER.id, reason: trimmedReason }),
        });
        const text = await resp.text();
        let data = {};
        try { data = JSON.parse(text); } catch { throw new Error(`API not reachable (${resp.status}). Please redeploy.`); }
        if (!resp.ok) throw new Error(data.error || `Server error ${resp.status}`);
        const idx = JOBS.indexOf(j);
        if (idx !== -1) JOBS.splice(idx, 1);
        closeModal(); renderJobs(); showToast('Job declined and reassigned.', 'error');
      } catch (err) {
        console.error('Decline & Release error:', err);
        showToast(`Failed to decline job: ${err.message}`, 'error');
        r.disabled = false;
      }
    };
    actDiv.append(a, c, r);
  } else if (j.status === 'estimate_accepted') {
    const arr = makeBtn('btn-primary', '📍 Arrived at Home');
    arr.onclick = async () => {
      await NSStore.markServicemanArrived(j.id);
      j.status = 'awaiting_arrival_confirm';
      j.arrival_status = 'sm_claimed';
      closeModal(); renderJobs();
      showToast('Customer will confirm your arrival.', 'info');
    };
    actDiv.append(arr);
  } else if (j.status === 'awaiting_arrival_confirm') {
    const wait = makeBtn('btn-ghost', 'Waiting for customer…');
    wait.disabled = true;
    actDiv.append(wait);
  } else if (j.status === 'arrival_disputed') {
    appendToModalBody(`
      <div style="margin-top:12px;padding:12px;border-radius:8px;background:rgba(255,77,77,0.1);border:1px solid rgba(255,77,77,0.3);font-size:0.82rem;color:#ff9999">
        Customer declined that you arrived at the problem site. Tap below if you are at the site.
      </div>`);
    const again = makeBtn('btn-primary', "Yes, I'm at the Problem Site");
    again.onclick = async () => {
      await NSStore.reconfirmServicemanAtSite(j.id);
      j.status = 'awaiting_arrival_confirm';
      closeModal(); renderJobs();
      showToast('Sent again for customer confirmation.', 'info');
    };
    actDiv.append(again);
  } else if (j.status === 'arrival_confirmed') {
    const agreedSvc = smAgreedServiceCharge(j);
    const estMat = smEstimateMaterial(j.estimate);
    appendToModalBody(buildFinalPriceFormHTML(agreedSvc, estMat));
    initFinalPriceForm();
    const sub = makeBtn('btn-primary', 'Submit Final Price');
    sub.onclick = async () => {
      const fp = collectFinalPriceData();
      if (fp.total <= smTravelPrice()) {
        showToast('Add service price and/or materials.', 'error');
        return;
      }
      await NSStore.submitFinalPrice(j.id, fp);
      j.status = 'final_price_sent';
      j.final_price = fp;
      j.amount = fp.total;
      j.payment = 'Pending';
      closeModal(); renderJobs();
      showToast(`Final price ₹${fp.total.toFixed(2)} sent to customer.`, 'success');
    };
    actDiv.append(sub);
    if (j.guarantee_required) {
      const gBtn = makeBtn('btn-secondary', '🛡️ Scan Guarantee QR');
      gBtn.onclick = () => { openGuaranteeScanner(j); };
      actDiv.append(gBtn);
    }
  } else if (j.status === 'awaiting_cancellation_payment') {
    const c = j.cancellation || {};
    appendToModalBody(`
      <div style="margin-top:16px;padding:15px;background:rgba(255,77,77,0.08);border-radius:10px;border:1px solid rgba(255,77,77,0.35)">
        <h4 style="margin-bottom:10px;font-size:0.9rem;color:#ff6b6b">Cancellation payment</h4>
        <div style="font-size:0.82rem;color:var(--text-s);margin-bottom:10px;line-height:1.5">
          Collect <strong style="color:var(--text-primary)">₹${Number(c.customer_charge || 0).toFixed(2)}</strong> from customer
          (travel ₹${Number(c.travel || 25).toFixed(2)} + 50% service).
          <br>You keep ₹${Number(c.sm_amount || 0).toFixed(2)} · NeonServe fee ₹${Number(c.neonserve_amount || 0).toFixed(2)}.
        </div>
        <div style="font-size:0.78rem;color:var(--text-m);margin-bottom:8px">Enter the 4-digit PIN the customer gives you after paying:</div>
        <input type="text" id="sm-cancel-pin" maxlength="4" inputmode="numeric" placeholder="0000"
          style="width:100%;padding:10px;border-radius:8px;background:rgba(255,255,255,0.08);border:1px solid var(--border);color:#fff;text-align:center;font-size:1.2rem;letter-spacing:.2em;box-sizing:border-box">
      </div>`);
    const confirm = makeBtn('btn-reject', 'Confirm cancellation payment');
    confirm.onclick = async () => {
      const pin = document.getElementById('sm-cancel-pin')?.value?.trim();
      if (!pin) { showToast('Enter the customer cancellation PIN.', 'error'); return; }
      try {
        const smUser = JSON.parse(localStorage.getItem('ns_sm_user') || '{}');
        await NSStore.confirmCancellationWithPin(j.id, pin, smUser.id);
        j.status = 'cancelled';
        closeModal(); renderJobs();
        showToast('Cancellation payment confirmed. Booking cancelled.', 'success');
        if (NSStore.checkAndGenerateCommission) {
          await NSStore.checkAndGenerateCommission(smUser.id, `${smUser.firstName||''} ${smUser.lastName||''}`.trim(), j);
          checkDuesBadge();
        }
      } catch (e) {
        showToast(e.message || 'Invalid PIN', 'error');
      }
    };
    actDiv.append(confirm);
  } else if (j.status === 'final_price_sent') {
    const wait = makeBtn('btn-ghost', 'Awaiting customer payment…');
    wait.disabled = true;
    actDiv.append(wait);
  } else if (j.status === 'awaiting_completion') {
    const c = makeBtn('btn-complete', '✔ Complete with Customer PIN');
    c.onclick = async () => {
      if (!promptJobCompletionPin(j)) return;
      await NSStore.updateOrderStatus(j.id, { status: 'completed' });
      j.status = 'completed';
      closeModal(); renderJobs();
      showToast(`🎉 Job completed! ₹${j.amount} earned!`, 'success');
      if (typeof NSStore !== 'undefined' && NSStore.checkAndGenerateCommission) {
        const smUser = JSON.parse(localStorage.getItem('ns_sm_user') || '{}');
        await NSStore.checkAndGenerateCommission(smUser.id, `${smUser.firstName||''} ${smUser.lastName||''}`.trim(), j);
        checkDuesBadge();
      }
    };
    actDiv.append(c);
  } else if (j.status === 'upcoming') {
    const s = makeBtn('btn-primary','▶ Start Job'); 
    s.onclick = async () => { 
      if (typeof NSStore !== 'undefined' && NSStore.updateOrderStatus) await NSStore.updateOrderStatus(j.id, {status:'ongoing'});
      j.status = 'ongoing';
      closeModal(); renderJobs(); showToast(`▶ Job started! Status is now ongoing.`, 'info');
    };
    actDiv.append(s);
  } else if (j.status === 'ongoing') {
    const c = makeBtn('btn-complete','✔ Mark Complete'); 
    c.onclick = async () => { 
      if (!promptJobCompletionPin(j)) return;
      await NSStore.updateOrderStatus(j.id, {status:'completed'}); 
      j.status='completed'; 
      closeModal(); renderJobs(); showToast(`🎉 Job completed! ₹${j.amount} earned!`,'success');
      if (typeof NSStore !== 'undefined' && NSStore.checkAndGenerateCommission) {
        const smUser = JSON.parse(localStorage.getItem('ns_sm_user') || '{}');
        await NSStore.checkAndGenerateCommission(smUser.id, `${smUser.firstName||''} ${smUser.lastName||''}`.trim(), j);
        checkDuesBadge();
      }
    };
    actDiv.append(c);
  }
  const cl = makeBtn('btn-ghost','Close'); cl.onclick = closeModal;
  actDiv.append(cl);
  document.getElementById('job-modal-backdrop').hidden = false;
  console.log('[NeonServe Modal Debug] Modal shown for job:', id, 'status:', j.status);
  } catch(err) {
    console.error('[NeonServe Modal Debug] ERROR in openJobModal:', err);
    // Show modal anyway with error message
    try {
      document.getElementById('modal-body').innerHTML = `<div style="color:#ff6b6b;padding:12px">Error loading job details: ${err.message}</div>`;
      document.getElementById('modal-actions').innerHTML = '';
      const cl = makeBtn('btn-ghost','Close'); cl.onclick = closeModal;
      document.getElementById('modal-actions').append(cl);
      document.getElementById('job-modal-backdrop').hidden = false;
    } catch(e2) {}
  }
};

function makeBtn(cls, text) {
  const b = document.createElement('button');
  b.className = 'btn ' + cls;
  b.textContent = text;
  return b;
}
function appendToModalBody(html) {
  document.getElementById('modal-body').insertAdjacentHTML('beforeend', html);
}
function closeModal() { document.getElementById('job-modal-backdrop').hidden = true; }
document.getElementById('modal-close-btn').addEventListener('click', closeModal);
document.getElementById('job-modal-backdrop').addEventListener('click', e => { if (e.target.id === 'job-modal-backdrop') closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ── 10. CALENDAR / SCHEDULE ── */
const JOB_DATES = [];

const _initDate = new Date();
let calYear = _initDate.getFullYear(), calMonth = _initDate.getMonth();
let selectedDay = _initDate.getDate();

function renderCalendar() {
  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  document.getElementById('cal-month-label').textContent = `${monthNames[calMonth]} ${calYear}`;
  const firstDay = new Date(calYear, calMonth, 1).getDay();
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const today = new Date();
  const isCurrentMonth = today.getFullYear() === calYear && today.getMonth() === calMonth;
  const todayDay = isCurrentMonth ? today.getDate() : -1;
  const jobDays = new Set(JOB_DATES.map(j => j.day));

  let html = '';
  for (let i = 0; i < firstDay; i++) html += `<div class="cal-day empty"></div>`;
  for (let d = 1; d <= daysInMonth; d++) {
    const isToday  = d === todayDay;
    const hasJob   = jobDays.has(d);
    const isSel    = d === selectedDay;
    const cls = ['cal-day', isToday?'today':'', hasJob?'has-job':'', isSel?'selected':''].filter(Boolean).join(' ');
    html += `<div class="${cls}" data-day="${d}">${d}</div>`;
  }
  document.getElementById('cal-days').innerHTML = html;
  document.querySelectorAll('.cal-day[data-day]').forEach(el => {
    el.addEventListener('click', () => {
      selectedDay = +el.dataset.day;
      renderCalendar();
      renderAppts();
    });
  });
  renderAppts();
}

function renderAppts() {
  const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const appts = JOB_DATES.filter(j => j.day >= selectedDay).slice(0, 5);
  const el = document.getElementById('schedule-appts');
  if (!appts.length) { el.innerHTML = '<p style="color:var(--text-m);font-size:.875rem;padding:8px">No upcoming appointments.</p>'; return; }
  el.innerHTML = appts.map(a => `
    <div class="appt-item">
      <div class="appt-time-col">
        <div class="appt-time">${a.time}</div>
        <div class="appt-date">${monthNames[calMonth]} ${a.day}</div>
      </div>
      <div class="appt-divider"></div>
      <div class="appt-body">
        <div class="appt-title">${a.label}</div>
        <div class="appt-sub">👤 ${a.customer}</div>
      </div>
    </div>
  `).join('');
}

document.getElementById('cal-prev').addEventListener('click', () => {
  calMonth--; if (calMonth < 0) { calMonth = 11; calYear--; }
  renderCalendar();
});
document.getElementById('cal-next').addEventListener('click', () => {
  calMonth++; if (calMonth > 11) { calMonth = 0; calYear++; }
  renderCalendar();
});

/* ── 11. EARNINGS CHART ── */
const EARN_DATA = {
  7:  { labels:['Day 1','Day 2','Day 3','Day 4','Day 5','Day 6','Day 7'], data:[0,0,0,0,0,0,0], total:'₹0' },
  30: { labels:['Week 1','Week 2','Week 3','Week 4'], data:[0,0,0,0], total:'₹0' },
  90: { labels:['Month 1','Month 2','Month 3'], data:[0,0,0], total:'₹0' },
};
let earningsChart;
window.__chartBuilt = false;

function getJobDate(job) {
  const candidates = [job?.completedAt, job?.assignedAt, job?.date];
  for (const raw of candidates) {
    if (!raw) continue;
    if (raw instanceof Date && !isNaN(raw.getTime())) return raw;
    const parsed = new Date(raw);
    if (!isNaN(parsed.getTime())) return parsed;
  }
  return null;
}

function isSameDay(a, b) {
  return a && b &&
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();
}

function buildChart(period = 30) {
  const d = EARN_DATA[period];
  document.getElementById('chart-total-label').textContent = `${d.total} this period`;
  const ctx = document.getElementById('earningsChart').getContext('2d');
  if (earningsChart) earningsChart.destroy();
  earningsChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: d.labels,
      datasets: [{
        label: 'Earnings (₹)',
        data: d.data,
        borderColor: '#00f5ff',
        backgroundColor: (ctx2) => {
          const g = ctx2.chart.ctx.createLinearGradient(0, 0, 0, 240);
          g.addColorStop(0, 'rgba(0,245,255,.18)');
          g.addColorStop(1, 'rgba(0,245,255,.01)');
          return g;
        },
        borderWidth: 2.5,
        fill: true,
        tension: 0.45,
        pointBackgroundColor: '#00f5ff',
        pointRadius: 4,
        pointHoverRadius: 7,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend:{ display:false }, tooltip:{ backgroundColor:'#111827', titleColor:'#f0f6ff', bodyColor:'#8b97a9', borderColor:'rgba(0,245,255,.3)', borderWidth:1, padding:10, callbacks:{ label: ctx => ` ₹${ctx.raw.toLocaleString()}` } } },
      scales: {
        x:{ grid:{ color:'rgba(255,255,255,.04)' }, ticks:{ color:'#4a5568', font:{ family:'Inter', size:11 } } },
        y:{ grid:{ color:'rgba(255,255,255,.04)' }, ticks:{ color:'#4a5568', font:{ family:'Inter', size:11 }, callback: v => '₹' + (v >= 1000 ? (v/1000) + 'K' : v) } }
      }
    }
  });
  window.__chartBuilt = true;
}

document.getElementById('earn-period').addEventListener('change', e => {
  buildChart(+e.target.value);
});

/* Transactions & Earnings Computation */
function renderTransactions() {
  const completed = JOBS.filter(j => j.status === 'completed');
  
  // Compute totals
  const now = new Date();
  const rolling7 = [0, 0, 0, 0, 0, 0, 0];
  const rolling30 = [0, 0, 0, 0];
  const rolling90 = [0, 0, 0];
  let thisMonth = 0;
  let offlineTotal = 0;
  let onlineTotal = 0;
  
  completed.forEach(j => {
    // Separate online vs offline payments
    if (j.payment === 'Paid (Online)') {
      onlineTotal += (j.amount || 0);
    } else {
      offlineTotal += (j.amount || 0);
    }

    const jobDate = getJobDate(j);
    if (!jobDate) return;
    const diffDays = Math.floor((now - jobDate) / 86400000);
    if (diffDays < 0) return;

    if (jobDate.getFullYear() === now.getFullYear() && jobDate.getMonth() === now.getMonth()) {
      thisMonth += (j.amount || 0);
    }

    if (diffDays < 7) {
      rolling7[6 - diffDays] += (j.amount || 0);
    }
    if (diffDays < 30) {
      const weekSlot = Math.min(3, Math.floor(diffDays / 7));
      rolling30[3 - weekSlot] += (j.amount || 0);
    }
    if (diffDays < 90) {
      const monthSlot = Math.min(2, Math.floor(diffDays / 30));
      rolling90[2 - monthSlot] += (j.amount || 0);
    }
  });
  
  EARN_DATA[7].data = rolling7;
  EARN_DATA[7].total = '₹' + rolling7.reduce((s, v) => s + v, 0).toLocaleString('en-IN');
  EARN_DATA[30].data = rolling30;
  EARN_DATA[30].total = '₹' + rolling30.reduce((s, v) => s + v, 0).toLocaleString('en-IN');
  EARN_DATA[90].data = rolling90;
  EARN_DATA[90].total = '₹' + rolling90.reduce((s, v) => s + v, 0).toLocaleString('en-IN');
  
  // Rebuild chart if active
  const periodSel = document.getElementById('earn-period');
  if (periodSel && periodSel.value == '30' && window.__chartBuilt) {
     buildChart(30);
  }
  
  // Update Cards
  const pendingPayoutAmount = Math.round(onlineTotal * 0.95);
  setEl('earn-balance', offlineTotal.toLocaleString('en-IN'));
  setEl('earn-total', '₹' + offlineTotal.toLocaleString('en-IN'));
  setEl('earn-month', '₹' + thisMonth.toLocaleString('en-IN'));
  setEl('earn-pending', '₹' + pendingPayoutAmount.toLocaleString('en-IN'));
  setEl('ms-month-earnings', '₹' + thisMonth.toLocaleString('en-IN'));

  // B2B Jobs Earnings & Commission Saved + Commission Rate
  if (typeof NSStore !== 'undefined') {
    NSStore.getServicemanById(SM_USER.id).then(smData => {
      if (smData) {
        setEl('earn-comm-saved', '₹' + (smData.commission_saved || 0).toLocaleString('en-IN'));
        setEl('earn-hostel-count', smData.hostel_jobs_completed || 0);
        setEl('earn-pg-count', smData.pg_jobs_completed || 0);
      }
    });
    refreshCommissionRateUI();
  }
  
  // Compute chart total
  const chartTotalEl = document.getElementById('chart-total-label');
  if (chartTotalEl) {
    const periodSel = document.getElementById('earn-period');
    const currentPeriod = periodSel ? Number(periodSel.value || 30) : 30;
    chartTotalEl.textContent = `${EARN_DATA[currentPeriod].total} this period`;
  }
  
  const txnEl = document.getElementById('txn-list');
  if (txnEl) {
    if (!completed.length) {
      txnEl.innerHTML = '<p style="color:var(--text-m);font-size:.875rem;padding:20px;">No recent transactions.</p>';
      renderIssueCommissionBreakup();
      return;
    }
    txnEl.innerHTML = completed.reverse().map(t => {
      const isOnline = t.payment === 'Paid (Online)';
      const payoutAmount = isOnline ? Math.round(t.amount * 0.95) : t.amount;
      const amountColor = isOnline ? 'color:var(--amber)' : 'color:var(--green)';
      const labelHtml = isOnline 
        ? `<span style="font-size:0.75rem;background:rgba(255,179,71,0.1);padding:2px 6px;border-radius:10px;border:1px solid rgba(255,179,71,0.2);margin-left:6px;vertical-align:middle;font-weight:normal;color:var(--amber)">Pending Payout from NeonServe (95%)</span>`
        : `<span style="font-size:0.75rem;background:rgba(0,255,136,0.1);padding:2px 6px;border-radius:10px;border:1px solid rgba(0,255,136,0.2);margin-left:6px;vertical-align:middle;font-weight:normal;color:var(--green)">Offline Collected</span>`;

      return `
      <div class="txn-item" onclick="openJobModal('${t.id}')" style="cursor:pointer; transition: background 0.2s;" onmouseover="this.style.background='rgba(255,255,255,0.03)'" onmouseout="this.style.background='transparent'">
        <div class="txn-icon" style="background:transparent;padding:2px;display:flex;align-items:center;justify-content:center;">${smIconHTML(t.service.split(" — ")[0] || "", "28px")}</div>
        <div class="txn-body">
          <div class="txn-title">${t.service} <span style="font-size:0.75rem;background:rgba(255,255,255,0.05);padding:2px 6px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);margin-left:6px;vertical-align:middle;font-weight:normal;color:var(--text-s)">${t.id}</span>${labelHtml}</div>
          <div class="txn-date">${t.date || ''}</div>
        </div>
        <div class="txn-amount" style="${amountColor};font-weight:700">+₹${(payoutAmount || 0).toLocaleString('en-IN')}</div>
      </div>
      `;
    }).join('');
  }
  renderIssueCommissionBreakup();
}

function renderIssueCommissionBreakup() {
  const wrap = document.getElementById('earn-issue-commission-breakup');
  if (!wrap) return;
  const smCategory = normalizeText(SM_USER?.spec || SM?.spec || '');
  if (!smCategory) {
    wrap.innerHTML = '<div style="color:var(--text-muted);">Category not set in profile.</div>';
    return;
  }

  const smPins = getServicemanPincodes();
  const categoryRules = (ISSUE_COMMISSION_RULES || []).filter(r => normalizeText(r.category_name) === smCategory);
  if (!categoryRules.length) {
    wrap.innerHTML = '<div style="color:var(--text-muted);">No commission rules set for your category yet.</div>';
    return;
  }

  const rows = [];
  const pushRuleRow = (rule, tagLabel) => {
    const issueName = String(rule.issue_name || '').trim() || 'General';
    const pin = String(rule.pincode || '').trim();
    if (isStandardIssueRule(issueName)) return;
    if (rule.commission_percent === undefined || rule.commission_percent === null) return;
    rows.push({
      issue: issueName,
      pin,
      rate: Number(rule.commission_percent),
      tag: tagLabel
    });
  };

  categoryRules.forEach(rule => {
    const pin = String(rule.pincode || '').trim();
    if (pin && smPins.length && !smPins.includes(pin)) return;
    if (pin && !smPins.length) return;
    pushRuleRow(rule, pin ? 'Issue-wise (Pincode)' : 'Issue-wise');
  });

  if (!rows.length) {
    wrap.innerHTML = '<div style="color:var(--text-muted);">No issue-wise rules found for your selected pincodes.</div>';
    return;
  }

  const deduped = Object.values(rows.reduce((acc, r) => {
    const key = `${normalizeText(r.issue)}__${r.pin || 'all'}`;
    if (!acc[key] || (r.pin && !acc[key].pin)) acc[key] = r;
    return acc;
  }, {}));

  const html = deduped
    .sort((a, b) => b.rate - a.rate)
    .slice(0, 12)
    .map(r => `
      <div style="display:flex;justify-content:space-between;gap:10px;padding:6px 0;border-bottom:1px solid rgba(255,255,255,0.06);">
        <div style="max-width:72%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
          <span style="color:var(--text-primary);">${r.issue}</span>
          ${r.pin ? `<span style="margin-left:6px;color:var(--cyan);font-size:.75rem;">(${r.pin})</span>` : ''}
          <span style="margin-left:6px;font-size:.7rem;padding:1px 6px;border-radius:999px;border:1px solid rgba(255,255,255,0.14);color:var(--text-muted);">${r.tag}</span>
        </div>
        <div style="font-weight:700;color:var(--amber);">${r.rate.toFixed(2)}%</div>
      </div>
    `).join('');

  const defaultRateEl = document.getElementById('earn-my-comm-rate');
  const defaultRateText = defaultRateEl ? defaultRateEl.textContent : '';
  const fallbackNote = defaultRateText
    ? `<div style="margin-top:8px;color:var(--text-muted);font-size:.78rem;">For issues where issue-wise % is not decided, standard NeonServe take is <span style="color:var(--amber);font-weight:700;">${defaultRateText}</span>.</div>`
    : '';
  wrap.innerHTML = (html || '<div style="color:var(--text-muted);">No issue-wise commission available.</div>') + fallbackNote;
}

document.getElementById('withdraw-btn').addEventListener('click', async () => {
  const btn = document.getElementById('withdraw-btn');
  btn.textContent = 'Processing…';
  btn.disabled = true;
  await delay(1500);
  btn.disabled = false;
  btn.innerHTML = `
    <svg viewBox="0 0 20 20" fill="currentColor" width="15"><path fill-rule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clip-rule="evenodd"/></svg>
    Withdraw`;
  showToast('💰 Withdrawal initiated to your bank!', 'success');
});

/* ── INVOICE DOWNLOAD ── */
document.getElementById('download-invoice-btn')?.addEventListener('click', () => {
  const completed = JOBS.filter(j => j.status === 'completed');
  const smName = SM_USER ? `${SM_USER.firstName || ''} ${SM_USER.lastName || ''}`.trim() : 'Serviceman';
  const smId   = SM_USER?.id || '—';
  const smCode = SM_USER?.smcode || '—';
  const smPhone= SM_USER?.phone || '—';
  const now    = new Date().toLocaleDateString('en-IN', { day:'numeric', month:'long', year:'numeric' });
  const invoiceNo = 'INV-' + Date.now().toString().slice(-6);

  const totalOffline = completed.filter(j => !j.payment?.includes('Paid (Online)')).reduce((s,j) => s+(j.amount||0), 0);
  const totalOnline  = completed.filter(j =>  j.payment?.includes('Paid (Online)')).reduce((s,j) => s+(j.amount||0), 0);
  const totalPayout  = Math.round(totalOnline * 0.95);
  const grandTotal   = totalOffline + totalPayout;

  const rowsHtml = completed.length ? completed.map((j, i) => {
    const isOnline = j.payment?.includes('Paid (Online)');
    const payout = isOnline ? Math.round(j.amount * 0.95) : j.amount;
    const payBadge = isOnline
      ? `<span style="background:rgba(255,179,71,.15);color:#f59e0b;border:1px solid rgba(255,179,71,.3);padding:2px 8px;border-radius:20px;font-size:11px;font-weight:600;">💳 Online</span>`
      : `<span style="background:rgba(0,255,136,.1);color:#00ff88;border:1px solid rgba(0,255,136,.25);padding:2px 8px;border-radius:20px;font-size:11px;font-weight:600;">💵 Offline</span>`;
    const rowBg = i % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent';
    const materialCharge = smEstimateMaterial(j.estimate);
    const serviceCost    = smAgreedServiceCharge(j);
    return `
      <tr style="border-bottom:1px solid rgba(255,255,255,0.06);background:${rowBg};">
        <td style="padding:11px 14px;font-size:13px;color:#8b97a9;">${i+1}</td>
        <td style="padding:11px 14px;font-size:12px;font-family:monospace;color:#00f5ff;">${j.id}</td>
        <td style="padding:11px 14px;font-size:13px;color:#e2e8f0;">${j.service}</td>
        <td style="padding:11px 14px;font-size:13px;color:#e2e8f0;">${j.customer}</td>
        <td style="padding:11px 14px;font-size:12px;color:#8b97a9;">${j.date}</td>
        <td style="padding:11px 14px;font-size:13px;color:#e2e8f0;">₹${(j.amount||0).toLocaleString('en-IN')}</td>
        <td style="padding:11px 14px;font-size:13px;color:#a78bfa;">₹${materialCharge.toLocaleString('en-IN')}</td>
        <td style="padding:11px 14px;font-size:13px;color:#67e8f9;">₹${serviceCost.toLocaleString('en-IN')}</td>
        <td style="padding:11px 14px;">${payBadge}</td>
        <td style="padding:11px 14px;font-size:14px;font-weight:800;color:#00ff88;">₹${payout.toLocaleString('en-IN')}</td>
      </tr>`;
  }).join('') : `<tr><td colspan="10" style="text-align:center;padding:32px;color:#4a5568;font-size:13px;">No completed jobs yet.</td></tr>`;

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>NeonServe Invoice — ${invoiceNo}</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&family=Space+Grotesk:wght@700;800&display=swap" rel="stylesheet">
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Inter', sans-serif;
      background: #050810;
      color: #e2e8f0;
      min-height: 100vh;
      padding: 48px 40px;
    }
    /* Neon glow background blobs */
    body::before {
      content: '';
      position: fixed; top: -200px; left: -200px;
      width: 600px; height: 600px;
      background: radial-gradient(circle, rgba(0,245,255,0.06) 0%, transparent 70%);
      pointer-events: none; z-index: 0;
    }
    body::after {
      content: '';
      position: fixed; bottom: -200px; right: -200px;
      width: 600px; height: 600px;
      background: radial-gradient(circle, rgba(0,255,136,0.05) 0%, transparent 70%);
      pointer-events: none; z-index: 0;
    }
    .wrap { position: relative; z-index: 1; max-width: 960px; margin: 0 auto; }

    /* Header */
    .header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 36px; }
    .logo-area { display: flex; align-items: center; gap: 12px; }
    .logo-hex {
      width: 46px; height: 46px;
      background: linear-gradient(135deg, rgba(0,245,255,0.15), rgba(0,255,136,0.1));
      border: 1.5px solid rgba(0,245,255,0.35);
      border-radius: 12px;
      display: flex; align-items: center; justify-content: center;
      font-size: 22px; font-weight: 900; font-family: 'Space Grotesk', sans-serif;
      background-clip: text;
    }
    .logo-text { font-family: 'Space Grotesk', sans-serif; font-size: 22px; font-weight: 800;
      background: linear-gradient(135deg, #00f5ff, #00ff88);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .logo-sub { font-size: 12px; color: #4a5568; margin-top: 2px; }
    .invoice-meta { text-align: right; }
    .invoice-title { font-family: 'Space Grotesk', sans-serif; font-size: 28px; font-weight: 900;
      background: linear-gradient(135deg, #00f5ff, #00ff88);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 8px; }
    .invoice-meta p { font-size: 13px; color: #4a5568; line-height: 1.8; }
    .invoice-meta span { color: #8b97a9; }

    /* Divider */
    .divider { height: 1px; background: linear-gradient(90deg, transparent, rgba(0,245,255,0.3), transparent); margin: 28px 0; }

    /* Billing section */
    .billing { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 32px; }
    .bill-card {
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 14px;
      padding: 20px 22px;
    }
    .bill-card h4 { font-size: 10px; text-transform: uppercase; letter-spacing: .1em; color: #00f5ff; margin-bottom: 12px; }
    .bill-card .name { font-size: 16px; font-weight: 700; color: #f0f6ff; margin-bottom: 6px; }
    .bill-card p { font-size: 13px; color: #8b97a9; line-height: 1.9; }
    .bill-card .pill { display: inline-block; font-size: 11px; background: rgba(0,245,255,0.1); color: #00f5ff;
      border: 1px solid rgba(0,245,255,0.2); padding: 2px 10px; border-radius: 20px; margin-top: 6px; font-family: monospace; }

    /* Summary cards */
    .summary { display: grid; grid-template-columns: repeat(3,1fr); gap: 16px; margin-bottom: 32px; }
    .s-card {
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 14px;
      padding: 18px 16px;
      text-align: center;
      position: relative; overflow: hidden;
    }
    .s-card::before {
      content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
    }
    .s-card.cyan::before { background: linear-gradient(90deg, #00f5ff, transparent); }
    .s-card.green::before { background: linear-gradient(90deg, #00ff88, transparent); }
    .s-card.amber::before { background: linear-gradient(90deg, #f59e0b, transparent); }
    .s-card .s-label { font-size: 10px; text-transform: uppercase; letter-spacing: .08em; color: #4a5568; margin-bottom: 8px; }
    .s-card .s-value { font-size: 22px; font-weight: 800; }
    .s-card.cyan  .s-value { color: #00f5ff; }
    .s-card.green .s-value { color: #00ff88; }
    .s-card.amber .s-value { color: #f59e0b; }

    /* Table */
    .table-wrap { border-radius: 14px; overflow: hidden; border: 1px solid rgba(255,255,255,0.08); margin-bottom: 32px; }
    table { width: 100%; border-collapse: collapse; }
    thead tr { background: linear-gradient(135deg, rgba(0,245,255,0.12), rgba(0,255,136,0.06)); }
    thead th { padding: 13px 14px; font-size: 11px; text-align: left; font-weight: 700;
      letter-spacing: .07em; text-transform: uppercase; color: #00f5ff; border-bottom: 1px solid rgba(0,245,255,0.2); }
    .total-row { background: linear-gradient(90deg, rgba(0,255,136,0.07), rgba(0,245,255,0.05)); }
    .total-row td { padding: 14px; font-size: 14px; color: #e2e8f0; font-weight: 700; }

    /* Footer */
    .footer {
      text-align: center; font-size: 12px; color: #2d3748;
      padding-top: 20px;
      border-top: 1px solid rgba(255,255,255,0.06);
    }
    .footer span { color: #4a5568; }

    /* Watermark stamp */
    .stamp {
      position: fixed; bottom: 60px; right: 60px;
      width: 100px; height: 100px;
      border: 3px solid rgba(0,255,136,0.25);
      border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      font-size: 11px; font-weight: 800; color: rgba(0,255,136,0.25);
      text-align: center; text-transform: uppercase; letter-spacing: .1em;
      transform: rotate(-20deg);
      pointer-events: none;
    }

    @media print {
      body { padding: 24px 28px; }
      body::before, body::after { display: none; }
      .stamp { display: none; }
    }
  </style>
</head>
<body>
<div class="wrap">

  <!-- HEADER -->
  <div class="header">
    <div class="logo-area">
      <div>
        <div class="logo-text">⬡ NeonServe</div>
        <div class="logo-sub">Professional Home Services Platform</div>
      </div>
    </div>
    <div class="invoice-meta">
      <div class="invoice-title">INVOICE</div>
      <p><span>Invoice No: </span>${invoiceNo}</p>
      <p><span>Date: </span>${now}</p>
      <p><span>Status: </span><span style="color:#00ff88;font-weight:700;">GENERATED</span></p>
    </div>
  </div>

  <div class="divider"></div>

  <!-- BILLING INFO -->
  <div class="billing">
    <div class="bill-card">
      <h4>Serviceman Details</h4>
      <div class="name">${smName}</div>
      <p>
        Phone: ${smPhone}<br>
        Serviceman ID: ${smId}
      </p>
      <div class="pill">${smCode}</div>
    </div>
    <div class="bill-card">
      <h4>Issued By</h4>
      <div class="name">NeonServe Pvt. Ltd.</div>
      <p>
        Platform Commission Statement<br>
        support@neonserve.in<br>
        neon-serve.vercel.app
      </p>
    </div>
  </div>

  <!-- SUMMARY CARDS -->
  <div class="summary">
    <div class="s-card cyan">
      <div class="s-label">Total Completed Jobs</div>
      <div class="s-value">${completed.length}</div>
    </div>
    <div class="s-card green">
      <div class="s-label">Offline Collected (Cash)</div>
      <div class="s-value">₹${totalOffline.toLocaleString('en-IN')}</div>
    </div>
    <div class="s-card amber">
      <div class="s-label">Online Payout (95%)</div>
      <div class="s-value">₹${totalPayout.toLocaleString('en-IN')}</div>
    </div>
  </div>

  <!-- TABLE -->
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>#</th><th>Job ID</th><th>Service</th><th>Customer</th>
          <th>Date</th><th>Amount</th><th>Material Charge</th><th>Service Cost</th><th>Pay Mode</th><th>Your Payout</th>
        </tr>
      </thead>
      <tbody>
        ${rowsHtml}
        <tr class="total-row">
          <td colspan="9" style="text-align:right;letter-spacing:.05em;text-transform:uppercase;font-size:12px;color:#00f5ff;">Grand Total Payout</td>
          <td style="font-size:18px;font-weight:900;color:#00ff88;text-shadow:0 0 12px rgba(0,255,136,0.4);">₹${grandTotal.toLocaleString('en-IN')}</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- FOOTER -->
  <div class="footer">
    <span>This invoice is auto-generated by the NeonServe platform.</span><br>
    <span>For queries: support@neonserve.in &nbsp;|&nbsp; neon-serve.vercel.app</span><br><br>
    <span style="color:#1a2035;">Thank you for being part of NeonServe! 🙏</span>
  </div>

</div>
<div class="stamp">Verified<br>NeonServe</div>
<script>window.onload = () => window.print();<\/script>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = `NeonServe_Invoice_${invoiceNo}.html`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('📄 Invoice downloaded! Open & press Ctrl+P to save as PDF.', 'success');
});

/* ── SAFETY SCORE BREAKDOWN MODAL ── */
async function openSafetyScoreModal() {
  const modal = document.getElementById('safety-score-modal');
  const listEl = document.getElementById('ss-reviews-list');
  const avgVal = document.getElementById('ss-avg-val');
  const avgBar = document.getElementById('ss-avg-bar');
  const avgSub = document.getElementById('ss-avg-sub');

  modal.style.display = 'block';
  listEl.innerHTML = '<div style="text-align:center;padding:32px;color:#8b97a9;font-size:0.85rem;">Loading reviews…</div>';
  avgVal.textContent = '—';
  avgBar.style.width = '0%';
  avgSub.textContent = 'Fetching data…';

  // Close on backdrop click
  modal.onclick = (e) => { if (e.target === modal) modal.style.display = 'none'; };

  try {
    if (typeof NSStore === 'undefined' || typeof NSStore.getServicemanReviewDetails !== 'function' || !SM_USER?.id) {
      listEl.innerHTML = '<div style="text-align:center;padding:32px;color:#8b97a9;">No review data available.</div>';
      return;
    }

    const reviews = await NSStore.getServicemanReviewDetails(SM_USER.id);

    if (!reviews.length) {
      avgVal.textContent = '—';
      avgSub.textContent = 'No customer reviews yet';
      avgBar.style.width = '0%';
      listEl.innerHTML = '<div style="text-align:center;padding:32px;color:#8b97a9;font-size:0.85rem;">No reviews yet. Complete your first job to get rated! 🌟</div>';
      return;
    }

    const total = reviews.reduce((s, r) => s + r.score, 0);
    const avg = total / reviews.length;
    const isSafe = avg >= 5;

    avgVal.textContent = avg.toFixed(2);
    avgVal.style.color = isSafe ? '#00ff88' : '#f59e0b';
    avgBar.style.width = Math.round((avg / 8) * 100) + '%';
    avgBar.style.background = isSafe
      ? 'linear-gradient(90deg,#00f5ff,#00ff88)'
      : 'linear-gradient(90deg,#f59e0b,#ff6b6b)';
    avgSub.textContent = `${reviews.length} review${reviews.length !== 1 ? 's' : ''} · ${isSafe ? '✅ Safe (≥5)' : '⚠️ At risk (<5)'}`;

    const scoreColor = (s) => s >= 6 ? '#00ff88' : s >= 4 ? '#f59e0b' : '#ff6b6b';
    const starBar = (pts, max) => {
      const pct = Math.min(100, Math.round((pts / max) * 100));
      return `<div style="display:inline-block;width:52px;height:5px;background:rgba(255,255,255,0.1);border-radius:99px;vertical-align:middle;margin-left:6px;overflow:hidden;"><div style="width:${pct}%;height:100%;background:#f59e0b;border-radius:99px;"></div></div>`;
    };

    listEl.innerHTML = reviews.map(r => `
      <div style="padding:14px 0;border-bottom:1px solid rgba(255,255,255,0.06);">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;">
          <div style="min-width:0;">
            <div style="font-family:monospace;font-size:0.78rem;color:#00f5ff;font-weight:700;">${r.orderId}</div>
            <div style="font-size:0.85rem;font-weight:600;color:#e2e8f0;margin-top:2px;">${r.serviceName}</div>
            <div style="font-size:0.75rem;color:#8b97a9;">by ${r.customerName} · ${r.date}</div>
          </div>
          <div style="text-align:right;flex-shrink:0;">
            <div style="font-size:1.4rem;font-weight:900;color:${scoreColor(r.score)};">${r.score.toFixed(2)}</div>
            <div style="font-size:0.65rem;color:#8b97a9;">/ 8</div>
          </div>
        </div>
        <div style="margin-top:10px;display:grid;grid-template-columns:1fr 1fr;gap:6px;font-size:0.74rem;color:#8b97a9;">
          <div>Work Quality: <strong style="color:#e2e8f0;">★ ${r.q1 || '—'}/5</strong>${r.q1 ? starBar(r.q1, 5) : ''}</div>
          <div>Timeliness: <strong style="color:#e2e8f0;">${r.q2 || '—'}</strong></div>
          <div>Behaviour: <strong style="color:#e2e8f0;">★ ${r.q3 || '—'}/5</strong>${r.q3 ? starBar(r.q3, 5) : ''}</div>
          <div>Overall: <strong style="color:#e2e8f0;">${r.q4 || '—'}</strong></div>
        </div>
        ${r.comment ? `<div style="margin-top:8px;font-size:0.78rem;color:#8b97a9;font-style:italic;">"${r.comment}"</div>` : ''}
      </div>`).join('');

  } catch (e) {
    console.error('[NeonServe] Safety score modal error', e);
    listEl.innerHTML = '<div style="text-align:center;padding:32px;color:#ff6b6b;font-size:0.85rem;">Failed to load reviews. Please try again.</div>';
  }
}

/* ── 12. MESSAGES / CHAT (Real-time via Supabase) ── */
let activeOrder  = null;   // { orderId, customerName, initials, status }
let msgChannel   = null;   // active Supabase real-time channel
let pendingPhotos = [];    // base64 strings, max 2

/* Build contact list from real JOBS once they load */
async function initMessages() {
  const contactListEl = document.getElementById('contact-list');
  contactListEl.innerHTML = '<p style="color:var(--text-m);font-size:.8rem;padding:12px">Loading…</p>';

  // Wait for JOBS to be populated (they load async)
  let tries = 0;
  while (JOBS.length === 0 && tries < 20) { await delay(300); tries++; }

  // De-duplicate: one contact per unique customer
  const seen = new Set();
  const contacts = JOBS
    .filter(j => j.customer && j.id && j.status !== 'completed' && j.status !== 'cancelled')
    .filter(j => { if (seen.has(j.id)) return false; seen.add(j.id); return true; });

  if (!contacts.length) {
    contactListEl.innerHTML = '<p style="color:var(--text-m);font-size:.8rem;padding:12px">No active jobs yet.</p>';
    return;
  }

  contactListEl.innerHTML = contacts.map(j => {
    const initials = (j.customer || 'C').split(' ').map(w => w[0]).join('').toUpperCase().slice(0,2);
    const isCompleted = j.status === 'completed' || j.status === 'cancelled';
    return `
      <div class="contact-item" data-orderid="${j.id}" data-customer="${j.customer}" data-initials="${initials}" data-status="${j.status}">
        <div class="contact-avatar">${initials}</div>
        <div class="contact-body">
          <div class="contact-name">${j.customer}</div>
          <div class="contact-last" style="font-size:.72rem;color:var(--text-m)">${j.id} · ${j.service || 'Service'} · ${isCompleted ? '🔒 Closed' : '✅ Active'}</div>
        </div>
        <div class="contact-meta">
          <div class="contact-time" style="font-size:.7rem;color:var(--text-m)">${j.date?.split(',')[0] || ''}</div>
        </div>
      </div>`;
  }).join('');

  document.querySelectorAll('.contact-item').forEach(el => {
    el.addEventListener('click', () => {
      document.querySelectorAll('.contact-item').forEach(x => x.classList.remove('active'));
      el.classList.add('active');
      openChat(el.dataset.orderid, el.dataset.customer, el.dataset.initials, el.dataset.status);
    });
  });
}

/* ── MOBILE CHAT MODAL LOGIC ── */
let mcmPendingPhotos = [];

function isMobileView() { return window.innerWidth <= 768; }

function openMobileChatModal(orderId, customerName, initials, orderStatus) {
  const modal = document.getElementById('mobile-chat-modal');
  if (!modal) return;

  // Set header info
  document.getElementById('mcm-avatar').textContent = (initials || '?').slice(0,2);
  document.getElementById('mcm-name').textContent = customerName || 'Customer';
  const isCompleted = orderStatus === 'completed' || orderStatus === 'cancelled';
  document.getElementById('mcm-status').textContent = isCompleted ? '🔒 Chat closed' : '🟢 Active Job';

  // Job action buttons in header
  const actEl = document.getElementById('mcm-actions');
  const job = JOBS.find(j => j.id === orderId);
  if (actEl && job) {
    actEl.innerHTML = jobActions(job);
  }

  // Input state
  const mcmInput = document.getElementById('mcm-input');
  const mcmSend  = document.getElementById('mcm-send-btn');
  const mcmPhoto = document.getElementById('mcm-photo-btn');
  if (isCompleted) {
    mcmInput.disabled = true;
    mcmInput.placeholder = '🔒 Chat closed after service.';
    mcmSend.disabled = true;
    if (mcmPhoto) mcmPhoto.disabled = true;
  } else {
    mcmInput.disabled = false;
    mcmInput.placeholder = 'Type a message…';
    mcmSend.disabled = false;
    if (mcmPhoto) mcmPhoto.disabled = false;
  }

  // Clear & render messages
  mcmPendingPhotos = [];
  renderMcmPhotoPreview();
  const mcmMsgsEl = document.getElementById('mcm-messages');
  mcmMsgsEl.innerHTML = '<p style="color:var(--text-m);font-size:.8rem;text-align:center;padding:20px">Loading messages…</p>';

  // Slide in
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  // Load messages into modal
  NSStore.getMessages(orderId).then(msgs => {
    const myId = SM_USER?.id || '';
    mcmMsgsEl.innerHTML = msgs.map(m => buildMsgRow(m, myId, initials)).join('');
    mcmMsgsEl.scrollTop = mcmMsgsEl.scrollHeight;
  }).catch(() => {
    mcmMsgsEl.innerHTML = '<p style="color:#ff6b6b;font-size:.8rem;text-align:center;padding:20px">Could not load messages.</p>';
  });
}

function closeMobileChatModal() {
  const modal = document.getElementById('mobile-chat-modal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function renderMcmPhotoPreview() {
  const prev = document.getElementById('mcm-photo-preview');
  if (!prev) return;
  prev.innerHTML = mcmPendingPhotos.map((p, i) => `
    <div style="position:relative;display:inline-block">
      <img src="${p}" style="width:56px;height:56px;object-fit:cover;border-radius:8px;border:1px solid var(--cyan)">
      <button onclick="mcmRemovePhoto(${i})" style="position:absolute;top:-6px;right:-6px;background:#ff4757;color:#fff;border:none;border-radius:50%;width:18px;height:18px;font-size:11px;cursor:pointer;line-height:1">✕</button>
    </div>`).join('');
}

window.mcmRemovePhoto = (i) => { mcmPendingPhotos.splice(i, 1); renderMcmPhotoPreview(); };

// Back button
document.getElementById('mcm-back-btn')?.addEventListener('click', closeMobileChatModal);

// Photo button
const mcmFileInput = document.getElementById('mcm-file-input');
document.getElementById('mcm-photo-btn')?.addEventListener('click', () => mcmFileInput?.click());
mcmFileInput?.addEventListener('change', () => {
  const files = Array.from(mcmFileInput.files);
  mcmFileInput.value = '';
  if (mcmPendingPhotos.length >= 2) { showToast('Max 2 photos per message.', 'error'); return; }
  const allowed = files.slice(0, 2 - mcmPendingPhotos.length);
  allowed.forEach(file => {
    if (file.size > 100 * 1024) { showToast(`"${file.name}" exceeds 100KB limit.`, 'error'); return; }
    const reader = new FileReader();
    reader.onload = e => { mcmPendingPhotos.push(e.target.result); renderMcmPhotoPreview(); };
    reader.readAsDataURL(file);
  });
});

// Send from modal
async function mcmSendMsg() {
  if (!activeOrder) return;
  const input = document.getElementById('mcm-input');
  const text = input.value.trim();
  if (!text && mcmPendingPhotos.length === 0) return;
  if (activeOrder.status === 'completed' || activeOrder.status === 'cancelled') return;

  const btn = document.getElementById('mcm-send-btn');

  // Safety check
  if (text && !isSMInB2BChat()) {
    const vt = checkMessageViolation(text);
    if (vt) {
      input.value = '';
      const msgs = { phone_number:'🚫 Phone number blocked.', email_address:'🚫 Email blocked.', upi_id:'🚫 UPI ID blocked.', external_link:'🚫 External link blocked.', social_handle:'🚫 Social handle blocked.', forbidden_keyword:'⚠️ Message blocked — contact exchange not allowed.' };
      showToast(msgs[vt] || '🚫 Message blocked.', 'error');
      logChatViolationSM({ smId: SM_USER?.id||'unknown', smName: SM.name||'Unknown SM', orderId: activeOrder.orderId, messageText: text, violationType: vt });
      input.focus();
      return;
    }
  }

  btn.disabled = true;
  try {
    const sent = await NSStore.sendMessage({ orderId: activeOrder.orderId, senderId: SM_USER?.id||'sm', senderRole:'serviceman', text, photos:[...mcmPendingPhotos] });
    if (sent) {
      const mcmMsgsEl = document.getElementById('mcm-messages');
      const myId = SM_USER?.id||'';
      mcmMsgsEl.insertAdjacentHTML('beforeend', buildMsgRow(sent, myId, activeOrder.initials));
      mcmMsgsEl.scrollTop = mcmMsgsEl.scrollHeight;
      // Also sync to desktop chat if visible
      appendMessage(sent, activeOrder.initials);
    }
    input.value = '';
    mcmPendingPhotos = [];
    renderMcmPhotoPreview();
  } catch(e) {
    showToast('Send failed: ' + e.message, 'error');
  } finally {
    btn.disabled = false;
    input.focus();
  }
}

document.getElementById('mcm-send-btn')?.addEventListener('click', mcmSendMsg);
document.getElementById('mcm-input')?.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) mcmSendMsg(); });

// Patch openChat to also open the mobile full-screen modal on small screens
const _origOpenChat = openChat;
window.openChat = function(orderId, customerName, initials, orderStatus) {
  _origOpenChat(orderId, customerName, initials, orderStatus);
  if (isMobileView()) {
    openMobileChatModal(orderId, customerName, initials, orderStatus);
  }
}; // end window.openChat wrapper

async function openChat(orderId, customerName, initials, orderStatus) {
  // Unsubscribe from previous
  if (msgChannel) { msgChannel.unsubscribe(); msgChannel = null; }
  pendingPhotos = [];
  renderPhotoPreview();

  activeOrder = { orderId, customerName, initials, status: orderStatus };

  const emptyEl = document.getElementById('chat-empty-state');
  if (emptyEl) emptyEl.style.display = 'none';
  document.getElementById('chat-win-avatar').textContent = initials;
  document.getElementById('chat-win-name').textContent = customerName;

  // Render job actions in header
  const actionsContainer = document.querySelector('.chat-win-actions');
  const job = JOBS.find(j => j.id === orderId);
  if (actionsContainer && job) {
    const callBtnHtml = `<button class="sm-icon-btn" title="Call"><svg viewBox="0 0 20 20" fill="currentColor" width="16"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/></svg></button>`;
    actionsContainer.innerHTML = jobActions(job) + callBtnHtml;
  }

  const isCompleted = orderStatus === 'completed' || orderStatus === 'cancelled';
  document.getElementById('chat-win-status').textContent = isCompleted ? '🔒 Chat closed (service ended)' : '🟢 Active Job';

  // Block / unblock input
  const inputRow = document.getElementById('chat-input-row');
  const chatInput = document.getElementById('chat-input');
  const sendBtn = document.getElementById('chat-send-btn');
  const photoBtn = document.getElementById('chat-photo-btn');

  if (isCompleted) {
    chatInput.disabled = true;
    chatInput.placeholder = '🔒 Messaging closed after service completion.';
    sendBtn.disabled = true;
    if (photoBtn) photoBtn.disabled = true;
    inputRow.style.opacity = '0.45';
  } else {
    chatInput.disabled = false;
    chatInput.placeholder = 'Type a message…';
    sendBtn.disabled = false;
    if (photoBtn) photoBtn.disabled = false;
    inputRow.style.opacity = '1';
  }

  // Load existing messages
  const msgs = await NSStore.getMessages(orderId);
  renderMessages(msgs, initials);

  // Subscribe to new messages — skip own messages (already shown after send)
  msgChannel = NSStore.subscribeToMessages(orderId, (newMsg) => {
    if (newMsg.senderrole === 'serviceman') return;
    appendMessage(newMsg, initials);
  });
}

function renderMessages(msgs, initials) {
  const msgsEl = document.getElementById('chat-messages');
  const myId = SM_USER?.id || '';
  msgsEl.innerHTML = msgs.map(m => buildMsgRow(m, myId, initials)).join('');
  msgsEl.scrollTop = msgsEl.scrollHeight;
}

function appendMessage(msg, initials) {
  const myId = SM_USER?.id || '';
  const msgsEl = document.getElementById('chat-messages');
  msgsEl.insertAdjacentHTML('beforeend', buildMsgRow(msg, myId, initials || activeOrder?.initials || 'C'));
  msgsEl.scrollTop = msgsEl.scrollHeight;
}

function buildMsgRow(m, myId, initials) {
  // System safety warning — render as full-width alert banner
  if (m.senderrole === 'system' || m.senderid === 'system') {
    const t = m.createdat ? new Date(m.createdat).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'}) : '';
    return `<div style="width:100%;margin:6px 0;padding:10px 14px;border-radius:10px;background:rgba(255,77,77,0.10);border:1.5px solid rgba(255,77,77,0.3);color:#ff9999;font-size:.8rem;line-height:1.5;display:flex;align-items:flex-start;gap:8px;"><span style="font-size:1rem;flex-shrink:0;">🛡️</span><div style="flex:1;"><div>${m.text||''}</div><div style="font-size:.65rem;color:rgba(255,153,153,0.6);margin-top:4px;">${t} · NeonServe Safety</div></div></div>`;
  }
  const isSupport = m.senderrole === 'support' || m.senderrole === 'admin';
  if (isSupport) {
    const time = m.createdat ? new Date(m.createdat).toLocaleTimeString('en-IN', {hour:'2-digit', minute:'2-digit'}) : '';
    const photosHtml = (m.photos || []).map(p => `<img src="${p}" style="max-width:160px;max-height:120px;border-radius:8px;margin-top:4px;display:block;cursor:pointer" onclick="window.open('${p}','_blank')">`).join('');
    const bubbleStyle = 'background:rgba(255,51,102,0.15); border:1px solid rgba(255,51,102,0.3);';
    return `<div style="display:flex;gap:8px;align-items:flex-end;flex-direction:row;margin:8px 0;"><div style="width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,#ff3366,#ff0055);display:flex;align-items:center;justify-content:center;font-size:.85rem;font-weight:700;color:#fff;flex-shrink:0;">🛡️</div><div style="max-width:65%;display:flex;flex-direction:column;gap:2px;">${m.text ? `<div style="${bubbleStyle}border-radius:12px;padding:8px 12px;font-size:.87rem;color:#fff;box-shadow: 0 4px 12px rgba(255,51,102,0.15);"><strong style="color:#ff3366;font-size:.72rem;display:block;margin-bottom:2px;letter-spacing:0.5px;">🛡️ SUPPORT TEAM</strong>${m.text}</div>` : ''}${photosHtml}<div style="font-size:.68rem;color:#ff99bb;margin-left:4px;">${time}</div></div></div>`;
  }
  const isMe = m.senderid === myId || m.senderrole === 'serviceman';
  const side = isMe ? 'me' : 'them';
  const avatar = isMe ? (SM_USER?.firstName?.[0] || 'S') : (initials?.[0] || 'C');
  const time = m.createdat ? new Date(m.createdat).toLocaleTimeString('en-IN', {hour:'2-digit', minute:'2-digit'}) : '';
  const photosHtml = (m.photos || []).map(p => `<img src="${p}" style="max-width:160px;max-height:120px;border-radius:8px;margin-top:4px;display:block;cursor:pointer" onclick="window.open('${p}','_blank')">`).join('');
  return `<div class="msg-row ${side}"><div class="msg-avatar ${side}">${avatar}</div><div>${m.text ? `<div class="msg-bubble ${side}">${m.text}</div>` : ''}${photosHtml}<div class="msg-time">${time}</div></div></div>`;
}

/* Photo upload */
function renderPhotoPreview() {
  let prev = document.getElementById('photo-preview-row');
  if (!prev) {
    prev = document.createElement('div');
    prev.id = 'photo-preview-row';
    prev.style.cssText = 'display:flex;gap:8px;padding:6px 12px;flex-wrap:wrap;';
    document.getElementById('chat-input-row').before(prev);
  }
  prev.innerHTML = pendingPhotos.map((p, i) => `
    <div style="position:relative;display:inline-block">
      <img src="${p}" style="width:56px;height:56px;object-fit:cover;border-radius:8px;border:1px solid var(--cyan)">
      <button onclick="removePhoto(${i})" style="position:absolute;top:-6px;right:-6px;background:#ff4757;color:#fff;border:none;border-radius:50%;width:18px;height:18px;font-size:11px;cursor:pointer;line-height:1">✕</button>
    </div>`).join('');
}

window.removePhoto = (i) => { pendingPhotos.splice(i, 1); renderPhotoPreview(); };

/* Attach photo button — injected into HTML input row */
(function injectPhotoBtn() {
  const row = document.getElementById('chat-input-row');
  if (!row || document.getElementById('chat-photo-btn')) return;
  const btn = document.createElement('button');
  btn.id = 'chat-photo-btn';
  btn.className = 'chat-send-btn';
  btn.style.cssText = 'background:rgba(0,245,255,.12);margin-right:4px;';
  btn.title = 'Attach photo (max 2, max 100KB each)';
  btn.innerHTML = `<svg viewBox="0 0 20 20" fill="currentColor" width="17"><path fill-rule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clip-rule="evenodd"/></svg>`;
  const input = document.getElementById('chat-input');
  row.insertBefore(btn, input);

  const fileIn = document.createElement('input');
  fileIn.type = 'file'; fileIn.accept = 'image/*'; fileIn.multiple = true; fileIn.style.display = 'none';
  fileIn.id = 'chat-file-input';
  document.body.appendChild(fileIn);

  btn.addEventListener('click', () => fileIn.click());
  fileIn.addEventListener('change', () => {
    const files = Array.from(fileIn.files);
    fileIn.value = '';
    if (pendingPhotos.length >= 2) { showToast('Max 2 photos per message.', 'error'); return; }
    const allowed = files.slice(0, 2 - pendingPhotos.length);
    allowed.forEach(file => {
      if (file.size > 100 * 1024) { showToast(`"${file.name}" exceeds 100KB limit.`, 'error'); return; }
      const reader = new FileReader();
      reader.onload = e => { pendingPhotos.push(e.target.result); renderPhotoPreview(); };
      reader.readAsDataURL(file);
    });
  });
})();

/* ── CHAT SAFETY ENGINE ── */
// Detects phone numbers and forbidden keywords in regular customer chats.
// Serviceman CAN share numbers freely in PG/Hostel job chats (B2B context).
// =================================================================
// NEONSERVE CHAT SAFETY ENGINE v2 — Comprehensive Contact Filter
// =================================================================

// 1. Phone — all Indian mobile formats with spaces/dashes/dots
const PHONE_REGEX_SM = /(?<!\d)(\+91[\s\-.]?|91[\s\-.]?|0)?[6-9]\d[\s\-.]?\d{2}[\s\-.]?\d{2}[\s\-.]?\d{2}[\s\-.]?\d{2}(?!\d)/;

// 2. Email — plain and obfuscated (user at gmail dot com)
const EMAIL_REGEX_SM = /[a-zA-Z0-9._%+\-]+\s*(@|\[at\]|\(at\)|\bat\b)\s*[a-zA-Z0-9.\-]+\s*(\.|\bdot\b)\s*[a-zA-Z]{2,}/i;

// 3. UPI IDs — user@paytm, user@phonepe, user@gpay etc.
const UPI_REGEX_SM = /[a-zA-Z0-9.\-_+]+@(paytm|upi|phonepe|gpay|ybl|ibl|oksbi|okicici|okhdfcbank|pytm|apl|okaxis|freecharge|airtel|jio|sbi|icici|hdfc|kotak|np|rbl)/i;

// 4. External URLs — wa.me, t.me, bit.ly, any http link
const URL_REGEX_SM = /(?:https?:\/\/|www\.)\w[\w\-.]+\.[a-z]{2,}|(?:wa\.me|t\.me|fb\.com|ig\.me|bit\.ly|tinyurl\.com|goo\.gl)[\s\/]/i;

// 5. Social handles — @username pattern
const SOCIAL_HANDLE_REGEX_SM = /(?<![a-zA-Z])@[a-zA-Z][a-zA-Z0-9._]{2,}/;

// 6. Forbidden keywords — all natural language bypass attempts
const CHAT_FORBIDDEN_KEYWORDS_SM = [
  // Phone/contact requests
  /\bcall me\b/i, /\bphone\s*(number|no|num|#)\b/i,
  /\bmobile\s*(number|no|num)\b/i, /\bmy\s*(number|num|no|contact|mobile|phone)\b/i,
  /\bcontact\s*(me|number|no|detail)\b/i,
  /\b(give|send|share)\s*(me\s+)?your\s*(number|no|contact|mobile)\b/i,
  // WhatsApp
  /\bwhatsapp\s*(no|number|num|id|link|me|pe|par|karo)\b/i,
  /\bwatsapp\b/i, /\bwtsapp\b/i, /\bwsp\b/i, /\bwa\.me\b/i,
  // Telegram / Signal
  /\btelegram\s*(id|username|handle|pe|me)\b/i, /\bt\.me\/\w/i,
  /\bsignal\s*(app|me|number|id)\b/i,
  // Instagram / Facebook
  /\binstagram\s*(id|handle|pe|link|me|username)\b/i,
  /\b(insta|ig)\s*(id|handle|pe|username|me|link)\b/i,
  /\bfacebook\s*(id|me|pe|link|profile)\b/i, /\bfb\.me\b/i,
  // Email requests
  /\b(gmail|yahoo|hotmail|outlook)\s*(id|address|de|send|share|dena)\b/i,
  /\bemail\s*(me|karo|kar|de|id|address|bhejo)\b/i,
  /\bmy\s*(gmail|yahoo|email|mail|id)\b/i,
  /\bsend\s*(on|to)\s*(gmail|yahoo|email|mail|whatsapp)\b/i,
  // Off-platform deals
  /\bdirect\s*(deal|payment|pay|contact|book)\b/i,
  /\boff\s*(platform|app|line)\b/i,
  /\boutside\s*(app|platform|neonserve|the\s*app)\b/i,
  /\bcash\s*(deal|payment|direct)\b/i,
  /\bbahar\s*(se|pay|deal|contact|karo)\b/i,
  /\b(seedha|sidha|direct)\s*(deal|pay|le|lo)\b/i,
  // Reach/ping me
  /\b(reach|ping|text|hmu)\s*me\b/i, /\bdm\s*me\b/i,
  /\bpersonal\s*(chat|message|contact)\b/i,
  /\bmessage\s*me\s*(outside|directly)\b/i,
];

// Master check — returns violation type or null
function checkMessageViolation(text) {
  if (!text) return null;
  if (PHONE_REGEX_SM.test(text))                               return 'phone_number';
  if (EMAIL_REGEX_SM.test(text))                               return 'email_address';
  if (UPI_REGEX_SM.test(text))                                 return 'upi_id';
  if (URL_REGEX_SM.test(text))                                 return 'external_link';
  if (SOCIAL_HANDLE_REGEX_SM.test(text)) {
    // Whitelist "@support" (case-insensitive) so summon command isn't blocked as a social handle
    const cleanText = text.replace(/@support\b/gi, '').trim();
    if (SOCIAL_HANDLE_REGEX_SM.test(cleanText)) return 'social_handle';
  }
  if (CHAT_FORBIDDEN_KEYWORDS_SM.some(kw => kw.test(text)))   return 'forbidden_keyword';
  return null;
}


function isSMInB2BChat() {
  if (!activeOrder) return false;
  const job = JOBS.find(j => j.id === activeOrder.orderId);
  if (!job) return false;
  return job.type === 'PG Job' || job.type === 'Hostel Job';
}

async function logChatViolationSM({ smId, smName, orderId, messageText, violationType }) {
  try {
    if (typeof NSStore === 'undefined' || !NSStore.supabase) return;
    await NSStore.supabase.from('chat_violations').insert([{
      sm_id:          smId,
      sm_name:        smName,
      order_id:       orderId,
      message_text:   messageText,
      violation_type: violationType,
      sender_role:    'serviceman',
      violated_at:    new Date().toISOString(),
      reviewed:       false,
    }]);
  } catch(e) {
    console.error('[NeonServe] Chat violation log failed:', e.message);
  }
}

async function sendMsg() {
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  if (!activeOrder || (!text && pendingPhotos.length === 0)) return;
  if (activeOrder.status === 'completed' || activeOrder.status === 'cancelled') return;

  const btn = document.getElementById('chat-send-btn');

  // Safety check: block in regular customer chats only (not PG/Hostel)
  if (text && !isSMInB2BChat()) {
    const violationType = checkMessageViolation(text);

    if (violationType) {
      input.value = '';
      const msgs = {
        phone_number:     '🚫 Phone number blocked. This violation has been logged.',
        email_address:    '🚫 Email address blocked. Share no personal info in chat.',
        upi_id:           '🚫 UPI/Payment ID blocked. All payments go through platform.',
        external_link:    '🚫 External link blocked. No off-platform communication.',
        social_handle:    '🚫 Social media handle blocked. Violation has been logged.',
        forbidden_keyword:'⚠️ Message blocked — contact exchange is not allowed in chat.',
      };
      showToast(msgs[violationType] || '🚫 Message blocked. Violation logged.', 'error');

      // Log to admin panel
      logChatViolationSM({
        smId:          SM_USER?.id || 'unknown',
        smName:        SM.name || 'Unknown SM',
        orderId:       activeOrder.orderId,
        messageText:   text,
        violationType: violationType,
      });

      // Show warning ONLY locally to violating SM (not saved to DB)
      const warnMap = {
        phone_number:    '🚨 [NeonServe Warning] Phone number blocked. Sharing contact details may result in a permanent ban.',
        email_address:   '🚨 [NeonServe Warning] Email address blocked. Do not share personal contact info.',
        upi_id:          '🚨 [NeonServe Warning] UPI ID blocked. All payments must be made through the platform.',
        external_link:   '🚨 [NeonServe Warning] External link blocked. No off-platform communication allowed.',
        social_handle:   '🚨 [NeonServe Warning] Social media handle blocked. This violation has been reported.',
        forbidden_keyword:'⚠️ [NeonServe Warning] Your message was blocked. Contact exchange keywords are not allowed.',
      };
      appendMessage(
        { senderid:'system', senderrole:'system', text: warnMap[violationType] || '🚨 Message blocked.', createdat: new Date().toISOString(), photos:[] },
        activeOrder.initials
      );

      input.focus();
      return;
    }
  }

  btn.disabled = true;
  try {
    const sent = await NSStore.sendMessage({
      orderId:    activeOrder.orderId,
      senderId:   SM_USER?.id || 'sm',
      senderRole: 'serviceman',
      text,
      photos:     [...pendingPhotos],
    });
    if (sent) appendMessage(sent, activeOrder.initials);
    input.value = '';
    pendingPhotos = [];
    renderPhotoPreview();
  } catch(e) {
    showToast('Send failed: ' + e.message, 'error');
  } finally {
    btn.disabled = false;
    input.focus();
  }
}

document.getElementById('chat-send-btn').addEventListener('click', sendMsg);
document.getElementById('chat-input').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) sendMsg(); });

document.getElementById('chat-search').addEventListener('input', e => {
  const q = e.target.value.toLowerCase();
  document.querySelectorAll('.contact-item').forEach(el => {
    el.style.display = el.dataset.customer?.toLowerCase().includes(q) ? '' : 'none';
  });
});

// Initialize messages when switching to that panel
document.querySelectorAll('.sm-nav-item[data-panel="messages"]').forEach(btn => {
  btn.addEventListener('click', () => { if (JOBS.length >= 0) initMessages(); });
});

/* ── 13. PROFILE FORMS ── */
document.getElementById('prof-form').addEventListener('submit', async e => {
  e.preventDefault();
  const btn = e.submitter;
  btn.textContent = 'Saving'; btn.disabled = true;
  
  const fn = document.getElementById('pf-fn').value.trim();
  const vsel = document.getElementById('pf-vehicle');
  const vval = (SM.spec === 'Relocation' && vsel) ? vsel.value : null;
  const ln = document.getElementById('pf-ln').value.trim();
  const fullName = fn + ' ' + ln;
  const ph = document.getElementById('pf-ph').value.trim();
  const em = document.getElementById('pf-em').value.trim();
  const addr = document.getElementById('pf-addr').value.trim();

  try {
    if (typeof NSStore !== 'undefined' && NSStore.updateServiceman) {
      let updateData = { name: fullName.trim(), phone: ph, email: em };
      if (vval) updateData.vehicleType = vval;
      const success = await NSStore.updateServiceman(SM.id, updateData);
      if (!success) throw new Error('Database update rejected');
    }

    // Update in-memory state
    SM.name = fullName.trim();
    SM.phone = ph;
    SM.email = em;
    if (vval) SM.vehicleType = vval;

    // Update UI elements
    setEl('prof-name-disp', SM.name);
    setEl('sm-name-sidebar', SM.name);

    // Update local storage session cache
    if (localStorage.getItem('ns_sm_user')) {
      try { 
        let parsed = JSON.parse(localStorage.getItem('ns_sm_user'));
        parsed.name = SM.name;
        parsed.phone = SM.phone;
        parsed.email = SM.email;
        localStorage.setItem('ns_sm_user', JSON.stringify(parsed));
      } catch(err){}
    }

    showToast('✅ Profile saved successfully!', 'success');
  } catch (err) {
    console.error('Error saving profile:', err);
    showToast('❌ Failed to save profile.', 'error');
  }

  btn.textContent = 'Save Changes'; btn.disabled = false;
});

document.getElementById('prof-pro-form').addEventListener('submit', async e => {
  e.preventDefault();
  const btn = e.submitter;
  btn.textContent = 'Saving…'; btn.disabled = true;

  // Scrape modified data
  
  const spec  = document.getElementById('pf-cat').value;
  const vehicle = document.getElementById('pf-vehicle')?.value || '';
  const slots = [...document.querySelectorAll('#pf-slots-grid input[type="checkbox"]:checked')].map(cb => cb.value);

  const pincs = [...document.querySelectorAll('#pf-pincodes-list .pf-pin-chip')].map(c => c.dataset.pin);
  // Build pincs_with_city — [{pincode, city, area}] — powers city broadcast matching
  const pincsWithCity = [...document.querySelectorAll('#pf-pincodes-list .pf-pin-chip')].map(c => {
    const pincode = c.dataset.pin;
    const city = c.dataset.city ||
      SM_PINCITY_MAP[pincode] ||
      (typeof NSStore !== 'undefined' && NSStore.resolveCityFromPincode ? NSStore.resolveCityFromPincode(pincode) : '') ||
      '';
    const area = c.dataset.area || (SM_PINDATA[pincode] || '');
    return { pincode, city, area };
  });
  const skills = document.getElementById('pf-skills')?.value?.trim() || '';
  const exp    = document.getElementById('pf-exp')?.value?.trim()    || '';
  const rate   = document.getElementById('pf-rate')?.value?.trim()   || '';
  const bio    = document.getElementById('pf-bio')?.value?.trim()    || '';

  try {
    // ── Save to Supabase ──
    if (typeof NSStore !== 'undefined' && NSStore.updateServiceman) {
      const updates = { spec, slots, pincs, pincs_with_city: pincsWithCity };
      if (skills) updates.skills = skills;
      if (exp)    updates.experience = exp;
      if (rate)   updates.hourlyRate = rate;
      if (bio)    updates.bio = bio;

      const success = await NSStore.updateServiceman(SM.id, updates);
      if (!success) throw new Error('Database update rejected');
    }

    // Update in-memory state
    SM.spec  = spec;
    SM.slots = slots;
    SM.pincs = pincs;
    SM.pincsWithCity = pincsWithCity;

    // Update localStorage session cache
    try {
      let parsed = JSON.parse(localStorage.getItem('ns_sm_user') || '{}');
      parsed.spec  = spec;
      parsed.slots = slots;
      parsed.pincs = pincs;
      parsed.pincs_with_city = pincsWithCity;
      localStorage.setItem('ns_sm_user', JSON.stringify(parsed));
    } catch(err) {}

    showToast('✅ Professional details saved!', 'success');
  } catch(err) {
    console.error('Error saving professional details:', err);
    showToast('❌ Failed to save — ' + (err.message || 'try again'), 'error');
  }

  btn.textContent = 'Update Profile'; btn.disabled = false;
});

/* Pincode Auto-Fill & Add Logic */
const SM_PINDATA = {
  '400058': 'Andheri West', '400051': 'Bandra East', '400001': 'Fort / CST',
  '400070': 'Kurla West',   '400002': 'Kalbadevi',   '400069': 'Andheri East',
  '400053': 'Andheri West (Ext)', '400052': 'Khar West', '400050': 'Bandra West',
  '395006': 'Varachha, Surat', '395010': 'Ghod Dod Road, Surat',
  '388315': 'Dharampur, Anand', '388001': 'Anand Town', '388120': 'Anklav, Anand',
  '388430': 'Borsad, Anand', '110001': 'Connaught Place, New Delhi',
  '110011': 'Rashtrapati Bhawan, New Delhi', '110020': 'Okhla, New Delhi',
  '560001': 'Bangalore G.P.O., Bengaluru', '560008': 'Halasuru, Bengaluru',
  '560037': 'Marathahalli, Bengaluru', '600001': 'Chennai G.P.O., Chennai',
  '700001': 'Kolkata G.P.O., Kolkata'
};

// Maps pincode → resolved city name (separate from area text)
const SM_PINCITY_MAP = {
  '400058':'Mumbai','400051':'Mumbai','400001':'Mumbai','400070':'Mumbai',
  '400002':'Mumbai','400069':'Mumbai','400053':'Mumbai','400052':'Mumbai','400050':'Mumbai',
  '395006':'Surat','395010':'Surat',
  '388315':'Anand','388001':'Anand','388120':'Anand','388430':'Anand',
  '110001':'New Delhi','110011':'New Delhi','110020':'New Delhi',
  '560001':'Bengaluru','560008':'Bengaluru','560037':'Bengaluru',
  '600001':'Chennai','700001':'Kolkata',
};

const pinIn = document.getElementById('pf-pin-input');
const pinArea = document.getElementById('pf-pin-area');
const pinAdd = document.getElementById('pf-pin-add');
const pinList = document.getElementById('pf-pincodes-list');

pinIn.addEventListener('input', async e => {
  const val = e.target.value.replace(/\D/g, '');
  e.target.value = val;
  if (val.length === 6) {
    if (SM_PINDATA[val]) {
      pinArea.value = SM_PINDATA[val];
      pinAdd.disabled = false;
    } else {
      pinArea.value = 'Resolving Area...';
      pinAdd.disabled = true;
      try {
        const r = await fetch(`https://api.postalpincode.in/pincode/${val}`);
        const data = await r.json();
        if (data && data[0] && data[0].Status === 'Success') {
          const post = data[0].PostOffice[0];
          const areaName = `${post.Name}, ${post.District}`;
          const cityName = post.District || post.Division || post.Block || '';
          if (pinIn.value === val) {
            pinArea.value = areaName;
            pinAdd.disabled = false;
            SM_PINDATA[val] = areaName;
            if (cityName) SM_PINCITY_MAP[val] = cityName;
          }
          return;
        }
      } catch (err) {
        console.warn("Postal API failed, trying fallback", err);
      }
      
      // Fallback to resolveCityFromPincode
      if (typeof NSStore !== 'undefined' && NSStore.resolveCityFromPincode) {
        const city = NSStore.resolveCityFromPincode(val);
        if (city) {
          const fallbackArea = `Designated Area (${city})`;
          if (pinIn.value === val) {
            pinArea.value = fallbackArea;
            pinAdd.disabled = false;
            SM_PINDATA[val] = fallbackArea;
            SM_PINCITY_MAP[val] = city;
          }
          return;
        }
      }
      
      if (pinIn.value === val) {
        pinArea.value = 'Unknown Area';
        pinAdd.disabled = true;
      }
    }
  } else {
    pinArea.value = '';
    pinAdd.disabled = true;
  }
});

pinAdd.addEventListener('click', () => {
  const val = pinIn.value.trim();
  const area = pinArea.value.trim();
  if (!val || val.length !== 6) { showToast('Enter a valid 6-digit pincode', 'warn'); return; }
  // avoid duplicates
  if ([...pinList.querySelectorAll('.pf-pin-chip')].some(c => c.dataset.pin === val)) {
    showToast('Pincode already added', 'warn'); return;
  }
  // Resolve city for this pincode
  const city = SM_PINCITY_MAP[val] ||
    (typeof NSStore !== 'undefined' && NSStore.resolveCityFromPincode ? NSStore.resolveCityFromPincode(val) : '') ||
    '';
  const span = document.createElement('span');
  span.className = 'pf-pin-chip';
  span.dataset.pin = val;
  span.dataset.city = city;  // store city on chip for profile save
  span.dataset.area = area;
  span.innerHTML = `${val} — ${area} <button type="button" class="rm-pin">✕</button>`;
  pinList.appendChild(span);
  pinIn.value = '';
  pinArea.value = '';
  pinAdd.disabled = true;
});

// Remove pincode — chip removal is instant in UI; profile save persists the change
pinList.addEventListener('click', e => {
  if (e.target.classList.contains('rm-pin')) {
    e.target.parentElement.remove();
  }
});

/* RATE CARD LOGIC */
const SM_RATE_CARD_PROBLEMS = {
  'Electrical': [
    { id: 'elec_1',  title: 'Ceiling Fan Installation',         priceRange: '₹300 – ₹450',       defaultPrice: 375,  remark: 'Customer fan + basic wiring' },
    { id: 'elec_2',  title: 'Ceiling Fan Repair / Speed Fix',   priceRange: '₹200 – ₹350',       defaultPrice: 275,  remark: 'Capacitor, bearing, wiring check' },
    { id: 'elec_3',  title: 'Wall Fan / Exhaust Fan Fitting',   priceRange: '₹250 – ₹400',       defaultPrice: 325,  remark: 'Customer provided' },
    { id: 'elec_4',  title: 'Tube Light / LED Light Fitting',   priceRange: '₹120 – ₹200 /light',defaultPrice: 160,  remark: 'Simple point + fitting' },
    { id: 'elec_5',  title: 'Fancy Light / Chandelier Fitting', priceRange: '₹350 – ₹700',       defaultPrice: 525,  remark: 'Size & height dependent' },
    { id: 'elec_6',  title: 'Switch / Socket Replacement',      priceRange: '₹80 – ₹150 /piece', defaultPrice: 115,  remark: '5A or 15A normal switch' },
    { id: 'elec_7',  title: 'New Switch Board Installation',    priceRange: '₹600 – ₹1200',      defaultPrice: 900,  remark: '4–8 switches (board by customer)' },
    { id: 'elec_8',  title: 'Power Point (15A) Installation',   priceRange: '₹350 – ₹550',       defaultPrice: 450,  remark: 'For AC, geyser, fridge etc.' },
    { id: 'elec_9',  title: 'Fault Finding + Repair',           priceRange: '₹250 – ₹500',       defaultPrice: 375,  remark: 'Per visit (fixed within 1 hour)' },
    { id: 'elec_10', title: 'Full Room Wiring (new points)',    priceRange: '₹900 – ₹1800 /room',defaultPrice: 1350, remark: '4–6 points, labour only' },
    { id: 'elec_11', title: 'Inverter / Battery Connection',    priceRange: '₹600 – ₹1200',      defaultPrice: 900,  remark: 'Connection & testing' },
    { id: 'elec_12', title: 'MCB / Main Switch Change',         priceRange: '₹350 – ₹650',       defaultPrice: 500,  remark: 'Customer MCB provided' },
    { id: 'elec_13', title: 'Geyser / AC Wiring & Point',      priceRange: '₹500 – ₹900',       defaultPrice: 700,  remark: 'Heavy duty labour only' },
    { id: 'elec_14', title: 'Motor / Pump Connection',          priceRange: '₹400 – ₹750',       defaultPrice: 575,  remark: 'Connection, testing & safety check' },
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

function renderRateCard() {
  const problems = SM_RATE_CARD_PROBLEMS[SM.spec] || SM_RATE_CARD_PROBLEMS['Electrical'];
  const listEl = document.getElementById('rate-card-list');
  if(!listEl) return;
  // Retrieve custom rates from storage if any
  let customRates = {};
  const storedSM = localStorage.getItem('ns_sm_user');
  if(storedSM) {
    try { customRates = JSON.parse(storedSM).rates || {}; } catch(e){}
  }
  
  listEl.innerHTML = problems.map(p => {
    const val = customRates[p.id] || '';
    return `
      <div class="form-group" style="margin-bottom:12px">
        <label for="rc-${p.id}" style="display:flex; justify-content:space-between">
          <span>${p.title}</span><span style="color:var(--text-m);font-weight:400;font-size:0.75rem">Custom price (₹)</span>
        </label>
        <input type="number" id="rc-${p.id}" data-rcid="${p.id}" value="${val}" placeholder="${p.defaultPrice}" min="50" style="background:rgba(0,0,0,0.2)"/>
      </div>
    `;
  }).join('');
}
// wait for DOM to load fully
setTimeout(renderRateCard, 100);

document.getElementById('rate-card-form')?.addEventListener('submit', async e => {
  e.preventDefault();
  const btn = e.submitter;
  btn.textContent = 'Saving...'; btn.disabled = true;
  
  const savedRates = {};
  document.querySelectorAll('#rate-card-list input').forEach(inp => {
    savedRates[inp.dataset.rcid] = Number(inp.value) || 0;
  });

  const storedSM = localStorage.getItem('ns_sm_user');
  if(storedSM) {
    try {
      const parsed = JSON.parse(storedSM);
      parsed.rates = Object.assign({}, parsed.rates || {}, savedRates);
      localStorage.setItem('ns_sm_user', JSON.stringify(parsed));
    } catch(e){}
  }
  
  await delay(800);
  btn.textContent = 'Save Pricing'; btn.disabled = false;
  showToast('✅ Rate card prices updated successfully!', 'success');
});

document.getElementById('avail-toggle').addEventListener('change', async e => {
  isOnline = e.target.checked;
  document.getElementById('sm-online-toggle').classList.toggle('offline', !isOnline);
  document.getElementById('sm-online-label').textContent = isOnline ? 'Online' : 'Offline';
  document.getElementById('avail-status-txt').textContent = isOnline ? 'Currently accepting new jobs' : 'Not accepting new jobs';
  showToast(isOnline ? '✅ You are now Online' : '⏸ You are now Offline', isOnline ? 'success' : 'warn');

  // Persist to Supabase so booking engine respects offline status
  if (typeof NSStore !== 'undefined' && NSStore.supabase && SM_USER && SM_USER.id) {
    try {
      await NSStore.supabase.from('servicemen').update({ is_online: isOnline }).eq('id', SM_USER.id);
    } catch (e) {
      console.error('Failed to update availability in Supabase', e);
    }
  }
});

/* ── 14. 3D TILT ── */
document.querySelectorAll('.tilt-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width/2) / (r.width/2) * 6;
    const y = -(e.clientY - r.top  - r.height/2) / (r.height/2) * 6;
    card.style.transform = `perspective(700px) rotateX(${y}deg) rotateY(${x}deg) translateY(-3px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transition = 'transform .5s cubic-bezier(.4,0,.2,1)';
    card.style.transform = '';
    setTimeout(() => { card.style.transition = ''; }, 500);
  });
});

/* ── 15. LOGOUT ── */
document.getElementById('sm-logout-btn').addEventListener('click', () => {
  showToast('👋 Logging out…', 'info');
  setTimeout(() => {
    localStorage.removeItem('ns_sm_user');
    localStorage.removeItem('ns_user');
    localStorage.removeItem('ns_session_serviceman');
    localStorage.removeItem('ns_session_customer');
    window.location.href = 'index.html';
  }, 1200);
});

/* Cross-tab session guard: if another tab changes auth state, redirect away */
window.addEventListener('storage', (e) => {
  if (
    e.key === 'ns_sm_user' ||
    e.key === 'ns_user' ||
    e.key === 'ns_session_serviceman' ||
    e.key === 'ns_session_customer'
  ) {
    // If ns_sm_user was removed or changed to a different user in another tab, log out here too
    const smNow = localStorage.getItem('ns_session_serviceman') || localStorage.getItem('ns_sm_user');
    if (!smNow) {
      // Session was cleared in another tab — redirect to home
      window.location.href = 'index.html';
    } else {
      try {
        const parsed = JSON.parse(smNow);
        if (SM_USER && parsed.id !== SM_USER.id) {
          // A different serviceman logged in from another tab — force reload
          window.location.href = 'index.html';
        }
      } catch(e) { window.location.href = 'index.html'; }
    }
  }
});

/* ── 16. UTILS ── */
function statusClass(s) {
  const map = {
    pending: 'badge-amber',
    assigned: 'badge-blue',
    city_broadcast: 'badge-blue',
    accepted_by_sm: 'badge-blue',
    estimated: 'badge-blue',
    bargaining: 'badge-amber',
    counter_bargaining: 'badge-blue',
    estimate_accepted: 'badge-green',
    awaiting_arrival_confirm: 'badge-blue',
    arrival_disputed: 'badge-amber',
    arrival_confirmed: 'badge-amber',
    final_price_sent: 'badge-blue',
    awaiting_completion: 'badge-blue',
    upcoming: 'badge-blue',
    ongoing: 'badge-blue',
    completed: 'badge-green',
    awaiting_cancellation_payment: 'badge-red',
    cancelled: 'badge-red',
  };
  return map[s] || 'badge-blue';
}
function statusBadge(s) { return statusClass(s); }
function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function statusLabel(s) {
  const labels = {
    upcoming: 'Ongoing',
    ongoing: 'In Progress',
    pending: 'Pending',
    city_broadcast: '📡 City Broadcast',
    completed: 'Completed',
    awaiting_cancellation_payment: 'Cancel Payment Due',
    cancelled: 'Cancelled',
    bargaining: 'Bargaining',
    assigned: 'Assigned',
    estimate_accepted: 'Estimate Accepted',
    awaiting_arrival_confirm: 'Awaiting Arrival',
    arrival_disputed: 'Arrival Disputed',
    arrival_confirmed: 'Providing Final Price',
    final_price_sent: 'Final Price Sent',
    awaiting_completion: 'Ready to Complete',
    estimated: 'Estimate Sent',
    counter_bargaining: 'Counter Offer',
  };
  return labels[s] || cap(s.replace(/_/g, ' '));
}
function delay(ms) { return new Promise(r => setTimeout(r, ms)); }

function showToast(msg, type = 'success') {
  const t = document.getElementById('sm-toast');
  t.textContent = msg;
  t.className = `sm-toast ${type}`;
  setTimeout(() => t.classList.add('show'), 10);
  setTimeout(() => t.classList.remove('show'), 4200);
}

/* ── 17. LIVE TIMERS ── */
setInterval(() => {
  document.querySelectorAll('.sm-timer').forEach(el => {
    const at = el.dataset.assignedAt;
    if (!at || at === 'null') return;
    const assignedTime = new Date(at).getTime();
    if (isNaN(assignedTime)) return;

    // timer window
    const timerWindow = el.dataset.window ? parseInt(el.dataset.window) : 10;
    const expiresAt = assignedTime + timerWindow * 60 * 1000;
    const diff = expiresAt - Date.now();

    if (diff <= 0) {
      el.textContent = '⏳ Expired';
      // Trigger auto-reassign since the backend relies on clients
      if (typeof NSStore !== 'undefined' && NSStore.autoReassignExpiredOrder) {
        if (!el.dataset.reassignTriggered) {
          el.dataset.reassignTriggered = 'true';
          NSStore.autoReassignExpiredOrder(el.dataset.id).catch(() => {});
        }
      }
    } else {
      const m = Math.floor(diff / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      el.textContent = `⏳ Accepts in ${m}:${s.toString().padStart(2, '0')}`;
    }
  });
}, 1000);

/* ================================================================
   COMMISSION / DUES SYSTEM
================================================================ */

let SM_HAS_DUES = false;

async function checkDuesBadge() {
  if (typeof NSStore === 'undefined') return;
  const smUser = JSON.parse(localStorage.getItem('ns_sm_user') || '{}');
  if (!smUser.id) return;
  try {
    SM_HAS_DUES = await NSStore.hasPendingDues(smUser.id);
    const badge = document.getElementById('dues-badge');
    if (badge) {
      badge.style.display = SM_HAS_DUES ? 'inline-flex' : 'none';
      badge.textContent = SM_HAS_DUES ? '!' : '';
    }
  } catch(e) {}
}

async function loadDuesPanel() {
  if (typeof NSStore === 'undefined') return;
  const smUser = JSON.parse(localStorage.getItem('ns_sm_user') || '{}');
  if (!smUser.id) return;

  const commissions = await NSStore.getCommissionsByServiceman(smUser.id);
  window.COMMISSIONS = commissions;
  const pendingList = commissions.filter(c => c.status === 'pending');
  const paidList    = commissions.filter(c => c.status === 'paid');

  const pendingTotal = pendingList.reduce((s, c) => s + (c.commissionamount || 0), 0);
  const paidTotal    = paidList.reduce((s, c) => s + (c.commissionamount || 0), 0);

  // Count completed jobs — ONLY regular home-based jobs (NOT hostel/PG bookings)
  // PG & Hostel jobs are a separate revenue stream and do NOT count toward dues
  const completedJobs = JOBS.filter(j =>
    j.status === 'completed' &&
    j.source !== 'hostel' &&
    j.source !== 'pg' &&
    !j.hostel_id            // extra safety — hostel_bookings carry hostel_id
  ).length;
  const nextIn = completedJobs % 5 === 0 ? 5 : (5 - (completedJobs % 5));

  // Update summary cards
  const el = id => document.getElementById(id);
  if (el('dues-pending-total')) el('dues-pending-total').textContent = pendingTotal.toFixed(2);
  if (el('dues-paid-total'))    el('dues-paid-total').textContent    = paidTotal.toFixed(2);
  if (el('dues-next-in'))       el('dues-next-in').textContent       = nextIn + ' jobs';
  if (el('dues-alert-amount'))  el('dues-alert-amount').textContent  = 'Rs' + pendingTotal.toFixed(2);

  // Alert banner
  const banner = el('dues-alert-banner');
  if (banner) banner.style.display = pendingTotal > 0 ? 'flex' : 'none';

  // Pay All button
  const payBtn = el('pay-all-dues-btn');
  if (payBtn) payBtn.style.display = pendingTotal > 0 ? 'flex' : 'none';

  // Render history table
  const histEl = el('dues-history-list');
  if (!histEl) return;
  if (commissions.length === 0) {
    histEl.innerHTML = `<div style="text-align:center;padding:32px;color:var(--text-muted);font-size:.85rem;">No commission records yet. Complete 5 services to generate your first batch.</div>`;
    return;
  }

  histEl.innerHTML = `
    <div style="overflow-x:auto;">
      <table style="width:100%;border-collapse:collapse;font-size:.82rem;">
        <thead>
          <tr style="border-bottom:1px solid rgba(255,255,255,.08);">
            <th style="padding:10px 14px;text-align:left;font-size:.7rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:.06em;">Batch</th>
            <th style="padding:10px 14px;text-align:left;font-size:.7rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:.06em;">Services Value</th>
            <th style="padding:10px 14px;text-align:left;font-size:.7rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:.06em;">Commission (5%)</th>
            <th style="padding:10px 14px;text-align:left;font-size:.7rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:.06em;">Status</th>
            <th style="padding:10px 14px;text-align:left;font-size:.7rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:.06em;">Date</th>
            <th style="padding:10px 14px;text-align:left;font-size:.7rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:.06em;">Action</th>
          </tr>
        </thead>
        <tbody>
          ${commissions.map(c => `
            <tr style="border-bottom:1px solid rgba(255,255,255,.04); cursor:pointer; transition: background 0.2s;" id="comm-row-${c.id}" onclick="openBatchModal('${c.id}')" onmouseover="this.style.background='rgba(255,255,255,0.03)'" onmouseout="this.style.background='transparent'">
              <td style="padding:12px 14px;font-weight:600;">Batch #${c.batchnumber || 1}</td>
              <td style="padding:12px 14px;">Rs${(c.totalserviceamount || 0).toFixed(2)}</td>
              <td style="padding:12px 14px;font-weight:700;color:${c.status==='pending'?'#ff6b6b':'var(--green)'};">Rs${(c.commissionamount || 0).toFixed(2)}</td>
              <td style="padding:12px 14px;">
                <span style="padding:3px 10px;border-radius:99px;font-size:.7rem;font-weight:700;background:${c.status==='pending'?'rgba(255,77,77,.12)':'rgba(0,255,136,.1)'};color:${c.status==='pending'?'#ff6b6b':'var(--green)'}">${c.status === 'pending' ? 'UNPAID' : 'PAID'}</span>
              </td>
              <td style="padding:12px 14px;color:var(--text-muted);">${c.createdat ? new Date(c.createdat).toLocaleDateString('en-IN') : '—'}</td>
              <td style="padding:12px 14px;">
                ${c.status === 'pending'
                  ? `<button class="btn btn-accept" style="font-size:.75rem;padding:6px 12px;" onclick="event.stopPropagation(); payCommission('${c.id}', ${(c.commissionamount||0)})">Pay Rs${(c.commissionamount||0).toFixed(2)}</button>`
                  : `<span style="color:var(--text-muted);font-size:.75rem;">Paid ${c.paidat ? new Date(c.paidat).toLocaleDateString('en-IN') : ''}</span>`
                }
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

let currentPaymentTarget = null; // can be 'all' or a specific commissionId

window.openBatchModal = function(id) {
  const comm = window.COMMISSIONS?.find(x => x.id === id);
  if (!comm) return;
  
  document.getElementById('modal-title').textContent = `Batch #${comm.batchnumber || 1} Details`;
  
  let jobsHtml = '';
  let calculatedTotal = 0;
  
  (comm.orderids || []).forEach(oid => {
    const j = JOBS.find(x => x.id === oid);
    if (j) {
      const svcAmt = j.status === 'cancelled' && j.cancellation?.service != null
        ? Number(j.cancellation.service)
        : ((typeof NSStore !== 'undefined' && NSStore.resolveCommissionServiceCharge)
          ? NSStore.resolveCommissionServiceCharge(j)
          : (j.final_price?.service ?? smAgreedServiceCharge(j)));
      const tag = j.status === 'cancelled'
        ? `<span style="font-size:.68rem;color:#ff6b6b;display:block;margin-top:2px">Cancelled · charge ₹${Number(j.cancellation?.customer_charge || 0).toFixed(0)}</span>`
        : '';
      jobsHtml += `<div style="display:flex; justify-content:space-between; margin-bottom:8px; font-size:.85rem; border-bottom:1px solid rgba(255,255,255,0.05); padding-bottom:6px;">
        <div><strong style="color:var(--cyan)">${j.id}</strong><br><span style="color:var(--text-s)">${j.service}</span>${tag}</div>
        <div style="font-weight:600;">₹${Number(svcAmt).toFixed(2)}</div>
      </div>`;
      calculatedTotal += Number(svcAmt) || 0;
    } else {
      jobsHtml += `<div style="display:flex; justify-content:space-between; margin-bottom:8px; font-size:.85rem; border-bottom:1px solid rgba(255,255,255,0.05); padding-bottom:6px;">
        <div><strong style="color:var(--cyan)">${oid}</strong><br><span style="color:var(--text-s)">Completed Service</span></div>
        <div style="font-weight:600; color:var(--text-m)">--</div>
      </div>`;
    }
  });
  
  const total = calculatedTotal > 0 ? calculatedTotal : (comm.totalserviceamount || 0);
  const commAmount = comm.commissionamount || 0;
  
  document.getElementById('modal-body').innerHTML = `
    <div style="margin-bottom:16px;">
      <div style="font-size:0.8rem; color:var(--text-m); margin-bottom:8px; text-transform:uppercase;">Included Services (${(comm.orderids||[]).length})</div>
      <div style="max-height:200px; overflow-y:auto; padding-right:8px;">
        ${jobsHtml}
      </div>
    </div>
    <div style="background:rgba(255,255,255,0.03); border-radius:10px; padding:12px; margin-top:16px;">
      <div style="display:flex; justify-content:space-between; margin-bottom:6px; font-size:.85rem;">
        <span>Total Service Charge</span>
        <strong>₹${Number(total).toFixed(2)}</strong>
      </div>
      <div style="display:flex; justify-content:space-between; font-size:.9rem; color:var(--green); border-top:1px dashed rgba(255,255,255,0.1); padding-top:6px; margin-top:6px;">
        <span><strong>Platform Fee (5%)</strong></span>
        <strong>₹${Number(commAmount).toFixed(2)}</strong>
      </div>
    </div>
  `;
  
  let act = '';
  if (comm.status === 'pending') {
    act = `<button class="btn btn-primary" onclick="payCommission('${comm.id}', ${commAmount}); document.getElementById('job-modal-backdrop').hidden=true;" style="flex:1; background: linear-gradient(135deg, #00ff88, #00b359); color: #0a0a0f;">Pay Batch Now</button>`;
  } else {
    act = `<button class="btn btn-ghost" disabled style="flex:1; opacity:0.6;">Paid on ${comm.paidat ? new Date(comm.paidat).toLocaleDateString('en-IN') : '—'}</button>`;
  }
  document.getElementById('modal-actions').innerHTML = act;
  document.getElementById('job-modal-backdrop').hidden = false;
};

async function payCommission(commissionId, amount) {
  const smUser = JSON.parse(localStorage.getItem('ns_sm_user') || '{}');
  
  if (!amount || Number(amount) <= 0) return;

  var options = {
      "key": window.NS_RAZORPAY_KEY || "rzp_test_SgGT27zqNCMtuH", // Razorpay Key (set window.NS_RAZORPAY_KEY to override)
      "amount": Math.round(Number(amount) * 100).toString(), // paise
      "currency": "INR",
      "name": "NeonServe",
      "description": "Commission Dues Payment",
      "image": "/assets/ns-logo.jpeg",
      "handler": async function (response) {
          showToast('Processing payment verification...', 'info');
          try {
            if (commissionId === 'all') {
              await NSStore.markAllDuesPaid(smUser.id);
            } else {
              await NSStore.markCommissionPaid(commissionId);
            }
            showToast('Payment successful! Priority & Instant jobs unlocked.', 'success');
            SM_HAS_DUES = false;
            loadDuesPanel();
            checkDuesBadge();
            renderJobs();
          } catch(e) {
            showToast('Payment verification failed. Try again.', 'error');
          }
      },
      "prefill": {
          "name": (smUser.firstName || '') + ' ' + (smUser.lastName || ''),
          "email": smUser.email || "pro@neonserve.in",
          "contact": smUser.phone || "9999999999"
      },
      "theme": {
          "color": "#050810",
          "backdrop_color": "rgba(0,0,0,0.8)"
      }
  };
  
  var rzp1 = new Razorpay(options);
  rzp1.on('payment.failed', function (response){
          showToast('Payment failed: ' + response.error.description, 'error');
  });
  rzp1.open();
}

// Pay All Dues button
document.getElementById('pay-all-dues-btn')?.addEventListener('click', async () => {
  const pendingTotal = parseFloat(document.getElementById('dues-pending-total').textContent) || 0;
  if (pendingTotal <= 0) return;
  payCommission('all', pendingTotal);
});

// Gate Accept for Priority/Instant jobs when dues exist
const _origAttachJobActions = attachJobActions;
function attachJobActionsWithDuesCheck() {
  _origAttachJobActions();
}

// Override jobActions to add dues gate on Priority/Instant
const _origJobActions = jobActions;
function jobActionsWithDues(j) {
  if (SM_HAS_DUES && (j.status === 'pending' || j.status === 'assigned')) {
    return `
      <div style="background:rgba(255,77,77,.08);border:1px solid rgba(255,77,77,.25);border-radius:10px;padding:10px 14px;font-size:.78rem;color:#ff6b6b;text-align:center;">
        <strong>Dues Unpaid</strong><br/>Clear your commission dues to accept any new jobs.
        <br/><button class="btn" style="margin-top:8px;background:rgba(255,77,77,.2);color:#ff6b6b;border:1px solid rgba(255,77,77,.3);padding:5px 12px;font-size:.75rem;" onclick="document.querySelector('[data-panel=dues]').click()">View Dues</button>
      </div>`;
  }
  return _origJobActions(j);
}

// Replace jobActions globally
window.jobActions = jobActionsWithDues;

// Load dues on startup
setTimeout(() => {
  checkDuesBadge();
  loadNotifications();
}, 2500);

// Load dues panel when navigated to
document.querySelectorAll('[data-panel="dues"]').forEach(btn => {
  btn.addEventListener('click', () => loadDuesPanel());
});

/* ── NOTIFICATIONS LOGIC ── */
async function loadNotifications() {
  if (!SM_USER || !SM_USER.id) return;
  const listEl = document.getElementById('notif-list');
  const pipEl = document.getElementById('notif-pip');
  if (!listEl) return;

  let notifs = [];

  // Try Supabase first
  try {
    if (typeof NSStore !== 'undefined') {
      const { data } = await NSStore.supabase
        .from('servicemen')
        .select('notifications')
        .ilike('id', SM_USER.id)
        .single();
      if (data && Array.isArray(data.notifications)) {
        notifs = data.notifications;
      }
    }
  } catch(e) {}

  // Fallback to localStorage
  if (!notifs.length) {
    notifs = JSON.parse(localStorage.getItem('ns_notifs_' + SM_USER.id) || '[]');
  }
  
  if (!notifs.length) {
    listEl.innerHTML = '<div style="padding:16px;text-align:center;color:var(--text-m);font-size:0.8rem;">No notifications</div>';
    if(pipEl) pipEl.style.display = 'none';
    return;
  }
  
  const hasUnread = notifs.some(n => !n.read);
  if(pipEl) pipEl.style.display = hasUnread ? 'block' : 'none';
  
  listEl.innerHTML = notifs.slice().reverse().map(n => `
    <div style="padding:12px 16px;border-bottom:1px solid rgba(255,255,255,0.05);background:${n.read ? 'transparent' : 'rgba(0,245,255,0.05)'};">
      <div style="font-size:0.8rem;color:var(--text-p);margin-bottom:4px;">${n.msg}</div>
      <div style="font-size:0.65rem;color:var(--text-m);">${new Date(n.time).toLocaleString('en-IN')}</div>
    </div>
  `).join('');
}

document.getElementById('sm-notif-btn')?.addEventListener('click', async (e) => {
  e.stopPropagation();
  const dd = document.getElementById('notif-dropdown');
  if (!dd) return;
  if (dd.style.display === 'none') {
    dd.style.display = 'block';
    // Mark all as read in Supabase
    if (SM_USER && SM_USER.id && typeof NSStore !== 'undefined') {
      try {
        const { data } = await NSStore.supabase.from('servicemen').select('notifications').ilike('id', SM_USER.id).single();
        if (data && Array.isArray(data.notifications)) {
          const readNotifs = data.notifications.map(n => ({...n, read: true}));
          await NSStore.supabase.from('servicemen').update({ notifications: readNotifs }).ilike('id', SM_USER.id);
        }
      } catch(e) {}
       // Also clear localStorage fallback
       let notifs = JSON.parse(localStorage.getItem('ns_notifs_' + SM_USER.id) || '[]');
       notifs = notifs.map(n => ({...n, read: true}));
       localStorage.setItem('ns_notifs_' + SM_USER.id, JSON.stringify(notifs));
    }
    loadNotifications(); // re-render without highlights
  } else {
    dd.style.display = 'none';
  }
});

/* ── FULL NOTIFICATIONS PANEL ── */
async function renderNotificationsPanel() {
  const listEl = document.getElementById('notif-full-list');
  if (!listEl) return;

  let notifs = [];

  // Fetch from Supabase
  try {
    if (typeof NSStore !== 'undefined' && SM_USER?.id) {
      const { data } = await NSStore.supabase
        .from('servicemen')
        .select('notifications')
        .ilike('id', SM_USER.id)
        .single();
      if (data && Array.isArray(data.notifications)) {
        notifs = data.notifications;
      }
    }
  } catch(e) {}

  // Fallback to localStorage
  if (!notifs.length && SM_USER?.id) {
    notifs = JSON.parse(localStorage.getItem('ns_notifs_' + SM_USER.id) || '[]');
  }

  // Update stat cards
  const total = notifs.length;
  const unread = notifs.filter(n => !n.read).length;
  const latest = notifs.length ? new Date(notifs[notifs.length - 1].time).toLocaleString('en-IN', {day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}) : '—';
  const totalEl = document.getElementById('notif-stat-total');
  const unreadEl = document.getElementById('notif-stat-unread');
  const latestEl = document.getElementById('notif-stat-latest');
  if (totalEl) totalEl.textContent = total;
  if (unreadEl) unreadEl.textContent = unread;
  if (latestEl) latestEl.textContent = latest;

  // Update nav badge
  const navBadge = document.getElementById('notif-nav-badge');
  if (navBadge) {
    if (unread > 0) { navBadge.style.display = 'block'; navBadge.textContent = unread > 9 ? '9+' : unread; }
    else { navBadge.style.display = 'none'; }
  }
  // Also update topbar bell pip
  const pipEl = document.getElementById('notif-pip');
  if (pipEl) pipEl.style.display = unread > 0 ? 'block' : 'none';

  if (!notifs.length) {
    listEl.innerHTML = `
      <div style="padding:48px 20px;text-align:center;color:var(--text-m);">
        <div style="font-size:2.5rem;margin-bottom:12px;">🔔</div>
        <div style="font-weight:600;font-size:1rem;margin-bottom:6px;">All Caught Up!</div>
        <div style="font-size:.85rem;">No notifications yet. We'll let you know when something needs your attention.</div>
      </div>`;
    return;
  }

  listEl.innerHTML = notifs.slice().reverse().map((n, i) => {
    const isAlert = n.msg?.includes('🚨') || n.msg?.toLowerCase().includes('losing');
    const isUnread = !n.read;
    const iconBg = isAlert ? 'rgba(255,107,107,0.12)' : 'rgba(0,245,255,0.08)';
    const icon = isAlert ? '🚨' : '🔔';
    const borderLeft = isAlert ? '3px solid #ff6b6b' : (isUnread ? '3px solid var(--cyan)' : '3px solid transparent');
    return `
    <div style="padding:16px 20px;border-bottom:1px solid rgba(255,255,255,0.05);background:${isUnread ? 'rgba(0,245,255,0.03)' : 'transparent'};display:flex;gap:14px;align-items:flex-start;border-left:${borderLeft};transition:background 0.2s;" 
         onmouseover="this.style.background='rgba(255,255,255,0.03)'" onmouseout="this.style.background='${isUnread ? 'rgba(0,245,255,0.03)' : 'transparent'}'">
      <div style="width:36px;height:36px;border-radius:50%;background:${iconBg};display:flex;align-items:center;justify-content:center;font-size:1rem;flex-shrink:0;">${icon}</div>
      <div style="flex:1;">
        <div style="font-size:0.85rem;color:var(--text-p);line-height:1.5;margin-bottom:6px;">${n.msg}</div>
        <div style="font-size:0.7rem;color:var(--text-m);">${new Date(n.time).toLocaleString('en-IN', {day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})}</div>
      </div>
      ${isUnread ? '<span style="width:8px;height:8px;border-radius:50%;background:var(--cyan);flex-shrink:0;margin-top:4px;box-shadow:0 0 6px var(--cyan);"></span>' : ''}
    </div>`;
  }).join('');
}

// Wire up "Notifications" nav button
document.querySelector('[data-panel="notifications"]')?.addEventListener('click', () => {
  renderNotificationsPanel();
});

// Mark All Read button
document.getElementById('notif-mark-all-read-btn')?.addEventListener('click', async () => {
  if (!SM_USER?.id) return;
  try {
    if (typeof NSStore !== 'undefined') {
      const { data } = await NSStore.supabase.from('servicemen').select('notifications').ilike('id', SM_USER.id).single();
      if (data && Array.isArray(data.notifications)) {
        const updated = data.notifications.map(n => ({...n, read: true}));
        await NSStore.supabase.from('servicemen').update({ notifications: updated }).ilike('id', SM_USER.id);
      }
    }
  } catch(e) {}
  let local = JSON.parse(localStorage.getItem('ns_notifs_' + SM_USER.id) || '[]');
  local = local.map(n => ({...n, read: true}));
  localStorage.setItem('ns_notifs_' + SM_USER.id, JSON.stringify(local));
  showToast('✅ All notifications marked as read.', 'success');
  renderNotificationsPanel();
  loadNotifications();
});

// Clear All button
document.getElementById('notif-clear-all-btn')?.addEventListener('click', async () => {
  if (!SM_USER?.id || !confirm('Clear all notifications? This cannot be undone.')) return;
  try {
    if (typeof NSStore !== 'undefined') {
      await NSStore.supabase.from('servicemen').update({ notifications: [] }).ilike('id', SM_USER.id);
    }
  } catch(e) {}
  localStorage.setItem('ns_notifs_' + SM_USER.id, '[]');
  showToast('🗑 All notifications cleared.', 'info');
  renderNotificationsPanel();
  loadNotifications();
});

// Load nav badge on startup
setTimeout(() => renderNotificationsPanel(), 3000);
document.addEventListener('click', (e) => {
  const dd = document.getElementById('notif-dropdown');
  if (dd && dd.style.display === 'block' && !e.target.closest('.notif-dropdown-wrapper')) {
    dd.style.display = 'none';
  }
});

/* ============================================================
   HOSTEL JOBS SECTION
   ============================================================ */

(function initHostelJobs() {
  const lockState     = document.getElementById('hostel-lock-state');
  const unlockedState = document.getElementById('hostel-unlocked-state');
  const unlockBtn     = document.getElementById('request-hostel-unlock-btn');
  const refreshBtn    = document.getElementById('refresh-hostel-jobs-btn');
  const statusMsg     = document.getElementById('hostel-unlock-status-msg');
  const jobsList      = document.getElementById('hostel-jobs-list');
  const matchInfo     = document.getElementById('hostel-jobs-match-info');
  const jobsBadge     = document.getElementById('hostel-jobs-badge');

  const SVC_ICONS = { Electrical:'⚡', Carpentry:'🪵', Plumbing:'🔧', 'AC Servicing':'❄️' };

  function showHostelSection() {
    const unlocked = SM.hostelUnlocked || false;

    if (unlocked) {
      lockState.style.display = 'none';
      unlockedState.style.display = 'block';
      loadHostelJobs();
    } else {
      lockState.style.display = 'block';
      unlockedState.style.display = 'none';
      if (unlockStatus === 'pending') {
        statusMsg.style.display = 'block';
        statusMsg.style.background = 'rgba(255,179,0,0.1)';
        statusMsg.style.border = '1px solid rgba(255,179,0,0.25)';
        statusMsg.style.color = '#ffb300';
        statusMsg.textContent = '⏳ Your unlock request is pending admin approval. We\'ll notify you when activated.';
        unlockBtn.disabled = true;
        unlockBtn.textContent = 'Request Pending…';
      }
    }
  }

  async function loadHostelJobs() {
    jobsList.innerHTML = '<div style="color:var(--text-muted);font-size:13px;text-align:center;padding:32px;">Loading hostel jobs…</div>';
    try {
      const allBookings = await NSStore.getAllHostelBookings();
      // Active hostel jobs for this SM
      const matched = allBookings.filter(b => b.assigned_sm_id === SM.id && b.status !== 'completed' && b.status !== 'cancelled' && (!b.hostel_id || !b.hostel_id.startsWith('PG-')));
      // Completed hostel history for this SM
      const completed = allBookings.filter(b => b.assigned_sm_id === SM.id && b.status === 'completed' && (!b.hostel_id || !b.hostel_id.startsWith('PG-')));

      jobsBadge.textContent = matched.length;
      jobsBadge.style.display = matched.length ? '' : 'none';
      matchInfo.textContent = `You have ${matched.length} active hostel job${matched.length!==1?'s':''} assigned to you.`;

      if (!matched.length) {
        jobsList.innerHTML = '<div style="text-align:center;padding:48px;color:var(--text-muted);"><div style="font-size:36px;margin-bottom:12px;">✅</div><div>You have no active hostel jobs assigned.<br>New requests matching your specialization, pincode, and time slots will appear here.</div></div>';
      } else {
        jobsList.innerHTML = matched.map(b => `
          <div class="glass-card" style="padding:20px 22px;border:1px solid rgba(123,97,255,0.2);transition:border-color 0.25s;">
            <div style="display:flex;align-items:flex-start;gap:14px;">
              <div style="flex-shrink:0;">${smIconHTML(b.service_type, "36px")}</div>
              <div style="flex:1;min-width:0;">
                <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px;">
                  <strong style="font-size:15px;">${b.service_type}</strong>
                  <span style="font-size:11px;background:rgba(123,97,255,0.12);color:#a78bfa;border:1px solid rgba(123,97,255,0.25);padding:3px 10px;border-radius:20px;font-weight:600;">Hostel Job</span>
                </div>
                <div style="font-size:13px;color:var(--text-secondary);margin-bottom:8px;">${b.description||'No description'}</div>
                <div style="display:flex;gap:16px;font-size:12px;color:var(--text-muted);flex-wrap:wrap;">
                  <span>🏨 ${b.hostel_name||'Hostel'}</span>
                  <span>📍 ${b.hostel_pincode||'—'}</span>
                  <span>🕐 ${b.preferred_time||'Flexible'}</span>
                </div>
              </div>
              <button class="sm-action-btn complete-hostel-job-btn" data-id="${b.id}" data-pin="${b.completion_pin||''}" style="padding:9px 18px;font-size:13px;flex-shrink:0;background:var(--green);color:#fff;border:none;">
                ✓ Complete
              </button>
            </div>
          </div>
        `).join('');

        document.querySelectorAll('.complete-hostel-job-btn').forEach(btn => {
          btn.addEventListener('click', async (e) => {
            const btnEl = e.currentTarget;
            const id  = btnEl.getAttribute('data-id');
            const pin = btnEl.getAttribute('data-pin') || null;
            window._pendingJobPin = pin || '';
            showCompletionPinModal(id, async () => {
              btnEl.disabled = true;
              btnEl.textContent = 'Completing...';
              try {
                await NSStore.updateHostelBookingStatus(id, 'completed');
                showToast('✅ Hostel Job marked as complete!', 'success');
                loadHostelJobs();
              } catch(err) {
                showToast('Failed to complete job.', 'error');
                btnEl.disabled = false;
                btnEl.textContent = '✓ Complete';
              }
            });
          });
        });
      }

      // Render history
      const histSection = document.getElementById('hostel-history-section');
      const histList    = document.getElementById('hostel-history-list');
      if (histSection && histList) {
        if (completed.length) {
          histSection.style.display = 'block';
          histList.innerHTML = completed.map(b => `
            <div style="padding:14px 18px;border-radius:12px;background:rgba(0,255,136,0.04);border:1px solid rgba(0,255,136,0.12);display:flex;align-items:center;gap:14px;">
              <div style="display:flex;align-items:center;justify-content:center;">${smIconHTML(b.service_type, "24px")}</div>
              <div style="flex:1;min-width:0;">
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:2px;">
                  <strong style="font-size:13px;">${b.service_type}</strong>
                  <span style="font-size:10px;background:rgba(0,255,136,0.1);color:var(--green);border:1px solid rgba(0,255,136,0.2);padding:2px 8px;border-radius:20px;font-weight:600;">✅ Completed</span>
                </div>
                <div style="font-size:12px;color:var(--text-muted);">🏨 ${b.hostel_name||'Hostel'} &nbsp;•&nbsp; 📍 ${b.hostel_pincode||'—'} &nbsp;•&nbsp; ${b.created_at ? new Date(b.created_at).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}) : '—'}</div>
              </div>
            </div>
          `).join('');
        } else {
          histSection.style.display = 'none';
        }
      }
    } catch(e) {
      jobsList.innerHTML = '<div style="color:var(--text-muted);text-align:center;padding:32px;">Failed to load hostel jobs.</div>';
    }
  }



  // Unlock request button
  if (unlockBtn) {
    unlockBtn.addEventListener('click', async () => {
      if (!SM.id) return showToast('❌ Session error. Re-login.', 'error');
      unlockBtn.disabled = true; unlockBtn.textContent = 'Sending request…';
      try {
        const ok = await NSStore.requestHostelUnlock(SM.id);
        if (ok) {
          SM.hostelUnlockStatus = 'pending';
          const stored = JSON.parse(localStorage.getItem('ns_sm_user') || '{}');
          stored.hostelUnlockStatus = 'pending';
          localStorage.setItem('ns_sm_user', JSON.stringify(stored));
          statusMsg.style.display = 'block';
          statusMsg.style.background = 'rgba(255,179,0,0.1)';
          statusMsg.style.border = '1px solid rgba(255,179,0,0.25)';
          statusMsg.style.color = '#ffb300';
          statusMsg.textContent = '⏳ Request sent! Admin will activate after payment confirmation.';
          unlockBtn.textContent = 'Request Sent ✓';
          showToast('Hostel unlock request sent to admin!');
        } else { showToast('❌ Failed. Try again.', 'error'); unlockBtn.disabled = false; unlockBtn.textContent = 'Request Unlock — ₹6,000'; }
      } catch(e) { showToast('❌ Error: ' + e.message, 'error'); unlockBtn.disabled = false; }
    });
  }

  if (refreshBtn) refreshBtn.addEventListener('click', loadHostelJobs);

  // Expose globally so switchPanel can call it
  window.__showHostelSection = showHostelSection;

  // Show when nav is clicked (backup listener)
  document.querySelectorAll('.sm-nav-item[data-panel="hostel-jobs"]').forEach(btn => {
    btn.addEventListener('click', showHostelSection);
  });

  // Load SM hostel & profile status from DB on boot (now handled by syncAllSMDataOnBoot)
  async function syncHostelStatus() {}
  syncHostelStatus();
})();

/* ============================================================
   PG JOBS SECTION
   ============================================================ */

(function initPgJobs() {
  const lockState     = document.getElementById('pg-lock-state');
  const unlockedState = document.getElementById('pg-unlocked-state');
  const unlockBtn     = document.getElementById('request-pg-unlock-btn');
  const refreshBtn    = document.getElementById('refresh-pg-jobs-btn');
  const statusMsg     = document.getElementById('pg-unlock-status-msg');
  const jobsList      = document.getElementById('pg-jobs-list');
  const matchInfo     = document.getElementById('pg-jobs-match-info');
  const jobsBadge     = document.getElementById('pg-jobs-badge');

  const SVC_ICONS = { Electrical:'⚡', Carpentry:'🪵', Plumbing:'🔧', 'AC Servicing':'❄️' };

  function showPgSection() {
    const unlocked = SM.pgUnlocked || false;

    if (unlocked) {
      if (lockState) lockState.style.display = 'none';
      if (unlockedState) unlockedState.style.display = 'block';
      loadPgJobs();
    } else {
      if (lockState) lockState.style.display = 'block';
      if (unlockedState) unlockedState.style.display = 'none';
    }
  }

  // Bind new "Start First PG Job" button
  const reqPgBtn = document.getElementById('req-pg-btn');
  if (reqPgBtn) {
    reqPgBtn.addEventListener('click', async () => {
      reqPgBtn.disabled = true;
      reqPgBtn.textContent = 'Unlocking...';
      try {
        if (typeof NSStore !== 'undefined') {
          await NSStore.supabase.from('servicemen').update({ pgUnlocked: true }).eq('id', SM.id);
        }
        SM.pgUnlocked = true;
        localStorage.setItem('ns_sm_user', JSON.stringify(SM));
        showToast('🎉 PG Jobs Unlocked! Complete your first job to earn 4 free standard jobs!', 'success');
        showPgSection();
      } catch(e) {
        showToast('Failed to unlock. Try again.', 'error');
        reqPgBtn.disabled = false;
        reqPgBtn.textContent = 'Start First PG Job (Unlock Rewards)';
      }
    });
  }

  async function loadPgJobs() {
    if (!jobsList) return;
    jobsList.innerHTML = '<div style="color:var(--text-muted);font-size:13px;text-align:center;padding:32px;">Loading PG jobs…</div>';
    try {
      const allBookings = await NSStore.getAllHostelBookings();
      // Active PG jobs for this SM
      const matched   = allBookings.filter(b => b.assigned_sm_id === SM.id && b.status !== 'completed' && b.status !== 'cancelled' && b.hostel_id && b.hostel_id.startsWith('PG-'));
      // Completed PG history for this SM
      const completed = allBookings.filter(b => b.assigned_sm_id === SM.id && b.status === 'completed' && b.hostel_id && b.hostel_id.startsWith('PG-'));

      if (jobsBadge) {
        jobsBadge.textContent = matched.length;
        jobsBadge.style.display = matched.length ? '' : 'none';
      }
      if (matchInfo) {
        matchInfo.textContent = `You have ${matched.length} active PG job${matched.length!==1?'s':''} assigned to you.`;
      }

      if (!matched.length) {
        jobsList.innerHTML = '<div style="text-align:center;padding:48px;color:var(--text-muted);"><div style="font-size:36px;margin-bottom:12px;">✅</div><div>You have no active PG jobs assigned.<br>New requests matching your specialization, pincode, and time slots will appear here.</div></div>';
      } else {
        jobsList.innerHTML = matched.map(b => `
          <div class="glass-card" style="padding:20px 22px;border:1px solid rgba(0,245,255,0.2);transition:border-color 0.25s;">
            <div style="display:flex;align-items:flex-start;gap:14px;">
              <div style="font-size:32px;flex-shrink:0;">${SVC_ICONS[b.service_type]||'🔨'}</div>
              <div style="flex:1;min-width:0;">
                <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px;">
                  <strong style="font-size:15px;">${b.service_type}</strong>
                  <span style="font-size:11px;background:rgba(0,245,255,0.12);color:var(--cyan);border:1px solid rgba(0,245,255,0.25);padding:3px 10px;border-radius:20px;font-weight:600;">PG Job</span>
                </div>
                <div style="font-size:13px;color:var(--text-secondary);margin-bottom:8px;">${b.description||'No description'}</div>
                <div style="display:flex;gap:16px;font-size:12px;color:var(--text-muted);flex-wrap:wrap;">
                  <span>🏠 ${b.hostel_name||'PG'}</span>
                  <span>📍 ${b.hostel_pincode||'—'}</span>
                  <span>🕐 ${b.preferred_time||'Flexible'}</span>
                </div>
              </div>
              <button class="sm-action-btn complete-pg-job-btn" data-id="${b.id}" data-pin="${b.completion_pin||''}" style="padding:9px 18px;font-size:13px;flex-shrink:0;background:var(--green);color:#fff;border:none;">
                ✓ Complete
              </button>
            </div>
          </div>
        `).join('');

        document.querySelectorAll('.complete-pg-job-btn').forEach(btn => {
          btn.addEventListener('click', async (e) => {
            const btnEl = e.currentTarget;
            const id  = btnEl.getAttribute('data-id');
            const pin = btnEl.getAttribute('data-pin') || null;
            window._pendingJobPin = pin || '';
            showCompletionPinModal(id, async () => {
              btnEl.disabled = true;
              btnEl.textContent = 'Completing...';
              try {
                await NSStore.updateHostelBookingStatus(id, 'completed');
                showToast('✅ PG Job marked as complete!', 'success');
                loadPgJobs();
              } catch(err) {
                showToast('Failed to complete job.', 'error');
                btnEl.disabled = false;
                btnEl.textContent = '✓ Complete';
              }
            });
          });
        });
      }

      // Render PG history
      const histSection = document.getElementById('pg-history-section');
      const histList    = document.getElementById('pg-history-list');
      if (histSection && histList) {
        if (completed.length) {
          histSection.style.display = 'block';
          histList.innerHTML = completed.map(b => `
            <div style="padding:14px 18px;border-radius:12px;background:rgba(0,255,136,0.04);border:1px solid rgba(0,255,136,0.12);display:flex;align-items:center;gap:14px;">
              <div style="font-size:22px;">${SVC_ICONS[b.service_type]||'🔨'}</div>
              <div style="flex:1;min-width:0;">
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:2px;">
                  <strong style="font-size:13px;">${b.service_type}</strong>
                  <span style="font-size:10px;background:rgba(0,255,136,0.1);color:var(--green);border:1px solid rgba(0,255,136,0.2);padding:2px 8px;border-radius:20px;font-weight:600;">✅ Completed</span>
                </div>
                <div style="font-size:12px;color:var(--text-muted);">🏠 ${b.hostel_name||'PG'} &nbsp;•&nbsp; 📍 ${b.hostel_pincode||'—'} &nbsp;•&nbsp; ${b.created_at ? new Date(b.created_at).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}) : '—'}</div>
              </div>
            </div>
          `).join('');
        } else {
          histSection.style.display = 'none';
        }
      }
    } catch(e) {
      jobsList.innerHTML = '<div style="color:var(--text-muted);text-align:center;padding:32px;">Failed to load PG jobs.</div>';
    }
  }


  // Unlock request button
  if (unlockBtn) {
    unlockBtn.addEventListener('click', async () => {
      if (!SM.id) return showToast('❌ Session error. Re-login.', 'error');
      unlockBtn.disabled = true; unlockBtn.textContent = 'Sending request…';
      try {
        const ok = await NSStore.requestPgUnlock(SM.id);
        if (ok) {
          SM.pgUnlockStatus = 'pending';
          const stored = JSON.parse(localStorage.getItem('ns_sm_user') || '{}');
          stored.pgUnlockStatus = 'pending';
          localStorage.setItem('ns_sm_user', JSON.stringify(stored));
          if (statusMsg) {
            statusMsg.style.display = 'block';
            statusMsg.style.background = 'rgba(255,179,0,0.1)';
            statusMsg.style.border = '1px solid rgba(255,179,0,0.25)';
            statusMsg.style.color = '#ffb300';
            statusMsg.textContent = '⏳ Request sent! Admin will activate after payment confirmation.';
          }
          unlockBtn.textContent = 'Request Sent ✓';
          showToast('PG unlock request sent to admin!');
        } else { showToast('❌ Failed. Try again.', 'error'); unlockBtn.disabled = false; unlockBtn.textContent = 'Request Unlock — ₹3,000'; }
      } catch(e) { showToast('❌ Error: ' + e.message, 'error'); unlockBtn.disabled = false; }
    });
  }

  if (refreshBtn) refreshBtn.addEventListener('click', loadPgJobs);

  // Expose globally so switchPanel can call it
  window.__showPgSection = showPgSection;

  // Show when nav is clicked (backup listener)
  document.querySelectorAll('.sm-nav-item[data-panel="pg-jobs"]').forEach(btn => {
    btn.addEventListener('click', showPgSection);
  });

  // Load SM pg unlock status from DB on boot (now handled by syncAllSMDataOnBoot)
  async function syncPgStatus() {}
  syncPgStatus();
})();

/* ============================================================
   PG JOBS SECTION
   ============================================================ */

(function initPgJobs() {
  const lockState     = document.getElementById('pg-lock-state');
  const unlockedState = document.getElementById('pg-unlocked-state');
  const unlockBtn     = document.getElementById('request-pg-unlock-btn');
  const refreshBtn    = document.getElementById('refresh-pg-jobs-btn');
  const statusMsg     = document.getElementById('pg-unlock-status-msg');
  const jobsList      = document.getElementById('pg-jobs-list');
  const matchInfo     = document.getElementById('pg-jobs-match-info');
  const jobsBadge     = document.getElementById('pg-jobs-badge');

  const SVC_ICONS = { Electrical:'⚡', Carpentry:'🪵', Plumbing:'🔧', 'AC Servicing':'❄️' };

  function showPgSection() {
    const unlocked = SM.pgUnlocked || false;
    const unlockStatus = SM.pgUnlockStatus || 'none';

    if (unlocked) {
      if (lockState) lockState.style.display = 'none';
      if (unlockedState) unlockedState.style.display = 'block';
      loadPgJobs();
    } else {
      if (lockState) lockState.style.display = 'block';
      if (unlockedState) unlockedState.style.display = 'none';
      if (unlockStatus === 'pending') {
        if (statusMsg) {
          statusMsg.style.display = 'block';
          statusMsg.style.background = 'rgba(255,179,0,0.1)';
          statusMsg.style.border = '1px solid rgba(255,179,0,0.25)';
          statusMsg.style.color = '#ffb300';
          statusMsg.textContent = '⏳ Your unlock request is pending admin approval. We\'ll notify you when activated.';
        }
        if (unlockBtn) {
          unlockBtn.disabled = true;
          unlockBtn.textContent = 'Request Pending…';
        }
      }
    }
  }

  async function loadPgJobs() {
    if (!jobsList) return;
    jobsList.innerHTML = '<div style="color:var(--text-muted);font-size:13px;text-align:center;padding:32px;">Loading PG jobs…</div>';
    try {
      const allBookings = await NSStore.getAllHostelBookings();
      // Active PG jobs for this SM
      const matched   = allBookings.filter(b => b.assigned_sm_id === SM.id && b.status !== 'completed' && b.status !== 'cancelled' && b.hostel_id && b.hostel_id.startsWith('PG-'));
      // Completed PG history for this SM
      const completed = allBookings.filter(b => b.assigned_sm_id === SM.id && b.status === 'completed' && b.hostel_id && b.hostel_id.startsWith('PG-'));

      if (jobsBadge) {
        jobsBadge.textContent = matched.length;
        jobsBadge.style.display = matched.length ? '' : 'none';
      }
      if (matchInfo) {
        matchInfo.textContent = `You have ${matched.length} active PG job${matched.length!==1?'s':''} assigned to you.`;
      }

      if (!matched.length) {
        jobsList.innerHTML = '<div style="text-align:center;padding:48px;color:var(--text-muted);"><div style="font-size:36px;margin-bottom:12px;">✅</div><div>You have no active PG jobs assigned.<br>New requests matching your specialization, pincode, and time slots will appear here.</div></div>';
      } else {
        jobsList.innerHTML = matched.map(b => `
          <div class="glass-card" style="padding:20px 22px;border:1px solid rgba(0,245,255,0.2);transition:border-color 0.25s;">
            <div style="display:flex;align-items:flex-start;gap:14px;">
              <div style="font-size:32px;flex-shrink:0;">${SVC_ICONS[b.service_type]||'🔨'}</div>
              <div style="flex:1;min-width:0;">
                <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px;">
                  <strong style="font-size:15px;">${b.service_type}</strong>
                  <span style="font-size:11px;background:rgba(0,245,255,0.12);color:var(--cyan);border:1px solid rgba(0,245,255,0.25);padding:3px 10px;border-radius:20px;font-weight:600;">PG Job</span>
                </div>
                <div style="font-size:13px;color:var(--text-secondary);margin-bottom:8px;">${b.description||'No description'}</div>
                <div style="display:flex;gap:16px;font-size:12px;color:var(--text-muted);flex-wrap:wrap;">
                  <span>🏠 ${b.hostel_name||'PG'}</span>
                  <span>📍 ${b.hostel_pincode||'—'}</span>
                  <span>🕐 ${b.preferred_time||'Flexible'}</span>
                </div>
              </div>
              <button class="sm-action-btn complete-pg-job-btn" data-id="${b.id}" data-pin="${b.completion_pin||''}" style="padding:9px 18px;font-size:13px;flex-shrink:0;background:var(--green);color:#fff;border:none;">
                ✓ Complete
              </button>
            </div>
          </div>
        `).join('');

        document.querySelectorAll('.complete-pg-job-btn').forEach(btn => {
          btn.addEventListener('click', async (e) => {
            const btnEl = e.currentTarget;
            const id  = btnEl.getAttribute('data-id');
            const pin = btnEl.getAttribute('data-pin') || null;
            window._pendingJobPin = pin || '';
            showCompletionPinModal(id, async () => {
              btnEl.disabled = true;
              btnEl.textContent = 'Completing...';
              try {
                await NSStore.updateHostelBookingStatus(id, 'completed');
                showToast('✅ PG Job marked as complete!', 'success');
                loadPgJobs();
              } catch(err) {
                showToast('Failed to complete job.', 'error');
                btnEl.disabled = false;
                btnEl.textContent = '✓ Complete';
              }
            });
          });
        });
      }

      // Render PG history
      const histSection = document.getElementById('pg-history-section');
      const histList    = document.getElementById('pg-history-list');
      if (histSection && histList) {
        if (completed.length) {
          histSection.style.display = 'block';
          histList.innerHTML = completed.map(b => `
            <div style="padding:14px 18px;border-radius:12px;background:rgba(0,255,136,0.04);border:1px solid rgba(0,255,136,0.12);display:flex;align-items:center;gap:14px;">
              <div style="font-size:22px;">${SVC_ICONS[b.service_type]||'🔨'}</div>
              <div style="flex:1;min-width:0;">
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:2px;">
                  <strong style="font-size:13px;">${b.service_type}</strong>
                  <span style="font-size:10px;background:rgba(0,255,136,0.1);color:var(--green);border:1px solid rgba(0,255,136,0.2);padding:2px 8px;border-radius:20px;font-weight:600;">✅ Completed</span>
                </div>
                <div style="font-size:12px;color:var(--text-muted);">🏠 ${b.hostel_name||'PG'} &nbsp;•&nbsp; 📍 ${b.hostel_pincode||'—'} &nbsp;•&nbsp; ${b.created_at ? new Date(b.created_at).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}) : '—'}</div>
              </div>
            </div>
          `).join('');
        } else {
          histSection.style.display = 'none';
        }
      }
    } catch(e) {
      jobsList.innerHTML = '<div style="color:var(--text-muted);text-align:center;padding:32px;">Failed to load PG jobs.</div>';
    }
  }


  // Unlock request button
  if (unlockBtn) {
    unlockBtn.addEventListener('click', async () => {
      if (!SM.id) return showToast('❌ Session error. Re-login.', 'error');
      unlockBtn.disabled = true; unlockBtn.textContent = 'Sending request…';
      try {
        const ok = await NSStore.requestPgUnlock(SM.id);
        if (ok) {
          SM.pgUnlockStatus = 'pending';
          const stored = JSON.parse(localStorage.getItem('ns_sm_user') || '{}');
          stored.pgUnlockStatus = 'pending';
          localStorage.setItem('ns_sm_user', JSON.stringify(stored));
          if (statusMsg) {
            statusMsg.style.display = 'block';
            statusMsg.style.background = 'rgba(255,179,0,0.1)';
            statusMsg.style.border = '1px solid rgba(255,179,0,0.25)';
            statusMsg.style.color = '#ffb300';
            statusMsg.textContent = '⏳ Request sent! Admin will activate after payment confirmation.';
          }
          unlockBtn.textContent = 'Request Sent ✓';
          showToast('PG unlock request sent to admin!');
        } else { showToast('❌ Failed. Try again.', 'error'); unlockBtn.disabled = false; unlockBtn.textContent = 'Request Unlock — ₹3,000'; }
      } catch(e) { showToast('❌ Error: ' + e.message, 'error'); unlockBtn.disabled = false; }
    });
  }

  if (refreshBtn) refreshBtn.addEventListener('click', loadPgJobs);

  // Expose globally so switchPanel can call it
  window.__showPgSection = showPgSection;

  // Show when nav is clicked (backup listener)
  document.querySelectorAll('.sm-nav-item[data-panel="pg-jobs"]').forEach(btn => {
    btn.addEventListener('click', showPgSection);
  });

  // Load SM pg unlock status from DB on boot (now handled by syncAllSMDataOnBoot)
  async function syncPgStatus() {}
  syncPgStatus();
})();

  // Also poll for freed-up pincode SMs to re-notify for live city_broadcast orders
  if (typeof NSStore !== 'undefined' && NSStore.checkAndNotifyPincodeSmForBroadcasts) {
    setTimeout(() => NSStore.checkAndNotifyPincodeSmForBroadcasts(), 8000);
    setInterval(() => NSStore.checkAndNotifyPincodeSmForBroadcasts(), 30 * 1000);
  }

function getIssueIdByTitle(title) {
  if (!window.NS_RATE_CARD_ISSUES) return null;
  for (const cat in window.NS_RATE_CARD_ISSUES) {
    const found = window.NS_RATE_CARD_ISSUES[cat].find(i => i.title === title);
    if (found) return found.id;
  }
  return null;
}

function getSelectedMaterialDetails() {
  const selMat = document.getElementById('est-mat-select');
  const selOther = document.getElementById('est-mat-other');
  const selMan = document.getElementById('est-man-select');
  const selManOther = document.getElementById('est-man-other');
  
  if (!selMat && !selMan) return null;
  
  let material = selMat ? selMat.value : '';
  if (material === 'Other' && selOther) material = selOther.value.trim();
  
  let manufacturer = selMan ? selMan.value : '';
  if (manufacturer === 'Other' && selManOther) manufacturer = selManOther.value.trim();
  
  if (!material && !manufacturer) return null;
  return { name: material, manufacturer: manufacturer };
}

// ═══════════════════════════════════════════════════════════════
// GUARANTEE QR SCANNER — Full Implementation
// ═══════════════════════════════════════════════════════════════

let _qrScannerInstance = null;
let _qrActiveJob = null;      // The job object for which we opened the scanner
let _qrScannedCode = null;    // The code successfully looked up
let _qrRecord = null;         // The guarantee_qr_codes row from Supabase
let _qrWarrantyDays = 0;      // Resolved warranty period in days

/** Show a modal (flex) */
function _showModal(id) {
  const el = document.getElementById(id);
  if (el) el.style.display = 'flex';
}
/** Hide a modal */
function _hideModal(id) {
  const el = document.getElementById(id);
  if (el) el.style.display = 'none';
}

/** Entry point: SM taps "Scan Guarantee QR" on a job card */
function openGuaranteeScanner(job) {
  // Accept both a plain object or JSON string (from inline onclick attr)
  if (typeof job === 'string') { try { job = JSON.parse(job); } catch(e) { return; } }
  _qrActiveJob = job;
  _qrScannedCode = null;
  _qrRecord = null;

  // Clear previous manual input
  const inp = document.getElementById('manual-qr-code');
  if (inp) inp.value = '';
  const status = document.getElementById('qr-scan-status');
  if (status) status.textContent = 'Align the QR sticker within the frame';

  _showModal('sm-qr-scanner-modal');
  _startQRCamera();
}

/** Start the html5-qrcode camera */
function _startQRCamera() {
  if (!window.Html5Qrcode) {
    console.warn('html5-qrcode library not loaded');
    return;
  }
  // Stop any previous instance
  if (_qrScannerInstance) {
    _qrScannerInstance.stop().catch(() => {}).finally(() => {
      _qrScannerInstance = null;
      _initCamera();
    });
  } else {
    _initCamera();
  }
}

function _initCamera() {
  _qrScannerInstance = new Html5Qrcode('qr-reader');
  _qrScannerInstance.start(
    { facingMode: 'environment' },
    { fps: 10, qrbox: { width: 230, height: 230 } },
    (decodedText) => {
      // Success: stop camera and look up the code
      _qrScannerInstance.stop().catch(() => {});
      _qrScannerInstance = null;
      _hideModal('sm-qr-scanner-modal');
      _lookupQRCode(decodedText.trim().toUpperCase());
    },
    () => {} // frame error — ignore
  ).catch(err => {
    const status = document.getElementById('qr-scan-status');
    if (status) status.textContent = 'Camera unavailable — please enter code manually.';
    console.warn('QR camera start failed:', err);
  });
}

/** SM taps "Verify" on the manual input */
function submitManualQR() {
  const val = (document.getElementById('manual-qr-code')?.value || '').trim().toUpperCase();
  if (!val) { showToast('Please enter a QR code', 'error'); return; }
  _hideModal('sm-qr-scanner-modal');
  if (_qrScannerInstance) { _qrScannerInstance.stop().catch(() => {}); _qrScannerInstance = null; }
  _lookupQRCode(val);
}

/** Cancel / close scanner */
function closeQRScanner() {
  if (_qrScannerInstance) {
    _qrScannerInstance.stop().catch(() => {});
    _qrScannerInstance = null;
  }
  _hideModal('sm-qr-scanner-modal');
}

/** Close registration form modal */
function closeGuaranteeRegister() {
  _hideModal('sm-qr-register-modal');
}

/** Close verification modal */
function closeGuaranteeVerify() {
  _hideModal('sm-qr-verify-modal');
}

// ── LEGACY compat shim ──
function cancelGuaranteeActivation() { closeGuaranteeRegister(); }

/** Look up the scanned code in Supabase */
async function _lookupQRCode(code) {
  showToast('Looking up QR code…', 'info');
  try {
    const { data, error } = await supabase
      .from('guarantee_qr_codes')
      .select('*')
      .eq('qr_code_value', code)
      .single();

    if (error || !data) {
      showToast('QR code not found or invalid. Use codes generated by NeonServe Admin.', 'error');
      return;
    }

    _qrScannedCode = code;
    _qrRecord = data;

    if (data.status === 'UNASSIGNED') {
      // First time this sticker is scanned: show registration form
      _openRegistrationForm(data);
    } else if (data.status === 'ASSIGNED_TO_SM') {
      // Assigned to SM but not yet linked to any booking
      if (data.assigned_sm_id && data.assigned_sm_id !== SM_USER?.id) {
        showToast('This QR code is assigned to a different serviceman.', 'error');
        return;
      }
      _openRegistrationForm(data);
    } else if (data.status === 'ACTIVATED') {
      // Already registered: show verification details
      _openVerificationModal(data);
    } else if (data.status === 'VOID') {
      showToast('This QR code has been voided and cannot be used.', 'error');
    } else {
      showToast(`Unknown QR status: ${data.status}`, 'error');
    }
  } catch (e) {
    showToast('Network error while looking up QR code. Please try again.', 'error');
    console.error(e);
  }
}

/** Populate and show the Registration Form (Modal 2) */
async function _openRegistrationForm(qrRow) {
  if (!_qrActiveJob) { showToast('No active job context. Please try again.', 'error'); return; }
  const job = _qrActiveJob;

  // ── Fill QR code display ──
  document.getElementById('qr-reg-code').textContent = qrRow.qr_code_value;

  // ── Fill booking context (read-only) ──
  const infoEl = document.getElementById('qr-reg-booking-info');
  infoEl.innerHTML = `
    <div style="display:flex;flex-direction:column;gap:6px;font-size:0.82rem;">
      ${_infoRow('Service', job.service || '—')}
      ${_infoRow('Issue', job.issue || '—')}
      ${_infoRow('Customer', job.customerName || '—')}
      ${_infoRow('Booking ID', job.id || '—')}
    </div>`;

  // ── Clear previous appliance inputs ──
  document.getElementById('qr-appliance-model').value = '';
  document.getElementById('qr-appliance-serial').value = '';

  // ── Resolve warranty days from admin financial settings ──
  _qrWarrantyDays = await _resolveWarrantyDays(job.service, job.issue);

  const today = new Date();
  const endDate = new Date(today);
  endDate.setDate(today.getDate() + _qrWarrantyDays);

  const fmt = d => d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

  const datesEl = document.getElementById('qr-warranty-dates');
  const srcEl = document.getElementById('qr-warranty-source');

  if (_qrWarrantyDays > 0) {
    datesEl.innerHTML = `<span style="color:#10b981;font-weight:700;">${fmt(today)}</span> → <span style="color:#f59e0b;font-weight:700;">${fmt(endDate)}</span>`;
    srcEl.textContent = `${_qrWarrantyDays} days — auto-filled from Admin warranty settings`;
  } else {
    datesEl.innerHTML = `<span style="color:rgba(255,255,255,0.5);">No warranty configured for this issue</span>`;
    srcEl.textContent = 'Contact Admin to configure warranty period';
  }

  _showModal('sm-qr-register-modal');
}

/** Resolve warranty days from financial_settings or issue_warranties table */
async function _resolveWarrantyDays(service, issue) {
  try {
    // Try financial_settings table (issue-specific warranty text like "30 days", "90 days")
    const { data } = await supabase
      .from('financial_settings')
      .select('issue_warranties')
      .single();

    if (data?.issue_warranties) {
      const warranties = typeof data.issue_warranties === 'string'
        ? JSON.parse(data.issue_warranties)
        : data.issue_warranties;

      // Look up by service category, then by issue name
      const cat = warranties[service] || warranties[Object.keys(warranties).find(k => k.toLowerCase().includes((service || '').toLowerCase().split(' ')[0]))] || {};
      const issueKey = Object.keys(cat).find(k => k.toLowerCase() === (issue || '').toLowerCase()) || Object.keys(cat)[0];
      const rawText = cat[issueKey] || '';

      const match = rawText.match(/(\d+)/);
      if (match) return parseInt(match[1], 10);
    }
  } catch (e) { /* silently fall through */ }
  return 0; // No warranty configured
}

/** Helper: a labelled info row */
function _infoRow(label, value) {
  return `<div style="display:flex;justify-content:space-between;padding:6px 10px;background:rgba(255,255,255,0.04);border-radius:6px;">
    <span style="color:rgba(255,255,255,0.4);">${label}</span>
    <span style="color:#fff;font-weight:500;text-align:right;max-width:60%;word-break:break-word;">${value}</span>
  </div>`;
}

/** SM confirms — write to Supabase and update job */
async function confirmGuaranteeActivation() {
  const model = document.getElementById('qr-appliance-model')?.value?.trim();
  if (!model) {
    showToast('Please enter the appliance brand & model', 'error');
    document.getElementById('qr-appliance-model')?.focus();
    return;
  }

  const btn = document.getElementById('btn-confirm-guarantee');
  if (btn) { btn.disabled = true; btn.textContent = 'Activating…'; }

  const job = _qrActiveJob;
  const serial = document.getElementById('qr-appliance-serial')?.value?.trim() || null;

  const today = new Date();
  const endDate = new Date(today);
  endDate.setDate(today.getDate() + (_qrWarrantyDays || 0));

  const warrantyStart = today.toISOString().split('T')[0];
  const warrantyEnd = _qrWarrantyDays > 0 ? endDate.toISOString().split('T')[0] : null;

  try {
    // 1. Update guarantee_qr_codes row → ACTIVATED
    const { error: qrErr } = await supabase
      .from('guarantee_qr_codes')
      .update({
        status: 'ACTIVATED',
        booking_id: job.id,
        assigned_sm_id: SM_USER?.id || null,
        activated_at: new Date().toISOString(),
      })
      .eq('qr_code_value', _qrScannedCode);

    if (qrErr) throw qrErr;

    // 2. Update the orders row with guarantee info + appliance details
    const { error: ordErr } = await supabase
      .from('orders')
      .update({
        guarantee_status: 'ACTIVATED',
        guarantee_qr_id: _qrRecord?.id || null,
        warranty_start_date: warrantyStart,
        warranty_end_date: warrantyEnd,
        appliance_model: model,
        appliance_serial: serial,
      })
      .eq('id', job.id);

    if (ordErr) throw ordErr;

    // 3. Update local JOBS cache so card re-renders immediately
    const localJob = JOBS.find(j => j.id === job.id);
    if (localJob) {
      localJob.guarantee_status = 'ACTIVATED';
      localJob.appliance_model = model;
    }

    closeGuaranteeRegister();
    renderJobs();
    showToast('✅ Guarantee QR Activated! Sticker is now registered to this appliance.', 'success');

  } catch (e) {
    console.error('Guarantee activation failed:', e);
    showToast('Activation failed. Please try again.', 'error');
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = '✔ Activate Guarantee'; }
  }
}

/** Show verification details for an already-activated QR (warranty check / fraud prevention) */
async function _openVerificationModal(qrRow) {
  // Fetch the linked order for full details
  let order = null;
  if (qrRow.booking_id) {
    const { data } = await supabase
      .from('orders')
      .select('service, issue, customerName, smName, warranty_start_date, warranty_end_date, appliance_model, appliance_serial')
      .eq('id', qrRow.booking_id)
      .single();
    order = data;
  }

  // ── Warranty status ──
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let warrantyActive = false;
  let warrantyLabel = 'No warranty on record';

  if (order?.warranty_end_date) {
    const end = new Date(order.warranty_end_date);
    warrantyActive = today <= end;
    const fmt = d => new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    warrantyLabel = `${fmt(order.warranty_start_date)} → ${fmt(order.warranty_end_date)}`;
  }

  // ── Populate header ──
  document.getElementById('qr-verify-status-icon').textContent = warrantyActive ? '✅' : '⚠️';
  document.getElementById('qr-verify-title').textContent = warrantyActive ? 'Warranty ACTIVE' : 'Warranty EXPIRED / Not Covered';
  document.getElementById('qr-verify-subtitle').style.color = warrantyActive ? '#10b981' : '#f59e0b';
  document.getElementById('qr-verify-subtitle').textContent = warrantyActive
    ? 'This appliance is covered — claim is valid'
    : 'This appliance is no longer under warranty';

  // ── Populate details ──
  const detailsEl = document.getElementById('qr-verify-details');
  detailsEl.innerHTML = [
    _infoRow('QR Code', qrRow.qr_code_value),
    _infoRow('Appliance Model', order?.appliance_model || '—'),
    _infoRow('Serial / Model No.', order?.appliance_serial || '—'),
    _infoRow('Service Done', order?.service || '—'),
    _infoRow('Issue Fixed', order?.issue || '—'),
    _infoRow('Repaired By', order?.smName || '—'),
    _infoRow('Warranty Period', warrantyLabel),
    _infoRow('Booking ID', qrRow.booking_id || '—'),
  ].join('');

  _showModal('sm-qr-verify-modal');
}

