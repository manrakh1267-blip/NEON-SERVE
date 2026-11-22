'use strict';

/* ============================================================

   NEONSERVE ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â BOOKING PAGE JS  (6-step + 3 booking modes)

   ============================================================ */



/* ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ DOM refs ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ */

const DOM = {

  steps:      document.querySelectorAll('.bk-step'),

  indicators: document.querySelectorAll('.step-item'),

  lines:      document.querySelectorAll('.step-line'),

  pill:       document.getElementById('summary-pill'),

  svGrid:     document.getElementById('service-grid'),

  slotsGrid:  document.getElementById('slots-grid'),

};



/* ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ STATE ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ */

let CS = {

  step:        1,

  bookingType: '',          // 'standard' | 'preferred' | 'instant'

  prefSmId:    '',          // entered serviceman ID (preferred mode)

  prefSmObj:   null,        // resolved SM object

  fromCategory: false,      // true if landed via serviceParam query string

  serviceId:   null,

  serviceName: '',

  serviceIcon: '',

  issueId:     null,

  issueName:   '',

  price:       0,

  pincode:     '',

  city:        'Surat',

  area:        '',

  address:     '',

  dropPincode: '',

  dropCity:    '',

  dropState:   '',

  dropAddress: '',

  date:        null,

  month:       null,

  year:        null,

  timeSlot:    null,

  user: { fname:'', lname:'', phone:'', email:'', note:'', source:'' },

  isAuth:      !!localStorage.getItem('ns_user'),

  isMitrBooking: false,

  warranty: '',

};

/* ── Marketing Attribution Helper ─────────────────────────────────────────
   nsTrackLead(actionType, service)
   - Only fires on explicit user intent (not page load)
   - Reads UTM from sessionStorage (saved by index.html on landing)
   - Sends idempotency_key = sessionId + actionType to prevent duplicates
   - Saves returned lead_id to sessionStorage for conversion linking
   - Fire-and-forget — never blocks booking flow
   ─────────────────────────────────────────────────────────────────────── */
function nsTrackLead(actionType, service) {
  try {
    const utmRaw = sessionStorage.getItem('ns_utm');
    const utm = utmRaw ? JSON.parse(utmRaw) : {};

    // Only track if there's a real UTM source — no tracking of organic direct visits
    if (!utm.utm_source && !utm.campaign_id && !utm.platform) return;

    // FIX 1: Generate stable idempotency_key per session + action
    // Even if this function is called multiple times, same key = no duplicate DB row
    let sessionId = sessionStorage.getItem('ns_session_id');
    if (!sessionId) {
      sessionId = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      sessionStorage.setItem('ns_session_id', sessionId);
    }
    const idempotency_key = `${sessionId}_${actionType}`;

    const payload = {
      action_type:     actionType,
      platform:        utm.platform    || utm.utm_source || 'Direct',
      campaign_id:     utm.campaign_id || null,
      service:         service         || utm.service    || null,
      utm_source:      utm.utm_source   || null,
      utm_medium:      utm.utm_medium   || null,
      utm_campaign:    utm.utm_campaign || null,
      utm_content:     utm.utm_content  || null,
      utm_term:        utm.utm_term     || null,
      idempotency_key: idempotency_key,
    };

    fetch('/api/track-lead', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(payload),
    })
    .then(r => r.ok ? r.json() : null)
    .then(d => {
      if (d && d.lead_id && !d.duplicate) {
        sessionStorage.setItem('ns_lead_id', d.lead_id);
      }
    })
    .catch(() => {}); // never block the booking flow
  } catch (_) {}
}




/* ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ SERVICEMEN DB ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â live from NSStore ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ */

let SERVICEMEN = [];

async function initBookingData() {

  if (typeof NSStore !== 'undefined') {

    // Load all servicemen (active + offline) so the offline-state panel works
    // from the very first render without waiting for a realtime event.
    SERVICEMEN = typeof NSStore.getServicemen === 'function'
      ? await NSStore.getServicemen()
      : await NSStore.getActiveServicemen();
    window._servicemanPoolLoaded = true;

    // Fetch dynamic issue warranties and apply them
    const dbWarranties = await NSStore.getIssueWarranties();
    
    // Fetch custom issues and merge them
    let dbCustomIssues = null;
    try {
      dbCustomIssues = await NSStore.getCustomIssues();
    } catch(_) {}
    if (!dbCustomIssues || Object.keys(dbCustomIssues).length === 0) {
      try {
        dbCustomIssues = JSON.parse(localStorage.getItem('ns_custom_issues') || '{}');
      } catch(_) {}
    }

    if (dbCustomIssues && typeof dbCustomIssues === 'object') {
      for (const category in dbCustomIssues) {
        if (!window.NS_RATE_CARD_ISSUES[category]) {
          window.NS_RATE_CARD_ISSUES[category] = [];
        }
        dbCustomIssues[category].forEach(ci => {
          const existingIdx = window.NS_RATE_CARD_ISSUES[category].findIndex(x => x.id === ci.id);
          if (existingIdx > -1) {
            window.NS_RATE_CARD_ISSUES[category][existingIdx] = { ...window.NS_RATE_CARD_ISSUES[category][existingIdx], ...ci };
          } else {
            window.NS_RATE_CARD_ISSUES[category].push(ci);
          }
        });
      }
    }

    if (dbWarranties && typeof dbWarranties === 'object') {
      for (const category in window.NS_RATE_CARD_ISSUES) {
        window.NS_RATE_CARD_ISSUES[category].forEach(issue => {
          if (dbWarranties[issue.id] !== undefined) {
            issue.warranty = dbWarranties[issue.id];
          }
        });
      }
    }

  }

}

initBookingData();

let bookingSlotsRealtimeChannel = null;
let bookingSlotsPollTimer = null;
let lastCoveredSlotCount = 0;

function normalizeServicemanRow(row) {
  if (!row || typeof row !== 'object') return null;
  return {
    ...row,
    slots: Array.isArray(row.slots) ? row.slots : [],
    pincs: Array.isArray(row.pincs) ? row.pincs : [],
    spec: row.spec || '',
    status: row.status || 'inactive',
  };
}

function mergeServicemanIntoPool(row) {
  const sm = normalizeServicemanRow(row);
  if (!sm || !sm.id) return;
  const idx = SERVICEMEN.findIndex(s => s.id === sm.id);
  // Keep both active AND offline SMs in the pool so Area_Match can detect
  // "professional exists but is offline" vs "no professional at all".
  // Only remove truly deleted/unknown-status records (not 'active' or 'offline').
  if (sm.status !== 'active' && sm.status !== 'offline') {
    if (idx > -1) SERVICEMEN.splice(idx, 1);
    return;
  }
  if (idx > -1) SERVICEMEN[idx] = { ...SERVICEMEN[idx], ...sm };
  else SERVICEMEN.push(sm);
}

async function refreshServicemenPool() {
  if (typeof NSStore !== 'undefined' && NSStore.getServicemen) {
    // Fetch all registered servicemen (active + offline) so Area_Match can
    // distinguish "no professional in area" from "professional offline".
    SERVICEMEN = await NSStore.getServicemen();
    window._servicemanPoolLoaded = true;
  } else if (typeof NSStore !== 'undefined' && NSStore.getActiveServicemen) {
    SERVICEMEN = await NSStore.getActiveServicemen();
    window._servicemanPoolLoaded = true;
  }
}

function isOnTimeslotStep() {
  return String(CS.step) === '4' || document.getElementById('step-4')?.classList.contains('active');
}

function handleServicemenRealtime(payload) {
  if (!isOnTimeslotStep()) return;
  const eventType = String(payload.eventType || payload.type || '').toUpperCase();
  const row = payload.new || payload.old;

  if (eventType === 'DELETE') {
    if (row?.id) SERVICEMEN = SERVICEMEN.filter(s => s.id !== row.id);
  } else if (row) {
    mergeServicemanIntoPool(row);
  }

  // Update watch badge mode in case Realtime just reconnected
  updateWatchBadge(_watchMode());
  renderSlots(true);
}

function startBookingSlotsLive() {
  stopBookingSlotsLive();

  if (typeof NSStore !== 'undefined' && NSStore.subscribeToServicemenChanges) {
    bookingSlotsRealtimeChannel = NSStore.subscribeToServicemenChanges(handleServicemenRealtime);
  } else if (typeof NSStore !== 'undefined' && NSStore.supabase) {
    bookingSlotsRealtimeChannel = NSStore.supabase
      .channel('booking-servicemen-live')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'servicemen' }, handleServicemenRealtime)
      .subscribe();
  }

  bookingSlotsPollTimer = setInterval(async () => {
    if (!isOnTimeslotStep()) return;
    const before = JSON.stringify(SERVICEMEN);
    await refreshServicemenPool();
    const changed = JSON.stringify(SERVICEMEN) !== before;
    // Always update badge to 'polling' mode while fallback is active
    updateWatchBadge('polling');
    if (changed) renderSlots(true);
  }, 10000);
}

function stopBookingSlotsLive() {
  if (bookingSlotsRealtimeChannel && typeof NSStore !== 'undefined' && NSStore.supabase) {
    NSStore.supabase.removeChannel(bookingSlotsRealtimeChannel);
    bookingSlotsRealtimeChannel = null;
  }
  if (bookingSlotsPollTimer) {
    clearInterval(bookingSlotsPollTimer);
    bookingSlotsPollTimer = null;
  }
}





// RATE_CARD_ISSUES moved to ns-store.js

/* ═══════════════════════════════════════════════════════════
   AVAILABILITY STATE EVALUATION
   Three states: Coverage_Match → timeslot grid
                 Area_Match only → offline SM panel
                 Neither        → no SM panel
═══════════════════════════════════════════════════════════ */

/**
 * Evaluates whether a serviceman satisfies Coverage_Match or Area_Match
 * for the current customer booking context.
 *
 * @param {object} sm - serviceman record
 * @param {string} specKey - lowercased spec name to match
 * @param {string} pin - 6-digit customer pincode
 * @param {string} customerCity - lowercased first segment of CS.city
 * @returns {'coverage'|'area'|'none'}
 */
function evaluateSMMatch(sm, specKey, pin, customerCity) {
  if (!sm || !sm.spec) return 'none';
  if (sm.spec.trim().toLowerCase() !== specKey) return 'none';

  // Check pincode / city overlap (Area_Match criteria — status-agnostic)
  const pincs = Array.isArray(sm.pincs) ? sm.pincs : [];
  const pincodeMatch = pincs.map(p => String(p).trim()).includes(pin);

  let cityMatch = false;
  if (!pincodeMatch && customerCity) {
    const pwc = Array.isArray(sm.pincs_with_city) ? sm.pincs_with_city : [];
    cityMatch = pwc.some(entry => {
      const c = typeof entry === 'object' ? (entry.city || '') : String(entry || '');
      const smCity = (c.split(',')[0] || '').trim().toLowerCase();
      return smCity && (smCity.includes(customerCity) || customerCity.includes(smCity));
    });
    // Fallback: resolve city from each pincode in SM's list
    if (!cityMatch) {
      cityMatch = pincs.some(p => {
        const mc = (typeof NSStore !== 'undefined' && typeof NSStore.resolveCityFromPincode === 'function' ? NSStore.resolveCityFromPincode(p.trim()) : '') || '';
        return mc && mc.toLowerCase().includes(customerCity);
      });
    }
  }

  const areaOverlap = pincodeMatch || cityMatch;
  if (!areaOverlap) return 'none';

  // Area_Match confirmed. Now check Coverage_Match (requires active + online)
  if (sm.status === 'active' && sm.is_online !== false) return 'coverage';
  return 'area'; // exists in area but offline/inactive
}

/**
 * Evaluates the overall availability state for the current booking context.
 * @returns {'coverage'|'area'|'none'}
 */
function evaluateAvailabilityState() {
  const svc = window.NS_SERVICES && window.NS_SERVICES.find(s => s.id === CS.serviceId);
  if (!svc || !CS.pincode || CS.pincode.length !== 6 || !window._servicemanPoolLoaded) return 'none';

  const specKey      = svc.spec.trim().toLowerCase();
  const pin          = String(CS.pincode).trim();
  const customerCity = (CS.city || '').split(',')[0].trim().toLowerCase();

  let state = 'none';
  for (const sm of SERVICEMEN) {
    const match = evaluateSMMatch(sm, specKey, pin, customerCity);
    if (match === 'coverage') return 'coverage'; // best possible — short-circuit
    if (match === 'area') state = 'area';        // keep scanning for coverage
  }
  return state;
}

/* ─── Panel render helpers ─── */

function _buildWatchBadge(mode) {
  // mode: 'realtime' | 'polling'
  const text  = mode === 'polling' ? 'Checking for availability…' : 'Watching for availability…';
  const color = mode === 'polling' ? '#f59e0b' : '#16a34a';
  return `
    <div class="nsm-watch-badge">
      <span class="nsm-watch-dot" style="background:${color};box-shadow:0 0 6px ${color};"></span>
      <span class="nsm-watch-text">${text}</span>
    </div>`;
}

function _watchMode() {
  return bookingSlotsRealtimeChannel ? 'realtime' : 'polling';
}

function showNoSMPanel(pin, cityName) {
  const dtGrid  = document.getElementById('step4-dt-grid');
  const footer  = document.getElementById('step4-footer');
  const noPanel = document.getElementById('no-sm-panel');
  const noCard  = document.getElementById('no-sm-card');
  const offPanel= document.getElementById('offline-sm-panel');
  const msgEl   = document.getElementById('slot-avail-msg');

  if (dtGrid)   dtGrid.style.display   = 'none';
  if (footer)   footer.style.display   = 'none';
  if (offPanel) offPanel.style.display = 'none';
  if (noPanel)  noPanel.style.display  = 'block';
  if (msgEl)    msgEl.style.display    = 'none';

  if (!noCard) return;

  const isLoggedIn = localStorage.getItem('ns_user') || CS.isAuth;
  const primaryButtonHtml = isLoggedIn ? `
    <a href="dashboard.html" class="nsm-btn-primary">
      <svg viewBox="0 0 20 20" fill="currentColor" width="14">
        <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"/>
      </svg>
      Go to Dashboard
    </a>
  ` : `
    <a href="customer-login.html" class="nsm-btn-primary">
      <svg viewBox="0 0 20 20" fill="currentColor" width="14" style="margin-right: 4px;">
        <path fill-rule="evenodd" d="M3 3a1 1 0 011 1v12a1 1 0 11-2 0V4a1 1 0 011-1zm7.707 3.293a1 1 0 010 1.414L9.414 9H17a1 1 0 110 2H9.414l1.293 1.293a1 1 0 01-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0z" clip-rule="evenodd" />
      </svg>
      Login / Sign Up
    </a>
  `;

  noCard.innerHTML = `
    <div class="nsm-icon-wrap">🔍</div>

    <h3 class="nsm-title">No Service Professional Available</h3>

    <p class="nsm-location-badge">
      ${pin}${cityName ? ' &nbsp;·&nbsp; ' + cityName : ''}
    </p>

    <p class="nsm-desc">
      Currently, we have no service professionals available in your provided
      pincode (<strong>${pin}</strong>) and city
      (<strong>${cityName || 'your area'}</strong>).
      Whenever a service professional becomes available,
      we will notify you. Thank you for your patience.
      <br/><br/>
      (Filhaal aapke pincode (<strong>${pin}</strong>) aur city (<strong>${cityName || 'your area'}</strong>) mein koi service professional NeonServe network par registered nahi hai. Jaise hi koi professional aapke area mein join karega, hum aapko immediately notify karenge. Aapke vishwaas aur sabr ke liye hum aapke aabhaari hain.)
    </p>

    <div class="nsm-actions">
      <button onclick="goToStep('3','back')" class="nsm-btn-secondary"
        onmouseover="this.style.background='rgba(255,107,53,0.06)'"
        onmouseout="this.style.background='transparent'">
        ← Change Pincode
      </button>
      ${primaryButtonHtml}
    </div>

    ${_buildWatchBadge(_watchMode())}`;
}

function showOfflineSMPanel(pin, cityName) {
  const dtGrid  = document.getElementById('step4-dt-grid');
  const footer  = document.getElementById('step4-footer');
  const noPanel = document.getElementById('no-sm-panel');
  const offPanel= document.getElementById('offline-sm-panel');
  const offCard = document.getElementById('offline-sm-card');
  const msgEl   = document.getElementById('slot-avail-msg');

  if (dtGrid)   dtGrid.style.display   = 'none';
  if (footer)   footer.style.display   = 'none';
  if (noPanel)  noPanel.style.display  = 'none';
  if (offPanel) offPanel.style.display = 'block';
  if (msgEl)    msgEl.style.display    = 'none';

  if (!offCard) return;

  const isLoggedIn = localStorage.getItem('ns_user') || CS.isAuth;
  const primaryButtonHtml = isLoggedIn ? `
    <a href="dashboard.html" class="nsm-btn-primary">
      <svg viewBox="0 0 20 20" fill="currentColor" width="14">
        <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"/>
      </svg>
      Go to Dashboard
    </a>
  ` : `
    <a href="customer-login.html" class="nsm-btn-primary">
      <svg viewBox="0 0 20 20" fill="currentColor" width="14" style="margin-right: 4px;">
        <path fill-rule="evenodd" d="M3 3a1 1 0 011 1v12a1 1 0 11-2 0V4a1 1 0 011-1zm7.707 3.293a1 1 0 010 1.414L9.414 9H17a1 1 0 110 2H9.414l1.293 1.293a1 1 0 01-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0z" clip-rule="evenodd" />
      </svg>
      Login / Sign Up
    </a>
  `;

  offCard.innerHTML = `
    <div class="nsm-icon-wrap nsm-icon-offline">💤</div>

    <h3 class="nsm-title">Service Professional Currently Offline</h3>

    <p class="nsm-location-badge">
      ${pin}${cityName ? ' &nbsp;·&nbsp; ' + cityName : ''}
    </p>

    <p class="nsm-desc">
      We have a service professional available in your area. However, due to
      certain reasons, they are currently offline. You may book after some
      time. Thank you for your patience.
      <br/><br/>
      (Aapke service area mein ek verified professional hamare network par registered hain. We abhi temporarily offline hain aur jald hi available ho jaayenge. Aapki booking request hamari priority hai — kripya thodi der baad dobara visit karein. Is asuvidhaa ke liye NeonServe khed vyakt karta hai)
    </p>

    <div class="nsm-actions">
      <button onclick="goToStep('3','back')" class="nsm-btn-secondary"
        onmouseover="this.style.background='rgba(255,107,53,0.06)'"
        onmouseout="this.style.background='transparent'">
        ← Change Pincode
      </button>
      ${primaryButtonHtml}
    </div>

    ${_buildWatchBadge(_watchMode())}`;
}

/** Updates only the watch badge text without re-rendering the whole card. */
function updateWatchBadge(mode) {
  const text  = mode === 'polling' ? 'Checking for availability…' : 'Watching for availability…';
  const color = mode === 'polling' ? '#f59e0b' : '#16a34a';
  document.querySelectorAll('.nsm-watch-text').forEach(el => { el.textContent = text; });
  document.querySelectorAll('.nsm-watch-dot').forEach(el => {
    el.style.background  = color;
    el.style.boxShadow   = `0 0 6px ${color}`;
  });
}

function showTimeslotGrid(wasBlocked, liveRefresh) {
  const dtGrid  = document.getElementById('step4-dt-grid');
  const footer  = document.getElementById('step4-footer');
  const noPanel = document.getElementById('no-sm-panel');
  const offPanel= document.getElementById('offline-sm-panel');
  const msgEl   = document.getElementById('slot-avail-msg');

  if (dtGrid)   dtGrid.style.display   = '';
  if (footer)   footer.style.display   = '';
  if (noPanel)  noPanel.style.display  = 'none';
  if (offPanel) offPanel.style.display = 'none';
  if (msgEl)    msgEl.style.display    = '';

  // Scroll step 4 into view so the calendar is immediately visible
  const step4 = document.getElementById('step-4');
  if (step4) step4.scrollIntoView({ behavior: 'smooth', block: 'start' });

  // Fire the "now available" toast only when transitioning from a blocked state
  if (wasBlocked && liveRefresh) {
    _fireAvailableToast();
  }
}

function _fireAvailableToast() {
  const pin         = CS.pincode || '';
  const cityName    = CS.city ? CS.city.split(',')[0].trim() : null;

  // Determine whether the match was exact-pincode or city-broadcast
  // so the toast shows the right location label.
  const svc      = window.NS_SERVICES && window.NS_SERVICES.find(s => s.id === CS.serviceId);
  let locationLabel = pin;   // default: show pincode
  let isCityMatch   = false;

  if (svc) {
    const specKey      = svc.spec.trim().toLowerCase();
    const exactPinMatch = SERVICEMEN.some(sm =>
      sm.status === 'active' &&
      sm.is_online !== false &&
      sm.spec && sm.spec.trim().toLowerCase() === specKey &&
      Array.isArray(sm.pincs) &&
      sm.pincs.map(p => String(p).trim()).includes(pin)
    );
    if (!exactPinMatch && cityName) {
      isCityMatch   = true;
      locationLabel = cityName;          // "Surat", not "395006"
    } else if (cityName) {
      locationLabel = `${pin} · ${cityName}`;
    }
  } else if (cityName) {
    locationLabel = `${pin} · ${cityName}`;
  }

  const old = document.getElementById('sm-available-toast');
  if (old) old.remove();

  const toast = document.createElement('div');
  toast.id = 'sm-available-toast';
  toast.innerHTML = `
    <div style="display:flex;align-items:flex-start;gap:12px;">
      <div style="
        width:38px;height:38px;border-radius:50%;flex-shrink:0;
        background:linear-gradient(135deg,#22c55e,#16a34a);
        display:flex;align-items:center;justify-content:center;
        box-shadow:0 2px 8px rgba(34,197,94,0.35);">
        <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
          <path d="M5 10.5l3.5 3.5 6.5-7"
            stroke="#ffffff" stroke-width="2.2"
            stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <div>
        <p style="margin:0 0 2px;font-weight:700;font-size:0.88rem;color:#14532d;">
          Service Professional Now Available!
        </p>
        <p style="margin:0;font-size:0.78rem;color:#166534;line-height:1.4;">
          ${isCityMatch
            ? `A service professional is available in <strong>${locationLabel}</strong> and can take your booking.`
            : `A service professional just became available in <strong>${locationLabel}</strong>.`
          }
          Please select your preferred date &amp; time below.
        </p>
      </div>
    </div>`;

  Object.assign(toast.style, {
    position:     'fixed',
    bottom:       '24px',
    left:         '50%',
    transform:    'translateX(-50%) translateY(80px)',
    background:   '#f0fdf4',
    border:       '1.5px solid #86efac',
    borderRadius: '16px',
    padding:      '14px 18px',
    maxWidth:     '380px',
    width:        'calc(100% - 32px)',
    zIndex:       '99999',
    boxShadow:    '0 8px 32px rgba(0,0,0,0.12)',
    transition:   'transform 0.4s cubic-bezier(0.34,1.56,0.64,1), opacity 0.4s ease',
    opacity:      '0',
    cursor:       'pointer',
  });

  toast.onclick = () => {
    toast.style.transform = 'translateX(-50%) translateY(80px)';
    toast.style.opacity   = '0';
    setTimeout(() => toast.remove(), 400);
  };

  document.body.appendChild(toast);
  requestAnimationFrame(() => requestAnimationFrame(() => {
    toast.style.transform = 'translateX(-50%) translateY(0)';
    toast.style.opacity   = '1';
  }));

  setTimeout(() => {
    if (!document.body.contains(toast)) return;
    toast.style.transform = 'translateX(-50%) translateY(80px)';
    toast.style.opacity   = '0';
    setTimeout(() => toast.remove(), 400);
  }, 6000);
}




/* ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ SERVICES ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ */

// SERVICES moved to ns-store.js

const PINDATA = {}; // No longer used — India Post API handles all pincodes

const FALLBACK_PINDATA = {
  // Mumbai (Maharashtra)
  '400058': { city: 'Mumbai', state: 'Maharashtra', area: 'Andheri West' },
  '400051': { city: 'Mumbai', state: 'Maharashtra', area: 'Bandra East' },
  '400001': { city: 'Mumbai', state: 'Maharashtra', area: 'Fort / CST' },
  '400070': { city: 'Mumbai', state: 'Maharashtra', area: 'Kurla West' },
  '400002': { city: 'Mumbai', state: 'Maharashtra', area: 'Kalbadevi' },
  '400069': { city: 'Mumbai', state: 'Maharashtra', area: 'Andheri East' },
  '400053': { city: 'Mumbai', state: 'Maharashtra', area: 'Andheri West (Ext)' },
  '400052': { city: 'Mumbai', state: 'Maharashtra', area: 'Khar West' },
  '400050': { city: 'Mumbai', state: 'Maharashtra', area: 'Bandra West' },
  // Gujarat Rural Pilot Pincodes (Pre-cached locally for 100% API uptime)
  '388315': { city: 'Anand', state: 'Gujarat', area: 'Dharampur (Mitr Hub)' },
  '388001': { city: 'Anand', state: 'Gujarat', area: 'Anand Town' },
  '388120': { city: 'Anand', state: 'Gujarat', area: 'Anklav Village' },
  '388430': { city: 'Anand', state: 'Gujarat', area: 'Borsad rural' },
  // Surat (Gujarat)
  '395001': { city: 'Surat', state: 'Gujarat', area: 'Surat City' },
  '395002': { city: 'Surat', state: 'Gujarat', area: 'Surat Nanpura' },
  '395003': { city: 'Surat', state: 'Gujarat', area: 'Surat Athwalines' },
  '395004': { city: 'Surat', state: 'Gujarat', area: 'Surat Adajan' },
  '395005': { city: 'Surat', state: 'Gujarat', area: 'Surat Katargam' },
  '395006': { city: 'Surat', state: 'Gujarat', area: 'Surat Udhna' },
  '395007': { city: 'Surat', state: 'Gujarat', area: 'Surat Piplod' },
  '395008': { city: 'Surat', state: 'Gujarat', area: 'Surat Varachha' },
  '395009': { city: 'Surat', state: 'Gujarat', area: 'Surat Palanpur Patia' },
  '395010': { city: 'Surat', state: 'Gujarat', area: 'Surat Althan' },
  '394101': { city: 'Surat', state: 'Gujarat', area: 'Bardoli' },
  '394105': { city: 'Surat', state: 'Gujarat', area: 'Surat Sachin' },
  '394107': { city: 'Surat', state: 'Gujarat', area: 'Surat Kim' },
  '394110': { city: 'Surat', state: 'Gujarat', area: 'Surat Hazira' },
  '394210': { city: 'Surat', state: 'Gujarat', area: 'Surat Olpad' },
  // Delhi
  '110001': { city: 'New Delhi', state: 'Delhi', area: 'Connaught Place' },
  '110011': { city: 'New Delhi', state: 'Delhi', area: 'Rashtrapati Bhawan' },
  '110020': { city: 'New Delhi', state: 'Delhi', area: 'Okhla Industrial Area' },
  // Bengaluru (Karnataka)
  '560001': { city: 'Bengaluru', state: 'Karnataka', area: 'Bangalore G.P.O.' },
  '560008': { city: 'Bengaluru', state: 'Karnataka', area: 'Halasuru' },
  '560037': { city: 'Bengaluru', state: 'Karnataka', area: 'Marathahalli' },
  // Chennai (Tamil Nadu)
  '600001': { city: 'Chennai', state: 'Tamil Nadu', area: 'Chennai G.P.O.' },
  // Kolkata (West Bengal)
  '700001': { city: 'Kolkata', state: 'West Bengal', area: 'Kolkata G.P.O.' }
};
/* ÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â

   STEP NAVIGATION

ÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â */

function goToStep(target, dir = 'forward') {

  // Reset preferred SM step state when entering it fresh
  if (String(target) === '1b' && typeof window._psmStepResetFn === 'function') {
    window._psmStepResetFn();
  }

  DOM.steps.forEach(s => s.classList.remove('active', 'going-back'));

  const el = document.getElementById(`step-${target}`);

  if (!el) return;

  if (dir === 'back') el.classList.add('going-back');

  el.classList.add('active');

  // ── Preferred flow: lock pincode in step 3, update button labels ──
  if (String(target) === '3' && CS.bookingType === 'preferred') {
    const s2n = document.getElementById('s2-next');
    if (s2n) s2n.innerHTML = 'Next: Your Details <svg viewBox="0 0 20 20" fill="currentColor" width="16"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"/></svg>';
    // Lock pincode — pre-filled from SM selection, cannot be changed
    const pinInputEl = document.getElementById('bk-pincode');
    const pinAreaEl  = document.getElementById('pincode-area');
    const pinLabelEl = document.getElementById('pincode-label');
    const pinChipsEl = document.getElementById('pincode-chips');
    if (pinInputEl) {
      pinInputEl.value    = CS.pincode;
      pinInputEl.disabled = true;
      pinInputEl.style.opacity = '0.7';
      pinInputEl.style.cursor  = 'not-allowed';
    }
    if (pinAreaEl)  pinAreaEl.className = 'pincode-area matched';
    if (pinLabelEl) pinLabelEl.textContent = (CS.city || CS.pincode) + (CS.state ? ', ' + CS.state : '') + ' — set from your selected professional';
    if (pinChipsEl) pinChipsEl.style.display = 'none';
    // Auto-fill city/state
    const cityEl  = document.getElementById('bk-city');
    const stateEl = document.getElementById('bk-state');
    if (cityEl  && CS.city)  { cityEl.value  = CS.city;  }
    if (stateEl && CS.state) { stateEl.value = CS.state; }
    // Mark pincode as valid for checkS3
    window._prefPincodeValid = true;
    // Trigger checkS3 so Next button enables once address is filled
    setTimeout(() => {
      const s2NextBtn = document.getElementById('s2-next');
      const addrEl = document.getElementById('bk-address');
      // If address already typed (going back and forward), re-enable next
      if (addrEl && addrEl.value.trim().length > 5 && s2NextBtn) {
        s2NextBtn.disabled = false;
      }
    }, 50);
  } else if (String(target) === '3' && CS.bookingType !== 'preferred') {
    // Standard flow: restore pincode field
    const s2n = document.getElementById('s2-next');
    if (s2n) s2n.innerHTML = 'Next: Pick Date &amp; Time <svg viewBox="0 0 20 20" fill="currentColor" width="16"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"/></svg>';
    const pinInputEl = document.getElementById('bk-pincode');
    if (pinInputEl) {
      pinInputEl.disabled = false;
      pinInputEl.style.opacity = '';
      pinInputEl.style.cursor  = '';
    }
    const pinChipsEl = document.getElementById('pincode-chips');
    if (pinChipsEl) pinChipsEl.style.display = '';
    window._prefPincodeValid = false;
  }

  // ── For preferred flow map real steps to display step numbers (5-step flow) ──
  // Real steps used:  1b=1, 2b=2, 3=3, 5=4(details), 6=5(confirm)
  // Step 4 (date/time) is skipped entirely
  let displayStep;
  if (CS.bookingType === 'preferred') {
    const prefMap = { '1': 1, '1b': 1, '2b': 2, '3': 3, '5': 4, '6': 5 };
    displayStep = prefMap[String(target)];
  } else {
    displayStep = (target === '2b') ? 2 : (target === '1b') ? 1 : parseInt(target, 10);
  }

  const stepVal = displayStep !== undefined ? displayStep : parseInt(target, 10);

  if (!isNaN(stepVal)) {
    CS.step = target;
    updateIndicators(stepVal, CS.bookingType === 'preferred' ? 5 : 6);
    updatePill();
    if (target === 6) renderSummary();
  }

  if (String(target) === '4') {
    setTimeout(async () => {
      renderMockCal();

      // If city is missing or pincode changed since last resolution, re-detect now
      // This prevents stale city from a previous pincode causing wrong city-broadcast matches
      if (CS.pincode && CS.pincode.length === 6 && !CS.city) {
        try {
          const geoData = await detectCityState(CS.pincode);
          if (geoData) {
            CS.city  = geoData.city;
            CS.state = geoData.state;
            const cityEl = document.getElementById('bk-city');
            if (cityEl) cityEl.value = geoData.city;
          }
        } catch (e) {
          console.warn('[Slots] City re-detect failed:', e);
        }
      }

      // Always fetch fresh servicemen list so availability is accurate
      // even if the SM panel was not open in another tab
      await refreshServicemenPool();
      renderSlots();
      startBookingSlotsLive();
    }, 50);
  } else {
    stopBookingSlotsLive();

    // When going back to step 3 (pincode/location step), clear stale slot
    // and city state so next entry into step 4 is always a clean evaluation
    // Exception: preferred flow — pincode/city/state were set from step-1b, keep them
    if (String(target) === '3') {
      if (CS.bookingType !== 'preferred') {
        CS.timeSlot = null;
        CS.city     = '';
        CS.state    = '';
      }
      // Clear the slot grid and reset the message (for non-preferred, step 4 re-evaluates)
      const slotsGrid = document.getElementById('slots-grid');
      if (slotsGrid) slotsGrid.innerHTML = '';
      const slotMsg = document.getElementById('slot-avail-msg');
      if (slotMsg) {
        slotMsg.textContent = 'Pick a date to see available slots';
        slotMsg.style.cssText = '';
        slotMsg.style.display = 'block';
      }
      // Restore normal step 4 layout (in case no-SM panel was showing)
      const dtGrid = document.getElementById('step4-dt-grid');
      const footer = document.getElementById('step4-footer');
      const panel  = document.getElementById('no-sm-panel');
      const offPanel = document.getElementById('offline-sm-panel');
      if (dtGrid)   dtGrid.style.display   = '';
      if (footer)   footer.style.display   = '';
      if (panel)    panel.style.display    = 'none';
      if (offPanel) offPanel.style.display = 'none';
      // Disable the Next button on step 4 since slot is cleared
      const s3Next = document.getElementById('s3-next');
      if (s3Next) s3Next.disabled = true;
      updatePill();
    }
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });

}



function updateIndicators(step, totalSteps) {

  const maxSteps   = totalSteps || 6;
  const currentStep = parseInt(step, 10);
  if (isNaN(currentStep)) return;

  // Show/hide step circles based on totalSteps (5-step vs 6-step)
  DOM.indicators.forEach((ind) => {
    const s = parseInt(ind.dataset.step) || 0;
    ind.classList.remove('active', 'done');
    // Hide circles beyond the flow's total steps
    ind.style.display = (s <= maxSteps) ? '' : 'none';
    const line = ind.nextElementSibling;
    if (line && line.classList.contains('step-line')) {
      line.style.display = (s < maxSteps) ? '' : 'none';
    }
    if (s > maxSteps) return;
    if (s < currentStep)        ind.classList.add('done');
    else if (s === currentStep) ind.classList.add('active');
  });

  // Update step-lines: each strip has its own set, handle both
  document.querySelectorAll('.step-line').forEach((line, i) => {
    const idx = i % 6; // 6 lines per strip (desktop + mobile)
    idx < currentStep - 1 ? line.classList.add('done') : line.classList.remove('done');
  });

}



function updatePill() {

  let displayStep;
  if (CS.bookingType === 'preferred') {
    const prefMap = { '1': 1, '1b': 1, '2b': 2, '3': 3, '5': 4, '6': 5 };
    displayStep = prefMap[String(CS.step)] || parseInt(CS.step, 10);
  } else {
    displayStep = (CS.step === '2b') ? 2.5 : parseInt(CS.step, 10);
  }

  const totalSteps = CS.bookingType === 'preferred' ? 5 : 6;
  const visible = displayStep > 1 && displayStep < totalSteps;

  DOM.pill.style.display = visible ? 'flex' : 'none';

  if (visible) {

    const spServiceEl = document.getElementById('sp-service');
    if (spServiceEl) {
      const svc = window.NS_SERVICES.find(s => s.id === CS.serviceId);
      const badgeIcon = (svc && svc.image)
        ? `<img src="${svc.image}" style="width:16px;height:16px;object-fit:contain;border-radius:3px;vertical-align:middle;margin-right:6px;" />`
        : (svc ? svc.icon + ' ' : '');
      const cleanName = svc ? svc.name : CS.serviceName;
      spServiceEl.innerHTML = `${badgeIcon}${cleanName}`;
    }

    document.getElementById('sp-pin').textContent     = CS.pincode    ? `\uD83D\uDCCD ${CS.pincode}` : 'Location';

    document.getElementById('sp-time').textContent    = CS.timeSlot   ? `\uD83D\uDD50 ${CS.timeSlot}` : 'Time';

  }

}



/* Back buttons */

document.querySelectorAll('.btn-back').forEach(btn => {

  btn.addEventListener('click', () => goToStep(parseInt(btn.dataset.target), 'back'));

});

// Step 5 back: go to step 3 for preferred flow (skipped step 4), else step 4
const step5BackBtn = document.getElementById('step5-back-btn');
if (step5BackBtn) {
  step5BackBtn.addEventListener('click', () => {
    if (CS.bookingType === 'preferred') {
      goToStep(3, 'back');
    } else {
      goToStep(4, 'back');
    }
  });
}


/* ÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â

   STEP 1 ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â BOOKING TYPE

ÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â */
/* ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â 

   STEP 1 ÃƒÂ¢Ã¢\u20AC\u0161Ã‚Â¬ÃƒÂ¢Ã¢\u20AC\u0161Ã‚Â¬ BOOKING TYPE

ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â  */

const BTYPE_META = {

  standard:  { icon:'✅', label:'Standard Service',       color:'cyan',  msg:'Smart auto-assignment — best matching pro will be allocated.' },

  preferred: { icon:'⭐', label:'Preferred Serviceman',   color:'amber', msg:'Enter your preferred serviceman ID in Your Details step.' },

  instant:   { icon:'⚡', label:'Instant Service (+₹10)', color:'green', msg:'Request broadcast to ALL matching servicemen — first available wins!' },

};

/* ═══════════════════════════════════════════════════════════
   STEP 3 — LOCATION
═══════════════════════════════════════════════════════════ */



document.querySelectorAll('.btype-card').forEach(card => {

  card.addEventListener('click', () => {

    document.querySelectorAll('.btype-card').forEach(c => c.classList.remove('selected'));

    card.classList.add('selected');

    CS.bookingType = card.dataset.type;

    document.getElementById('s0-next').disabled = false;

    // ── FIX 1: Fire lead ONLY on explicit booking intent ──────────
    // This is the first real user action — not a page load/scroll
    if (!sessionStorage.getItem('ns_lead_id')) {
      nsTrackLead('booking_started', CS.serviceName || null);
    }
    // ─────────────────────────────────────────────────────────────

    // Preferred: go to SM lookup step instead of service selection
    if (card.dataset.type === 'preferred') {
      setTimeout(() => goToStep('1b'), 300);
    } else {
      setTimeout(() => goToStep(2), 300);
    }

  });

});



document.getElementById('s0-next').addEventListener('click', () => {
  if (CS.bookingType === 'preferred') goToStep('1b');
  else goToStep(2);
});


DOM.svGrid.innerHTML = window.NS_SERVICES.map(s => {
  const issues = window.NS_RATE_CARD_ISSUES[s.name] || [];
  const issueHtml = issues.map(iss => {
    return '<div class="svc-issue-item" data-iid="' + iss.id + '" data-price="' + iss.defaultPrice + '" data-title="' + iss.title + '"><span class="issue-title">' + iss.title + '</span></div>';
  }).join('');

  const iconContent = s.image
    ? `<img src="${s.image}" alt="${s.name}" style="width:100%;height:100%;object-fit:contain;border-radius:12px;" />`
    : s.icon;
  const iconStyle = s.image
    ? `style="background:transparent;border:none;padding:0;overflow:hidden;"`
    : '';

  return `

  <div class="svc-card toggle-card" data-sid="${s.id}">

    <div class="svc-card-inner">

      <div class="svc-check">\u2713</div>

      <div class="svc-icon" ${iconStyle}>${iconContent}</div>

      <div class="svc-name">${s.name}</div>

      <div class="svc-desc">${s.desc}</div>

    </div>

    <div class="svc-issues-drawer">

      <div class="svc-issues-t">Select your issue:</div>

      ${issueHtml}

    </div>

  </div>`;

}).join('');





// â”€â”€ STEP 2: Select Category â”€â”€
document.querySelectorAll('.svc-card').forEach(card => {

  const inner = card.querySelector('.svc-card-inner');

  inner.addEventListener('click', () => {
    // Select this category
    document.querySelectorAll('.svc-card').forEach(c => {
      c.classList.remove('selected', 'expanded');
    });
    card.classList.add('selected');

    const svc = window.NS_SERVICES.find(s => s.id === card.dataset.sid);
    if (!svc) return;

    CS.serviceId   = svc.id;
    CS.serviceName = `${svc.icon} ${svc.name}`;
    CS.serviceIcon = svc.icon;
    CS.issueId     = null;
    CS.issueName   = '';
    CS.price       = svc.price;
    CS.warranty    = '';

    document.getElementById('s1-next').disabled = false;
  });

});

document.getElementById('s1-next').addEventListener('click', () => {
  if (!CS.serviceId) return;
  renderIssueStep();
  goToStep('2b');
});

// â”€â”€ STEP 2B: Select Issue â”€â”€
function renderIssueStep() {
  const svc    = window.NS_SERVICES.find(s => s.id === CS.serviceId);
  const issues = window.NS_RATE_CARD_ISSUES[svc ? svc.name : ''] || [];

  // Update heading
  const titleEl = document.getElementById('issue-step-title');
  const subEl   = document.getElementById('issue-step-sub');
  if (titleEl) {
    if (svc && svc.image) {
      titleEl.innerHTML = `<img src="${svc.image}" style="width:24px;height:24px;object-fit:contain;border-radius:4px;vertical-align:middle;margin-right:8px;" />${svc.name} — What's the issue?`;
    } else {
      titleEl.textContent = svc ? `${svc.icon} ${svc.name} — What's the issue?` : "What's the issue?";
    }
  }
  if (subEl)   subEl.textContent   = svc ? `Select the specific problem with your ${svc.name.toLowerCase()} service.` : '';

  // Show selected category badge
  const catEl = document.getElementById('issue-selected-category');
  if (catEl) {
    const badgeIcon = (svc && svc.image)
      ? `<img src="${svc.image}" style="width:20px;height:20px;object-fit:contain;border-radius:4px;vertical-align:middle;" />`
      : (svc ? svc.icon : '');
    catEl.innerHTML = `<div class="issue-cat-badge"><span>${badgeIcon}</span><strong>${svc ? svc.name : ''}</strong></div>`;
  }

  // Render issue items + Other option
  const listEl = document.getElementById('issue-list');
  if (!listEl) return;

  const issueHtml = issues.map(iss => {
    const fixedP = iss.defaultPrice || iss.fixedPrice || (svc ? svc.price : 0);
    return `<div class="issue-pick-item" data-iid="${iss.id}" data-price="${fixedP}" data-title="${iss.title.replace(/"/g, '&quot;')}" data-warranty="${iss.warranty || ''}">
      <div class="issue-pick-left">
        <div class="issue-pick-check"></div>
        <div>
          <div class="issue-pick-name">${iss.title}</div>
          ${iss.remark ? `<div class="issue-pick-remark">${iss.remark}</div>` : ''}
          ${iss.warranty ? `<div class="issue-pick-warranty" style="color:var(--cyan);font-size:0.8rem;margin-top:4px;font-weight:600;display:flex;align-items:center;gap:4px;">🛡️ ${iss.warranty}</div>` : ''}
        </div>
      </div>
      <div class="issue-pick-right" style="text-align:right;flex-shrink:0;margin-left:14px;">
        <div style="font-size:1.15rem;font-weight:800;color:var(--green);font-family:'Space Grotesk',sans-serif;">₹${fixedP}</div>
        <div style="font-size:0.68rem;color:var(--text-m);font-weight:700;text-transform:uppercase;letter-spacing:0.04em;">Fixed Service Price</div>
        <div style="font-size:0.65rem;color:var(--cyan);margin-top:2px;">+ Materials at MRP</div>
      </div>
    </div>`;
  }).join('');

  const otherHtml = `<div class="issue-pick-item issue-pick-other" data-iid="other" data-price="0" data-title="Other">
    <div class="issue-pick-left">
      <div class="issue-pick-check"></div>
      <div>
        <div class="issue-pick-name">✏️ Other Issue / Inspection</div>
        <div class="issue-pick-remark">Describe your issue in the box below</div>
      </div>
    </div>
    <div class="issue-pick-right" style="text-align:right;flex-shrink:0;margin-left:14px;">
      <div style="font-size:1.05rem;font-weight:800;color:var(--cyan);font-family:'Space Grotesk',sans-serif;">₹${svc ? svc.price : 199}</div>
      <div style="font-size:0.68rem;color:var(--text-m);font-weight:700;text-transform:uppercase;">Inspection Fee</div>
    </div>
  </div>`;

  const pricingNote = `
    <div style="margin-top:16px;padding:12px 16px;border-radius:12px;background:rgba(0,245,255,0.05);border:1px solid rgba(0,245,255,0.22);display:flex;align-items:center;gap:12px;">
      <span style="font-size:1.3rem;">🏷️</span>
      <div style="font-size:0.82rem;line-height:1.45;color:var(--text-m);">
        <strong style="color:var(--cyan);">NeonServe Transparent Pricing:</strong> Service &amp; labour fee is 100% fixed. Any required replacement parts or materials are billed directly on manufacturer MRP basis with warranty.
      </div>
    </div>
  `;

  listEl.innerHTML = issueHtml + otherHtml + pricingNote;

  // Reset "other" textarea
  const otherWrap = document.getElementById('other-issue-wrap');
  const otherText = document.getElementById('other-issue-text');
  if (otherWrap) otherWrap.style.display = 'none';
  if (otherText) otherText.value = '';

  // Reset next button
  document.getElementById('s1b-next').disabled = true;

  // Attach click handlers
  listEl.querySelectorAll('.issue-pick-item').forEach(item => {
    item.addEventListener('click', () => {
      listEl.querySelectorAll('.issue-pick-item').forEach(x => x.classList.remove('selected'));
      item.classList.add('selected');

      const isOther = item.dataset.iid === 'other';

      if (otherWrap) otherWrap.style.display = isOther ? 'block' : 'none';

      if (!isOther) {
        CS.issueId   = item.dataset.iid;
        CS.issueName = item.dataset.title;
        CS.price     = parseInt(item.dataset.price, 10) || (svc ? svc.price : 0);
        CS.warranty  = item.dataset.warranty || '';
        document.getElementById('s1b-next').disabled = false;
      } else {
        CS.issueId   = 'other';
        CS.issueName = '';
        CS.price     = svc ? svc.price : 0;
        CS.warranty  = '';
        // Only enable next if they've typed something
        const checkOther = () => {
          const val = otherText ? otherText.value.trim() : '';
          CS.issueName = val ? ('Other: ' + val) : '';
          document.getElementById('s1b-next').disabled = val.length < 3;
        };
        if (otherText) {
          otherText.removeEventListener('input', checkOther);
          otherText.addEventListener('input', checkOther);
          otherText.focus();
        }
      }
    });
  });
}

// Issue step back: go back to service selection (step 2), or SM lookup (step 1b) for preferred flow
const issueBackBtn = document.getElementById('issue-back-btn');
if (issueBackBtn) {
  issueBackBtn.addEventListener('click', () => {
    if (CS.bookingType === 'preferred') {
      goToStep('1b', 'back');
    } else {
      goToStep(2, 'back');
    }
  });
}

// Issue step next: go to location (step 3)
const s1bNext = document.getElementById('s1b-next');
if (s1bNext) {
  s1bNext.addEventListener('click', () => {
    const dropSection = document.getElementById('drop-location-section');
    const pickupLabel = document.getElementById('pickup-address-label');
    if (dropSection) {
      if (CS.serviceId === 'move') {
        dropSection.style.display = 'block';
        if (pickupLabel) pickupLabel.innerHTML = 'Initial Address (Pickup) <span class="req">*</span>';
      } else {
        dropSection.style.display = 'none';
        if (pickupLabel) pickupLabel.innerHTML = 'Address <span class="req">*</span>';
      }
    }
    // Preferred flow: skip date/time (step 4) but still collect address in step 3
    if (CS.bookingType === 'preferred') {
      goToStep(3);
    } else {
      goToStep(3);
    }
  });
}

// Location step back: go to issue step (step-2b)
const locBackBtn = document.getElementById('loc-back-btn');
if (locBackBtn) {
  locBackBtn.addEventListener('click', () => goToStep('2b', 'back'));
}



/* ÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â

/* ═══════════════════════════════════════════════════════════
   STEP 3 — LOCATION
═══════════════════════════════════════════════════════════ */
const pinInput  = document.getElementById('bk-pincode');
const pinArea   = document.getElementById('pincode-area');
const pinLabel  = document.getElementById('pincode-label');
const addrInput = document.getElementById('bk-address');
const s2Next    = document.getElementById('s2-next');

const dropPinInput  = document.getElementById('bk-drop-pincode');
const dropPinArea   = document.getElementById('drop-pincode-area');
const dropPinLabel  = document.getElementById('drop-pincode-label');
const dropAddrInput = document.getElementById('bk-drop-address');
const dropCityInput = document.getElementById('bk-drop-city');
const dropStateInput = document.getElementById('bk-drop-state');

// Bind event delegation for the Territory Access Request button
if (pinLabel) {
  pinLabel.addEventListener('click', async (e) => {
    if (e.target && e.target.id === 'mitr-request-territory-btn') {
      e.preventDefault();
      const btn = e.target;
      if (btn.classList.contains('submitting') || btn.classList.contains('done')) return;
      
      btn.classList.add('submitting');
      btn.style.opacity = '0.7';
      btn.textContent = '⌛ Requesting...';
      
      try {
        if (typeof NSStore !== 'undefined' && NSStore.supabase) {
          const { error } = await NSStore.supabase
            .from('mitr_pincode_requests')
            .insert([{
              mitr_id: CS.user.neonMitrId,
              pincode: CS.pincode,
              city: CS.city || '',
              state: CS.state || '',
              status: 'pending'
            }]);
          if (error) throw error;
          
          btn.className = 'done';
          btn.style.color = 'var(--green)';
          btn.style.opacity = '1';
          btn.textContent = '✓ Request submitted!';
          showToast("Access request submitted to Admin! Proceeding with booking.", "success");
        } else {
          throw new Error("Supabase client not loaded");
        }
      } catch (err) {
        console.error(err);
        btn.classList.remove('submitting');
        btn.style.opacity = '1';
        btn.textContent = '🔗 Request Instant Territory Access';
        showToast("Failed to submit request: " + err.message, "error");
      }
    }
  });
}

async function getZoneInfo(pincode) {
  let zoneType = 'rural'; // Default to rural so unregistered pincodes are allowed out-of-zone
  let isAssigned = false;

  // 1. Fetch Mitr assigned pincodes if Mitr booking
  if (CS.isMitrBooking) {
    if (!CS.mitrAssignedPincodes && typeof NSStore !== 'undefined' && NSStore.supabase) {
      try {
        const { data: mitrProfile } = await NSStore.supabase
          .from('neon_mitrs')
          .select('assigned_pincodes')
          .eq('id', CS.user.neonMitrId)
          .single();
        if (mitrProfile && Array.isArray(mitrProfile.assigned_pincodes)) {
          CS.mitrAssignedPincodes = mitrProfile.assigned_pincodes;
        } else {
          CS.mitrAssignedPincodes = [];
        }
      } catch (e) {
        console.warn("Failed to fetch Mitr profile", e);
        CS.mitrAssignedPincodes = [];
      }
    }
    const assignedPincodes = CS.mitrAssignedPincodes || [];
    isAssigned = assignedPincodes.includes(String(pincode));
  }

  // 2. Check rural presets
  const ruralPresets = ['388001', '388315', '388120', '388430'];
  if (ruralPresets.includes(pincode)) {
    zoneType = 'rural';
    return { zoneType, isAssigned };
  }

  // 3. Check urban presets
  const urbanPresets = ['110001', '400058', '560001', '600001', '700001'];
  if (urbanPresets.includes(pincode)) {
    zoneType = 'urban';
    return { zoneType, isAssigned };
  }

  // 4. Query DB
  if (typeof NSStore !== 'undefined' && NSStore.supabase) {
    try {
      const { data, error } = await NSStore.supabase
        .from('pincode_territories')
        .select('zone_type')
        .eq('pincode', pincode)
        .single();
      if (!error && data) {
        zoneType = data.zone_type;
      } else {
        zoneType = 'rural'; // Fallback if not found
      }
    } catch (e) {
      console.warn("Failed to query DB for pincode territory", e);
      zoneType = 'rural';
    }
  }

  return { zoneType, isAssigned };
}

async function detectCityState(pincode) {
  // 1. Check local fallback dictionary first
  if (typeof FALLBACK_PINDATA !== 'undefined' && FALLBACK_PINDATA[pincode]) {
    const match = FALLBACK_PINDATA[pincode];
    return { city: match.city, state: match.state, area: match.area };
  }

  // 2. Fetch from India Post API
  try {
    const r = await fetch(`https://api.postalpincode.in/pincode/${pincode}`);
    const data = await r.json();
    if (data[0].Status === 'Success' && data[0].PostOffice?.length > 0) {
      const offices = data[0].PostOffice;
      const city    = offices[0].District || offices[0].Division;
      const state   = offices[0].State;
      return { city, state, area: offices[0].Name };
    }
  } catch (e) {
    console.warn("India Post API failed", e);
  }

  // 3. Fallback Tier 1: Nominatim
  try {
    const r = await fetch(`https://nominatim.openstreetmap.org/search?postalcode=${pincode}&country=India&format=json`);
    if (r.ok) {
      const data = await r.json();
      if (data && data.length > 0 && data[0].display_name) {
        const parts = data[0].display_name.split(',').map(p => p.trim());
        const state = parts[parts.length - 2] || '';
        const city  = parts[parts.length - 3] || '';
        const area  = parts[parts.length - 4] || city;
        return { city, state, area };
      }
    }
  } catch (e) {
    console.warn("Nominatim API failed", e);
  }

  // 4. Fallback Tier 2: Zippopotam
  try {
    const r = await fetch(`https://api.zippopotam.us/in/${pincode}`);
    if (r.ok) {
      const data = await r.json();
      if (data && data.places && data.places.length > 0) {
        const city = data.places[0]["place name"] || data.places[0].state;
        const state = data.places[0].state;
        return { city, state, area: '' };
      }
    }
  } catch (e) {
    console.warn("Zippopotam API failed", e);
  }

  return null;
}

function renderPincodeUI(pincode, zoneInfo, city, state, area) {
  const mitrGroup = document.getElementById('neon-mitr-group');
  if (!mitrGroup) return;

  const areaStr = area ? `${area}, ` : '';
  const locationText = `✓ ${areaStr}${city || ''}, ${state || ''}`;

  if (CS.isMitrBooking) {
    mitrGroup.style.display = 'block';

    if (zoneInfo.zoneType === 'urban') {
      CS.isInvalidMitrZone = true;
      pinArea.className = 'pincode-area error';
      pinLabel.innerHTML = `<span style="font-weight:600;">❌ Area Not Allowed: Rural partners can only book for rural franchisee zones.</span>`;
      showToast("Mitr bookings are restricted to designated rural franchisee zones. Urban areas are not supported.", "error");
    } else if (zoneInfo.isAssigned) {
      CS.isInvalidMitrZone = false;
      pinArea.className = 'pincode-area matched';
      pinLabel.innerHTML = `<strong>${locationText}</strong> <span style="color:var(--green);margin-left:8px;font-weight:500;">✓ Assigned Territory (Earn 50% split)</span>`;
    } else {
      // Out of active zone or unregistered rural!
      CS.isInvalidMitrZone = false;
      pinArea.className = 'pincode-area warning';
      pinLabel.innerHTML = `<strong>${locationText}</strong> <div style="margin-top:4px;font-size:0.78rem;line-height:1.4;">⚠️ Out of active zone: This pincode is outside your assigned territory. You will earn a Flat ₹5 Referral Bonus (or 5%) upon completion.<br/><a href="#" id="mitr-request-territory-btn" style="color:var(--cyan);text-decoration:underline;font-weight:600;margin-top:2px;display:inline-block;">🔗 Request Instant Territory Access</a></div>`;
    }
  } else {
    // Normal non-Mitr booking
    mitrGroup.style.display = 'none';
    CS.isInvalidMitrZone = false;
    pinArea.className = 'pincode-area matched';
    pinLabel.textContent = locationText;
  }
  checkS3();
}

function checkS3() {
  // Preferred flow: pincode is locked/pre-filled from step-1b — count as always valid
  const pinOk  = (CS.bookingType === 'preferred' && window._prefPincodeValid) ||
                 (pinInput.value.length === 6 && /^\d+$/.test(pinInput.value));
  const addrOk = addrInput.value.trim().length > 5;
  const cityOk = !!CS.city || CS.bookingType === 'preferred';
  let ok = pinOk && addrOk && cityOk;

  if (CS.serviceId === 'move') {
    const dropPinOk = dropPinInput && dropPinInput.value.length === 6 && /^\d+$/.test(dropPinInput.value);
    const dropAddrOk = dropAddrInput && dropAddrInput.value.trim().length > 5;
    const dropCityOk = dropCityInput && dropCityInput.value.trim().length > 0;
    ok = ok && dropPinOk && dropAddrOk && dropCityOk;
  }

  s2Next.disabled = !ok;
}

pinInput.addEventListener('input', e => {
  const val = e.target.value.replace(/\D/g, '');
  e.target.value = val;
  CS.pincode = val;

  // Reset
  pinArea.className = 'pincode-area';
  pinLabel.textContent = 'Enter pincode to detect area';
  document.getElementById('bk-city').value = '';
  CS.city = '';
  const sEl = document.getElementById('bk-state');
  if (sEl) sEl.value = '';
  CS.state = '';
  // Clear any previous no-SM warning
  const prevWarn = document.getElementById('pincode-no-sm-warn');
  if (prevWarn) prevWarn.innerHTML = '';
  checkS3(); updatePill();

  if (val.length === 6) {
    // Show loading indicator
    pinArea.className = 'pincode-area';
    pinLabel.textContent = '🔍 Detecting area…';

    // Start zone query and geocoding in parallel.
    // getZoneInfo is wrapped so a DB failure never kills the valid geo result.
    Promise.all([
      getZoneInfo(val).catch(() => ({ zoneType: 'urban', isAssigned: false })),
      detectCityState(val)
    ]).then(async ([zoneInfo, geoData]) => {
      // If the input value has changed while we were awaiting promises, discard results
      if (pinInput.value !== val) return;

      if (geoData) {
        document.getElementById('bk-city').value = geoData.city;
        CS.city = geoData.city;
        const stateInput = document.getElementById('bk-state');
        if (stateInput) stateInput.value = geoData.state;
        CS.state = geoData.state;

        renderPincodeUI(val, zoneInfo, geoData.city, geoData.state, geoData.area);

        // ── SM AVAILABILITY CHECK right after pincode resolves ──
        await refreshServicemenPool();
        if (pinInput.value !== val) return; // pincode changed while checking

        const svc = window.NS_SERVICES.find(s => s.id === CS.serviceId);
        if (svc) {
          const exactMatch = SERVICEMEN.filter(sm =>
            sm.status === 'active' &&
            sm.is_online !== false &&
            sm.spec && sm.spec.trim().toLowerCase() === svc.spec.trim().toLowerCase() &&
            sm.pincs && sm.pincs.map(p => String(p).trim()).includes(String(val).trim())
          );

          let hasCitySM = false;
          const _city = (geoData.city || '').split(',')[0].trim().toLowerCase();
          if (exactMatch.length === 0 && _city) {
            SERVICEMEN.forEach(sm => {
              if (sm.status !== 'active' || sm.is_online === false) return;
              if (!sm.spec || sm.spec.trim().toLowerCase() !== svc.spec.trim().toLowerCase()) return;
              const pwc = Array.isArray(sm.pincs_with_city) ? sm.pincs_with_city : [];
              const cityMatch = pwc.some(entry => {
                const c = (typeof entry === 'object' ? (entry.city || '') : String(entry || ''));
                const sc = (c.split(',')[0] || '').trim().toLowerCase();
                return sc && (sc.includes(_city) || _city.includes(sc));
              });
              const fallback = !cityMatch && (Array.isArray(sm.pincs) ? sm.pincs : String(sm.pincs||'').split(',')).some(p => {
                const mc = (typeof NSStore !== 'undefined' && typeof NSStore.resolveCityFromPincode === 'function' ? NSStore.resolveCityFromPincode(p.trim()) : '') || '';
                return mc && mc.toLowerCase().includes(_city);
              });
              if (cityMatch || fallback) hasCitySM = true;
            });
          }

          // SM existence check warning and disabling removed in Step 3 to allow proceeding to Step 4
          const warnEl = document.getElementById('pincode-no-sm-warn');
          if (warnEl) warnEl.innerHTML = '';
        }
      } else {
        // Validation failed or invalid PIN
        pinArea.className = 'pincode-area error';
        pinLabel.textContent = '✖ Invalid PIN code — please check and try again';
        CS.city = ''; CS.state = '';
        checkS3();
      }
      updatePill();
    }).catch(err => {
      console.error("Pincode resolution failed", err);
      if (pinInput.value !== val) return;

      // Last-resort: check local fallback before showing an error.
      // This handles cases where all external APIs fail but the pin is known.
      const localFallback = (typeof FALLBACK_PINDATA !== 'undefined' && FALLBACK_PINDATA[val])
        || (typeof NSStore !== 'undefined' && typeof NSStore.resolveCityFromPincode === 'function'
            ? { city: NSStore.resolveCityFromPincode(val), state: '', area: '' }
            : null);

      if (localFallback && localFallback.city) {
        document.getElementById('bk-city').value = localFallback.city;
        CS.city  = localFallback.city;
        CS.state = localFallback.state || '';
        const stateInput = document.getElementById('bk-state');
        if (stateInput) stateInput.value = CS.state;
        renderPincodeUI(val, { zoneType: 'urban', isAssigned: false }, localFallback.city, localFallback.state || '', localFallback.area || '');
      } else {
        // Truly unresolvable — show a neutral connectivity message, NOT "invalid pincode"
        pinArea.className  = 'pincode-area warning';
        pinLabel.textContent = '⚠️ Unable to detect area right now. You can still proceed.';
      }
      checkS3();
      updatePill();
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

const cityInputEl  = document.getElementById('bk-city');
const stateInputEl = document.getElementById('bk-state');
if (cityInputEl)  cityInputEl.addEventListener('input',  e => { CS.city  = e.target.value; checkS3(); });
if (stateInputEl) stateInputEl.addEventListener('input', e => { CS.state = e.target.value; });

// --- DROP PINCODE LOGIC ---
if (dropPinInput) {
  dropPinInput.addEventListener('input', e => {
    const val = e.target.value.replace(/\D/g, '');
    e.target.value = val;
    CS.dropPincode = val;

    // Reset
    dropPinArea.className = 'pincode-area';
    dropPinLabel.textContent = 'Enter pincode to detect area';
    if (dropCityInput) dropCityInput.value = '';
    CS.dropCity = '';
    if (dropStateInput) dropStateInput.value = '';
    CS.dropState = '';
    checkS3();

    if (val.length === 6) {
      // 1. Check local fallback dictionary first
      if (typeof FALLBACK_PINDATA !== 'undefined' && FALLBACK_PINDATA[val]) {
        const match = FALLBACK_PINDATA[val];
        if (dropCityInput) dropCityInput.value = match.city;
        CS.dropCity = match.city;
        if (dropStateInput) dropStateInput.value = match.state;
        CS.dropState = match.state;

        dropPinArea.className = 'pincode-area matched';
        dropPinLabel.textContent = `✓ ${match.area}, ${match.city}`;
        checkS3();
        return;
      }

      // 2. Fetch from India Post API
      dropPinArea.className = 'pincode-area';
      dropPinLabel.textContent = '🔍 Detecting area…';

      fetch(`https://api.postalpincode.in/pincode/${val}`)
        .then(r => r.json())
        .then(data => {
          if (data[0].Status === 'Success' && data[0].PostOffice?.length > 0) {
            const offices = data[0].PostOffice;
            const city    = offices[0].District || offices[0].Division;
            const state   = offices[0].State;

            if (dropCityInput) dropCityInput.value = city;
            CS.dropCity = city;
            if (dropStateInput) dropStateInput.value = state;
            CS.dropState = state;

            dropPinArea.className = 'pincode-area matched';
            dropPinLabel.textContent = `✓ ${city}, ${state}`;
          } else {
            dropPinArea.className = 'pincode-area error';
            dropPinLabel.textContent = '✖ Invalid PIN code';
            CS.dropCity = ''; CS.dropState = '';
          }
          checkS3();
        })
        .catch(() => {
          // Graceful fallback on API offline
          dropPinArea.className = 'pincode-area error';
          dropPinLabel.textContent = '⚠️ Could not verify pincode. Please check and try again.';
          checkS3();
        });
    }
  });
}
if (dropAddrInput) dropAddrInput.addEventListener('input', e => { CS.dropAddress = e.target.value; checkS3(); });
if (dropCityInput) dropCityInput.addEventListener('input', e => { CS.dropCity = e.target.value; checkS3(); });
if (dropStateInput) dropStateInput.addEventListener('input', e => { CS.dropState = e.target.value; checkS3(); });

s2Next.addEventListener('click', () => {
  // Preferred flow: skip step 4 (date/time already set in step-1b), go straight to step 5 (details)
  if (CS.bookingType === 'preferred') {
    updateDetailsStep();
    goToStep(5);
    return;
  }

  goToStep(4);

  // ── Show loading spinner while checking ──
  const dtGrid  = document.getElementById('step4-dt-grid');
  const footer  = document.getElementById('step4-footer');
  const noPanel = document.getElementById('no-sm-panel');
  const noCard  = document.getElementById('no-sm-card');
  const offPanel= document.getElementById('offline-sm-panel');
  const msgEl   = document.getElementById('slot-avail-msg');

  if (dtGrid)   dtGrid.style.display   = 'none';
  if (footer)   footer.style.display   = 'none';
  if (offPanel) offPanel.style.display = 'none';
  if (msgEl)    msgEl.style.display    = 'none';
  if (noPanel)  noPanel.style.display  = 'block';
  if (noCard)   noCard.innerHTML = `
    <div style="display:flex;flex-direction:column;align-items:center;
      justify-content:center;padding:48px 20px;text-align:center;">
      <div style="width:44px;height:44px;border-radius:50%;
        border:3px solid rgba(255,107,53,0.15);
        border-top-color:#FF6B35;
        animation:spin 0.8s linear infinite;
        margin-bottom:18px;"></div>
      <p style="font-size:0.9rem;color:#6b7280;font-weight:500;">
        Checking availability in your area…
      </p>
    </div>
    <style>@keyframes spin{to{transform:rotate(360deg)}}</style>`;

  // ── Fetch pool and evaluate three-state availability ──
  (async () => {
    const svc = window.NS_SERVICES.find(s => s.id === CS.serviceId);

    // Guard: if no service selected or no valid pincode, just show calendar
    if (!svc || !CS.pincode || CS.pincode.length !== 6) {
      if (noPanel) noPanel.style.display = 'none';
      if (dtGrid)  dtGrid.style.display  = '';
      if (footer)  footer.style.display  = '';
      if (msgEl)   msgEl.style.display   = '';
      return;
    }

    await refreshServicemenPool();

    const pin      = String(CS.pincode).trim();
    const cityName = CS.city ? CS.city.split(',')[0].trim() : null;
    const state    = evaluateAvailabilityState();

    if (state === 'coverage') {
      // Active professional available — show timeslot grid
      if (noPanel)  noPanel.style.display  = 'none';
      if (offPanel) offPanel.style.display = 'none';
      if (dtGrid)   dtGrid.style.display   = '';
      if (footer)   footer.style.display   = '';
      if (msgEl)    msgEl.style.display    = '';
      return;
    }

    if (state === 'area') {
      // Professional exists but is offline
      showOfflineSMPanel(pin, cityName);
      return;
    }

    // No professional in area at all
    showNoSMPanel(pin, cityName);
  })();

});


/* ÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â

   STEP 4 ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â DATE & TIME

ÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â */

const s3Next = document.getElementById('s3-next');



const ALL_SLOTS = [

  '08:00 AM','09:00 AM','10:00 AM','11:00 AM',

  '12:00 PM','01:00 PM','02:00 PM','03:00 PM',

  '04:00 PM','05:00 PM','06:00 PM','07:00 PM','08:00 PM'

];



function renderMockCal() {

  const daysEl = document.getElementById('bk-cal-days');

  const now = new Date();

  const currentDay = now.getDate();

  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();

  const firstDay = new Date(now.getFullYear(), now.getMonth(), 1).getDay();

  

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  const monthEl = document.getElementById('bk-cal-month');

  if (monthEl) monthEl.textContent = `${monthNames[now.getMonth()]} ${now.getFullYear()}`;



  // Auto-select today if nothing selected yet

  if (!CS.date) {
    CS.date = currentDay;
    CS.month = now.getMonth();
    CS.year = now.getFullYear();
  }



  let html = '';

  for (let i = 0; i < firstDay; i++) html += `<div class="mcd empty"></div>`;

  for (let d = 1; d <= daysInMonth; d++) {

    const isPast  = d < currentDay;

    const isToday = d === currentDay;

    const isSel   = CS.date === d;

    // Only apply 'today' glow when NOT also selected ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â  prevents double highlight

    const cls = ['mcd',

      isPast ? 'past' : 'available',

      (isToday && !isSel) ? 'today' : '',

      isSel ? 'selected' : ''

    ].filter(Boolean).join(' ');

    html += `<div class="${cls}" data-d="${d}">${d}</div>`;

  }

  daysEl.innerHTML = html;

  document.querySelectorAll('.mcd.available').forEach(el => {

    el.addEventListener('click', () => {

      CS.date = parseInt(el.dataset.d);

      CS.month = now.getMonth();

      CS.year = now.getFullYear();

      CS.timeSlot = null;

      s3Next.disabled = true;

      renderMockCal();

      renderSlots();

    });

  });

}

renderMockCal();

// Auto-show slots for today on first load

renderSlots();

/* ── Blinkit-style date strip ── */
(function initDateStrip() {
  const strip = document.getElementById('bk-date-strip');
  if (!strip) return;

  const DAY_NAMES = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const MON_NAMES = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const now = new Date();

  if (!CS.date) {
    CS.date = now.getDate();
    CS.month = now.getMonth();
    CS.year = now.getFullYear();
  }

  // Build 7 upcoming days
  for (let i = 0; i < 7; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    const dayName = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : DAY_NAMES[d.getDay()];
    const isToday = i === 0;

    const tab = document.createElement('button');
    tab.className = 'bk-date-tab' + (isToday ? ' selected' : '');
    tab.dataset.day = d.getDate();
    tab.dataset.month = d.getMonth();
    tab.dataset.year = d.getFullYear();
    tab.innerHTML = `
      <span class="bk-date-tab-day">${isToday ? '' : dayName}</span>
      <span class="bk-date-tab-num">${d.getDate()}</span>
      <span class="bk-date-tab-month">${MON_NAMES[d.getMonth()]}</span>
      ${isToday ? '<span class="bk-date-tab-today">Today</span>' : ''}
    `;
    tab.addEventListener('click', () => {
      strip.querySelectorAll('.bk-date-tab').forEach(t => t.classList.remove('selected'));
      tab.classList.add('selected');
      CS.date = parseInt(tab.dataset.day);
      CS.month = parseInt(tab.dataset.month);
      CS.year = parseInt(tab.dataset.year);
      CS.timeSlot = null;
      document.getElementById('s3-next').disabled = true;
      renderMockCal();
      renderSlots();
      refreshGroupedSlots();
    });
    strip.appendChild(tab);
  }
})();

/* ── Refresh grouped slot display ── */
function refreshGroupedSlots() {
  const src       = document.getElementById('slots-grid');
  const morning   = document.getElementById('bk-slots-morning');
  const afternoon = document.getElementById('bk-slots-afternoon');
  const evening   = document.getElementById('bk-slots-evening');
  const grpMorn   = document.getElementById('bk-group-morning');
  const grpAftn   = document.getElementById('bk-group-afternoon');
  const grpEvng   = document.getElementById('bk-group-evening');

  if (!src || !morning || !afternoon || !evening) return;

  morning.innerHTML = '';
  afternoon.innerHTML = '';
  evening.innerHTML = '';

  const buttons = Array.from(src.querySelectorAll('.slot-btn'));

  buttons.forEach(origBtn => {
    const clone = origBtn.cloneNode(true);
    const slotText = (origBtn.dataset.slot || origBtn.textContent).replace(/\s*[⚠️📡]\s*/g, '').trim();
    const hourMatch = slotText.match(/(\d+):(\d+)\s(AM|PM)/i);
    if (!hourMatch) return;

    let hour = parseInt(hourMatch[1]);
    const ampm = hourMatch[3].toUpperCase();
    if (ampm === 'PM' && hour !== 12) hour += 12;
    if (ampm === 'AM' && hour === 12) hour = 0;

    // On click: mark all grouped clones unselected, mark this one, then call selectSlot
    if (!clone.disabled && clone.classList.contains('available')) {
      clone.addEventListener('click', () => {
        // Remove selected from all grouped clones
        document.querySelectorAll('#bk-slots-morning .slot-btn, #bk-slots-afternoon .slot-btn, #bk-slots-evening .slot-btn')
          .forEach(b => b.classList.remove('selected'));
        clone.classList.add('selected');
        // Call original selectSlot with original button (updates CS.timeSlot, enables next)
        selectSlot(origBtn);
        // Keep clone visually selected even after selectSlot re-renders
        setTimeout(() => clone.classList.add('selected'), 0);
      });
    }

    if (hour >= 6  && hour < 12) morning.appendChild(clone);
    else if (hour >= 12 && hour < 17) afternoon.appendChild(clone);
    else evening.appendChild(clone);
  });

  // Hide empty groups
  if (grpMorn) grpMorn.style.display = morning.children.length   ? '' : 'none';
  if (grpAftn) grpAftn.style.display = afternoon.children.length ? '' : 'none';
  if (grpEvng) grpEvng.style.display = evening.children.length   ? '' : 'none';

  // Restore visual selection if a slot was already chosen
  if (CS.timeSlot) {
    document.querySelectorAll('#bk-slots-morning .slot-btn, #bk-slots-afternoon .slot-btn, #bk-slots-evening .slot-btn')
      .forEach(b => {
        const t = (b.dataset.slot || b.textContent).replace(/\s*[⚠️📡]\s*/g, '').trim();
        if (t === CS.timeSlot) b.classList.add('selected');
      });
  }
}

// Patch renderSlots to also refresh grouped display
const _origRenderSlots = renderSlots;
window.renderSlots = function(liveRefresh = false) {
  _origRenderSlots(liveRefresh);
  // Small delay to let the hidden slots-grid populate first
  setTimeout(refreshGroupedSlots, 0);
};

// Initial grouped render
setTimeout(refreshGroupedSlots, 80);





function renderSlots(liveRefresh = false) {

  const msgEl    = document.getElementById('slot-avail-msg');
  const slotsGrid = DOM.slotsGrid;

  if (msgEl && !liveRefresh) msgEl.style.display = 'none';

  const svc = window.NS_SERVICES.find(s => s.id === CS.serviceId);

  // ── AVAILABILITY PRE-CHECK (runs even before date is selected) ──
  // Only runs after SERVICEMEN pool has been explicitly refreshed (not on initial empty load)
  if (svc && CS.pincode && CS.pincode.length === 6 && window._servicemanPoolLoaded) {

    const availState   = evaluateAvailabilityState();
    const pin          = CS.pincode || '—';
    const cityName     = CS.city ? CS.city.split(',')[0].trim() : null;

    // Detect which panel was visible before this evaluation
    const noPanel      = document.getElementById('no-sm-panel');
    const offPanel     = document.getElementById('offline-sm-panel');
    const wasBlocked   = (noPanel  && noPanel.style.display  !== 'none') ||
                         (offPanel && offPanel.style.display !== 'none');

    if (availState === 'none') {
      // ── No professional in this area at all — show the "No SM" panel.
      // The booking submission will still attempt city broadcast in the background.
      showNoSMPanel(pin, cityName);
      return;
    }

    if (availState === 'area') {
      // ── Professional exists in area but is offline ──
      // Only re-render if we're not already showing the offline panel
      // (avoids flicker on repeated liveRefresh calls)
      if (!offPanel || offPanel.style.display === 'none') {
        showOfflineSMPanel(pin, cityName);
      }
      return;
    }

    // ── availState === 'coverage': active professional available ──
    showTimeslotGrid(wasBlocked, liveRefresh);

  } // end availability pre-check

  if (!CS.date) return;

  const now         = new Date();

  const currentDay  = now.getDate();

  const currentHour = now.getHours();

  const currentMin  = now.getMinutes();



  // svc already declared above in the pre-check block
  let coveredSlots = new Set();



  if (svc && CS.pincode && SERVICEMEN.length > 0) {

    const matching = SERVICEMEN.filter(sm =>
      sm.status === 'active' &&
      sm.is_online !== false &&
      sm.spec && sm.spec.trim().toLowerCase() === svc.spec.trim().toLowerCase() &&
      sm.pincs && sm.pincs.map(p => String(p).trim()).includes(String(CS.pincode).trim())
    );

    matching.forEach(sm => {

      if (Array.isArray(sm.slots)) {

        sm.slots.forEach(slot => coveredSlots.add(slot));

      }

    });

  } else if (!svc || !CS.pincode) {

    ALL_SLOTS.forEach(s => coveredSlots.add(s));

  }



  // Check if any SM in the same city covers this specialization (for Tier 6 fallback)
  const _customerCity = (CS.city || '').split(',')[0].trim().toLowerCase();
  let hasCitySM = false;
  let cityCoveredSlots = new Set();
  if (svc && CS.pincode && coveredSlots.size === 0 && _customerCity && SERVICEMEN.length > 0) {
    SERVICEMEN.forEach(sm => {
      if (sm.status !== 'active' || sm.is_online === false || !sm.spec || sm.spec.trim().toLowerCase() !== svc.spec.trim().toLowerCase()) return;
      const pwc = Array.isArray(sm.pincs_with_city) ? sm.pincs_with_city : [];
      const isMatch = pwc.some(entry => {
        const c = (typeof entry === 'object' ? (entry.city || '') : String(entry || ''));
        const smCity = (c.split(',')[0] || '').trim().toLowerCase();
        return smCity && (smCity.includes(_customerCity) || _customerCity.includes(smCity));
      });

      const isFallbackMatch = !isMatch && (Array.isArray(sm.pincs) ? sm.pincs : String(sm.pincs || '').split(',')).some(p => {
        const mc = (typeof NSStore !== 'undefined' && typeof NSStore.resolveCityFromPincode === 'function' ? NSStore.resolveCityFromPincode(p.trim()) : '') || '';
        return mc && mc.toLowerCase().includes(_customerCity);
      });

      if (isMatch || isFallbackMatch) {
        hasCitySM = true;
        if (Array.isArray(sm.slots)) {
          sm.slots.forEach(slot => cityCoveredSlots.add(slot));
        }
      }
    });
  }

  const noSlotsAtAll = svc && CS.pincode && coveredSlots.size === 0;

  const prevCovered = lastCoveredSlotCount;

  lastCoveredSlotCount = coveredSlots.size;



  if (msgEl) {
    // Reset custom highlighting styles
    msgEl.style.padding = '';
    msgEl.style.borderRadius = '';
    msgEl.style.background = '';
    msgEl.style.border = '';
    msgEl.style.marginBottom = '';
    msgEl.style.lineHeight = '';
    msgEl.style.fontWeight = '';

    if (noSlotsAtAll && hasCitySM) {
      // City broadcast — no exact pincode match but city-wide pros available
      msgEl.innerHTML = '📡 <strong>City Broadcast Mode</strong> — No professional registered in pincode <strong>' + (CS.pincode || '—') + '</strong>, but we found <strong>' + (svc ? svc.name : 'this service') + '</strong> professionals in <strong>' + (CS.city ? CS.city.split(',')[0] : 'your city') + '</strong>. Select a 📡 slot and your booking will be sent to all available professionals city-wide.';
      msgEl.style.color = '#c2410c';
      msgEl.style.padding = '12px 16px';
      msgEl.style.borderRadius = '8px';
      msgEl.style.background = 'rgba(255, 107, 53, 0.1)';
      msgEl.style.border = '1.5px solid rgba(255, 107, 53, 0.35)';
      msgEl.style.marginBottom = '15px';
      msgEl.style.lineHeight = '1.5';
      msgEl.style.fontWeight = '500';
      msgEl.style.display = 'block';

    } else if (liveRefresh && prevCovered === 0 && coveredSlots.size > 0) {
      msgEl.textContent = '✅ A professional just became available — time slots updated!';
      msgEl.style.display = 'block';
      msgEl.style.color = 'var(--green, #00ff88)';
      setTimeout(() => { if (msgEl && !noSlotsAtAll) msgEl.style.display = 'none'; }, 5000);

    } else if (!noSlotsAtAll && !hasCitySM) {
      msgEl.style.display = 'none';
    }
  }



  DOM.slotsGrid.innerHTML = ALL_SLOTS.map(s => {

    let isPast = false;

    const isToday = CS.date === currentDay &&
      (CS.month === undefined || CS.month === null || CS.month === now.getMonth()) &&
      (CS.year === undefined || CS.year === null || CS.year === now.getFullYear());

    if (isToday) {

      const parts = s.match(/(\d+):(\d+)\s(AM|PM)/);

      if (parts) {

        let hour = parseInt(parts[1], 10);

        const min  = parseInt(parts[2], 10);

        const ampm = parts[3];

        if (ampm === 'PM' && hour !== 12) hour += 12;

        if (ampm === 'AM' && hour === 12)  hour = 0;

        if (hour < currentHour || (hour === currentHour && min <= currentMin)) {

          isPast = true;

        }

      }

    }



    if (isPast) {

      return `<button class="slot-btn past" disabled style="opacity:0.3;cursor:not-allowed;" title="Time passed" data-slot="${s}">${s}</button>`;

    }



    const isSel     = CS.timeSlot === s;

    const isCovered = coveredSlots.has(s);



    if (isSel) {

      return `<button class="slot-btn selected" data-slot="${s}">${s}</button>`;

    }



    if (!isCovered) {
      if (hasCitySM) {
        const isCityCovered = cityCoveredSlots.has(s);
        if (isCityCovered) {
          return `<button class="slot-btn available slot-city-broadcast" data-slot="${s}"
            title="📡 City Broadcast — no pro in your exact pincode. Professionals across ${(CS.city || 'your city').split(',')[0]} will receive this booking.">
            ${s} 📡</button>`;
        } else {
          return `<button class="slot-btn past" disabled style="opacity:0.3;cursor:not-allowed;" title="No service professional available in your city for this slot" data-slot="${s}">${s}</button>`;
        }
      }
      return `<button class="slot-btn available slot-no-sm" data-slot="${s}"
        title="No serviceman currently available for this slot — booking will be pending until one is assigned">${s} ⚠️</button>`;
    }



    return `<button class="slot-btn available" data-slot="${s}">${s}</button>`;

  }).join('');

  // Show legend if any ⚠️ (slot-no-sm) slots are present
  const legendEl = document.getElementById('slot-legend');
  if (legendEl) {
    const hasWarning = DOM.slotsGrid.querySelector('.slot-no-sm');
    legendEl.style.display = hasWarning ? 'flex' : 'none';
  }

  document.querySelectorAll('.slot-btn.available').forEach(b => {

    // Track touch start position so we can ignore scrolling touches.
    // Only commit the selection when the finger lifts without moving.
    let _touchStartY = null;

    b.addEventListener('touchstart', e => {
      _touchStartY = e.touches[0].clientY;
    }, { passive: true });

    b.addEventListener('touchend', e => {
      if (_touchStartY !== null) {
        const delta = Math.abs(e.changedTouches[0].clientY - _touchStartY);
        _touchStartY = null;
        if (delta > 8) return; // finger moved — it was a scroll, not a tap
      }
      e.preventDefault(); // prevent the subsequent synthetic click
      selectSlot(b);
    });

    // Mouse click for desktop / PWA non-touch
    b.addEventListener('click', e => {
      // On touch devices the touchend handler already called selectSlot and
      // called preventDefault(), so the synthetic click won't fire here.
      selectSlot(b);
    });

  });

}

function selectSlot(b) {
  document.querySelectorAll('.slot-btn').forEach(x => x.classList.remove('selected'));
  b.classList.add('selected');
  CS.timeSlot = b.dataset.slot || b.textContent.replace(/\s*[⚠️📡]\s*/g, '').trim();
  s3Next.disabled = false;
  updatePill();
}




s3Next.addEventListener('click', () => goToStep(5));



/* ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â 

   STEP 5 ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â  YOUR DETAILS

ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â  */

const fnIn  = document.getElementById('bk-fname');

const lnIn  = document.getElementById('bk-lname');

const phIn  = document.getElementById('bk-phone');

const s4Next = document.getElementById('s4-next');

const prefSmGroup  = document.getElementById('pref-sm-group');

const prefSmInput  = document.getElementById('bk-pref-sm-id');

const prefSmResult = document.getElementById('pref-sm-result');



function checkS5() {

  const basicOk = fnIn.value.trim() && lnIn.value.trim() && phIn.value.length === 10;

  let prefOk = true;

  if (CS.bookingType === 'preferred') {
    prefOk = !!CS.prefSmObj; // must have resolved a valid SM
  }

  s4Next.disabled = !(basicOk && prefOk);

}



function updateDetailsStep() {
  const prefSmGroup = document.getElementById('pref-sm-group');
  const instantSmGroup = document.getElementById('instant-sm-group');
  const instantCb = document.getElementById('bk-instant-service');

  if (CS.fromCategory) {
    // Show both options in Step 5 when landed directly from a category page
    if (prefSmGroup) prefSmGroup.style.display = 'block';
    if (instantSmGroup) instantSmGroup.style.display = 'block';
  } else {
    // Hide the Instant checkbox (since they already selected their booking type in Step 1)
    if (instantSmGroup) instantSmGroup.style.display = 'none';

    // Show Preferred SM input only if they selected "preferred" in Step 1
    if (prefSmGroup) {
      if (CS.bookingType === 'preferred') {
        // SM was resolved in step-1b — hide this field entirely (already captured)
        prefSmGroup.style.display = 'none';
      } else {
        prefSmGroup.style.display = 'none';
        // Clear preferred SM state since they chose standard or instant in Step 1
        CS.prefSmObj = null;
        CS.prefSmId = '';
        if (prefSmInput) prefSmInput.value = '';
        if (prefSmResult) {
          prefSmResult.textContent = '';
          prefSmResult.className = 'pref-sm-result';
        }
      }
    }

    // Sync instant checkbox to false if they didn't choose instant in Step 1
    if (instantCb && CS.bookingType !== 'instant') {
      instantCb.checked = false;
    }
  }

  // Check if instant service was selected in step 1, sync the checkbox
  if (instantCb && CS.bookingType === 'instant') {
    instantCb.checked = true;
  }

  // Preferred flow: show a compact summary banner at top of step-5
  const existingSummary = document.getElementById('pref-booking-summary');
  if (CS.bookingType === 'preferred' && CS.prefSmObj) {
    const formCard = document.querySelector('#step-5 .bk-form-card');
    if (formCard) {
      if (!existingSummary) {
        const banner = document.createElement('div');
        banner.id = 'pref-booking-summary';
        banner.style.cssText = 'margin-bottom:16px;padding:12px 14px;border-radius:12px;background:rgba(255,107,53,.07);border:1.5px solid rgba(255,107,53,.2);font-size:.8rem;line-height:1.7;color:var(--text-s);';
        formCard.parentNode.insertBefore(banner, formCard);
      }
      const b = document.getElementById('pref-booking-summary');
      if (b) {
        b.style.display = 'block';
        b.innerHTML = `<span style="font-weight:700;color:var(--cyan);">⭐ Preferred Booking</span>&nbsp;
          👤 <strong>${CS.prefSmObj.name}</strong> &nbsp;·&nbsp;
          🔧 ${CS.serviceName || CS.prefSmObj.spec || '—'} &nbsp;·&nbsp;
          📍 ${CS.pincode}${CS.city ? ' · ' + CS.city : ''} &nbsp;·&nbsp;
          🕒 ${CS.timeSlot}`;
      }
    }
  } else if (existingSummary) {
    existingSummary.style.display = 'none';
  }

  // Pre-fill from localStorage if logged in
  const stored = localStorage.getItem('ns_user');

  if (stored) {
    const u = JSON.parse(stored);
    if (u.firstName && !fnIn.value) fnIn.value = u.firstName;
    if (u.lastName  && !lnIn.value) lnIn.value = u.lastName;
    if (!phIn.value) {
      // Priority 1: sessionStorage phone (set from profile save — already 10 digits)
      const profilePhone = sessionStorage.getItem('ns_profile_phone');
      if (profilePhone && profilePhone.length === 10) {
        phIn.value = profilePhone;
      } else if (u.phone) {
        // Priority 2: localStorage phone — extract last 10 digits
        const rawPhone = String(u.phone).replace(/\D/g, '');
        phIn.value = rawPhone.slice(-10);
      }
    }
  }

  checkS5(); // Re-evaluate button state after auto-fill
}



document.getElementById('s3-next')?.addEventListener('click', updateDetailsStep);

// Also triggered when navigating forward to step 5

const origGoToStep = goToStep;



[fnIn, lnIn].forEach(el => el.addEventListener('input', checkS5));

phIn?.addEventListener('input', e => {

  let val = e.target.value.replace(/\D/g, ''); // restrict to numbers only
  if (val.length > 10) {
    val = val.slice(0, 10);
  }
  e.target.value = val;

  checkS5();

});



/* Preferred SM ID live lookup */

prefSmInput?.addEventListener('input', async e => {

  const val = e.target.value.trim().toUpperCase();

  CS.prefSmId = val;

  CS.prefSmObj = null;

  prefSmResult.className = 'pref-sm-result';



  if (!val) { checkS5(); return; }



  const match = SERVICEMEN.find(sm => sm.id.toUpperCase() === val || sm.smcode === val);

  if (match) {

    CS.prefSmObj = match;

    prefSmResult.className = 'pref-sm-result found';

    prefSmResult.innerHTML = `

      ✅ <strong>${match.name}</strong> — ${match.role}

      &nbsp;·&nbsp; ⭐ ${match.rating} &nbsp;·&nbsp; ${match.jobs} jobs

      &nbsp;·&nbsp; Covers: ${match.pincs.join(', ')}

    `;



    // Unpaid Dues Penalty Check

    if (typeof NSStore !== 'undefined') {

      const hasDues = await NSStore.hasPendingDues(match.id);

      if (hasDues) {

        CS.prefSmOffline = true;

      } else {

        CS.prefSmOffline = false;

      }

    }



  } else {

    prefSmResult.className = 'pref-sm-result error';

    prefSmResult.textContent = `❌ No serviceman found with code "${val}". Check your confirmation for the correct code.`;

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

  CS.user.phone = phIn.value.trim();

  CS.user.email = document.getElementById('bk-email').value.trim();

  CS.user.note  = document.getElementById('bk-note').value.trim();

  CS.user.neonMitrId = document.getElementById('bk-neon-mitr-id')?.value.trim().toUpperCase() || '';

  // Dynamic booking type override
  const isInstant = document.getElementById('bk-instant-service')?.checked;
  if (isInstant) {
    CS.bookingType = 'instant';
  } else if (CS.prefSmObj) {
    CS.bookingType = 'preferred';
  } else {
    CS.bookingType = 'standard';
  }

  goToStep(6);

});



/* ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â 

   STEP 6 ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â  SUMMARY & AUTH GATE

ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â  */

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

    prefRow = `<div class="sum-row"><span class="sum-row-label">Preferred Pro</span><span class="sum-row-val" style="color:var(--amber)">⭐ ${CS.prefSmObj.name} (${CS.prefSmObj.id})</span></div>`;

  }

  sumDiv.innerHTML = `

    <div class="sum-row"><span class="sum-row-label">Booking Type</span><span class="sum-row-val">${bMeta.icon} ${bMeta.label}</span></div>

    <div class="sum-row"><span class="sum-row-label">Service</span><span class="sum-row-val">${(() => {
      const svc = window.NS_SERVICES.find(s => s.id === CS.serviceId);
      const icon = (svc && svc.image)
        ? `<img src="${svc.image}" style="width:16px;height:16px;object-fit:contain;border-radius:3px;vertical-align:middle;margin-right:6px;" />`
        : (svc ? svc.icon + ' ' : '');
      const cleanName = svc ? svc.name : CS.serviceName;
      return `${icon}${cleanName}`;
    })()}</span></div>

    <div class="sum-row"><span class="sum-row-label">Date &amp; Time</span><span class="sum-row-val">${(() => {
      const now = new Date();
      const yr = CS.year || now.getFullYear();
      const mo = (CS.month !== null && CS.month !== undefined) ? CS.month : now.getMonth();
      const dy = CS.date || now.getDate();
      const d = new Date(yr, mo, dy);
      const str = isNaN(d) ? String(CS.date) : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      return `${str} at ${CS.timeSlot || '—'}`;
    })()}</span></div>

    <div class="sum-row"><span class="sum-row-label">Address</span><span class="sum-row-val" style="text-align:right">${CS.address}<br><span style="font-size:0.85em;color:var(--text-m)">${CS.area}, ${CS.city}, ${CS.state} — ${CS.pincode}</span></span></div>

    <div class="sum-row"><span class="sum-row-label">Customer</span><span class="sum-row-val">${CS.user.fname} ${CS.user.lname}<br>${CS.user.phone}</span></div>

    <div class="sum-row"><span class="sum-row-label">Fixed Service Price</span><span class="sum-row-val" style="color:var(--green);font-weight:700;">₹${CS.price}</span></div>

    <div class="sum-row"><span class="sum-row-label">Materials / Spare Parts</span><span class="sum-row-val" style="color:var(--cyan);font-weight:600;font-size:0.85em;">Billed on basis of MRP (if required)</span></div>

    <div class="sum-row"><span class="sum-row-label">🛡️ Cancellation Policy</span><span class="sum-row-val" style="color:var(--green);font-weight:700;font-size:0.85em;">100% Free until pro accepts</span></div>

    ${prefRow}

  `;

  /* Instant ÃƒÂ¢Ã¢\x82Â¬Ã‚Â¹10 fee row */

  const feeRow = document.getElementById('instant-fee-row');

  if (feeRow) feeRow.style.display = CS.bookingType === 'instant' ? 'flex' : 'none';



  /* Mitr Guest Booking Bypass */
  if (CS.isMitrBooking) {
    const authCard = document.querySelector('.auth-gate-card');
    if (authCard) {
      const mitrIdVal = document.getElementById('bk-neon-mitr-id')?.value || 'Active';
      authCard.innerHTML = `
        <div style="text-align:center;padding:28px 20px;">
          <div style="font-size:2.5rem;margin-bottom:12px;">🤝</div>
          <p style="color:var(--text-s);margin-bottom:20px;font-size:0.95rem;line-height:1.4;">
            Mitr Franchisee Guest Booking initiated.
            <br>
            <span style="color:var(--cyan);font-weight:600;">Partner ID: ${mitrIdVal}</span>
          </p>
          <button class="btn-confirm" id="final-confirm-btn">
            Confirm Booking on behalf of Villager
          </button>
          <p style="font-size:0.8rem;color:var(--text-muted);margin-top:12px;">
            No customer account required. Direct booking will be placed in guests database log.
          </p>
        </div>
      `;
      document.getElementById('final-confirm-btn').addEventListener('click', startAssignment);
    }
    return;
  }

  /* If already logged in, skip auth & show direct confirm */

  if (CS.isAuth || localStorage.getItem('ns_user')) {

    const authCard = document.querySelector('.auth-gate-card');

    const stored   = localStorage.getItem('ns_user');

    const userName = stored ? (JSON.parse(stored).firstName || CS.user.fname || 'User') : CS.user.fname;

    if (authCard) {

      authCard.innerHTML = `

        <div style="text-align:center;padding:28px 20px;">

          <div style="font-size:2rem;margin-bottom:12px;">👋</div>

          <p style="color:var(--text-s);margin-bottom:20px;font-size:.9rem">

            Signed in as <strong style="color:var(--cyan)">${userName}</strong>

          </p>

          <button class="btn-confirm" id="final-confirm-btn">

            ${CS.bookingType === 'instant' ? '⚡ Confirm &amp; Broadcast (₹10)' : 'Confirm Booking Now'}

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

  const btn   = e.target;

  const email = document.getElementById('ag-l-email').value.trim();

  const pass  = document.getElementById('ag-l-pass').value;

  const errEl = document.getElementById('ag-l-error');



  if (!email) { errEl.textContent = 'Please enter your email.'; return; }

  if (!pass)  { errEl.textContent = 'Please enter your password.'; return; }



  errEl.textContent = '';

  btn.textContent = 'Authenticating...'; btn.disabled = true;



  try {

    let customer = null;

    if (typeof NSStore !== 'undefined') {

      customer = await NSStore.authenticateCustomer(email, pass);

    }



    if (!customer) {

      errEl.textContent = 'Invalid email or password. Please try again.';

      btn.textContent = 'Login & Confirm Booking'; btn.disabled = false;

      return;

    }



    // Store session with real customer ID

    NSStore.setCustomerSession(customer);

    CS.isAuth = true;

    startAssignment();



  } catch (err) {

    errEl.textContent = 'Login failed: ' + err.message;

    btn.textContent = 'Login & Confirm Booking'; btn.disabled = false;

  }

});



document.getElementById('ag-signup-btn')?.addEventListener('click', async e => {

  const btn   = e.target;

  const fn    = document.getElementById('ag-s-fn').value.trim();

  const ln    = document.getElementById('ag-s-ln').value.trim();

  const em    = document.getElementById('ag-s-email').value.trim();

  const ph    = document.getElementById('ag-s-phone').value.replace(/\D/g, '');

  const pass  = document.getElementById('ag-s-pass').value;

  const terms = document.getElementById('ag-s-terms').checked;

  const errEl = document.getElementById('ag-s-error');



  if (!fn || !em || !ph)        { errEl.textContent = 'Please fill in all required fields.'; return; }

  if (!pass || pass.length < 8) { errEl.textContent = 'Password must be at least 8 characters.'; return; }

  if (!terms)                   { errEl.textContent = 'Please accept the Terms of Service.'; return; }



  errEl.textContent = '';

  btn.textContent = 'Creating Account…'; btn.disabled = true;



  try {

    let customer = null;

    if (typeof NSStore !== 'undefined') {

      customer = await NSStore.createCustomer({

        name:     fn + ' ' + ln,

        email:    em,

        phone:    ph,

        password: pass,

      });

    }

    if (!customer) throw new Error('Account creation failed.');

    NSStore.setCustomerSession(customer);

    CS.isAuth = true;

    startAssignment();

  } catch (err) {

    errEl.textContent = err.message || 'Signup failed. Please try again.';

    btn.textContent = 'Create Account & Book'; btn.disabled = false;

  }

});



/* ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â 

   ASSIGNMENT ENGINE  (3 modes)

ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â ÃƒÂ¢Ã¢\x80Â¢Ã‚Â  */

async function startAssignment() {

  // Show assignment animation

  DOM.steps.forEach(s => s.classList.remove('active'));

  document.getElementById('step-assign').classList.add('active');

  DOM.pill.style.display = 'none';



  const svc = window.NS_SERVICES.find(s => s.id === CS.serviceId);

  const assignIconEl = document.getElementById('assign-service-icon');
  if (assignIconEl) {
    if (svc?.image) {
      assignIconEl.innerHTML = `<img src="${svc.image}" style="width:100%;height:100%;object-fit:contain;border-radius:50%;" />`;
      assignIconEl.style.background = 'transparent';
      assignIconEl.style.border = 'none';
      assignIconEl.style.boxShadow = 'none';
      assignIconEl.style.padding = '0';
    } else {
      assignIconEl.textContent = svc?.icon || '🛠';
      assignIconEl.style.background = '';
      assignIconEl.style.border = '';
      assignIconEl.style.boxShadow = '';
      assignIconEl.style.padding = '';
    }
  }



  const a1 = document.getElementById('acrit-1');

  const a2 = document.getElementById('acrit-2');

  const a3 = document.getElementById('acrit-3');



  // Customise labels based on booking mode

  if (CS.bookingType === 'preferred') {

    document.querySelector('.assign-title').textContent = 'Connecting you with your preferred pro...';

    a1.querySelector('.acrit-label').textContent = 'Verifying Serviceman ID';

    a2.querySelector('.acrit-label').textContent = 'Confirming Pincode Coverage';

    a3.querySelector('.acrit-label').textContent = 'Checking Availability';

  } else if (CS.bookingType === 'instant') {

    document.querySelector('.assign-title').textContent = '⚡ Broadcasting to all matching pros...';

    a1.querySelector('.acrit-label').textContent = 'Matching Specialization';

    a2.querySelector('.acrit-label').textContent = 'Broadcasting to Area Pincodes';

    a3.querySelector('.acrit-label').textContent = 'First Available Responding...';

    // change ring colors to green for instant

    document.querySelectorAll('.assign-ring').forEach(r => { r.style.borderColor = 'rgba(0,255,136,0.5)'; });

  } else {

    document.querySelector('.assign-title').textContent = 'Finding your best match...';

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



  // Fix #3: ALWAYS reload SERVICEMEN right before matching to avoid stale cache issues
  // (e.g. an SM just came online and would be missed if we relied on the page load cache).
  if (typeof NSStore !== 'undefined') {
    SERVICEMEN = await NSStore.getActiveServicemen();
  }



  const svc = window.NS_SERVICES.find(s => s.id === CS.serviceId);

  let match = null;



  /* ÃƒÂ¢Ã¢\x80Â Ã¢\x82Â¬ÃƒÂ¢Ã¢\x80Â Ã¢\x82Â¬ MODE-SPECIFIC MATCHING LOGIC ÃƒÂ¢Ã¢\x80Â Ã¢\x82Â¬ÃƒÂ¢Ã¢\x80Â Ã¢\x82Â¬ */

  if (CS.bookingType === 'preferred' && CS.prefSmObj) {

    if (CS.prefSmOffline) {

      // Offline -> Transfer to another pro

      const originalProId = CS.prefSmObj.id;

      

      // Notify serviceman via Supabase (cross-tab safe)

      if (typeof NSStore !== 'undefined' && NSStore.pushSmNotification) {

        await NSStore.pushSmNotification(originalProId, `📨 Losing Customers! A customer tried to book you, but because you are out of town/have unpaid dues, the booking was transferred to another serviceman.`);

      }



      // Find standard match

      match = SERVICEMEN.find(sm =>
        sm.status === 'active' &&
        sm.is_online !== false &&
        sm.spec && sm.spec.trim().toLowerCase() === svc.spec.trim().toLowerCase() &&
        sm.pincs && sm.pincs.map(p => String(p).trim()).includes(String(CS.pincode).trim()) &&
        sm.slots.includes(CS.timeSlot) &&
        sm.id !== originalProId
      ) || null;



      document.getElementById('done-sub').innerHTML = `<span style="color:var(--amber);font-weight:600">This serviceman is out of town and therefore we are transferring to another serviceman.</span><br><br>Your request has been sent to an available professional in your area.`;

      

      CS.bookingType = 'standard'; // Downgrade to standard



      setTimeout(() => {

        const badge = document.getElementById('asm-match-badge');

        if (badge) {

          badge.innerHTML = `🔄 Transferred Pro`;

          badge.style.background  = 'rgba(255,179,71,.12)';

          badge.style.color       = 'var(--amber)';

          badge.style.borderColor = 'rgba(255,179,71,.3)';

        }

      }, 50);



    } else {

      // Direct assign without checking pincode/slot (user trusts this pro)

      match = CS.prefSmObj;

      document.getElementById('done-sub').textContent =

        `${match.name} has been directly assigned per your preference.`;

      

      setTimeout(() => {

        const badge = document.getElementById('asm-match-badge');

        if (badge) {

          badge.innerHTML = `⭐ Preferred Pro`;

          badge.style.background  = 'rgba(255,179,71,.12)';

          badge.style.color       = 'var(--amber)';

          badge.style.borderColor = 'rgba(255,179,71,.3)';

        }

      }, 50);

    }



  } else if (CS.bookingType === 'instant') {

    // Instant: spec + pincode match, sorted by rating (highest first)
    // ── Fix: Added Workload Cap to Instant Mode ──
    const baseCandidates = SERVICEMEN.filter(sm =>
      sm.status === 'active' &&
      sm.is_online !== false &&
      sm.spec && sm.spec.trim().toLowerCase() === svc.spec.trim().toLowerCase() &&
      sm.pincs && sm.pincs.map(p => String(p).trim()).includes(String(CS.pincode).trim())
    );

    let ordersData = [];
    try {
      if (typeof NSStore !== 'undefined') ordersData = await NSStore.getOrders();
    } catch { ordersData = []; }

    const candidates = baseCandidates.filter(sm => {
      const smOrders = ordersData.filter(o => o.smId === sm.id);
      const activeJobs = smOrders.filter(o =>
        ['pending', 'assigned', 'accepted_by_sm'].includes(o.status)
      ).length;
      return activeJobs <= 2;
    }).sort((a, b) => (b.rating || 0) - (a.rating || 0));

    match = candidates[0] || null;

    if (match) {

      document.getElementById('done-sub').textContent =

        `⚡ Your service has been broadcast to ${match.name} and nearby professionals.`;

    }

    CS._auditLog = match

      ? [{ sm: match.name, smId: match.id, result: 'SELECTED', reason: 'Highest rated match for Instant broadcast' }]

      : [{ sm: '—', smId: null, result: 'NO_MATCH', reason: 'No serviceman with matching spec and pincode found' }];



  } else {

    // ÃƒÂ¢Ã¢\x80Â Ã¢\x82Â¬ÃƒÂ¢Ã¢\x80Â Ã¢\x82Â¬ SMART STANDARD ASSIGNMENT ENGINE (5-tier) ÃƒÂ¢Ã¢\x80Â Ã¢\x82Â¬ÃƒÂ¢Ã¢\x80Â Ã¢\x82Â¬



    
    // --- Determine vehicle type based on issue ---
    let vType = null;
    if (svc.spec === 'Relocation') {
        if (CS.issueName.includes('Mini Truck')) vType = 'Tata Ace (Chota Hathi)';
        else if (CS.issueName.includes('1 BHK')) vType = 'Pickup Truck';
        else if (CS.issueName.includes('2 BHK') || CS.issueName.includes('3 BHK')) vType = 'Large Truck';
        else if (CS.issueName.includes('Bike')) vType = 'Bike/Scooter';
    }

    // STEP 1: Base pool — spec + pincode + timeslot match
    let pool = SERVICEMEN.filter(sm =>
      sm.status === 'active' &&
      sm.is_online !== false &&
      sm.spec && sm.spec.trim().toLowerCase() === svc.spec.trim().toLowerCase() &&
      sm.pincs && sm.pincs.map(p => String(p).trim()).includes(String(CS.pincode).trim()) &&
      sm.slots.includes(CS.timeSlot) &&
      (vType ? sm.vehicle === vType : true)
    );




    const auditLog = []; // Full reasoning log per candidate



    if (!pool.length) {

      // Show custom toast with English and Hinglish message
      const oldToast = document.getElementById('sm-offline-error-toast');
      if (oldToast) oldToast.remove();
      
      const toast = document.createElement('div');
      toast.id = 'sm-offline-error-toast';
      toast.style.cssText = `
        position: fixed;
        bottom: 24px;
        left: 50%;
        transform: translateX(-50%);
        background: #fff;
        border-left: 4px solid #ef4444;
        border-radius: 12px;
        box-shadow: 0 8px 24px rgba(0,0,0,0.12);
        padding: 16px 20px;
        width: 90%;
        max-width: 420px;
        z-index: 99999;
        font-family: inherit;
        display: flex;
        flex-direction: column;
        gap: 8px;
        animation: slideUp 0.3s ease-out;
      `;
      
      if (!document.querySelector('#toast-styles')) {
        const style = document.createElement('style');
        style.id = 'toast-styles';
        style.textContent = `@keyframes slideUp { from { transform: translate(-50%, 100%); opacity: 0; } to { transform: translate(-50%, 0); opacity: 1; } }`;
        document.head.appendChild(style);
      }

      toast.innerHTML = `
        <div style="font-weight:700;color:#ef4444;font-size:1rem;display:flex;align-items:center;gap:8px;">
          ⚠️ Assignment Failed
        </div>
        <div style="font-size:0.9rem;color:#333;line-height:1.4;">
          Sorry, the professional available for this time slot just went offline. Please go back and select a different time.
        </div>
        <div style="font-size:0.85rem;color:#666;line-height:1.4;border-top:1px solid #eee;padding-top:8px;">
          <i>Sorry, is time slot ke liye available professional offline chala gaya hai. Kripya wapas jakar dusra time select karein.</i>
        </div>
        <button onclick="this.parentElement.remove()" style="position:absolute;top:12px;right:16px;background:none;border:none;font-size:1.4rem;cursor:pointer;color:#999;padding:0;">&times;</button>
      `;
      document.body.appendChild(toast);
      
      setTimeout(() => { if(document.body.contains(toast)) toast.remove(); }, 6000);
      
      const doneSub = document.getElementById('done-sub');
      if (doneSub) doneSub.innerHTML = `<span style="color:#ef4444;font-weight:600">Assignment Failed</span><br><br>The professional went offline.`;
      
      // Stop the process and go back to Step 4 (Time Slot selection)
      setTimeout(() => {
        goToStep('4', 'back');
      }, 1000);
      
      return;

    } else {

      // STEP 2: Fetch live pending jobs per SM to count standard jobs in panel

      let ordersData = [];

      try {

        if (typeof NSStore !== 'undefined') {

          ordersData = await NSStore.getOrders(); // returns array directly

        }

      } catch { ordersData = []; }



      // Build per-SM stats from live orders

      const smStats = {};

      for (const sm of pool) {

        const smOrders = ordersData.filter(o => o.smId === sm.id);

        const stdActive = smOrders.filter(o =>

          (o.type || '').includes('Standard') &&

          ['pending', 'assigned', 'accepted_by_sm'].includes(o.status)

        ).length;

        const stdCompletedCount = smOrders.filter(o => o.status === 'completed' && (o.type || '').includes('Standard')).length;

        const totalCompletedCount = smOrders.filter(o => o.status === 'completed').length;

        smStats[sm.id] = { stdActive, stdCompletedCount, totalCompletedCount };

      }



      // STEP 2 filter: exclude SMs with > 2 Standard jobs in panel
      const eligible = pool.filter(sm => (smStats[sm.id]?.stdActive || 0) <= 2);

      if (!eligible.length) {
        match = null;
        CS._panelFull = true;
        auditLog.push({ sm: '(all)', smId: null, result: 'PANEL_FULL', reason: 'All matching servicemen already have > 2 Standard jobs in panel — triggering City Broadcast' });
        CS._auditLog = auditLog;
        document.getElementById('done-sub').textContent = 'All local professionals are currently busy. We have broadcast your request to available professionals across your city. You will see their estimates shortly — pick the one you like!';

      } else {

        // STEP 3: Sort using 5-Tier Rule
        // To handle the final tiebreaker (Tier 5), we sort by SM ID deterministically
        // instead of random shuffle, making the decision auditable.
        const preSortedEligible = [...eligible].sort((a, b) => (a.id || '').localeCompare(b.id || ''));

        const sorted = preSortedEligible.sort((a, b) => {
          const statsA = smStats[a.id] || { stdActive: 0, stdCompletedCount: 0, totalCompletedCount: 0 };
          const statsB = smStats[b.id] || { stdActive: 0, stdCompletedCount: 0, totalCompletedCount: 0 };

          // Tier 1: Fewest active standard bookings
          if (statsA.stdActive !== statsB.stdActive) return statsA.stdActive - statsB.stdActive;

          // Tier 2: Highest rating
          const rA = a.rating || 0;
          const rB = b.rating || 0;
          if (rA !== rB) return rB - rA;

          // Tier 3: Fewest completed standard jobs
          if (statsA.stdCompletedCount !== statsB.stdCompletedCount) return statsA.stdCompletedCount - statsB.stdCompletedCount;

          // Tier 4: Fewest total completed jobs
          if (statsA.totalCompletedCount !== statsB.totalCompletedCount) return statsA.totalCompletedCount - statsB.totalCompletedCount;

          // Tier 5: Deterministic ID sort (handled by initial preSort)
          return 0;
        });



        // Build audit trail for each candidate

        pool.forEach(sm => {

          const stats = smStats[sm.id] || {};

          let result = 'SKIPPED';

          let reason = '';



          if (stats.stdActive > 2) {
            result = 'PANEL_FULL';
            reason = `Panel full — already has ${stats.stdActive} Standard jobs`;
          } else if (sm.id === sorted[0].id) {
            result = 'SELECTED';
            reason = `Best match: Active Std: ${stats.stdActive}, Rating: ${sm.rating || 0}, Std Completed: ${stats.stdCompletedCount}, Total Completed: ${stats.totalCompletedCount}`;
          } else {
            reason = 'Outranked by winner based on 5-Tier rules.';
          }

          auditLog.push({ sm: sm.name, smId: sm.id, result, reason, activeStd: stats.stdActive || 0, stdCompleted: stats.stdCompletedCount || 0, totalCompleted: stats.totalCompletedCount || 0, rating: sm.rating || 0 });

        });



        match = sorted[0];

        CS._auditLog = auditLog;

        document.getElementById('done-sub').textContent = 'Your request has been sent to an available professional in your area.';

      }

    }

  } // end Standard block



  /* Populate confirmation card ÃƒÂ¢Ã¢\x82Â¬Ã¢\x80Â hide SM identity until they accept */

  if (match) {

    document.getElementById('assigned-sm-card').style.display = 'block';

    const _svc = window.NS_SERVICES.find(s => s.id === CS.serviceId);
    const _firstChild = document.getElementById('assigned-sm-card').children[0];
    if (_firstChild) {
      if (_svc && _svc.image) {
        _firstChild.innerHTML = `<img src="${_svc.image}" style="width:54px;height:54px;object-fit:contain;margin:0 auto;display:block;" />`;
        _firstChild.textContent = '';
      } else {
        _firstChild.textContent = _svc ? _svc.icon : '⏳';
        _firstChild.innerHTML = '';
      }
    }

  } else {

    document.getElementById('assigned-sm-card').style.display = 'none';

  }



  /* Booking ID ÃƒÂ¢Ã¢\x82Â¬Ã¢\x80Â generate and show */

  const bId = 'NS-' + Math.random().toString(36).substr(2,4).toUpperCase() + '-' + Math.floor(100 + Math.random() * 900);

  document.getElementById('booking-id-text').textContent = bId;



  /* Persist booking to NSStore */

  const currentUser = NSStore.getCurrentCustomer();

  const typeLabel = CS.bookingType === 'instant' ? '⚡ Instant' :

                    CS.bookingType === 'preferred' ? '⭐ Preferred' : '✅ Standard';

  const finalPrice = CS.bookingType === 'instant' ? CS.price + 10 : CS.price;



  const formatBookingDate = () => {
    const now = new Date();
    const yr = CS.year || now.getFullYear();
    const mo = (CS.month !== null && CS.month !== undefined) ? CS.month : now.getMonth();
    const dy = CS.date || now.getDate();
    const d = new Date(yr, mo, dy);
    return isNaN(d)
      ? now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };
  const bookingDateStr = formatBookingDate();

  // Also keep localStorage copy for backward-compat with dashboard

  const jobs = JSON.parse(localStorage.getItem('ns_active_jobs') || '[]');

  jobs.push({

    id:      bId,

    type:    typeLabel,

    service: `${CS.serviceName} - ${CS.issueName || 'General'}`,

    date:    `${bookingDateStr}${CS.timeSlot ? ' · ' + CS.timeSlot : ''}`,

    status:  match ? 'Assigned' : 'Pending',

    pro:     match ? match.name : 'Allocating...',

    price:   finalPrice,

  });

  localStorage.setItem('ns_active_jobs', JSON.stringify(jobs));



  // Persist to NSStore for cross-page visibility

  try {

    if (typeof NSStore !== 'undefined') {

      const custPhone = currentUser?.phone || CS.user.phone || '';

      
      let vType = null;
      if (CS.serviceId === 'move') {
          if (CS.issueName.includes('Mini Truck')) vType = 'Tata Ace (Chota Hathi)';
          else if (CS.issueName.includes('1 BHK')) vType = 'Pickup Truck';
          else if (CS.issueName.includes('2 BHK') || CS.issueName.includes('3 BHK')) vType = 'Large Truck';
          else if (CS.issueName.includes('Bike')) vType = 'Bike/Scooter';
      }

      await NSStore.createBooking({
        id:            bId,
        vehicleType:   vType,
        neonMitrId:    CS.user.neonMitrId || new URLSearchParams(window.location.search).get('mitr_id')?.trim().toUpperCase() || null,


        customerId:    currentUser?.id   || null,

        customerName:  currentUser ? `${currentUser.firstName} ${currentUser.lastName}`.trim() : (CS.user.fname + ' ' + CS.user.lname).trim(),

        customerPhone: custPhone,

        smId:          match?.id   || null,

        smName:        match?.name || 'Pending',

        service:       svc?.name   || CS.serviceName,

        issue:         CS.issueName || 'General',
        
        warranty:      CS.warranty || null,

        icon:          svc?.icon   || '🏠',

        type:          typeLabel,

        date:          bookingDateStr,

        time:          CS.timeSlot || '—',

        pincode:       CS.pincode,

        city:          CS.city || '',

        area:          CS.area,

        address:       CS.address,

        dropPincode:   CS.dropPincode || '',
        
        dropCity:      CS.dropCity || '',
        
        dropState:     CS.dropState || '',
        
        dropAddress:   CS.dropAddress || '',

        amount:        finalPrice,

      });

      if (!match) {
        // Fix #2: Derive city from pincode lookup if CS.city is empty —
        // prevents the silent city_unknown failure in triggerCityBroadcast.
        const broadcastCity = CS.city ||
          (typeof NSStore.resolveCityFromPincode === 'function'
            ? NSStore.resolveCityFromPincode(CS.pincode)
            : null) || '';
        await NSStore.triggerCityBroadcast(bId, broadcastCity, CS.pincode);
      }

      // ── Marketing attribution: mark lead as converted ──────────────
      try {
        const leadId = sessionStorage.getItem('ns_lead_id');
        if (leadId) {
          try {
            const convRes = await fetch('/api/convert-lead', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ lead_id: leadId, order_id: bId }),
            });
            if (convRes.ok) {
              // Only remove lead_id after confirmed success
              // so retry is possible if this failed
              sessionStorage.removeItem('ns_lead_id');
            }
          } catch(_) {
            // API failed — keep lead_id for retry on next booking attempt
          }
        }
      } catch(_) {}
      // ────────────────────────────────────────────────────────────────

    }

  } catch(e) {

    // Log silently ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â booking UI has already shown success to user

    console.error('NSStore.createBooking failed:', e);
    if (typeof showToast === 'function') {
      showToast('Booking confirmed locally, but DB sync failed. Please refresh and check dashboard.', 'warning');
    }
  }

  // Handle Mitr redirect on success screen
  if (CS.isMitrBooking) {
    const doneActions = document.querySelector('.done-actions');
    if (doneActions) {
      const primaryBtn = doneActions.querySelector('.btn-done-primary');
      if (primaryBtn) {
        primaryBtn.textContent = 'Go to Mitr Dashboard →';
        primaryBtn.href = 'mitr-dashboard.html';
      }
      
      const secondaryBtn = doneActions.querySelector('.btn-done-secondary');
      if (secondaryBtn) {
        const currentMitrId = CS.user.neonMitrId || new URLSearchParams(window.location.search).get('mitr_id')?.trim().toUpperCase() || '';
        secondaryBtn.href = `booking.html?mitr_id=${currentMitrId}`;
      }
    }
  }
}



/* ÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â

   UTILITIES

ÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â */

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
    CS.fromCategory = true;
    CS.bookingType = 'standard';
    const btypeStandard = document.querySelector('.btype-card[data-type="standard"]');
    if (btypeStandard) btypeStandard.classList.add('selected');

    const card = document.querySelector(`.svc-card[data-sid="${serviceParam}"]`);
    if (card) {
      card.querySelector('.svc-card-inner')?.click();
      setTimeout(() => {
        renderIssueStep(); // populate the issue list before showing step 2b
        goToStep('2b');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 50);
    }
  }

  const mitrParam = urlParams.get('mitr_id');
  if (mitrParam) {
    CS.isMitrBooking = true;
    CS.user.neonMitrId = mitrParam.trim().toUpperCase();
    const mitrInp = document.getElementById('bk-neon-mitr-id');
    if (mitrInp) {
      mitrInp.value = mitrParam;
      const mitrGroup = document.getElementById('neon-mitr-group');
      if (mitrGroup) {
        mitrGroup.style.display = 'block';
      }
      mitrInp.disabled = true; // Lock it
    }
  }
});








/* ═══════════════════════════════════════════════════════════
   STEP 1B — PREFERRED SERVICEMAN LOOKUP
   Flow: select SM ID → pick pincode → pick timeslot → Next → issue selection
═══════════════════════════════════════════════════════════ */


(function initPrefSmStep() {

  const psmIdInput     = document.getElementById('psm-id-input');
  const psmIdError     = document.getElementById('psm-id-error');
  const psmSpinner     = document.getElementById('psm-spinner');
  const psmProfileCard = document.getElementById('psm-profile-card');
  const psmNextBtn     = document.getElementById('psm-next-btn');
  const psmBackBtn     = document.getElementById('psm-back-btn');

  if (!psmIdInput) return;

  let _psmObj       = null;
  let _selectedPin  = null;   // user-typed pincode
  let _pinCity      = null;   // resolved city from user pin
  let _isCityBcast  = false;  // true if user pin != SM's exact pincodes but same city
  let _selectedDate = null;
  let _selectedMonth = null;
  let _selectedYear = null;
  let _selectedSlot = null;
  let _smRealtimeChannel = null;
  let _calViewYear  = new Date().getFullYear();
  let _calViewMonth = new Date().getMonth();

  /* ── helpers ── */
  function checkPsmNext() {
    if (psmNextBtn)
      psmNextBtn.disabled = !(_psmObj && _selectedPin && _selectedDate && _selectedSlot
        && (_psmObj.is_online !== false) && (_psmObj.status !== 'offline'));
  }

  function resetPsmStep() {
    _psmObj = null; _selectedPin = null; _pinCity = null; _isCityBcast = false;
    _selectedDate = null; _selectedMonth = null; _selectedYear = null; _selectedSlot = null;
    _calViewYear  = new Date().getFullYear();
    _calViewMonth = new Date().getMonth();
    if (psmIdInput)     psmIdInput.value = '';
    if (psmIdError)     { psmIdError.textContent = ''; psmIdError.style.display = 'none'; }
    if (psmSpinner)     psmSpinner.style.display = 'none';
    if (psmProfileCard) psmProfileCard.style.display = 'none';
    if (psmNextBtn)     psmNextBtn.disabled = true;
    stopSmRealtime();
  }
  window._psmStepResetFn = resetPsmStep;

  /* ── realtime watcher for the looked-up SM ── */
  function startSmRealtime(smId) {
    stopSmRealtime();
    if (typeof NSStore === 'undefined' || !NSStore.supabase) return;
    _smRealtimeChannel = NSStore.supabase
      .channel('psm-watch-' + smId)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'servicemen', filter: `id=eq.${smId}` }, payload => {
        const updated = payload.new;
        if (!updated) return;
        mergeServicemanIntoPool(updated);
        const step1b = document.getElementById('step-1b');
        if (!step1b || !step1b.classList.contains('active')) return;

        if (updated.is_online === false || updated.status === 'offline') {
          _psmObj = updated;
          showOfflineCard(updated);
          return;
        }
        // SM updated slots/pincodes — refresh
        const prev = { pin: _selectedPin, date: _selectedDate, slot: _selectedSlot };
        _psmObj = updated;
        renderProfileCard(updated);
        // Restore previous selections if still valid
        if (prev.pin) {
          const pinInput = document.getElementById('psm-user-pin');
          if (pinInput) pinInput.value = prev.pin;
          validateAndShowCalendar(prev.pin, updated).then(() => {
            if (prev.date) {
              _selectedDate = prev.date;
              highlightCalDay(prev.date);
              renderPsmSlots(updated);
              if (prev.slot && (updated.slots || []).includes(prev.slot)) {
                _selectedSlot = prev.slot;
                const sg = document.getElementById('psm-slots-grid');
                if (sg) {
                  const b = sg.querySelector(`[data-slot="${prev.slot}"]`);
                  if (b) b.classList.add('selected');
                }
              }
            }
            checkPsmNext();
          });
        }
      })
      .subscribe();
  }

  function stopSmRealtime() {
    if (_smRealtimeChannel && typeof NSStore !== 'undefined' && NSStore.supabase) {
      NSStore.supabase.removeChannel(_smRealtimeChannel);
      _smRealtimeChannel = null;
    }
  }

  // ── Helper: Get Top 3 Alternatives in the City ──
  function getTop3AlternativesHtml(targetPin, currentSm) {
    const city = (typeof NSStore !== 'undefined' && NSStore.resolveCityFromPincode && targetPin) 
      ? NSStore.resolveCityFromPincode(targetPin) || CS.city 
      : CS.city;
    const normalizedCity = (city || '').toLowerCase();
    
    // Determine spec: prefer current SM's spec for exact same-category matching
    // fallback to service spec from CS.serviceId
    let spec = '';
    if (currentSm && currentSm.spec) {
      spec = currentSm.spec.toLowerCase();
    } else {
      const svc = (window.NS_SERVICES || []).find(s => s.id === CS.serviceId);
      spec = svc ? (svc.spec || '').toLowerCase() : '';
    }

    const excludeId = currentSm ? currentSm.id : null;

    const candidates = SERVICEMEN.filter(sm => {
      if (sm.status !== 'active' || sm.is_online === false) return false;
      // Must be same category/spec as the searched SM
      if (!sm.spec || sm.spec.toLowerCase() !== spec) return false;
      // Exclude the current SM from suggestions
      if (excludeId && sm.id === excludeId) return false;
      
      // Must be in same city
      if (normalizedCity) {
        let cityMatch = false;
        const pwc = Array.isArray(sm.pincs_with_city) ? sm.pincs_with_city : [];
        cityMatch = pwc.some(entry => {
          const c = (typeof entry === 'object' ? (entry.city || '') : String(entry || ''));
          const sc = (c.split(',')[0] || '').trim().toLowerCase();
          return sc && (sc.includes(normalizedCity) || normalizedCity.includes(sc));
        });
        if (!cityMatch) {
          const smPins = Array.isArray(sm.pincs) ? sm.pincs : String(sm.pincs || '').split(',').map(p => p.trim()).filter(Boolean);
          if (typeof NSStore !== 'undefined' && NSStore.resolveCityFromPincode) {
            for (const p of smPins) {
              const c = NSStore.resolveCityFromPincode(p);
              if (c && c.toLowerCase().includes(normalizedCity)) {
                cityMatch = true; break;
              }
            }
          }
        }
        if (!cityMatch) return false;
      }
      return true;
    }).sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 3);

    const specLabel = spec
      ? spec.charAt(0).toUpperCase() + spec.slice(1)
      : 'Service';
    const cityLabel = city || 'your city';

    if (candidates.length === 0) {
      return `<div style="margin-top:14px;text-align:left;padding:10px 14px;background:rgba(255,107,53,.05);border:1px dashed rgba(255,107,53,.3);border-radius:10px;">
        <div style="font-size:0.82rem;font-weight:700;color:var(--text);margin-bottom:4px;">❌ No Professionals Available</div>
        <div style="font-size:0.78rem;color:var(--text-s);line-height:1.6;">
          No active <strong>${specLabel}</strong> professionals found in <strong>${cityLabel}</strong> right now.<br>
          Please try again after a few hours.
        </div>
        <div style="font-size:0.74rem;color:var(--text-m);margin-top:6px;font-style:italic;line-height:1.5;">
          (Aapki city mein abhi koi ${specLabel} professional available nahi hai. Kuch ghante baad dobara try karein — hum jald hi aapki help karenge! 🙏)
        </div>
      </div>`;
    }

    let html = `<div style="margin-top:16px;text-align:left;padding:0 4px;">
      <div style="font-size:0.85rem;font-weight:600;color:var(--text);margin-bottom:6px;">Top ${candidates.length} Available ${specLabel} Professionals in ${cityLabel}:</div>
      <div style="font-size:0.72rem;color:var(--text-m);margin-bottom:10px;font-style:italic;">(Yeh ${specLabel} professionals aapki city mein available hain — inhe try karein! 👇)</div>
      <div style="display:flex;flex-direction:column;gap:8px;">`;

    candidates.forEach(sm => {
      const smPins = Array.isArray(sm.pincs) ? sm.pincs.map(String) : String(sm.pincs || '').split(',').map(p => p.trim());
      const isNearer = targetPin && smPins.includes(String(targetPin));
      html += `
        <div style="padding:10px 12px;border-radius:10px;background:rgba(255,255,255,0.03);border:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;">
          <div>
            <div style="font-weight:700;font-size:0.95rem;color:var(--text);">${sm.name || sm.id}</div>
            <div style="font-size:0.75rem;color:var(--text-s);margin-top:4px;">⭐ ${sm.rating || 'New'} <span style="margin:0 4px;color:var(--border);">|</span> ID: <strong>${sm.id}</strong></div>
          </div>
          ${isNearer ? `<div style="font-size:0.65rem;font-weight:700;color:var(--green);background:rgba(22,163,74,0.1);padding:4px 8px;border-radius:6px;border:1px solid rgba(22,163,74,0.2);text-transform:uppercase;letter-spacing:0.02em;">📍 Nearer to you</div>` : ''}
        </div>`;
    });

    html += `</div></div>`;
    return html;
  }

  /* ── offline card ── */
  function showOfflineCard(sm) {
    if (!psmProfileCard) return;
    const svcMatch = (window.NS_SERVICES || []).find(s =>
      s.spec && sm.spec && s.spec.trim().toLowerCase() === sm.spec.trim().toLowerCase());
    psmProfileCard.style.display = 'block';
    psmProfileCard.innerHTML = `
      <div id="psm-header-wrap" style="display:flex;align-items:center;gap:14px;margin-bottom:16px;">
        <div style="width:52px;height:52px;border-radius:50%;background:var(--grad);
          display:flex;align-items:center;justify-content:center;font-size:1.4rem;font-weight:700;color:#fff;flex-shrink:0;">
          ${sm.name ? sm.name.trim()[0].toUpperCase() : '?'}
        </div>
        <div>
          <div style="font-weight:700;font-size:1rem;color:var(--text);">${sm.name || sm.id}</div>
          <div style="display:inline-block;margin-top:5px;padding:2px 10px;border-radius:99px;
            background:rgba(255,107,53,.12);border:1px solid rgba(255,107,53,.3);
            font-size:.72rem;font-weight:700;color:var(--cyan);">
            ${svcMatch ? svcMatch.name : (sm.spec || 'Service Professional')}
          </div>
        </div>
      </div>
      <div style="font-size:.88rem;color:var(--text-s);line-height:1.6;padding:12px 16px;
        background:rgba(220,38,38,.06);border:1.5px solid rgba(220,38,38,.2);border-radius:12px;text-align:center;">
        ⚠️ This service professional is currently <strong>not available</strong> due to some reason.<br><br>
        You can book service through <strong>Standard Service</strong>.<br>
        <span style="color:var(--text-m);font-size:.8rem;">Thank you for your patience.</span>
      </div>
      ${getTop3AlternativesHtml(null, sm)}`;
    if (psmNextBtn) psmNextBtn.disabled = true;
  }

  /* ── render name + spec header (resets card to normal state) ── */
  function renderProfileCard(sm) {
    if (!psmProfileCard) return;
    const svcMatch = (window.NS_SERVICES || []).find(s =>
      s.spec && sm.spec && s.spec.trim().toLowerCase() === sm.spec.trim().toLowerCase());
    psmProfileCard.style.display = 'block';
    psmProfileCard.innerHTML = `
      <div id="psm-header-wrap" style="display:flex;align-items:center;gap:14px;margin-bottom:16px;">
        <div id="psm-avatar" style="width:52px;height:52px;border-radius:50%;background:var(--grad);
          display:flex;align-items:center;justify-content:center;font-size:1.4rem;font-weight:700;
          color:#fff;flex-shrink:0;">${sm.name ? sm.name.trim()[0].toUpperCase() : '?'}</div>
        <div style="flex:1;min-width:0;">
          <div id="psm-name" style="font-weight:700;font-size:1rem;color:var(--text);">${sm.name || sm.id}</div>
          <div id="psm-spec-badge" style="display:inline-block;margin-top:5px;padding:2px 10px;
            border-radius:99px;background:rgba(255,107,53,.12);border:1px solid rgba(255,107,53,.3);
            font-size:.72rem;font-weight:700;color:var(--cyan);">
            ${svcMatch ? svcMatch.name : (sm.spec || 'Service Professional')}
          </div>
        </div>
      </div>
      <div id="psm-pin-section">
        <label style="font-size:.75rem;font-weight:600;color:var(--text-m);display:block;margin-bottom:6px;">
          📍 Enter your pincode:
        </label>
        <input type="text" id="psm-user-pin" maxlength="6" inputmode="numeric" pattern="[0-9]*"
          placeholder="6-digit PIN code"
          style="width:100%;padding:11px 14px;border-radius:12px;border:1.5px solid var(--border);
            background:rgba(255,255,255,.05);color:var(--text);font-size:.95rem;font-weight:600;
            letter-spacing:.08em;outline:none;transition:border-color .2s;" />
        <div id="psm-pin-area" style="display:flex;align-items:center;gap:8px;padding:8px 12px;
          border-radius:10px;background:rgba(255,107,53,.06);border:1px solid rgba(255,107,53,.2);
          color:var(--text-s);font-size:.8rem;margin-top:8px;">
          <svg viewBox="0 0 20 20" fill="currentColor" width="13"><path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"/></svg>
          <span id="psm-pin-label">Enter your 6-digit pincode</span>
        </div>
      </div>
      <div id="psm-cal-section" style="display:none;margin-top:16px;">
        <p style="font-size:.75rem;font-weight:600;color:var(--text-m);margin-bottom:10px;">📅 Choose Date:</p>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
          <button id="psm-cal-prev" style="width:28px;height:28px;border-radius:8px;border:1px solid var(--border);background:rgba(255,255,255,.05);color:var(--text-s);cursor:pointer;font-size:1rem;">←</button>
          <span id="psm-cal-month" style="font-weight:700;font-size:.9rem;"></span>
          <button id="psm-cal-next" style="width:28px;height:28px;border-radius:8px;border:1px solid var(--border);background:rgba(255,255,255,.05);color:var(--text-s);cursor:pointer;font-size:1rem;">→</button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(7,1fr);text-align:center;margin-bottom:4px;">
          <span style="font-size:.65rem;font-weight:600;color:var(--text-m);">S</span><span style="font-size:.65rem;font-weight:600;color:var(--text-m);">M</span>
          <span style="font-size:.65rem;font-weight:600;color:var(--text-m);">T</span><span style="font-size:.65rem;font-weight:600;color:var(--text-m);">W</span>
          <span style="font-size:.65rem;font-weight:600;color:var(--text-m);">T</span><span style="font-size:.65rem;font-weight:600;color:var(--text-m);">F</span>
          <span style="font-size:.65rem;font-weight:600;color:var(--text-m);">S</span>
        </div>
        <div id="psm-cal-days" style="display:grid;grid-template-columns:repeat(7,1fr);gap:2px;"></div>
      </div>
      <div id="psm-slots-wrap" style="display:none;margin-top:16px;">
        <p style="font-size:.75rem;font-weight:600;color:var(--text-m);margin-bottom:8px;">🕒 Select a time slot:</p>
        <div id="psm-slots-grid" style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;"></div>
      </div>`;

    // wire pincode input
    const pinInp = document.getElementById('psm-user-pin');
    if (pinInp) {
      pinInp.addEventListener('input', e => {
        const val = e.target.value.replace(/\D/g, '').slice(0, 6);
        e.target.value = val;
        // hide calendar/slots until pin validated
        const calSec = document.getElementById('psm-cal-section');
        const slotsSec = document.getElementById('psm-slots-wrap');
        if (calSec) calSec.style.display = 'none';
        if (slotsSec) slotsSec.style.display = 'none';
        _selectedPin = null; _selectedDate = null; _selectedSlot = null;
        checkPsmNext();
        if (val.length === 6) validateAndShowCalendar(val, sm);
      });
    }
  }

  /* ── validate pincode (exact match or city-broadcast), then show calendar ── */
  async function validateAndShowCalendar(pin, sm) {
    const pinAreaEl  = document.getElementById('psm-pin-area');
    const pinLabelEl = document.getElementById('psm-pin-label');
    const calSec     = document.getElementById('psm-cal-section');
    if (!pinAreaEl || !pinLabelEl) return;

    pinAreaEl.style.background = 'rgba(255,107,53,.06)';
    pinAreaEl.style.borderColor = 'rgba(255,107,53,.2)';
    pinLabelEl.textContent = '🔍 Checking…';

    const smPins = Array.isArray(sm.pincs) ? sm.pincs.map(String) : [];
    const exactMatch = smPins.includes(String(pin));

    // Resolve city from user's pincode
    let userCity = null;
    try {
      const geo = await detectCityState(pin);
      if (geo) userCity = (geo.city || '').split(',')[0].trim().toLowerCase();
    } catch(_e) {}

    // Check city-broadcast eligibility: SM serves same city
    let cityMatch = false;
    if (!exactMatch && userCity) {
      const smCity = sm.city ? sm.city.toLowerCase() : null;
      // Check pincs_with_city
      const pwc = Array.isArray(sm.pincs_with_city) ? sm.pincs_with_city : [];
      cityMatch = pwc.some(entry => {
        const c = (typeof entry === 'object' ? (entry.city || '') : String(entry || ''));
        const sc = (c.split(',')[0] || '').trim().toLowerCase();
        return sc && (sc.includes(userCity) || userCity.includes(sc));
      });
      // Fallback: resolve city from each SM pincode
      if (!cityMatch) {
        for (const p of smPins) {
          try {
            const g = await detectCityState(p);
            if (g && g.city) {
              const sc = g.city.split(',')[0].trim().toLowerCase();
              if (sc.includes(userCity) || userCity.includes(sc)) { cityMatch = true; break; }
            }
          } catch(_e) {}
        }
      }
    }

    if (!exactMatch && !cityMatch) {
      pinAreaEl.style.background = 'rgba(220,38,38,.06)';
      pinAreaEl.style.borderColor = 'rgba(220,38,38,.3)';
      
      const altHtml = getTop3AlternativesHtml(pin, sm);
      pinLabelEl.innerHTML = `❌ This professional doesn't serve your pincode or city. Please try another.
        <div style="font-size:0.74rem;color:rgba(220,38,38,.8);margin-top:3px;font-style:italic;">(Yeh professional aapke pincode ya city mein service nahi karta. Koi aur try karein.)</div>
        ${altHtml ? `<div style="margin-top:12px;border-top:1px solid rgba(220,38,38,.2);padding-top:12px;">${altHtml}</div>` : ''}`;
      _selectedPin = null;
      checkPsmNext();
      return;
    }

    _selectedPin  = pin;
    _pinCity      = userCity;
    _isCityBcast  = !exactMatch && cityMatch;

    pinAreaEl.style.background = 'rgba(22,163,74,.06)';
    pinAreaEl.style.borderColor = 'rgba(22,163,74,.3)';
    if (_isCityBcast) {
      pinLabelEl.innerHTML = `📡 <strong>City Broadcast</strong> — This professional serves <strong>${userCity || pin}</strong>. Your request will go directly to them.`;
    } else {
      pinLabelEl.textContent = `✓ ${userCity ? userCity + ' · ' : ''}Pincode confirmed`;
    }

    // Show calendar
    if (calSec) {
      calSec.style.display = 'block';
      renderPsmCal();
    }
    checkPsmNext();
  }

  /* ── mini calendar ── */
  function renderPsmCal() {
    const daysEl  = document.getElementById('psm-cal-days');
    const monthEl = document.getElementById('psm-cal-month');
    if (!daysEl) return;

    const now   = new Date();
    const today = now.getDate();
    const isCurrentMonth = (_calViewYear === now.getFullYear() && _calViewMonth === now.getMonth());

    const monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    if (monthEl) monthEl.textContent = `${monthNames[_calViewMonth]} ${_calViewYear}`;

    const firstDay    = new Date(_calViewYear, _calViewMonth, 1).getDay();
    const daysInMonth = new Date(_calViewYear, _calViewMonth + 1, 0).getDate();

    let html = '';
    for (let i = 0; i < firstDay; i++) html += `<div style="aspect-ratio:1;"></div>`;
    for (let d = 1; d <= daysInMonth; d++) {
      const isPast = isCurrentMonth && d < today;
      const isToday = isCurrentMonth && d === today;
      const isSel = _selectedDate === d && _calViewYear === now.getFullYear() && _calViewMonth === now.getMonth();
      const base = 'aspect-ratio:1;display:flex;align-items:center;justify-content:center;border-radius:8px;font-size:.82rem;cursor:pointer;border:1.5px solid transparent;transition:all .2s;';
      if (isPast) {
        html += `<div style="${base}color:var(--text-m);opacity:.35;">${d}</div>`;
      } else {
        const selStyle = isSel ? 'background:rgba(255,107,53,.18);border-color:var(--cyan);color:var(--cyan);font-weight:700;' : (isToday ? 'border-color:rgba(255,107,53,.35);color:var(--cyan);font-weight:700;' : '');
        html += `<div data-psm-d="${d}" style="${base}${selStyle}">${d}</div>`;
      }
    }
    daysEl.innerHTML = html;

    daysEl.querySelectorAll('[data-psm-d]').forEach(el => {
      el.addEventListener('click', () => {
        _selectedDate = parseInt(el.dataset.psmD);
        _selectedMonth = _calViewMonth;
        _selectedYear = _calViewYear;
        _selectedSlot = null;
        renderPsmCal();
        renderPsmSlots(_psmObj);
        const sw = document.getElementById('psm-slots-wrap');
        if (sw) sw.style.display = 'block';
        checkPsmNext();
      });
    });

    // Nav buttons
    const prevBtn = document.getElementById('psm-cal-prev');
    const nextBtn = document.getElementById('psm-cal-next');
    if (prevBtn) {
      prevBtn.onclick = () => {
        _calViewMonth--;
        if (_calViewMonth < 0) { _calViewMonth = 11; _calViewYear--; }
        renderPsmCal();
      };
    }
    if (nextBtn) {
      nextBtn.onclick = () => {
        _calViewMonth++;
        if (_calViewMonth > 11) { _calViewMonth = 0; _calViewYear++; }
        renderPsmCal();
      };
    }
  }

  function highlightCalDay(d) {
    document.querySelectorAll('[data-psm-d]').forEach(el => {
      const isThis = parseInt(el.dataset.psmD) === d;
      el.style.background = isThis ? 'rgba(255,107,53,.18)' : '';
      el.style.borderColor = isThis ? 'var(--cyan)' : 'transparent';
      el.style.color = isThis ? 'var(--cyan)' : '';
      el.style.fontWeight = isThis ? '700' : '';
    });
  }

  /* ── timeslot grid ── */
  function renderPsmSlots(sm) {
    const grid = document.getElementById('psm-slots-grid');
    if (!grid) return;
    const slots = Array.isArray(sm.slots) ? sm.slots : [];
    if (!slots.length) {
      grid.innerHTML = '<span style="font-size:.78rem;color:var(--text-m)">No slots available</span>';
      return;
    }
    grid.innerHTML = slots.map(s =>
      `<button class="psm-slot-btn slot-btn available" data-slot="${s}"
        style="-webkit-tap-highlight-color:transparent;user-select:none;">${s}</button>`
    ).join('');
    grid.querySelectorAll('.psm-slot-btn').forEach(btn => {
      let _ty = null;
      btn.addEventListener('touchstart', e => { _ty = e.touches[0].clientY; }, { passive: true });
      btn.addEventListener('touchend', e => {
        if (_ty !== null) { const d = Math.abs(e.changedTouches[0].clientY - _ty); _ty = null; if (d > 8) return; }
        e.preventDefault(); selectPsmSlot(btn);
      });
      btn.addEventListener('click', () => selectPsmSlot(btn));
    });
  }

  function selectPsmSlot(btn) {
    const grid = document.getElementById('psm-slots-grid');
    if (grid) grid.querySelectorAll('.psm-slot-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    _selectedSlot = btn.dataset.slot;
    checkPsmNext();
  }

  /* ── live ID lookup ── */
  let _lookupTimer = null;
  psmIdInput.addEventListener('input', e => {
    const val = e.target.value.replace(/\s/g,'').toUpperCase();
    psmIdInput.value = val;
    clearTimeout(_lookupTimer);
    stopSmRealtime();
    _psmObj = null; _selectedPin = null; _selectedDate = null; _selectedSlot = null;
    if (psmProfileCard) psmProfileCard.style.display = 'none';
    if (psmNextBtn) psmNextBtn.disabled = true;
    if (psmIdError) psmIdError.style.display = 'none';
    if (!val) return;

    _lookupTimer = setTimeout(() => {
      if (psmSpinner) psmSpinner.style.display = 'block';
      const doLookup = () => {
        if (psmSpinner) psmSpinner.style.display = 'none';
        const match = SERVICEMEN.find(sm =>
          (sm.id || '').toUpperCase() === val || (sm.smcode || '').toUpperCase() === val
        );
        if (match) {
          if (psmIdError) psmIdError.style.display = 'none';
          if (match.is_online === false || match.status === 'offline') {
            _psmObj = match;
            showOfflineCard(match);
          } else {
            _psmObj = match;
            renderProfileCard(match);
          }
          startSmRealtime(match.id);
        } else {
          if (psmIdError) { psmIdError.textContent = '❌ No serviceman found with this ID. Please check and try again.'; psmIdError.style.display = 'block'; }
          if (psmProfileCard) psmProfileCard.style.display = 'none';
        }
      };
      if (window._servicemanPoolLoaded) {
        doLookup();
      } else {
        let attempts = 0;
        const wait = setInterval(() => {
          if (window._servicemanPoolLoaded || attempts++ > 15) { clearInterval(wait); doLookup(); }
        }, 200);
      }
    }, 400);
  });

  /* ── Back ── */
  psmBackBtn?.addEventListener('click', () => { stopSmRealtime(); resetPsmStep(); goToStep(1, 'back'); });

  /* ── Next: commit state → issue step ── */
  psmNextBtn?.addEventListener('click', async () => {
    if (!_psmObj || !_selectedPin || !_selectedDate || !_selectedSlot) return;

    CS.prefSmObj  = _psmObj;
    CS.prefSmId   = _psmObj.id;
    CS.timeSlot   = _selectedSlot;
    CS.pincode    = _selectedPin;
    CS.date       = _selectedDate;
    CS.month      = _selectedMonth !== undefined && _selectedMonth !== null ? _selectedMonth : _calViewMonth;
    CS.year       = _selectedYear !== undefined && _selectedYear !== null ? _selectedYear : _calViewYear;
    CS.isCityBroadcast = _isCityBcast;

    try {
      const geo = await detectCityState(_selectedPin);
      if (geo) { CS.city = geo.city || CS.city; CS.state = geo.state || CS.state; CS.area = geo.area || CS.area; }
    } catch(_e) {}

    // Pre-fill step-3 fields
    const pinInputEl = document.getElementById('bk-pincode');
    const pinAreaEl  = document.getElementById('pincode-area');
    const pinLabelEl = document.getElementById('pincode-label');
    if (pinInputEl) pinInputEl.value = _selectedPin;
    if (pinAreaEl && pinLabelEl && CS.city) {
      pinAreaEl.className = 'pincode-area matched';
      pinLabelEl.textContent = CS.city + (CS.state ? ', ' + CS.state : '');
    }
    const cityEl  = document.getElementById('bk-city');
    const stateEl = document.getElementById('bk-state');
    if (cityEl  && CS.city)  cityEl.value  = CS.city;
    if (stateEl && CS.state) stateEl.value = CS.state;

    // Auto-match service
    const svcMatch = (window.NS_SERVICES || []).find(s =>
      s.spec && _psmObj.spec && s.spec.trim().toLowerCase() === _psmObj.spec.trim().toLowerCase());
    if (svcMatch) { CS.serviceId = svcMatch.id; CS.serviceName = svcMatch.name; CS.serviceIcon = svcMatch.icon || ''; }

    if (typeof NSStore !== 'undefined' && typeof NSStore.hasPendingDues === 'function')
      NSStore.hasPendingDues(_psmObj.id).then(d => { CS.prefSmOffline = !!d; }).catch(() => {});

    renderIssueStep();
    goToStep('2b');
  });

})();

