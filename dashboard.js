'use strict';
/* ============================================================
   NEONSERVE — DASHBOARD JS
   ============================================================ */

/* ── 0. WELCOME SPLASH ── */
(function() {
  const raw = localStorage.getItem('ns_session_customer') || localStorage.getItem('ns_user');
  const splash = document.getElementById('ns-splash');
  if (!splash) return;
  // Show first name on splash immediately (before fonts load)
  const nameEl = document.getElementById('splash-name');
  if (nameEl && raw) {
    try { nameEl.textContent = JSON.parse(raw).firstName || 'there'; } catch {}
  }
  // Fade out after bar animation completes (~1.1s total)
  setTimeout(() => {
    splash.classList.add('fade-out');
    setTimeout(() => splash.remove(), 520); // remove from DOM after transition
  }, 1100);
})();

/* ── 1. Load user from localStorage ── */
const user = JSON.parse(localStorage.getItem('ns_session_customer') || localStorage.getItem('ns_user') || 'null') || {
  firstName: 'Guest',
  lastName:  'User',
  email:     'guest@neonserve.in',
  phone:     '+91 00000 00000',
  service:   'N/A',
  bookingDate: ''
};

const fullName  = `${user.firstName} ${user.lastName}`.trim();
const initials  = (user.firstName[0] || 'G').toUpperCase();

/* Populate user info across UI */
setEl('user-name-sm',        fullName);
setEl('user-email-sm',       user.email);
setEl('user-avatar-sm',      initials);
setEl('topbar-avatar',       initials);
setEl('greeting-name', formatGreetingName(user.firstName));
setEl('profile-fullname',    fullName);
setEl('profile-email-disp',  user.email);
setEl('profile-avatar-large',initials);

/* Pre-fill profile form */
setVal('pf-fname',  user.firstName);
setVal('pf-lname',  user.lastName);
setVal('pf-email',  user.email);
const _profilePhone = (user.phone || '').replace(/\D/g, '').slice(-10);
setVal('pf-phone',  _profilePhone);
// Auto-populate sessionStorage so booking page can pick up phone immediately
if (_profilePhone.length === 10) sessionStorage.setItem('ns_profile_phone', _profilePhone);

function formatGreetingName(name) {
  if (!name) return 'User';
  name = name.trim();
  if (name.length > 1 && name === name.toUpperCase()) {
    return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
  }
  return name;
}

function setEl(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}
function setVal(id, val) {
  const el = document.getElementById(id);
  if (el) el.value = val || '';
}

/* ── 2. Booking data — live from NSStore ──────────────────── */
let BOOKINGS = [];
let CUSTOMER_DB_ID = user.id || user.customerId || null;

function normalizeOrderRow(o) {
  if (typeof NSStore !== 'undefined' && NSStore.normalizeOrderRow) {
    return NSStore.normalizeOrderRow(o);
  }
  if (!o || typeof o !== 'object') return o;
  return {
    ...o,
    customerId: o.customerId ?? o.customer_id ?? null,
    smId: o.smId ?? o.sm_id ?? null,
    customerName: o.customerName ?? o.customer_name ?? '',
    final_price: o.final_price ?? o.finalPrice ?? null,
  };
}

function mapOrderToBooking(o) {
  const row = normalizeOrderRow(o);
  let dateVal = o.date || '';
  // Self-heal corrupted legacy orders that have hardcoded 'Apr ... 2026' when created in another month
  if (dateVal && dateVal.includes('Apr ') && (o.createdAt || o.created_at || row.createdAt || row.created_at)) {
    try {
      const cDate = new Date(o.createdAt || o.created_at || row.createdAt || row.created_at);
      if (!isNaN(cDate) && cDate.getMonth() !== 3) {
        const correctMonth = cDate.toLocaleDateString('en-US', { month: 'short' });
        dateVal = dateVal.replace('Apr ', `${correctMonth} `);
      }
    } catch (_) {}
  }
  const timeVal = o.time && o.time !== '—' && !dateVal.includes(o.time) ? ' · ' + o.time : '';
  return {
    id:             row.id,
    service:        row.service + (row.issue ? ' — ' + row.issue : ''),
    icon:           o.icon || serviceIcon(o.service),
    date:           dateVal + timeVal,
    tech:           o.smName || 'Pending',
    status:         o.status,
    amount:         '₹' + (o.amount || 0),
    rawAmount:      o.amount || 0,
    type:           o.type || 'Standard',
    estimate:       o.estimate,
    bargainAmount:  o.bargainAmount,
    counterBargain: o.counterBargain,
    cancelReason:   o.cancelReason || null,
    assignedAt:     o.assignedAt || null,
    smId:           o.smId || null,
    customerId:     o.customerId || null,
    customerName:   o.customerName || '',
    feedback:       o.feedback || null,
    completion_pin: o.completion_pin || null,
    final_price:    o.final_price || null,
    payment:        o.payment || null,
    arrival_status: o.arrival_status || null,
    cancellation:   o.cancellation || null,
    cancellation_pin: o.cancellation_pin || null,
    cancelled_at:   o.cancelled_at || null,
    address:        o.address || '',
    area:           o.area || '',
    pincode:        o.pincode || '',
    city_broadcast: o.city_broadcast || null,
    warranty:       o.warranty || null,
    cancellation_reason:      row.cancellation_reason      || null,
    preferred_transfer_note:  row.preferred_transfer_note  || null,
    preferred_no_sm_pending:  row.preferred_no_sm_pending  || false,
  };
}

/** free = no charge | notice = estimate sent, charge warning only | paid | paying | none */
function getCancellationPolicy(status) {
  // Free until SM accepts service!
  if (['pending', 'city_broadcast', 'assigned'].includes(status)) return 'free';
  if (['accepted_by_sm', 'upcoming', 'ongoing', 'estimate_accepted', 'awaiting_arrival_confirm', 'arrival_disputed', 'arrival_confirmed', 'final_price_sent', 'awaiting_completion'].includes(status)) return 'paid';
  if (status === 'awaiting_cancellation_payment') return 'paying';
  return 'none';
}

function computeCancellationPreview(booking) {
  const isFree = ['pending', 'city_broadcast', 'assigned'].includes(booking?.status);
  if (isFree) {
    return {
      travel: 25,
      service: 0,
      service_half: 0,
      customer_charge: 0,
      neonserve_amount: 0,
      sm_amount: 0,
    };
  }
  if (typeof NSStore !== 'undefined' && NSStore.computeCancellationCharges) {
    return NSStore.computeCancellationCharges(booking);
  }
  const travel = 25;
  const service = Number(booking?.fixedPrice || booking?.rawAmount || booking?.service_price || 400);
  const serviceHalf = Math.round(service * 0.5 * 100) / 100;
  return {
    travel,
    service,
    service_half: serviceHalf,
    customer_charge: travel + serviceHalf,
    neonserve_amount: Math.round(service * 0.25 * 100) / 100,
    sm_amount: Math.round((travel + service * 0.25) * 100) / 100,
  };
}

function orderBelongsToCustomer(order) {
  if (!order) return false;
  if (CUSTOMER_DB_ID && order.customerId === CUSTOMER_DB_ID) return true;
  if (user.id && order.customerId === user.id) return true;
  const orderName = String(order.customerName || '').trim().toLowerCase();
  if (orderName && orderName === fullName.trim().toLowerCase()) return true;
  if (user.email && order.customerEmail && String(order.customerEmail).toLowerCase() === user.email.toLowerCase()) return true;
  return BOOKINGS.some(b => b.id === order.id);
}

function finalPriceMaterialsSnippet(b, maxItems = 2) {
  const fp = b?.final_price;
  if (!fp) return '';
  const mats = Array.isArray(fp.materials) ? fp.materials.filter(m => (m.name && String(m.name).trim()) || Number(m.price) > 0) : [];
  if (!mats.length) return '';
  const parts = mats.slice(0, maxItems).map(m => {
    const w = m.warranty ? ` · ${m.warranty}` : '';
    return `${m.name || 'Material'}${w} ₹${Number(m.price || 0).toFixed(0)}`;
  });
  const more = mats.length > maxItems ? ` +${mats.length - maxItems} more` : '';
  return `<div class="booking-fp-materials">${parts.join(' · ')}${more}</div>`;
}

const BOOKING_TIMELINE_STEPS = [
  { key: 'booked',      label: 'Booking Created' },
  { key: 'assigned',    label: 'Pro Assigned' },
  { key: 'accepted',    label: 'Pro Accepted' },
  { key: 'ongoing',     label: 'Work Ongoing' },
  { key: 'final_price', label: 'Final Bill' },
  { key: 'completed',   label: 'Completed' },
];

const ALL_TIMELINE_STEP_KEYS = BOOKING_TIMELINE_STEPS.map(s => s.key);

function getBookingTimelineState(status) {
  const map = {
    pending:                  { done: ['booked'], active: 'booked' },
    city_broadcast:           { done: ['booked'], active: 'assigned' },
    assigned:                 { done: ['booked', 'assigned'], active: 'assigned' },
    accepted_by_sm:           { done: ['booked', 'assigned', 'accepted'], active: 'ongoing' },
    upcoming:                 { done: ['booked', 'assigned', 'accepted'], active: 'ongoing' },
    estimate_accepted:        { done: ['booked', 'assigned', 'accepted'], active: 'ongoing' },
    awaiting_arrival_confirm: { done: ['booked', 'assigned', 'accepted'], active: 'ongoing' },
    arrival_disputed:         { done: ['booked', 'assigned', 'accepted'], active: 'ongoing' },
    arrival_confirmed:        { done: ['booked', 'assigned', 'accepted', 'ongoing'], active: 'final_price' },
    ongoing:                  { done: ['booked', 'assigned', 'accepted', 'ongoing'], active: 'final_price' },
    estimated:                { done: ['booked', 'assigned', 'accepted'], active: 'accepted' },
    bargaining:               { done: ['booked', 'assigned', 'accepted'], active: 'accepted' },
    counter_bargaining:       { done: ['booked', 'assigned', 'accepted'], active: 'accepted' },
    final_price_sent:         { done: ['booked', 'assigned', 'accepted', 'ongoing', 'final_price'], active: 'final_price' },
    awaiting_completion:      { done: ['booked', 'assigned', 'accepted', 'ongoing', 'final_price'], active: 'completed' },
    completed:                { done: ALL_TIMELINE_STEP_KEYS, active: 'completed' },
    cancelled:                { done: ['booked'], active: 'booked' },
  };
  return map[status] || { done: ['booked'], active: 'booked' };
}

function renderBookingTimeline(status) {
  const el = document.getElementById('bd-timeline');
  if (!el) return;
  const { done, active } = getBookingTimelineState(status);
  el.innerHTML = BOOKING_TIMELINE_STEPS.map((step, i) => {
    const isDone = done.includes(step.key);
    const isActive = active === step.key;
    return `
      <div class="bd-tl-item ${isDone ? 'done' : ''} ${isActive ? 'active' : ''}">
        <div class="bd-tl-dot">${isDone ? '&#10003;' : (i + 1)}</div>
        <div class="bd-tl-line"></div>
        <div class="bd-tl-label">${step.label}</div>
      </div>`;
  }).join('');
}

function refreshOpenBookingDetailIfNeeded() {
  const bd = document.getElementById('bd-backdrop');
  if (bd && !bd.hidden && window._bdOpenBookingId) {
    openBookingDetail(window._bdOpenBookingId);
  }
}

function refreshDashboardViews() {
  const upcoming  = BOOKINGS.filter(b => isUpcoming(b.status)).length;
  const ongoing   = BOOKINGS.filter(b => b.status === 'ongoing').length;
  const completed = BOOKINGS.filter(b => b.status === 'completed').length;
  const cancelled = BOOKINGS.filter(b => b.status === 'cancelled').length;
  setEl('stat-total',     String(BOOKINGS.length));
  setEl('stat-upcoming',  String(upcoming));
  setEl('stat-completed', String(completed));
  setEl('stat-cancelled', String(cancelled));
  setEl('bookings-badge', String(upcoming + ongoing));

  /* ── Mobile bottom nav badges ── */
  const mobBookBadge = document.getElementById('mob-bookings-badge');
  if (mobBookBadge) {
    if (upcoming + ongoing > 0) {
      mobBookBadge.textContent = String(upcoming + ongoing);
      mobBookBadge.style.display = 'block';
    } else {
      mobBookBadge.style.display = 'none';
    }
  }

  const cancelledTrend = document.getElementById('stat-cancelled-trend');
  if (cancelledTrend) {
    cancelledTrend.textContent = cancelled === 0 ? 'None yet' : cancelled === 1 ? '1 cancelled' : `${cancelled} cancelled`;
  }

  const allTabCount = document.querySelector('.filter-tab[data-filter="all"] .filter-count');
  if (allTabCount) allTabCount.textContent = BOOKINGS.length;
  const upcomingTabCount = document.querySelector('.filter-tab[data-filter="upcoming"] .filter-count');
  if (upcomingTabCount) upcomingTabCount.textContent = upcoming;
  const ongoingTabCount = document.querySelector('.filter-tab[data-filter="ongoing"] .filter-count');
  if (ongoingTabCount) ongoingTabCount.textContent = ongoing;
  const completedTabCount = document.querySelector('.filter-tab[data-filter="completed"] .filter-count');
  if (completedTabCount) completedTabCount.textContent = completed;
  const cancelledTabCount = document.querySelector('.filter-tab[data-filter="cancelled"] .filter-count');
  if (cancelledTabCount) cancelledTabCount.textContent = cancelled;

  const upcomingList = document.getElementById('upcoming-list');
  if (upcomingList) {
    const activeItems = BOOKINGS.filter(b => b.status !== 'completed' && b.status !== 'cancelled');
    if (activeItems.length === 0) {
      upcomingList.innerHTML = `
        <div style="text-align:center;padding:28px 16px;color:var(--text-muted);">
          <div style="font-size:2.2rem;margin-bottom:8px;">📋</div>
          <div style="font-weight:600;font-size:0.88rem;color:var(--text-sec);margin-bottom:4px;">No active bookings</div>
          <div style="font-size:0.8rem;">Book a service to get started</div>
        </div>`;
    } else {
      const shown = activeItems.slice(0, 3);
      upcomingList.innerHTML = shown.map(b => bookingItemHTML(b)).join('');
      if (activeItems.length > 3) {
        upcomingList.innerHTML += `
          <button class="ov-view-more-btn" data-panel="bookings">
            View all ${activeItems.length} active bookings →
          </button>`;
        upcomingList.querySelector('.ov-view-more-btn')?.addEventListener('click', () => {
          document.querySelector('[data-panel="bookings"]')?.click();
        });
      }
    }
  }

  const currentFilter = document.querySelector('.filter-tab.active')?.dataset.filter || 'all';
  renderBookingsTable(currentFilter);
}

function handleCustomerOrderRealtime(payload) {
  const row = normalizeOrderRow(payload.new || payload.old);
  if (!row || !orderBelongsToCustomer(row)) return;

  const eventType = String(payload.eventType || payload.type || '').toUpperCase();

  if (eventType === 'DELETE') {
    BOOKINGS = BOOKINGS.filter(b => b.id !== row.id);
  } else {
    const mapped = mapOrderToBooking(row);
    const idx = BOOKINGS.findIndex(b => b.id === mapped.id);
    if (idx > -1) BOOKINGS[idx] = mapped;
    else BOOKINGS.unshift(mapped);
  }

  refreshDashboardViews();
  syncActiveOrderSubscriptions();
  showToast('Booking updated live', 'success');

  refreshOpenBookingDetailIfNeeded();
}

function syncActiveOrderSubscriptions() {
  if (typeof NSStore === 'undefined' || !NSStore.subscribeToOrderUpdates || !NSStore.supabase) return;

  const activeIds = BOOKINGS
    .filter(b => b.status !== 'completed' && b.status !== 'cancelled')
    .map(b => b.id);

  window.nsOrderDetailChannels = window.nsOrderDetailChannels || {};

  Object.keys(window.nsOrderDetailChannels).forEach(id => {
    if (!activeIds.includes(id)) {
      const ch = window.nsOrderDetailChannels[id];
      if (ch) NSStore.supabase.removeChannel(ch);
      delete window.nsOrderDetailChannels[id];
    }
  });

  activeIds.forEach(id => {
    if (window.nsOrderDetailChannels[id]) return;
    window.nsOrderDetailChannels[id] = NSStore.subscribeToOrderUpdates(id, (updated) => {
      if (!updated || !orderBelongsToCustomer(updated)) return;
      handleCustomerOrderRealtime({ eventType: 'UPDATE', new: updated, old: null });
    });
  });
}

let customerBookingsPollTimer = null;

function startCustomerBookingsPoll() {
  if (customerBookingsPollTimer) return;
  customerBookingsPollTimer = setInterval(async () => {
    const hasActive = BOOKINGS.some(b => b.status !== 'completed' && b.status !== 'cancelled');
    if (!hasActive || typeof NSStore === 'undefined' || !NSStore.getBookingsForCustomer) return;

    try {
      const fresh = await NSStore.getBookingsForCustomer(user);
      let changed = false;
      fresh.forEach(o => {
        const mapped = mapOrderToBooking(o);
        const idx = BOOKINGS.findIndex(b => b.id === mapped.id);
        if (idx === -1) {
          BOOKINGS.unshift(mapped);
          changed = true;
          return;
        }
        const prev = BOOKINGS[idx];
        if (
          prev.status !== mapped.status ||
          prev.rawAmount !== mapped.rawAmount ||
          JSON.stringify(prev.estimate) !== JSON.stringify(mapped.estimate) ||
          JSON.stringify(prev.final_price) !== JSON.stringify(mapped.final_price) ||
          prev.payment !== mapped.payment ||
          prev.arrival_status !== mapped.arrival_status ||
          JSON.stringify(prev.cancellation) !== JSON.stringify(mapped.cancellation)
        ) {
          BOOKINGS[idx] = mapped;
          changed = true;
        }
      });
      if (changed) {
        refreshDashboardViews();
        syncActiveOrderSubscriptions();
        refreshOpenBookingDetailIfNeeded();
      }
    } catch (e) {
      console.warn('[NeonServe] Booking poll failed', e);
    }
  }, 12000);
}

function setupCustomerOrdersRealtime() {
  if (typeof NSStore === 'undefined' || !NSStore.supabase) return;

  if (window.nsCustomerOrdersChannel) {
    NSStore.supabase.removeChannel(window.nsCustomerOrdersChannel);
    window.nsCustomerOrdersChannel = null;
  }

  const onPayload = (payload) => handleCustomerOrderRealtime(payload);

  if (typeof NSStore.subscribeToAllOrderChanges === 'function') {
    window.nsCustomerOrdersChannel = NSStore.subscribeToAllOrderChanges(onPayload);
  } else {
    window.nsCustomerOrdersChannel = NSStore.supabase
      .channel('customer-orders-live')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, onPayload)
      .subscribe((status, err) => {
        console.log('[NeonServe] Customer orders realtime:', status, err?.message || '');
      });
  }

  syncActiveOrderSubscriptions();
  startCustomerBookingsPoll();
}

async function initDashboard() {
  // Load ALL bookings for this customer live from Supabase via NSStore
  if (typeof NSStore !== 'undefined') {
    try {
      if (!CUSTOMER_DB_ID && user.email && NSStore.getCustomerByEmail) {
        const c = await NSStore.getCustomerByEmail(user.email);
        if (c?.id) CUSTOMER_DB_ID = c.id;
      }

      const storeBookings = await NSStore.getBookingsForCustomer(user);

      storeBookings.forEach(o => {
        if (BOOKINGS.find(b => b.id === o.id)) return;
        BOOKINGS.push(mapOrderToBooking(o));
      });

      // Sanitize legacy hardcoded 'Apr ' dates in ns_active_jobs if created in a different month
      try {
        const rawJobs = localStorage.getItem('ns_active_jobs');
        if (rawJobs && rawJobs.includes('Apr ') && new Date().getMonth() !== 3) {
          const curMo = new Date().toLocaleDateString('en-US', { month: 'short' });
          localStorage.setItem('ns_active_jobs', rawJobs.replace(/Apr /g, `${curMo} `));
        }
      } catch (_) {}

      // Also check localStorage bookings placed this browser session
      const sessionJobs = JSON.parse(localStorage.getItem('ns_active_jobs') || '[]');
      const allOrders   = sessionJobs.length ? await NSStore.getOrders() : [];
      sessionJobs.forEach(j => {
        if (BOOKINGS.find(b => b.id === j.id)) return; // already loaded above
        const o = allOrders.find(x => x.id === j.id);
        if (o) {
          BOOKINGS.unshift(mapOrderToBooking(o));
        }
      });
    } catch(err) {
      console.warn('Dashboard: failed to load bookings from DB', err);
    }
  }

  refreshDashboardViews();
  setupCustomerOrdersRealtime();
}

const isUpcoming = (s) => [
  'pending', 'assigned', 'accepted_by_sm', 'estimated', 'bargaining', 'counter_bargaining',
  'upcoming', 'estimate_accepted', 'awaiting_arrival_confirm', 'arrival_disputed',
  'arrival_confirmed', 'final_price_sent', 'awaiting_completion', 'awaiting_cancellation_payment',
  'city_broadcast',
].includes(s);

// Initialize Dashboard
initDashboard();

function bookingItemHTML(b) {
  const isAutoCancelled = b.status === 'cancelled' && !!(b.cancellation_reason || b.cancellationReason);
  const stClass = b.status === 'upcoming' ? 'ongoing' : b.status;
  const matsLine = finalPriceMaterialsSnippet(b);

  let typeBadge = '';
  if ((b.type || '').includes('Preferred') || (b.type || '').includes('⭐')) {
    typeBadge = `<span style="font-size:.68rem;padding:2px 7px;border-radius:8px;background:rgba(255,179,71,.15);border:1px solid rgba(255,179,71,.4);color:#d97706;font-weight:700;display:inline-flex;align-items:center;gap:3px;">⭐ Preferred</span>`;
  } else if ((b.type || '').includes('Instant') || (b.type || '').includes('⚡')) {
    typeBadge = `<span style="font-size:.68rem;padding:2px 7px;border-radius:8px;background:rgba(22,163,74,.1);border:1px solid rgba(22,163,74,.35);color:#16a34a;font-weight:700;display:inline-flex;align-items:center;gap:3px;">⚡ Instant</span>`;
  }

  let priceText = '';
  let statusStripHTML = '';

  if (isAutoCancelled) {
    priceText = '—';
  } else if (['upcoming','ongoing','completed'].includes(b.status)) {
    const finalPrice = b.amount || b.estimate?.total || b.rawAmount;
    priceText = finalPrice ? `₹${finalPrice}` : (b.amount || '—');
  } else if (b.status === 'bargaining') {
    const est = b.estimate || {};
    const tot = (Number(est.travel) || 25) + (Number(est.material) || 0) + (Number(b.bargainAmount) || 0);
    statusStripHTML = `<div class="booking-item-status-strip strip-amber"><span>💬 Offer sent: ₹${b.bargainAmount} (Est. total ≈₹${tot})</span></div>`;
  } else if (b.status === 'counter_bargaining') {
    const est = b.estimate || {};
    const tot = (Number(est.travel) || 25) + (Number(est.material) || 0) + (Number(b.counterBargain) || 0);
    statusStripHTML = `<div class="booking-item-status-strip strip-purple"><span>⚡ Pro counter offer: ₹${b.counterBargain} (Est. total ≈₹${tot})</span></div>`;
  } else if (b.status === 'estimated') {
    statusStripHTML = `<div class="booking-item-status-strip"><span>📋 Estimate ready: ₹${b.estimate?.total || 0}</span></div>`;
  } else if (b.status === 'final_price_sent' || (b.final_price && b.status === 'awaiting_completion')) {
    statusStripHTML = `<div class="booking-item-status-strip strip-green"><span>🧾 Final Bill: ₹${b.final_price?.total || b.rawAmount || 0}</span></div>`;
  } else if (b.status === 'arrival_confirmed') {
    statusStripHTML = `<div class="booking-item-status-strip strip-amber"><span>🛠️ Pro arrived — preparing bill</span></div>`;
  } else if (b.status === 'city_broadcast') {
    const cb = b.city_broadcast || {};
    const ests = Array.isArray(cb.estimates) ? cb.estimates.length : 0;
    const notifs = Array.isArray(cb.notifiedSMs) ? cb.notifiedSMs.length : 0;
    const pending = Math.max(0, notifs - ests);
    statusStripHTML = `<div class="booking-item-status-strip"><span>🔍 Finding a pro nearby • ${ests} estimate(s) received</span></div>`;
  } else if (['pending', 'assigned', 'accepted_by_sm'].includes(b.status)) {
    priceText = 'TBD';
  } else {
    priceText = b.amount || '—';
  }

  const iconHTML = serviceIconHTML(b.serviceName || b.service || '', '34px') || b.icon || '🏠';

  return `
    <div class="booking-item-compact" onclick="openBookingDetail('${b.id}')" role="button" tabindex="0">
      <div class="booking-item-header-row">
        <div class="booking-item-lead">
          <div class="booking-item-icon-sm">${iconHTML}</div>
          <div class="booking-item-title-box">
            <div class="booking-item-service">
              <span>${b.service}</span>
              ${typeBadge}
            </div>
          </div>
        </div>
        <div class="booking-item-badge-wrap">
          <span class="booking-status status-${stClass}">${statusLabel(b.status, b)}</span>
        </div>
      </div>
      <div class="booking-item-meta-row">
        <div>
          <span class="booking-item-id-tag">#${b.id}</span>
          ${b.date ? ` <span style="opacity:0.4;margin:0 4px">•</span> <span class="booking-item-date-tag">${b.date}</span>` : ''}
        </div>
        ${priceText ? `<div class="booking-item-amount">${priceText}</div>` : ''}
      </div>
      ${matsLine}
      ${statusStripHTML}
    </div>
  `;
}

function renderBookingsTable(filter) {
  const tbody = document.getElementById('bookings-tbody');
  if (!tbody) return;
  const filtered = filter === 'all' 
    ? BOOKINGS 
    : filter === 'upcoming' 
      ? BOOKINGS.filter(b => isUpcoming(b.status))
      : BOOKINGS.filter(b => b.status === filter);
      
  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:32px;color:var(--text-muted)">No bookings found in this category.</td></tr>`;
    return;
  }
  tbody.innerHTML = filtered.map(b => {
    // Determine what to show in the Technician column
    const smAccepted = ['accepted_by_sm','estimated','bargaining','counter_bargaining','upcoming','ongoing','completed'].includes(b.status);
    let techCell = '';
    if (['cancelled', 'awaiting_cancellation_payment'].includes(b.status)) {
      techCell = `<span style="color:var(--text-muted);font-size:.82rem">${b.tech && b.tech !== 'Pending' ? b.tech : '—'}</span>`;
    } else if (smAccepted) {
      techCell = `<span style="font-weight:600">${b.tech}</span>`;
    } else if (b.status === 'pending') {
      techCell = `<span style="color:var(--text-muted);font-size:.82rem">🔍 Finding a pro…</span>`;
    } else if (b.status === 'city_broadcast') {
      techCell = `<span style="color:var(--text-muted);font-size:.82rem">Awaiting Assignment</span>`;
    } else { // assigned
      if (b.type?.includes('Instant') || b.type?.includes('Preferred')) {
        techCell = `<span style="color:var(--amber);font-size:.82rem">⏳ Awaiting acceptance</span>`;
      } else {
        techCell = `<span class="timer-cell" style="color:var(--amber);font-size:.82rem" data-id="${b.id}" data-assigned-at="${b.assignedAt}">⏳ Waiting for Pro</span>`;
      }
    }

    return `
    <tr class="booking-row" data-id="${b.id}" style="cursor:pointer">
      <td>
        <div class="service-cell">
          <div class="service-cell-icon" style="background:transparent;padding:2px;display:flex;align-items:center;justify-content:center;">${serviceIconHTML(b.serviceName || b.service || '', '28px') || b.icon}</div>
          <div style="min-width:0;flex:1;overflow:hidden;">
            <div style="font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${b.service}</div>
            <div style="font-size:.72rem;color:var(--text-muted)">${b.id}</div>
          </div>
        </div>
      </td>
      <td data-label="Type"><span style="font-size:0.78rem;padding:2px 8px;border-radius:12px;border:1px solid;font-weight:600;${
  (b.type||'').includes('Preferred')||(b.type||'').includes('⭐')
    ? 'background:rgba(255,179,71,.12);border-color:rgba(255,179,71,.4);color:#d97706;'
    : (b.type||'').includes('Instant')||(b.type||'').includes('⚡')
    ? 'background:rgba(22,163,74,.1);border-color:rgba(22,163,74,.35);color:#16a34a;'
    : 'background:rgba(255,255,255,0.05);border-color:rgba(255,255,255,0.1);color:inherit;font-weight:normal;'
}">${b.type || '✅ Standard'}</span></td>
      <td data-label="Date">${b.date}</td>
      <td data-label="Technician">${techCell}</td>
      <td data-label="Status"><span class="booking-status status-${b.status === 'upcoming' ? 'ongoing' : b.status}">${statusLabel(b.status, b)}</span></td>
      <td data-label="Amount" style="font-weight:600">
        ${(b.status === 'cancelled' && !!(b.cancellation_reason || b.cancellationReason)) ? '<span style="color:var(--text-muted);font-size:.82rem">—</span>' : ''}
        ${b.status === 'assigned' && b.type?.includes('Instant') ? '<span style="color:var(--cyan);font-size:.82rem">⚡ Broadcasting… (₹10 Paid)</span>' : ''}
        ${b.status === 'assigned' && !b.type?.includes('Instant') ? '<span style="color:var(--text-muted);font-size:.82rem">TBD</span>' : ''}
        ${b.status === 'pending'  ? '<span style="color:var(--text-muted);font-size:.82rem">TBD</span>' : ''}
        ${b.status === 'city_broadcast' ? '<span style="color:var(--text-muted);font-size:.82rem">TBD</span>' : ''}
        ${b.status === 'accepted_by_sm' ? '<span style="color:var(--text-muted)">Awaiting Estimate</span>' : ''}
        ${b.status === 'estimated' ? '<span style="color:var(--cyan)">Estimate: ₹' + (b.estimate?.total || 0) + '</span>' : ''}
        ${b.status === 'bargaining' ? '<span style="color:var(--amber)">Service offer ₹' + b.bargainAmount + ' (waiting for pro)</span>' : ''}
        ${b.status === 'counter_bargaining' ? '<span style="color:var(--cyan)">Pro service counter ₹' + b.counterBargain + '</span>' : ''}
        ${b.status === 'estimate_accepted' ? '<span style="color:var(--green);font-size:.82rem">Accepted — awaiting arrival</span>' : ''}
        ${b.status === 'final_price_sent' || (b.final_price && b.status === 'awaiting_completion') ? '<span style="color:var(--cyan)">Final: ₹' + (b.final_price?.total || b.rawAmount || 0) + '</span>' + finalPriceMaterialsSnippet(b, 1) : ''}
        ${b.status === 'arrival_confirmed' ? '<span style="color:var(--amber);font-size:.82rem">Pro preparing final bill</span>' : ''}
        ${['awaiting_arrival_confirm','arrival_disputed'].includes(b.status) ? '<span style="color:var(--amber);font-size:.82rem">' + statusLabel(b.status) + '</span>' : ''}
        ${(b.status !== 'assigned' && b.status !== 'pending' && b.status !== 'city_broadcast' && b.status !== 'accepted_by_sm' && b.status !== 'estimated' && b.status !== 'bargaining' && b.status !== 'counter_bargaining' && !['estimate_accepted','awaiting_arrival_confirm','arrival_disputed','arrival_confirmed','final_price_sent'].includes(b.status)) ? (typeof b.amount === 'number' ? '₹'+b.amount : b.amount) : ''}
      </td>
      <td data-label="Payment">
        ${(b.status === 'ongoing' || b.status === 'completed' || b.status === 'upcoming') ? (b.payment?.includes('Paid (Online)') ? '<span style="color:var(--green);font-size:.82rem">💳 Online</span>' : (b.payment?.includes('Offline') ? '<span style="color:var(--text-primary);font-size:.82rem">💵 Offline</span>' : '<span style="color:var(--text-muted);font-size:.82rem">Pending</span>')) : '<span style="color:var(--text-muted);font-size:.82rem">—</span>'}
      </td>
      <td data-label="Action">
        ${b.status === 'estimated' || b.status === 'counter_bargaining'
          ? `<div style="display:flex; gap:6px; flex-wrap:wrap; width:100%; justify-content:flex-start;">
               <button class="action-btn" style="color:var(--green);border-color:var(--green);padding:4px 8px;font-size:0.75rem" onclick="event.stopPropagation();acceptBargainEst('${b.id}')">Accept</button>
               <button class="action-btn" style="color:var(--amber);border-color:var(--amber);padding:4px 8px;font-size:0.75rem" onclick="event.stopPropagation();promptBargain('${b.id}')">Bargain</button>
               <button class="action-btn" style="color:#ff6b6b;border-color:#ff6b6b;padding:4px 8px;font-size:0.75rem" onclick="event.stopPropagation();rejectBargainEst('${b.id}')">🙏 Reject</button>
             </div>`
          : `<span class="action-view-hint">View →</span>`}
      </td>
    </tr>`;
  }).join('');


  // Row click → open detail modal
  tbody.querySelectorAll('.booking-row').forEach(row => {
    row.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        if (!row.classList.contains('mob-expanded')) {
          tbody.querySelectorAll('.booking-row.mob-expanded').forEach(r => r.classList.remove('mob-expanded'));
          row.classList.add('mob-expanded');
        } else {
          openBookingDetail(row.dataset.id);
        }
      } else {
        openBookingDetail(row.dataset.id);
      }
    });
  });
}

/* ── BOOKING DETAIL MODAL ── */
const bdBackdrop = document.getElementById('bd-backdrop');


function getBookingFixedPrice(b) {
  if (!b) return 350;
  if (b.service_price && Number(b.service_price) > 0) return Number(b.service_price);
  if (b.fixedPrice && Number(b.fixedPrice) > 0) return Number(b.fixedPrice);
  if (b.rawAmount && Number(b.rawAmount) > 0) return Number(b.rawAmount);
  if (typeof b.amount === 'number' && b.amount > 0) return b.amount;
  if (typeof b.amount === 'string') {
    const num = parseInt(b.amount.replace(/\D/g, ''), 10);
    if (!isNaN(num) && num > 0) return num;
  }
  const fullSvc = b.service || b.serviceName || '';
  const parts = fullSvc.split(/[—\-–]/);
  const cat = parts[0] ? parts[0].trim() : '';
  const iss = parts[1] ? parts[1].trim() : (b.issue || '');
  if (cat && window.NS_RATE_CARD_ISSUES && window.NS_RATE_CARD_ISSUES[cat]) {
    const found = window.NS_RATE_CARD_ISSUES[cat].find(i => 
      (iss && i.title.toLowerCase().includes(iss.toLowerCase())) ||
      (iss && iss.toLowerCase().includes(i.title.toLowerCase()))
    );
    if (found && (found.defaultPrice || found.fixedPrice)) return found.defaultPrice || found.fixedPrice;
  }
  return 350;
}

function openBookingDetail(id) {
  const fixedSvc = getBookingFixedPrice(b);
  const b = BOOKINGS.find(x => x.id === id);
  if (!b) return;
  window._bdOpenBookingId = id;

  // ── SM identity: only reveal after acceptance ──
  const smRevealed = [
    'accepted_by_sm','estimated','bargaining','counter_bargaining','upcoming','ongoing','completed',
    'estimate_accepted','awaiting_arrival_confirm','arrival_disputed','arrival_confirmed',
    'final_price_sent','awaiting_completion',
  ].includes(b.status);
  const techDisplay = smRevealed
    ? b.tech
    : b.status === 'cancelled'
      ? (b.tech && b.tech !== 'Pending' ? b.tech : '—')
      : b.status === 'pending'
        ? '🔍 Finding a professional…'
        : b.status === 'city_broadcast'
          ? 'Broadcasting to Pros'
          : '⏳ Awaiting acceptance';

  const _bdIconEl = document.getElementById('bd-icon');
  if (_bdIconEl) {
    const _imgHtml = serviceIconHTML(b.serviceName || b.service || '', '40px');
    if (_imgHtml && _imgHtml.startsWith('<img')) {
      _bdIconEl.innerHTML = _imgHtml;
      _bdIconEl.style.background = 'transparent';
      _bdIconEl.style.border = 'none';
      _bdIconEl.style.padding = '0';
    } else {
      _bdIconEl.textContent = b.icon || '🏠';
    }
  }
  document.getElementById('bd-title').textContent   = b.service;
  document.getElementById('bd-booking-id').innerHTML = `<span style="opacity:0.75">ID:</span> ${b.id}`;
  document.getElementById('bd-date').textContent    = b.date || '—';
  document.getElementById('bd-tech').textContent    = techDisplay;
  document.getElementById('bd-tech').style.color    = smRevealed ? '' : 'var(--amber)';
  document.getElementById('bd-type').textContent    = b.type || 'Standard';

  const addrValEl = document.getElementById('bd-address-val');
  if (addrValEl) {
    addrValEl.textContent = `${b.address || ''}${b.area ? ', ' + b.area : ''}` || 'No address details';
  }
  const pinValEl = document.getElementById('bd-pincode-val');
  if (pinValEl) {
    pinValEl.innerHTML = b.pincode
      ? `<span class="bd-pincode-chip">📌 Pincode: <strong>${b.pincode}</strong></span><span class="bd-locked-tag">🔒 Locked</span>`
      : `<span style="font-size: 0.8rem; color: var(--amber); font-weight: 700;">⚠️ Pincode Missing</span>`;
  }
  const editAddressBtn = document.getElementById('bd-edit-address-btn');
  if (editAddressBtn) {
    const editable = ['pending', 'assigned', 'accepted_by_sm', 'estimated', 'bargaining', 'counter_bargaining', 'city_broadcast'].includes(b.status);
    editAddressBtn.style.display = editable ? 'inline-block' : 'none';
    editAddressBtn.onclick = () => window.editBookingAddress(b.id);
  }

  // ── Amount display by status ──
  const amtEl = document.getElementById('bd-amount');
  if (['pending', 'city_broadcast', 'assigned', 'accepted_by_sm', 'upcoming'].includes(b.status)) {
    amtEl.innerHTML = `
      <div style="font-size:0.95rem;font-weight:700;color:var(--green);display:flex;align-items:center;gap:6px;">
        ₹${fixedSvc} <span style="font-size:0.68rem;padding:2px 6px;border-radius:4px;background:rgba(0,255,136,0.15);color:var(--green);font-weight:700;">Fixed Service Fee</span>
      </div>
      <div style="font-size:0.72rem;color:var(--cyan);margin-top:3px;font-weight:600;">
        + Material charges will be taken on basis of MRP (if spare parts required)
      </div>
    `;
  } else if (b.status === 'estimated') {
    const est = b.estimate || {};
    const travel = Number(est.travel) || 0;
    const material = Number(est.material) || 0;
    const service = Number(est.service) || fixedSvc;
    const total = Number(est.total) || (travel + material + service);
    amtEl.innerHTML = `
      <div style="font-size:1rem;font-weight:800;color:var(--cyan)">Total: ₹${total}</div>
      <div style="font-size:0.72rem;color:var(--text-s);margin-top:2px">
        <strong style="color:var(--green)">Fixed Svc: ₹${service}</strong> + <strong style="color:var(--cyan)">Materials (MRP): ₹${material}</strong>${travel > 0 ? ` + Travel: ₹${travel}` : ''}
      </div>`;
  } else if (b.status === 'bargaining') {
    const est = b.estimate || {};
    const tot = (Number(est.travel) || 25) + (Number(est.material) || 0) + (Number(b.bargainAmount) || 0);
    amtEl.innerHTML = `<span style="color:var(--amber);font-size:.82rem">Offer: ₹${b.bargainAmount} (est. total ₹${tot}) — waiting for pro</span>`;
  } else if (b.status === 'counter_bargaining') {
    const est = b.estimate || {};
    const tot = (Number(est.travel) || 25) + (Number(est.material) || 0) + (Number(b.counterBargain) || 0);
    amtEl.innerHTML = `
      <div style="color:var(--cyan);font-size:.82rem;font-weight:600">Counter: ₹${b.counterBargain} (total ₹${tot})</div>
      <div style="font-size:.7rem;color:var(--text-muted)">Offer was ₹${b.bargainAmount}</div>`;
  } else if (b.status === 'cancelled') {
    const isAutoCancelledAmt = !!(b.cancellation_reason || b.cancellationReason);
    amtEl.innerHTML = isAutoCancelledAmt
      ? `<div style="color:var(--text-muted);font-size:.82rem">—</div>`
      : `<div style="color:#ff6b6b;font-size:.82rem">Cancelled</div>
      ${b.cancellation?.customer_charge > 0 ? `<div style="font-size:.7rem;color:var(--amber);margin-top:2px">Cancellation charge: ₹${Number(b.cancellation.customer_charge).toFixed(2)}</div>` : ''}
      ${b.cancelReason ? `<div style="font-size:.7rem;color:var(--text-muted);margin-top:2px">Reason: ${b.cancelReason}</div>` : ''}`;
  } else if (b.status === 'awaiting_cancellation_payment') {
    const charge = b.cancellation?.customer_charge || computeCancellationPreview(b).customer_charge;
    amtEl.innerHTML = `<span style="color:#ff6b6b;font-size:.82rem;font-weight:700">Cancellation due: ₹${Number(charge).toFixed(2)}</span>`;
  } else {
    const fin = b.final_price || b.estimate || {};
    const mat = Number(fin.material) || 0;
    const svc = Number(fin.service) || fixedSvc;
    const travel = Number(fin.travel) || 0;
    const tot = b.amount || fin.total || (svc + mat + travel);
    amtEl.innerHTML = `
      <div style="font-size:1rem;font-weight:800;color:var(--green)">${typeof tot === 'number' ? '₹' + tot : tot}</div>
      <div style="font-size:0.72rem;color:var(--text-s);margin-top:2px">
        Fixed Svc: ₹${svc} + Materials (MRP): ₹${mat}${travel > 0 ? ` + Travel: ₹${travel}` : ''}
      </div>`;
  }

  // ── Status bar ──
  const statusMap = {
    pending:           { label:'Pending',          msg:'Looking for a professional near you… Free cancellation until pro accepts.', color:'var(--amber)'  },
    city_broadcast:    { label:'Finding Pro',       msg:'Looking for the best available professional in your city.', color:'var(--cyan)' },
    assigned:          { label:'Assigned',          msg:'Serviceman assigned — waiting for acceptance. Free cancellation until pro accepts.', color:'var(--cyan)'   },
    accepted_by_sm:    { label:'Accepted',          msg:'Service professional accepted! Material charges will be taken on basis of MRP if spare parts are required.', color:'var(--green)'  },
    estimated:         { label:'Estimate Ready',    msg:'Review the estimate and accept or bargain.',   color:'var(--cyan)'   },
    bargaining:        { label:'Bargaining',        msg:'Your counter-offer is with the pro.',          color:'var(--amber)'  },
    counter_bargaining:{ label:'Counter Offer',     msg:'Pro countered — accept or bargain again.',     color:'var(--purple)' },
    estimate_accepted: { label:'Estimate Accepted', msg:'Pro is on the way. Confirm when they arrive.',  color:'var(--green)'  },
    awaiting_arrival_confirm: { label:'Confirm Arrival', msg:'Pro says they arrived. Please confirm.', color:'var(--cyan)'   },
    arrival_disputed:  { label:'Arrival Check',     msg:'Please confirm when the pro is at your location.', color:'var(--amber)' },
    arrival_confirmed: { label:'Providing Final Price', msg:'Pro is at your site and preparing the final bill.', color:'var(--amber)' },
    final_price_sent:  { label:'Final Bill',        msg:'Review final price and pay online or offline.', color:'var(--cyan)'   },
    awaiting_completion:{ label:'Pay & Complete',   msg:'Share your PIN with the pro to finish.',       color:'var(--purple)' },
    ongoing:           { label:'Ongoing',           msg:'Work is currently in progress.',               color:'var(--green)'  },
    upcoming:          { label:'Ongoing',           msg:'Work is scheduled and active.',                color:'var(--purple)' },
    completed:         { label:'Completed',         msg:'Service completed! Rate your pro.',            color:'var(--green)'  },
    awaiting_cancellation_payment: { label:'Cancellation Payment', msg:'Pay cancellation charge to confirm.', color:'#ff6b6b' },
    cancelled:         { label:'Cancelled',         msg:'This booking has been cancelled.',             color:'#ff6b6b'       },
  };
  const st = statusMap[b.status] || { label: capitalise(b.status), msg:'—', color:'var(--text-muted)' };
  const pill = document.getElementById('bd-status-pill');

  // Override label/msg for preferred-rejection auto-cancels
  // cancellation_reason is only set when preferred SM rejected AND no SM was found in city after broadcast
  const prefCancelNote = b.cancellation_reason || b.cancellationReason;
  const isPreferredAutoCancelled = b.status === 'cancelled' && !!prefCancelNote;

  pill.textContent = isPreferredAutoCancelled ? 'Auto Cancelled' : st.label;
  pill.style.background   = st.color + '22';
  pill.style.color        = st.color;
  pill.style.borderColor  = st.color + '55';
  document.getElementById('bd-status-msg').textContent = isPreferredAutoCancelled
    ? 'Your preferred professional rejected this booking. We converted it to a Standard booking, but unfortunately there are no service professionals available in your city for this category at this time. Your booking has been auto-cancelled. We are sorry for the inconvenience.'
    : st.msg;

  // ── Preferred rejection/transfer/cancel notice ──
  const prefNoteEl = document.getElementById('bd-preferred-note');
  if (prefNoteEl) prefNoteEl.remove(); // remove stale one
  const prefTransferNote  = b.preferred_transfer_note || b.preferredTransferNote;
  const isCityBroadcast   = b.status === 'city_broadcast' && !!prefTransferNote;
  const isAutoCancelled   = isPreferredAutoCancelled;
  const isTransferred     = !!prefTransferNote && !prefCancelNote && !isCityBroadcast;
  const isOrigPref        = prefTransferNote || prefCancelNote;
  if (isOrigPref) {
    const noteDiv = document.createElement('div');
    noteDiv.id = 'bd-preferred-note';
    noteDiv.style.cssText = `margin:12px 0;padding:14px 16px;border-radius:12px;font-size:.82rem;line-height:1.6;
      word-break:break-word;overflow-wrap:break-word;overflow:hidden;`;
    if (isCityBroadcast) {
      // Cyan: searching for pros across the city
      noteDiv.style.cssText += `background:rgba(0,245,255,.06);border:1.5px solid rgba(0,245,255,.3);color:var(--cyan);`;
      noteDiv.innerHTML = `<strong>� Searching for a Professional</strong><br>
        <span style="color:var(--text-s);font-size:.8rem;display:block;margin-top:4px;">${prefTransferNote}</span>`;
    } else if (isAutoCancelled) {
      // Red: auto-cancelled after preferred rejection, no SM in city
      noteDiv.style.cssText += `background:rgba(220,38,38,.07);border:1.5px solid rgba(220,38,38,.3);color:#dc2626;`;
      noteDiv.innerHTML = `<strong>⚠️ Why was this booking cancelled?</strong><br>
        <span style="color:var(--text-s);font-size:.8rem;display:block;margin-top:4px;">${prefCancelNote}</span>`;
    } else if (isTransferred) {
      // Amber: transferred to new SM
      noteDiv.style.cssText += `background:rgba(255,179,71,.07);border:1.5px solid rgba(255,179,71,.3);color:#d97706;`;
      noteDiv.innerHTML = `<strong>🔄 Transferred to Standard</strong><br>
        <span style="color:var(--text-s);font-size:.8rem;display:block;margin-top:4px;">${prefTransferNote}</span>`;
    }
    const statusMsgEl = document.getElementById('bd-status-msg');
    if (statusMsgEl && statusMsgEl.parentNode) {
      statusMsgEl.parentNode.insertBefore(noteDiv, statusMsgEl.nextSibling);
    }
  }

  // ── Timeline ──
  renderBookingTimeline(b.status);

  // ── Material charges on MRP + Free cancellation notice banner ──
  let policyNoticeEl = document.getElementById('bd-policy-notice');
  if (!policyNoticeEl) {
    const tl = document.getElementById('bd-timeline');
    if (tl && tl.parentNode) {
      policyNoticeEl = document.createElement('div');
      policyNoticeEl.id = 'bd-policy-notice';
      tl.parentNode.insertBefore(policyNoticeEl, tl.nextSibling);
    }
  }
  if (policyNoticeEl) {
    if (b.status !== 'cancelled') {
      const isFreeCancel = ['pending', 'city_broadcast', 'assigned'].includes(b.status);
      policyNoticeEl.style.display = 'block';
      policyNoticeEl.innerHTML = `
        <div style="margin:12px 0;padding:12px 14px;border-radius:12px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);display:flex;flex-direction:column;gap:6px;font-size:0.78rem;">
          <div style="display:flex;align-items:center;gap:6px;color:var(--cyan);font-weight:700;">
            <span>🔩</span> Material Charges Policy:
            <span style="color:var(--text-primary);font-weight:400;">Material charges will be taken strictly on the <strong>basis of manufacturer MRP</strong> (only if spare parts are required).</span>
          </div>
          <div style="display:flex;align-items:center;gap:6px;color:${isFreeCancel ? 'var(--green)' : 'var(--amber)'};font-weight:700;">
            <span>🛡️</span> Cancellation Policy:
            <span style="color:var(--text-primary);font-weight:400;">${isFreeCancel ? '<strong style="color:var(--green)">100% Free Cancellation</strong> (pro has not accepted yet).' : 'Pro accepted. Cancellation fee applies.'}</span>
          </div>
        </div>
      `;
    } else {
      policyNoticeEl.style.display = 'none';
    }
  }

  // ── Render Fixed Price + Additional Material Cost (MRP) Breakdown Card ──
  let pricingCardEl = document.getElementById('bd-pricing-card');
  if (!pricingCardEl) {
    const tlEl = document.getElementById('bd-timeline');
    if (tlEl && tlEl.parentNode) {
      pricingCardEl = document.createElement('div');
      pricingCardEl.id = 'bd-pricing-card';
      tlEl.parentNode.insertBefore(pricingCardEl, tlEl.nextSibling);
    }
  }
  if (pricingCardEl) {
    if (b.status !== 'cancelled') {
      const est = b.estimate || b.final_price || {};
      const matCost = Number(est.material) || 0;
      const travelCost = Number(est.travel) || (b.status === 'estimated' || b.status === 'final_price_sent' ? 25 : 0);
      const svcCost = Number(est.service) || fixedSvc;
      const totalAmount = est.total || (svcCost + matCost + travelCost);

      const matDisplay = matCost > 0 
        ? ('₹' + matCost)
        : (['estimated', 'final_price_sent', 'completed'].includes(b.status) ? '₹0 (No parts needed)' : 'Billed on MRP');
      
      const matSubtext = matCost > 0 
        ? 'Parts & replacement verified on MRP' 
        : 'Only added if replacement parts required';

      pricingCardEl.style.display = 'block';
      pricingCardEl.innerHTML = `
        <div style="margin:16px 0;padding:16px;border-radius:14px;background:linear-gradient(145deg, rgba(16,20,30,0.85), rgba(10,13,20,0.95));border:1.5px solid rgba(0,255,136,0.25);box-shadow:0 6px 24px rgba(0,0,0,0.4);">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;padding-bottom:10px;border-bottom:1px solid rgba(255,255,255,0.06);">
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="font-size:1.15rem;">🏷️</span>
              <span style="font-size:0.92rem;font-weight:700;color:#fff;font-family:'Space Grotesk',sans-serif;">Price Breakdown</span>
            </div>
            <span style="font-size:0.7rem;font-weight:700;padding:3px 10px;border-radius:20px;background:rgba(0,255,136,0.12);color:var(--green);border:1px solid rgba(0,255,136,0.3);letter-spacing:0.3px;">
              🛡️ Admin Fixed Price Guarantee
            </span>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px;">
            <!-- Booking Fixed Price -->
            <div style="padding:12px;border-radius:10px;background:rgba(0,255,136,0.04);border:1px solid rgba(0,255,136,0.25);">
              <div style="font-size:0.72rem;color:var(--text-s);margin-bottom:4px;font-weight:600;">🛠️ Fixed Booking Price</div>
              <div style="font-size:1.2rem;font-weight:800;color:var(--green);font-family:'Space Grotesk',sans-serif;">₹${svcCost}</div>
              <div style="font-size:0.68rem;color:var(--text-m);margin-top:3px;line-height:1.3;">Standard Labour &amp; Service Charge set by Admin</div>
            </div>

            <!-- Additional Material Cost on MRP -->
            <div style="padding:12px;border-radius:10px;background:rgba(0,245,255,0.04);border:1px solid rgba(0,245,255,0.25);">
              <div style="font-size:0.72rem;color:var(--text-s);margin-bottom:4px;font-weight:600;">🔩 Material Cost (at MRP)</div>
              <div style="font-size:1.2rem;font-weight:800;color:var(--cyan);font-family:'Space Grotesk',sans-serif;">${matDisplay}</div>
              <div style="font-size:0.68rem;color:var(--text-m);margin-top:3px;line-height:1.3;">${matSubtext}</div>
            </div>
          </div>

          ${travelCost > 0 ? `
            <div style="padding:8px 12px;background:rgba(255,255,255,0.02);border-radius:8px;border:1px solid rgba(255,255,255,0.05);display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-size:0.78rem;">
              <span style="color:var(--text-s);">🚗 Flat Travel &amp; Inspection Fee:</span>
              <span style="color:#fff;font-weight:700;">₹${travelCost}</span>
            </div>
          ` : ''}

          <div style="padding:10px 14px;background:rgba(0,245,255,0.06);border-radius:10px;border:1px solid rgba(0,245,255,0.2);display:flex;justify-content:space-between;align-items:center;">
            <div>
              <div style="font-size:0.74rem;font-weight:700;color:var(--cyan);text-transform:uppercase;letter-spacing:0.5px;">Estimated Total</div>
              <div style="font-size:0.68rem;color:var(--text-s);margin-top:1px;">Booking Price (₹${svcCost}) + Additional Material Cost (at MRP)</div>
            </div>
            <div style="font-size:1.3rem;font-weight:800;color:var(--cyan);font-family:'Space Grotesk',sans-serif;">
              ${(['estimated', 'final_price_sent', 'completed'].includes(b.status) || totalAmount > svcCost) ? '₹' + totalAmount : '₹' + svcCost + ' + MRP'}
            </div>
          </div>
        </div>
      `;
    } else {
      pricingCardEl.style.display = 'none';
      pricingCardEl.innerHTML = '';
    }
  }

  // ——— Warranty Card ———
  
  // GUARANTEE QR CARD
  const gqWrap = document.createElement('div');
  if (b.guarantee_status && b.guarantee_status !== 'NOT_APPLICABLE') {
    let html = `<div style="margin-top:16px;padding:16px;border-radius:12px;border:1px solid rgba(255,255,255,0.05);background:rgba(255,255,255,0.02)">
      <div style="font-weight:600;font-size:1rem;margin-bottom:8px;display:flex;align-items:center;gap:6px;color:#fff;">
        🛡️ Service Guarantee
      </div>`;
      
    if (b.guarantee_status === 'PENDING_QR') {
      html += `<div style="color:var(--text-s);font-size:0.85rem;line-height:1.4;">Guarantee will activate once the technician completes verification on-site.</div>`;
    } else if (b.guarantee_status === 'ACTIVATED') {
      html += `
        <div style="color:#4CAF50;font-size:0.95rem;margin-bottom:8px;font-weight:600;">✅ Service Guarantee Period Activated</div>
        <div style="color:var(--text-s);font-size:0.85rem;line-height:1.5;">
          <strong>Covers:</strong> ${b.service || b.category || 'Service'}<br>
          <strong>Valid:</strong> ${b.warranty_start_date} to ${b.warranty_end_date}<br>
          <strong>Provider:</strong> ${b.smName || 'NeonServe Technician'}
        </div>
      `;
    }
    html += `</div>`;
    gqWrap.innerHTML = html;
  }
  
  const warrCard = document.getElementById('bd-warranty-card');
  if (warrCard) {
    warrCard.parentElement.insertBefore(gqWrap, warrCard);
  }

  if (warrCard) {
    warrCard.style.display = 'none';
    warrCard.innerHTML = '';
    if (b.warranty) {
      warrCard.style.display = 'block';
      let warrHtml = `<div style="margin:16px 0;padding:14px;border-radius:12px;background:rgba(0,245,255,.05);border:1px solid rgba(0,245,255,.2);font-size:0.85rem;color:var(--text-primary)">
        <div style="font-weight:600;color:var(--cyan);margin-bottom:6px;display:flex;align-items:center;gap:6px;">🛡️ Warranty Details</div>
        ${b.warranty}
      `;
      if (b.status === 'completed') {
        let initDate = b.completedAt ? new Date(b.completedAt) : new Date(b.date || Date.now());
        if(isNaN(initDate.getTime())) initDate = new Date();
        
        let finalDate = new Date(initDate);
        let maxDays = 0;
        const match = b.warranty.match(/(\d+)[-–](\d+)|(\d+)\s*days?/i);
        if (match) {
          maxDays = parseInt(match[2] || match[3] || match[1] || 0);
        }
        
        if (maxDays > 0) {
          finalDate.setDate(finalDate.getDate() + maxDays);
          warrHtml += `<div style="margin-top:10px;padding-top:10px;border-top:1px solid rgba(0,245,255,.1);display:flex;justify-content:space-between;font-size:0.8rem;color:var(--text-muted)">
            <div><strong>Initial Day:</strong><br/>${initDate.toLocaleDateString()}</div>
            <div style="text-align:right"><strong>Final Day:</strong><br/>${finalDate.toLocaleDateString()}</div>
          </div>`;
        }
      }
      warrHtml += `</div>`;
      warrCard.innerHTML = warrHtml;
    }
  }

  // ——— Detailed Estimate Card ———
  const estCard = document.getElementById('bd-estimate-card');
  const extraActions = document.getElementById('bd-extra-actions');

  // Always reset both
  estCard.style.display   = 'none';
  estCard.innerHTML       = '';
  extraActions.style.display = 'none';
  extraActions.innerHTML  = '';

  if (b.status === 'city_broadcast') {
    const cb = b.city_broadcast || {};
    const estimates = Array.isArray(cb.estimates) ? cb.estimates : [];
    const notifiedSMs = Array.isArray(cb.notifiedSMs) ? cb.notifiedSMs : [];
    const estimatedSmIds = estimates.map(e => String(e.smId).toLowerCase());
    const pendingSmCount = notifiedSMs.filter(id => !estimatedSmIds.includes(String(id).toLowerCase())).length;

    let estsHtml = '';
    if (estimates.length === 0) {
      estsHtml = `
        <div class="ns-radar-container">
          <div class="ns-radar-ripple">
            <div class="ns-ripple-ring ring-1"></div>
            <div class="ns-ripple-ring ring-2"></div>
            <div class="ns-ripple-ring ring-3"></div>
            <div class="ns-radar-center">⚡</div>
          </div>
          <div class="ns-radar-content">
            <div class="ns-radar-title">Broadcasting Request to Top Professionals</div>
            <div class="ns-radar-sub">We're notifying verified professionals in your area. They will submit competitive estimates shortly.</div>
            ${pendingSmCount > 0 ? `
              <div class="ns-radar-badge">
                <span class="ns-live-beacon"></span>
                <span><strong>${pendingSmCount}</strong> verified professional${pendingSmCount > 1 ? 's' : ''} notified nearby</span>
              </div>
            ` : `
              <div class="ns-radar-badge">
                <span class="ns-live-beacon"></span>
                <span>Active Broadcast · Matching Available Specialists</span>
              </div>
            `}
          </div>
        </div>
      `;
    } else {
      estsHtml = estimates.map((est, index) => {
        const travel = Number(est.travel) || 0;
        const material = Number(est.material) || 0;
        const service = Number(est.service) || 0;
        const total = Number(est.total) || (travel + material + service);
        const pct = (v) => Math.round((v / (total || 1)) * 100) || 0;
        const proName = est.smName || est.smId || 'Service Professional';
        const proInitials = (proName.replace(/[^a-zA-Z]/g, '').slice(0, 2) || 'PR').toUpperCase();

        const actionHtml = est.counterStatus === 'pending'
          ? `<div class="ns-pro-counter-pending">⏳ Awaiting response to counter-offer ₹${est.counterOffer}...</div>`
          : `
            <div class="ns-pro-actions">
              <button class="btn-ns-accept" onclick="acceptCityBroadcastEstimateWrapper('${b.id}', '${est.smId}')">
                Accept &amp; Assign
              </button>
              <button class="btn-ns-bargain" onclick="bargainCityBroadcastEstimateWrapper('${b.id}', '${est.smId}', ${est.service})">
                ${est.counterStatus === 'declined' ? 'Re-bargain' : 'Bargain'}
              </button>
              <button class="btn-ns-reject" onclick="rejectCityBroadcastEstimateWrapper('${b.id}', '${est.smId}')">
                Reject
              </button>
            </div>
          `;
        return `
          <div class="ns-pro-card">
            <div class="ns-pro-card-header">
              <div class="ns-pro-info">
                <div class="ns-pro-avatar">${proInitials}</div>
                <div>
                  <div class="ns-pro-name">
                    ${proName}
                    <span class="ns-pro-verified-pill" title="Verified Specialist">✓ Verified Pro</span>
                  </div>
                  <div class="ns-pro-rating">
                    <span class="ns-star">★</span> 4.9 <span class="ns-rating-count">(95+ jobs completed)</span>
                  </div>
                </div>
              </div>
              <div class="ns-pro-price">
                <span class="ns-pro-price-label">Estimate</span>
                <span class="ns-pro-price-val">₹${total}</span>
              </div>
            </div>

            <!-- Breakdown -->
            <div class="ns-cost-breakdown">
              <div class="ns-cost-item">
                <div class="ns-cost-header">
                  <span class="ns-cost-label">🚗 Travel Charge</span>
                  <span class="ns-cost-val">₹${travel}</span>
                </div>
                <div class="ns-bar-track">
                  <div class="ns-bar-fill ns-bar-travel" style="width:${pct(travel)}%;"></div>
                </div>
              </div>

              <div class="ns-cost-item">
                <div class="ns-cost-header">
                  <span class="ns-cost-label">🔩 Material Cost (MRP Basis)</span>
                  <span class="ns-cost-val">₹${material}</span>
                </div>
                <div class="ns-bar-track">
                  <div class="ns-bar-fill ns-bar-material" style="width:${pct(material)}%;"></div>
                </div>
              </div>

              <div class="ns-cost-item">
                <div class="ns-cost-header">
                  <span class="ns-cost-label">
                    🛠 Service Fee
                    ${est.counterStatus === 'accepted' ? `<span class="ns-bargain-tag accepted">Bargain Applied</span>` : ''}
                    ${est.counterStatus === 'declined' ? `<span class="ns-bargain-tag declined">Bargain Rejected</span>` : ''}
                  </span>
                  <span class="ns-cost-val ns-service-val">₹${service}</span>
                </div>
                <div class="ns-bar-track">
                  <div class="ns-bar-fill ns-bar-service" style="width:${pct(service)}%;"></div>
                </div>
              </div>
            </div>

            ${actionHtml}
          </div>
        `;
      }).join('');
    }

    let pendingMsgHtml = '';
    if (pendingSmCount > 0 && estimates.length > 0) {
      pendingMsgHtml = `
        <div class="ns-pending-pros-hint">
          <span class="ns-live-beacon"></span>
          <span><strong>${pendingSmCount}</strong> more service professional${pendingSmCount > 1 ? 's' : ''} in your area notified, awaiting estimate.</span>
        </div>
      `;
    }

    estCard.style.display = 'block';
    estCard.innerHTML = `
      <div class="ns-broadcast-section">
        <div class="ns-broadcast-header">
          <div class="ns-broadcast-title">
            <span style="font-size: 1.15rem;">⚡</span> Estimates from Professionals
          </div>
          <div class="ns-broadcast-badge">
            <span class="ns-live-beacon"></span>
            ${estimates.length > 0 ? `${estimates.length} Received` : 'Broadcast Live'}
          </div>
        </div>
        ${estsHtml}
        ${pendingMsgHtml}
      </div>
    `;
  }

  if (b.status === 'estimated' && b.estimate) {
    const est = b.estimate;
    const travel   = est.travel   || 0;
    const material = est.material || 0;
    const service  = est.service  || 0;
    const total    = est.total    || (travel + material + service);
    const pct = (v) => Math.round((v / total) * 100) || 0;

    estCard.style.display = 'block';
    estCard.innerHTML = `
      <div class="ns-single-estimate-card">
        <div class="ns-estimate-header">
          <div>
            <div class="ns-estimate-label">💰 Estimate from Assigned Serviceman</div>
            <div class="ns-estimate-sub">Total payable after service completion</div>
          </div>
          <div class="ns-estimate-total">₹${total}</div>
        </div>

        <!-- Breakdown -->
        <div class="ns-cost-breakdown">
          <div class="ns-cost-item">
            <div class="ns-cost-header">
              <span class="ns-cost-label">🚗 Travel Charge</span>
              <span class="ns-cost-val">₹${travel}</span>
            </div>
            <div class="ns-bar-track">
              <div class="ns-bar-fill ns-bar-travel" style="width:${pct(travel)}%;"></div>
            </div>
          </div>

          <div class="ns-cost-item">
            <div class="ns-cost-header">
              <span class="ns-cost-label">🔩 Material Cost (MRP Basis)</span>
              <span class="ns-cost-val">₹${material}</span>
            </div>
            <div class="ns-bar-track">
              <div class="ns-bar-fill ns-bar-material" style="width:${pct(material)}%;"></div>
            </div>
          </div>

          <div class="ns-cost-item">
            <div class="ns-cost-header">
              <span class="ns-cost-label">🛠 Fixed Service Fee (Admin Rate)</span>
              <span class="ns-cost-val ns-service-val">₹${service}</span>
            </div>
            <div class="ns-bar-track">
              <div class="ns-bar-fill ns-bar-service" style="width:${pct(service)}%;"></div>
            </div>
          </div>
        </div>

        <!-- Action buttons -->
        <div class="ns-pro-actions" style="margin-top:16px;">
          <button class="btn-ns-accept" onclick="closeBookingDetail();acceptBargainEst('${b.id}')">
            ✅ Accept ₹${total}
          </button>
          <button class="btn-ns-bargain" onclick="closeBookingDetail();promptBargain('${b.id}')">
            💰 Bargain Service Fee
          </button>
          <button class="btn-ns-reject" onclick="closeBookingDetail();rejectBargainEst('${b.id}')">
            Reject
          </button>
        </div>
      </div>`;

  } else if (b.status === 'counter_bargaining') {
    const est = b.estimate || {};
    const travel = est.travel || 25;
    const material = est.material || 0;
    const origSvc = est.service || 0;
    const yourSvc = b.bargainAmount || 0;
    const counterSvc = b.counterBargain || 0;
    const counterTotal = travel + material + counterSvc;

    estCard.style.display = 'block';
    estCard.innerHTML = `
      <div class="ns-single-estimate-card">
        <div class="ns-estimate-header">
          <div>
            <div class="ns-estimate-label">🤝 Negotiation (Service Fee Only)</div>
            <div class="ns-estimate-sub">Travel ₹${travel} + material ₹${material} are fixed charges.</div>
          </div>
          <div class="ns-estimate-total">₹${counterTotal}</div>
        </div>

        <div class="ns-negotiation-grid">
          <div class="ns-negotiation-cell">
            <div class="ns-negotiation-tag">Orig. Service</div>
            <div class="ns-negotiation-val">₹${origSvc}</div>
          </div>
          <div class="ns-negotiation-cell your-offer">
            <div class="ns-negotiation-tag">Your Offer</div>
            <div class="ns-negotiation-val">₹${yourSvc}</div>
          </div>
          <div class="ns-negotiation-cell pro-counter">
            <div class="ns-negotiation-tag">Pro Counter</div>
            <div class="ns-negotiation-val">₹${counterSvc}</div>
          </div>
        </div>

        <div class="ns-negotiation-hint">
          Pro countered service fee at <strong>₹${counterSvc}</strong> (total bill <strong>₹${counterTotal}</strong>)
        </div>

        <div class="ns-pro-actions" style="margin-top:16px;">
          <button class="btn-ns-accept" onclick="closeBookingDetail();acceptBargainEst('${b.id}')">
            ✅ Accept (₹${counterTotal})
          </button>
          <button class="btn-ns-bargain" onclick="closeBookingDetail();promptBargain('${b.id}')">
            💰 Lower Service Fee
          </button>
          <button class="btn-ns-reject" onclick="closeBookingDetail();rejectBargainEst('${b.id}')">
            Reject
          </button>
        </div>
      </div>`;

  } else if (b.status === 'bargaining') {
    const est = b.estimate || {};
    const tot = (Number(est.travel) || 25) + (Number(est.material) || 0) + (Number(b.bargainAmount) || 0);
    extraActions.style.display = 'block';
    extraActions.innerHTML = `
      <div style="margin:12px 0;padding:14px 16px;border-radius:12px;background:rgba(255,179,71,.07);border:1px dashed rgba(255,179,71,.3);font-size:.82rem;color:var(--amber)">
        ⏳ Your service fee offer <strong>₹${b.bargainAmount}</strong> (est. total ₹${tot}) sent to the pro. Waiting for their response…
      </div>`;
  } else if (b.status === 'estimate_accepted') {
    extraActions.style.display = 'block';
    extraActions.innerHTML = `
      <div style="margin:12px 0;padding:14px 16px;border-radius:12px;background:rgba(0,255,136,.06);border:1px solid rgba(0,255,136,.25);font-size:.82rem;text-align:center">
        ⏳ Waiting for your pro to mark <strong>Arrived at home</strong>. You will be asked to confirm arrival.
        <div style="margin-top:10px;padding:8px 10px;border-radius:8px;background:rgba(255,77,77,0.1);border:1px dashed rgba(255,77,77,0.3);color:#ff6b6b;font-size:0.75rem;font-weight:700;">
          ⚠️ Cancellation charge applied: travel cost + 50% service fee
        </div>
      </div>`;
  } else if (b.status === 'awaiting_arrival_confirm' || b.status === 'arrival_disputed') {
    extraActions.style.display = 'block';
    extraActions.innerHTML = `
      <div style="margin:12px 0;padding:16px;border-radius:12px;background:rgba(255,107,53,.05);border:1px solid rgba(255,107,53,.25);text-align:center">
        <div style="font-size:.85rem;font-weight:700;margin-bottom:10px;color:#FF6B35">Pro says they arrived at your location</div>
        <div style="font-size:.78rem;color:var(--text-muted);margin-bottom:14px">Please confirm if they are at the problem site</div>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <button onclick="confirmCustomerArrival('${b.id}', true)" style="flex:1;min-width:120px;padding:10px;border-radius:8px;background:rgba(0,255,136,.15);border:1px solid rgba(0,255,136,.4);color:var(--green);font-weight:700;cursor:pointer">✅ Yes, Arrived</button>
          <button onclick="confirmCustomerArrival('${b.id}', false)" style="flex:1;min-width:120px;padding:10px;border-radius:8px;background:rgba(255,77,77,.1);border:1px solid rgba(255,77,77,.35);color:#ff6b6b;font-weight:700;cursor:pointer">✗ Not Arrived</button>
        </div>
      </div>`;
  } else if (b.status === 'arrival_confirmed') {
    extraActions.style.display = 'block';
    extraActions.innerHTML = `
      <div style="margin:12px 0;padding:14px 16px;border-radius:12px;background:rgba(0,255,136,.06);border:1px solid rgba(0,255,136,.2);font-size:.82rem;text-align:center">
        ✅ Arrival confirmed. Your pro will submit the <strong>final price</strong> shortly.
      </div>`;
  } else if (b.status === 'final_price_sent' && b.final_price) {
    const fp = b.final_price;
    const travel = fp.travel || 25;
    const mats = Array.isArray(fp.materials) ? fp.materials : [];
    const service = fp.service || 0;
    const total = fp.total || b.rawAmount || 0;
    let matsHtml = mats.map(m => `
      <div style="display:flex;justify-content:space-between;font-size:.78rem;margin-bottom:4px">
        <span>${m.name || 'Material'} <span style="color:var(--text-muted)">(${m.warranty || '—'})</span></span>
        <span>₹${Number(m.price || 0).toFixed(2)}</span>
      </div>`).join('');
    if (!matsHtml) matsHtml = '<div style="font-size:.78rem;color:var(--text-muted)">No materials listed</div>';

    let paymentSection = '';
    if (b.payment === 'Paid (Online)') {
      paymentSection = `<div style="margin-top:12px;padding:12px;border-radius:10px;background:rgba(0,255,136,.1);border:1px solid rgba(0,255,136,.3);text-align:center;font-size:.85rem;color:var(--green);font-weight:700">✅ Paid Online</div>`;
    } else if (b.payment === 'Pending (Offline)') {
      paymentSection = `<div style="margin-top:12px;padding:12px;border-radius:10px;background:rgba(255,179,71,.1);border:1px solid rgba(255,179,71,.3);text-align:center;font-size:.85rem;color:var(--amber);font-weight:700">💵 Offline payment selected</div>`;
    } else {
      paymentSection = `
        <div style="margin-top:14px;font-size:.8rem;font-weight:600;text-align:center;margin-bottom:10px">Select payment mode</div>
        <div style="display:flex;gap:10px">
          <button onclick="processCustomerPayment('${b.id}', ${total}, 'online')" style="flex:1;padding:10px;border-radius:8px;background:rgba(255,107,53,.1);border:1px solid rgba(255,107,53,.3);color:#FF6B35;font-weight:600;font-size:.8rem;cursor:pointer">💳 Pay Online (₹${total})</button>
          <button onclick="processCustomerPayment('${b.id}', ${total}, 'offline')" style="flex:1;padding:10px;border-radius:8px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.15);color:var(--text-primary);font-weight:600;font-size:.8rem;cursor:pointer">💵 Pay Offline</button>
        </div>`;
    }

    extraActions.style.display = 'block';
    extraActions.innerHTML = `
      <div style="margin:12px 0;padding:16px;border-radius:12px;background:rgba(255,107,53,.05);border:1px solid rgba(255,107,53,.2)">
        <div style="font-weight:700;margin-bottom:10px;color:#FF6B35;font-size:1.05rem;">💰 Final Price provided by Service Professional</div>
        <div style="font-size:.85rem;display:flex;justify-content:space-between;margin-bottom:6px"><span>Travel</span><span>₹${travel}</span></div>
        ${matsHtml}
        <div style="font-size:.85rem;display:flex;justify-content:space-between;margin:8px 0"><span>Service</span><span>₹${service}</span></div>
        <div style="border-top:1px solid rgba(255,107,53,.15);padding-top:12px;margin-top:10px;display:flex;justify-content:space-between;font-weight:800;color:#FF6B35;font-size:1.2rem"><span>Total</span><span>₹${total}</span></div>
        ${paymentSection}
      </div>`;
  } else if (b.status === 'awaiting_completion') {
    const num = parseInt((b.id || '').replace(/\D/g, '')) || 0;
    const otp = b.completion_pin || String((num * 73 + 1234) % 10000).padStart(4, '0');
    extraActions.style.display = 'block';
    extraActions.innerHTML = `
      <div style="margin:12px 0;padding:14px 16px;border-radius:12px;background:linear-gradient(135deg,rgba(123,97,255,.08),rgba(0,245,255,.05));border:1px solid rgba(123,97,255,.3);text-align:center;width:100%;">
        <div style="font-size:.75rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px">Service Completion PIN</div>
        <div style="font-family:'Space Grotesk',sans-serif;font-size:2rem;font-weight:800;letter-spacing:0.15em;color:var(--cyan)">${otp}</div>
        <div style="font-size:.8rem;color:var(--text-primary);margin-top:6px">Share this PIN with your pro after payment to complete the job.</div>
        ${b.payment === 'Paid (Online)' ? '<div style="margin-top:8px;font-size:.78rem;color:var(--green)">✅ Paid online</div>' : '<div style="margin-top:8px;font-size:.78rem;color:var(--amber)">💵 Offline payment</div>'}
      </div>`;
  } else if (b.status === 'upcoming' || b.status === 'ongoing') {
    // Use DB-stored completion_pin; fall back to deterministic formula for legacy bookings
    const num = parseInt((b.id || '').replace(/\D/g, '')) || 0;
    const otp = b.completion_pin || String((num * 73 + 1234) % 10000).padStart(4, '0');
    
    let paymentSection = '';
    if (b.payment === 'Paid (Online)') {
      paymentSection = `
        <div style="margin-top:12px;padding:12px;border-radius:10px;background:rgba(0,255,136,.1);border:1px solid rgba(0,255,136,.3);text-align:center;">
          <div style="font-size:.85rem;color:var(--green);font-weight:700;">✅ Paid Online Successfully</div>
        </div>`;
    } else if (b.payment === 'Pending (Offline)') {
      paymentSection = `
        <div style="margin-top:12px;padding:12px;border-radius:10px;background:rgba(255,179,71,.1);border:1px solid rgba(255,179,71,.3);text-align:center;">
          <div style="font-size:.85rem;color:var(--amber);font-weight:700;">💵 Pay Offline (Cash/UPI to Pro)</div>
        </div>`;
    } else {
      const amtStr = String(b.estimate?.total || b.counterBargain || b.amount || 0).replace(/[^\d.]/g, '');
      const amt = parseFloat(amtStr) || 0;
      paymentSection = `
        <div style="margin-top:12px;padding:14px;border-radius:12px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.1);">
          <div style="display:flex;gap:8px;margin-bottom:12px;">
             <input type="text" id="discount-code-${b.id}" placeholder="Discount Code (Online Only)" style="flex:1;padding:8px 12px;border-radius:8px;background:rgba(0,0,0,0.5);border:1px solid rgba(255,255,255,0.2);color:#fff;text-transform:uppercase;font-size:0.8rem;">
             <button onclick="applyDiscount('${b.id}', ${amt})" style="padding:8px 16px;border-radius:8px;background:rgba(123,97,255,0.2);color:var(--purple,#7b61ff);border:1px solid rgba(123,97,255,0.4);font-size:0.8rem;cursor:pointer;">Apply</button>
          </div>
          <div id="discount-msg-${b.id}" style="font-size:0.75rem;margin-bottom:10px;text-align:center;"></div>
          
          <div style="font-size:.8rem;color:var(--text-primary);margin-bottom:10px;font-weight:600;text-align:center;">Select Payment Mode</div>
          <div style="display:flex;gap:10px;">
            <button id="btn-pay-online-${b.id}" onclick="processCustomerPayment('${b.id}', ${amt}, 'online')" style="flex:1;padding:10px;border-radius:8px;background:rgba(0,245,255,.1);border:1px solid rgba(0,245,255,.3);color:var(--cyan);font-weight:600;font-size:.8rem;cursor:pointer;transition:all 0.2s" onmouseover="this.style.background='rgba(0,245,255,.2)'" onmouseout="this.style.background='rgba(0,245,255,.1)'">
              💳 Pay Online (₹<span id="amt-online-${b.id}">${amt}</span>)
            </button>
            <button onclick="processCustomerPayment('${b.id}', ${amt}, 'offline')" style="flex:1;padding:10px;border-radius:8px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.15);color:var(--text-primary);font-weight:600;font-size:.8rem;cursor:pointer;transition:all 0.2s" onmouseover="this.style.background='rgba(255,255,255,.1)'" onmouseout="this.style.background='rgba(255,255,255,.05)'">
              💵 Pay Offline (₹${amt})
            </button>
          </div>
        </div>`;
    }

    extraActions.style.display = 'block';
    extraActions.innerHTML = `
      <div style="margin:12px 0;padding:14px 16px;border-radius:12px;background:linear-gradient(135deg,rgba(123,97,255,.08),rgba(0,245,255,.05));border:1px solid rgba(123,97,255,.3);text-align:center;width:100%;">
        <div style="font-size:.75rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px">Verification PIN</div>
        <div style="font-family:'Space Grotesk',sans-serif;font-size:2rem;font-weight:800;letter-spacing:0.15em;color:var(--cyan)">${otp}</div>
        <div style="font-size:.8rem;color:var(--text-primary);margin-top:6px">Share this PIN with your pro to mark the job as complete.</div>
      </div>
      ${paymentSection}
    `;
  } else if (b.status === 'completed') {
    extraActions.style.display = 'block';
    let paymentStatusHtml = '';
    if (b.payment === 'Paid (Online)') {
      paymentStatusHtml = `<div style="color:var(--green);font-weight:600;font-size:.85rem;margin-bottom:8px;">✅ Paid Online</div>`;
    } else if (b.payment === 'Pending (Offline)' || b.payment === 'Paid (Offline)' || b.payment === 'Paid') {
      paymentStatusHtml = `<div style="color:var(--text-primary);font-weight:600;font-size:.85rem;margin-bottom:8px;">💵 Paid Offline</div>`;
    } else {
      paymentStatusHtml = `<div style="color:var(--text-primary);font-weight:600;font-size:.85rem;margin-bottom:8px;">✅ Service Completed</div>`;
    }
    
    extraActions.innerHTML = `
      <div style="margin:12px 0;padding:14px 16px;border-radius:12px;background:rgba(0,255,136,.05);border:1px solid rgba(0,255,136,.2);text-align:center;">
        ${paymentStatusHtml}
        <div style="font-size:.8rem;color:var(--text-muted);">Thank you for choosing NeonServe!</div>
      </div>
    `;
  }

  // ── Cancellation payment (after reason selected) ──
  if (b.status === 'awaiting_cancellation_payment') {
    const c = b.cancellation || computeCancellationPreview(b);
    const pay = c.payment || 'Pending';
    const pin = b.cancellation_pin || c.pin || '----';
    extraActions.style.display = 'block';
    extraActions.innerHTML = `
      <div style="margin:12px 0;padding:16px;border-radius:12px;background:rgba(255,77,77,.08);border:1px solid rgba(255,77,77,.35);">
        <div style="font-weight:700;color:#ff6b6b;margin-bottom:8px;">Cancellation charge</div>
        <div style="font-size:.82rem;color:var(--text-muted);margin-bottom:10px;line-height:1.5">
          Travel ₹${Number(c.travel || 25).toFixed(2)} + 50% service (₹${Number(c.service_half || 0).toFixed(2)}) =
          <strong style="color:var(--text-primary)"> ₹${Number(c.customer_charge || 0).toFixed(2)}</strong>
        </div>
        ${pay === 'Pending (Offline)' || pay === 'Paid (Offline)' ? `
          <div style="margin:12px 0;padding:12px;border-radius:10px;background:rgba(123,97,255,.1);border:1px solid rgba(123,97,255,.3);text-align:center">
            <div style="font-size:.72rem;color:var(--text-muted);text-transform:uppercase;margin-bottom:4px">Give this PIN to your pro after paying</div>
            <div style="font-family:'Space Grotesk',sans-serif;font-size:2rem;font-weight:800;letter-spacing:.15em;color:var(--cyan)">${pin}</div>
            <div style="font-size:.75rem;color:var(--text-muted);margin-top:6px">Pro enters PIN to confirm cancellation payment.</div>
          </div>` : `
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px">
            <button class="btn btn-primary" style="flex:1" onclick="processCancellationPayment('${b.id}', ${Number(c.customer_charge || 0)}, 'online')">Pay Online ₹${Number(c.customer_charge || 0).toFixed(2)}</button>
            <button class="btn btn-ghost" style="flex:1" onclick="processCancellationPayment('${b.id}', ${Number(c.customer_charge || 0)}, 'offline')">Pay Offline</button>
          </div>`}
        ${pay === 'Pending (Offline)' ? '<div style="font-size:.78rem;color:var(--amber);margin-top:8px">Waiting for pro to confirm your offline payment with PIN.</div>' : ''}
      </div>`;
  }

  // ── Cancel section ──
  const cancelPolicy = getCancellationPolicy(b.status);
  const cancelSection = document.getElementById('bd-cancel-section');
  const reasonGrid = document.getElementById('bd-reason-grid');
  cancelSection.style.display = (cancelPolicy === 'free' || cancelPolicy === 'paid' || cancelPolicy === 'notice') ? 'block' : 'none';

  const cancelHeading = cancelSection.querySelector('.bd-cancel-heading');
  const cancelSub = cancelSection.querySelector('.bd-cancel-sub');
  if (cancelHeading) {
    cancelHeading.textContent = cancelPolicy === 'notice'
      ? 'Cancellation policy'
      : 'Cancel this booking';
  }
  if (cancelSub) {
    if (cancelPolicy === 'free') {
      cancelSub.innerHTML = '<span style="color:var(--green, #16a34a);font-weight:700;font-size:0.92em;">✅ Cancellation is <strong>100% FREE</strong> until the service professional accepts your booking.</span>';
    } else if (cancelPolicy === 'notice') {
      const preview = computeCancellationPreview(b);
      cancelSub.innerHTML = `After the estimate is provided, a <strong>cancellation charge will apply</strong> once you accept it: travel (₹${preview.travel}) + 50% of service charge (₹${preview.service_half}). Review or accept the estimate below — you cannot cancel for free anymore.`;
    } else if (cancelPolicy === 'paid') {
      const preview = computeCancellationPreview(b);
      cancelSub.textContent = `Cancellation charge = travel (₹${preview.travel}) + 50% service (₹${preview.service_half}). Select a reason:`;
    }
  }
  if (reasonGrid) reasonGrid.style.display = (cancelPolicy === 'free' || cancelPolicy === 'paid') ? '' : 'none';

  // Reset reason selection
  let selectedReason = null;
  const confirmBtn = document.getElementById('bd-confirm-cancel');
  confirmBtn.style.display = (cancelPolicy === 'free' || cancelPolicy === 'paid') ? '' : 'none';
  confirmBtn.disabled = true;
  confirmBtn.textContent = cancelPolicy === 'paid' ? 'Continue to payment' : 'Cancel Booking (Free)';
  document.querySelectorAll('.bd-reason-btn').forEach(btn => {
    btn.classList.remove('selected');
    btn.onclick = () => {
      document.querySelectorAll('.bd-reason-btn').forEach(b2 => b2.classList.remove('selected'));
      btn.classList.add('selected');
      selectedReason = btn.dataset.reason;
      confirmBtn.disabled = false;
    };
  });

  confirmBtn.onclick = async () => {
    if (!selectedReason) return;
    if (!confirm("Are you sure you want to cancel this booking?")) return;
    confirmBtn.textContent = cancelPolicy === 'paid' ? 'Processing…' : 'Cancelling…';
    confirmBtn.disabled = true;
    try {
      if (typeof NSStore === 'undefined') throw new Error('Store unavailable');
      if (cancelPolicy === 'free') {
        if (NSStore.cancelBookingFree) {
          await NSStore.cancelBookingFree(b.id, selectedReason);
        } else {
          await NSStore.updateOrderStatus(b.id, { status: 'cancelled', cancel_reason: selectedReason });
        }
        const bk = BOOKINGS.find(x => x.id === b.id);
        if (bk) { bk.status = 'cancelled'; bk.cancelReason = selectedReason; }
        closeBookingDetail();
        refreshDashboardViews();
        showToast(`Booking ${b.id} cancelled free of charge.`, 'success');
      } else if (cancelPolicy === 'paid') {
        const result = await NSStore.initiatePaidCancellation(b.id, selectedReason);
        const bk = BOOKINGS.find(x => x.id === b.id);
        if (bk) {
          bk.status = 'awaiting_cancellation_payment';
          bk.cancelReason = selectedReason;
          bk.cancellation = { ...(computeCancellationPreview(b)), ...result, reason: selectedReason, type: 'paid', payment: 'Pending' };
          bk.cancellation_pin = result.pin;
        }
        openBookingDetail(b.id);
        showToast('Pay the cancellation charge to complete cancellation.', 'info');
      }
    } catch(e) {
      alert('Cancel failed: ' + e.message);
      confirmBtn.disabled = false;
      confirmBtn.textContent = cancelPolicy === 'paid' ? 'Continue to payment' : 'Confirm Cancellation';
    }
  };

  bdBackdrop.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeBookingDetail() {
  window._bdOpenBookingId = null;
  bdBackdrop.hidden = true;
  document.body.style.overflow = '';
}

document.getElementById('bd-close')?.addEventListener('click', closeBookingDetail);
document.getElementById('bd-close-btn')?.addEventListener('click', closeBookingDetail);
bdBackdrop?.addEventListener('click', e => { if (e.target === bdBackdrop) closeBookingDetail(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !bdBackdrop?.hidden) closeBookingDetail(); });

window.acceptBargainEst = async function(id) {
  const b = BOOKINGS.find(x => x.id === id);
  if (b) {
    const preview = computeCancellationPreview(b);
    const charge = preview.customer_charge || 0;
    const travel = preview.travel || 0;
    const serviceHalf = preview.service_half || 0;
    
    document.getElementById('warn-travel-amt').textContent = `₹${travel.toFixed(2)}`;
    document.getElementById('warn-service-amt').textContent = `₹${serviceHalf.toFixed(2)}`;
    document.getElementById('warn-total-amt').textContent = `₹${charge.toFixed(2)}`;
    
    const backdrop = document.getElementById('estimate-warning-backdrop');
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    
    const userChoice = await new Promise((resolve) => {
      const confirmBtn = document.getElementById('warn-btn-confirm');
      const cancelBtn = document.getElementById('warn-btn-cancel');
      
      const onConfirm = async () => {
        const isSure = await new Promise((res) => {
          const bd = document.getElementById('confirm-dialog-backdrop');
          const okBtn = document.getElementById('confirm-dialog-btn-ok');
          const noBtn = document.getElementById('confirm-dialog-btn-cancel');
          bd.hidden = false;
          const clean = () => {
            okBtn.removeEventListener('click', onOk);
            noBtn.removeEventListener('click', onNo);
            bd.hidden = true;
          };
          const onOk = () => { clean(); res(true); };
          const onNo = () => { clean(); res(false); };
          okBtn.addEventListener('click', onOk);
          noBtn.addEventListener('click', onNo);
        });
        
        if (!isSure) {
          return;
        }
        confirmBtn.removeEventListener('click', onConfirm);
        cancelBtn.removeEventListener('click', onCancel);
        backdrop.hidden = true;
        document.body.style.overflow = '';
        resolve(true);
      };
      
      const onCancel = () => {
        confirmBtn.removeEventListener('click', onConfirm);
        cancelBtn.removeEventListener('click', onCancel);
        backdrop.hidden = true;
        document.body.style.overflow = '';
        resolve(false);
      };
      
      confirmBtn.addEventListener('click', onConfirm);
      cancelBtn.addEventListener('click', onCancel);
    });
    
    if (!userChoice) {
      openBookingDetail(id);
      return;
    }
  }

  await NSStore.acceptEstimate(id);
  if (b) {
    b.status = 'estimate_accepted';
    const amt = typeof NSStore.resolveAgreedOrderTotal === 'function'
      ? NSStore.resolveAgreedOrderTotal(b)
      : (b.estimate?.total ?? b.rawAmount);
    if (amt) {
      b.rawAmount = amt;
      b.amount = '₹' + amt;
      if (b.estimate && typeof NSStore.resolveAgreedServiceCharge === 'function') {
        const svc = NSStore.resolveAgreedServiceCharge(b);
        b.estimate = { ...b.estimate, service: svc, total: amt, agreed_service_locked: true };
      }
    }
  }
  const currentFilter = document.querySelector('.filter-tab.active')?.dataset.filter || 'all';
  renderBookingsTable(currentFilter);
  openBookingDetail(id);
  showToast('✅ Estimate accepted! Your pro can now see full details.', 'success');
};

window.acceptCityBroadcastEstimateWrapper = async function(orderId, smId) {
  if (!confirm('Are you sure you want to accept this estimate and assign the service professional?')) return;
  try {
    if (typeof NSStore !== 'undefined' && NSStore.acceptCityBroadcastEstimate) {
      const res = await NSStore.acceptCityBroadcastEstimate(orderId, smId);
      if (res.success) {
        showToast(`✅ Estimate accepted! Assigned to ${res.smName}.`, 'success');
        // Update local booking state
        const b = BOOKINGS.find(x => x.id === orderId);
        if (b) {
          b.status = 'estimate_accepted';
          b.smId = res.smId;
          b.smName = res.smName;
          b.tech = res.smName;
          b.amount = '₹' + res.amount;
          b.rawAmount = res.amount;
        }
        closeBookingDetail();
        const currentFilter = document.querySelector('.filter-tab.active')?.dataset.filter || 'all';
        renderBookingsTable(currentFilter);
      }
    }
  } catch (e) {
    showToast('Failed to accept estimate: ' + e.message, 'error');
  }
};

window.bargainCityBroadcastEstimateWrapper = async function(orderId, smId, currentSvc) {
  const booking = BOOKINGS.find(x => x.id === orderId);
  if (!booking) return;
  const cb = booking.city_broadcast || {};
  const estimates = Array.isArray(cb.estimates) ? cb.estimates : [];
  const est = estimates.find(e => String(e.smId).toLowerCase() === String(smId).toLowerCase());
  if (!est) return;

  const travel = Number(est.travel) || 0;
  const material = Number(est.material) || 0;
  const originalService = Number(est.service) || 0;
  const ceiling = originalService;

  const backdrop = document.getElementById('bargain-backdrop');
  const input = document.getElementById('bargain-input');
  const travelVal = document.getElementById('bargain-travel-val');
  const materialVal = document.getElementById('bargain-material-val');
  const refLabel = document.getElementById('bargain-ref-label');
  const refVal = document.getElementById('bargain-ref-val');
  const limitHint = document.getElementById('bargain-limit-hint');
  const desc = document.getElementById('bargain-description');
  
  const confirmBtn = document.getElementById('bargain-btn-confirm');
  const cancelBtn = document.getElementById('bargain-btn-cancel');

  if (!backdrop || !input || !travelVal || !materialVal || !refLabel || !refVal || !confirmBtn || !cancelBtn) return;

  travelVal.textContent = `₹${travel}`;
  materialVal.textContent = `₹${material}`;
  
  desc.innerHTML = '<span style="color: #d32f2f; font-weight: 500;">Sirf service fee par bargain karein.</span> Travel aur material charges fixed hain.';
  refLabel.textContent = "Original Service Fee";
  refVal.textContent = `₹${originalService}`;
  limitHint.textContent = `Your offer must be less than ₹${ceiling}`;
  input.max = ceiling - 1;
  
  input.value = "";
  input.placeholder = Math.round(ceiling * 0.9);
  
  backdrop.hidden = false;
  document.body.style.overflow = 'hidden';

  return new Promise((resolve) => {
    const cleanup = () => {
      confirmBtn.removeEventListener('click', onConfirm);
      cancelBtn.removeEventListener('click', onCancel);
      backdrop.hidden = true;
      document.body.style.overflow = '';
    };

    const onConfirm = async () => {
      const amtStr = input.value.trim();
      if (!amtStr) {
        showToast('Please enter an offer.', 'error');
        return;
      }
      const amt = parseInt(amtStr, 10);
      if (isNaN(amt) || amt <= 0) {
        showToast('Please enter a valid service fee.', 'error');
        return;
      }
      if (Number.isFinite(ceiling) && amt >= ceiling) {
        showToast(`Service fee must be less than ₹${ceiling}.`, 'error');
        return;
      }
      
      confirmBtn.disabled = true;
      confirmBtn.textContent = 'Submitting...';
      try {
        const estTotal = travel + material + amt;
        if (typeof NSStore !== 'undefined' && NSStore.submitCityBroadcastBargain) {
          await NSStore.submitCityBroadcastBargain(orderId, smId, amt);
          showToast(`Service fee counter-offer ₹${amt} sent to pro (estimated total ₹${estTotal}).`, 'success');
          
          est.counterOffer = amt;
          est.counterStatus = 'pending';
          refreshOpenBookingDetailIfNeeded();
        }
        cleanup();
        resolve(true);
      } catch (e) {
        showToast('Failed to submit offer: ' + e.message, 'error');
      } finally {
        confirmBtn.disabled = false;
        confirmBtn.textContent = 'Submit Offer';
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

// Reject a city broadcast estimate — removes this pro from the broadcast,
// broadcast stays open for remaining professionals.
window.rejectCityBroadcastEstimateWrapper = async function(orderId, smId) {
  if (!confirm('Reject this professional? The booking will stay open for other professionals to submit estimates.')) return;
  try {
    if (typeof NSStore !== 'undefined' && NSStore.rejectCityBroadcastEstimate) {
      const res = await NSStore.rejectCityBroadcastEstimate(orderId, smId);
      showToast('Professional rejected. Your booking is still open to other professionals.', 'info');
      const b = BOOKINGS.find(x => x.id === orderId);
      if (b && b.city_broadcast) {
        const cb = b.city_broadcast;
        cb.estimates = (Array.isArray(cb.estimates) ? cb.estimates : []).filter(e => e.smId !== smId);
        const rejectedSmIds = Array.isArray(cb.rejectedSmIds) ? [...cb.rejectedSmIds] : [];
        if (!rejectedSmIds.includes(smId)) rejectedSmIds.push(smId);
        cb.rejectedSmIds = rejectedSmIds;
      }
      closeBookingDetail();
      const currentFilter = document.querySelector('.filter-tab.active')?.dataset.filter || 'all';
      renderBookingsTable(currentFilter);
    }
  } catch (e) {
    showToast('Failed to reject: ' + e.message, 'error');
  }
};

window.confirmCustomerArrival = async function(id, arrived) {
  if (typeof NSStore === 'undefined' || !NSStore.confirmCustomerArrival) return;
  await NSStore.confirmCustomerArrival(id, arrived);
  const b = BOOKINGS.find(x => x.id === id);
  if (b) {
    b.status = arrived ? 'arrival_confirmed' : 'arrival_disputed';
    b.arrival_status = arrived ? 'customer_confirmed' : 'customer_declined';
  }
  const currentFilter = document.querySelector('.filter-tab.active')?.dataset.filter || 'all';
  renderBookingsTable(currentFilter);
  openBookingDetail(id);
  showToast(
    arrived ? '✅ Arrival confirmed. Pro will submit final price.' : 'Pro notified — please confirm when they arrive.',
    arrived ? 'success' : 'info'
  );
};

window.promptBargain = async function(id) {
  const booking = BOOKINGS.find(b => b.id === id);
  const est = booking?.estimate || {};
  const travel = Number(est.travel) || 25;
  const material = Number(est.material) || 0;
  const originalService = Number(est.service) || 0;
  const ceiling = booking?.status === 'counter_bargaining'
    ? Number(booking.counterBargain)
    : originalService;

  const backdrop = document.getElementById('bargain-backdrop');
  const input = document.getElementById('bargain-input');
  const travelVal = document.getElementById('bargain-travel-val');
  const materialVal = document.getElementById('bargain-material-val');
  const refLabel = document.getElementById('bargain-ref-label');
  const refVal = document.getElementById('bargain-ref-val');
  const limitHint = document.getElementById('bargain-limit-hint');
  const desc = document.getElementById('bargain-description');
  
  const confirmBtn = document.getElementById('bargain-btn-confirm');
  const cancelBtn = document.getElementById('bargain-btn-cancel');

  if (!backdrop || !input || !travelVal || !materialVal || !refLabel || !refVal || !confirmBtn || !cancelBtn) return;

  travelVal.textContent = `₹${travel}`;
  materialVal.textContent = `₹${material}`;
  
  if (booking?.status === 'counter_bargaining') {
    desc.textContent = "Your pro counter-offered. Submit a lower service fee to bargain again.";
    refLabel.textContent = "Pro Countered Service";
    refVal.textContent = `₹${ceiling}`;
    limitHint.textContent = `Your offer must be between ₹1 and ₹${ceiling - 1}`;
    input.max = ceiling - 1;
  } else {
    desc.innerHTML = '<span style="color: #d32f2f; font-weight: 500;">Sirf service fee par bargain karein.</span> Travel aur material charges fixed hain.';
    refLabel.textContent = "Original Service Fee";
    refVal.textContent = `₹${originalService}`;
    limitHint.textContent = `Your offer must be less than ₹${ceiling}`;
    input.max = ceiling - 1;
  }
  
  input.value = "";
  input.placeholder = Math.round(ceiling * 0.9);
  
  backdrop.hidden = false;
  document.body.style.overflow = 'hidden';

  return new Promise((resolve) => {
    const cleanup = () => {
      confirmBtn.removeEventListener('click', onConfirm);
      cancelBtn.removeEventListener('click', onCancel);
      backdrop.hidden = true;
      document.body.style.overflow = '';
    };

    const onConfirm = async () => {
      const amtStr = input.value.trim();
      if (!amtStr) {
        showToast('Please enter an offer.', 'error');
        return;
      }
      const amt = parseInt(amtStr, 10);
      if (isNaN(amt) || amt <= 0) {
        showToast('Please enter a valid service fee.', 'error');
        return;
      }
      if (Number.isFinite(ceiling) && amt >= ceiling) {
        showToast(`Service fee must be less than ₹${ceiling}.`, 'error');
        return;
      }
      
      confirmBtn.disabled = true;
      confirmBtn.textContent = 'Submitting...';
      try {
        const estTotal = travel + material + amt;
        await NSStore.submitBargain(id, amt);
        showToast(`Service fee ₹${amt} sent (estimated total ₹${estTotal}).`, 'success');
        cleanup();
        setTimeout(() => location.reload(), 1200);
        resolve(true);
      } catch (e) {
        showToast('Failed to submit offer: ' + e.message, 'error');
      } finally {
        confirmBtn.disabled = false;
        confirmBtn.textContent = 'Submit Offer';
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

window.rejectBargainEst = async function(id) {
  if (typeof NSStore !== 'undefined' && NSStore.updateOrderStatus) {
    await NSStore.updateOrderStatus(id, { status: 'cancelled' });
  }
  location.reload();
};

window.processCustomerPayment = async function(orderId, amount, mode) {
  if (mode === 'offline') {
    if (!confirm('Are you sure you want to pay offline (Cash or direct UPI to Pro)?')) return;
    
    showToast('Updating payment mode...', 'info');
    try {
      if (typeof NSStore !== 'undefined') {
        if (NSStore.markOrderPaymentComplete) {
          await NSStore.markOrderPaymentComplete(orderId, 'offline');
        } else {
          await NSStore.updateOrderStatus(orderId, { payment: 'Pending (Offline)', status: 'awaiting_completion' });
        }
      }
      const b = BOOKINGS.find(x => x.id === orderId);
      if (b) {
        b.payment = 'Pending (Offline)';
        b.status = 'awaiting_completion';
      }
      openBookingDetail(orderId);
      showToast('Offline payment noted. Share your completion PIN with the pro.', 'success');
    } catch(e) {
      showToast('Failed to update payment mode', 'error');
    }
    return;
  }

  // Online Payment via Razorpay
  const user = JSON.parse(localStorage.getItem('ns_session_customer') || localStorage.getItem('ns_user') || '{}');
  if (!amount || amount <= 0) amount = 100; // fallback if parsing failed

  var options = {
      "key": window.NS_RAZORPAY_KEY || "rzp_test_SgGT27zqNCMtuH", 
      "amount": Math.round(Number(amount) * 100).toString(),
      "currency": "INR",
      "name": "NeonServe",
      "description": "Service Payment - " + orderId,
      "image": "/assets/ns-logo.jpeg",
      "handler": async function (response) {
          showToast('Payment successful! Verifying...', 'info');
          try {
            if (typeof NSStore !== 'undefined') {
              if (NSStore.markOrderPaymentComplete) {
                await NSStore.markOrderPaymentComplete(orderId, 'online');
              } else {
                await NSStore.updateOrderStatus(orderId, { payment: 'Paid (Online)', status: 'awaiting_completion' });
              }
            }
            const b = BOOKINGS.find(x => x.id === orderId);
            if (b) {
              b.payment = 'Paid (Online)';
              b.status = 'awaiting_completion';
            }
            openBookingDetail(orderId);
            showToast('✅ Payment successful! Your completion PIN is ready.', 'success');
          } catch(e) {
            showToast('Payment failed to update in database', 'error');
          }
      },
      "prefill": {
          "name": (user.firstName || '') + ' ' + (user.lastName || ''),
          "email": user.email || "customer@neonserve.in",
          "contact": user.phone || "9999999999"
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
};

window.processCancellationPayment = async function(orderId, amount, mode) {
  if (mode === 'offline') {
    if (!confirm('Pay cancellation charge offline (cash/UPI to pro)? You will receive a 4-digit PIN to give the pro.')) return;
    try {
      const pin = await NSStore.markCancellationPaymentOffline(orderId);
      const b = BOOKINGS.find(x => x.id === orderId);
      if (b) {
        if (!b.cancellation) b.cancellation = computeCancellationPreview(b);
        b.cancellation.payment = 'Pending (Offline)';
        if (pin) b.cancellation_pin = pin;
      }
      openBookingDetail(orderId);
      showToast('Share your cancellation PIN with the pro after paying.', 'success');
    } catch (e) {
      showToast('Failed: ' + e.message, 'error');
    }
    return;
  }

  const user = JSON.parse(localStorage.getItem('ns_session_customer') || localStorage.getItem('ns_user') || '{}');
  if (!amount || amount <= 0) amount = 100;

  const options = {
    key: window.NS_RAZORPAY_KEY || 'rzp_test_SgGT27zqNCMtuH',
    amount: Math.round(Number(amount) * 100).toString(),
    currency: 'INR',
    name: 'NeonServe',
    description: 'Cancellation Charge - ' + orderId,
    image: '/assets/ns-logo.jpeg',
    handler: async function () {
      try {
        await NSStore.markCancellationPaymentOnline(orderId);
        const b = BOOKINGS.find(x => x.id === orderId);
        if (b) {
          b.status = 'cancelled';
          if (b.cancellation) b.cancellation.payment = 'Paid (Online)';
        }
        closeBookingDetail();
        refreshDashboardViews();
        showToast('Cancellation payment received. Booking cancelled.', 'success');
      } catch (e) {
        showToast('Payment recorded but cancel failed: ' + e.message, 'error');
      }
    },
    prefill: {
      name: (user.firstName || '') + ' ' + (user.lastName || ''),
      email: user.email || 'customer@neonserve.in',
      contact: user.phone || '9999999999',
    },
    theme: { color: '#050810', backdrop_color: 'rgba(0,0,0,0.8)' },
  };

  const rzp = new Razorpay(options);
  rzp.on('payment.failed', function (response) {
    showToast('Payment failed: ' + response.error.description, 'error');
  });
  rzp.open();
};

/* ── Edit Booking Address (before estimate accepted) ── */
window.editBookingAddress = async function(id) {
  const b = BOOKINGS.find(x => x.id === id);
  if (!b) return;
  const editable = ['pending', 'assigned', 'accepted_by_sm', 'estimated', 'bargaining', 'counter_bargaining'].includes(b.status);
  if (!editable) {
    showToast('Address can only be changed before accepting the estimate.', 'error');
    return;
  }
  
  const backdrop = document.getElementById('edit-address-backdrop');
  const textarea = document.getElementById('edit-address-textarea');
  const pincodeEl = document.getElementById('edit-address-pincode-locked');
  const confirmBtn = document.getElementById('edit-address-btn-confirm');
  const cancelBtn = document.getElementById('edit-address-btn-cancel');
  
  if (!backdrop || !textarea || !pincodeEl || !confirmBtn || !cancelBtn) return;
  
  pincodeEl.textContent = b.pincode || 'N/A';
  textarea.value = b.address || '';
  
  backdrop.hidden = false;
  document.body.style.overflow = 'hidden';
  
  return new Promise((resolve) => {
    const cleanup = () => {
      confirmBtn.removeEventListener('click', onConfirm);
      cancelBtn.removeEventListener('click', onCancel);
      backdrop.hidden = true;
      document.body.style.overflow = '';
    };
    
    const onConfirm = async () => {
      const newAddr = textarea.value.trim();
      if (!newAddr) {
        showToast('Address cannot be empty.', 'error');
        return;
      }
      confirmBtn.disabled = true;
      confirmBtn.textContent = 'Saving...';
      try {
        if (typeof NSStore !== 'undefined' && NSStore.updateOrderStatus) {
          await NSStore.updateOrderStatus(id, { address: newAddr });
        }
        b.address = newAddr;
        openBookingDetail(id);
        showToast('✅ Address updated successfully!', 'success');
        cleanup();
        resolve(true);
      } catch(e) {
        showToast('Failed to update address: ' + e.message, 'error');
      } finally {
        confirmBtn.disabled = false;
        confirmBtn.textContent = 'Save Address';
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

/* ── 3. NOTIFICATIONS ── */
const notifList = document.getElementById('notifications-list');
if (notifList) {
  notifList.innerHTML = `
    <div style="text-align:center;padding:60px 20px;color:var(--text-muted);">
      <div style="font-size:2.8rem;margin-bottom:14px;">🔔</div>
      <div style="font-weight:700;font-size:1rem;color:var(--text-secondary);margin-bottom:8px;">All Caught Up!</div>
      <div style="font-size:0.85rem;line-height:1.6;">No new notifications right now.<br>We'll alert you when something needs your attention.</div>
    </div>`;
  // Hide the badge since no unread notifications
  const badge = document.getElementById('notif-badge');
  if (badge) badge.style.display = 'none';
  const topbarDot = document.getElementById('topbar-notif-dot');
  if (topbarDot) topbarDot.style.display = 'none';
}

window.markRead = function(id) {
  const el = document.getElementById('notif-' + id);
  if (el) { el.classList.remove('unread'); el.querySelector('.action-btn')?.remove(); }
};

document.getElementById('mark-all-read')?.addEventListener('click', () => {
  document.querySelectorAll('.notif-item').forEach(el => el.classList.remove('unread'));
  document.querySelectorAll('.notif-item .action-btn').forEach(b => b.remove());
  document.getElementById('notif-badge').style.display = 'none';
  document.querySelector('.notif-dot')?.remove();
  showToast('All notifications marked as read', 'success');
});

/* ── 4. PANEL NAVIGATION ── */
const panels    = document.querySelectorAll('.panel');
const navItems  = document.querySelectorAll('.nav-item[data-panel], .mobile-nav-tab[data-panel]');
const pageTitle = document.getElementById('topbar-page-title');

const pageTitles = { overview:'Overview', bookings:'My Bookings', profile:'My Profile', notifications:'Notifications', settings:'Settings', services:'Services' };

function switchPanel(name) {
  // Services panel is mobile-only — redirect to overview on desktop
  if (name === 'services' && window.innerWidth >= 769) {
    window.location.href = 'booking.html';
    return;
  }
  panels.forEach(p => p.classList.remove('active'));
  navItems.forEach(n => n.classList.remove('active'));
  const targetPanel = document.getElementById('panel-' + name);
  const targetNav   = document.getElementById('nav-'   + name);
  const mobTargetNav = document.getElementById('mob-nav-' + name);
  if (targetPanel) targetPanel.classList.add('active');
  if (targetNav)   targetNav.classList.add('active');
  if (mobTargetNav) mobTargetNav.classList.add('active');
  if (pageTitle)   pageTitle.textContent = pageTitles[name] || name;
  // Close mobile sidebar + overlay
  document.getElementById('sidebar').classList.remove('mobile-open');
  document.getElementById('sidebar-overlay')?.classList.remove('active');
}

navItems.forEach(btn => {
  btn.addEventListener('click', () => switchPanel(btn.dataset.panel));
});

// "View all →" and "New Booking" quick links
document.querySelectorAll('.link-btn[data-panel]').forEach(btn => {
  btn.addEventListener('click', () => switchPanel(btn.dataset.panel));
});

/* ── 5. FILTER TABS (bookings) ── */
document.querySelectorAll('.filter-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderBookingsTable(tab.dataset.filter);
  });
});

/* ── 6. SIDEBAR COLLAPSE ── */
const sidebar = document.getElementById('sidebar');
document.getElementById('sidebar-collapse')?.addEventListener('click', () => {
  sidebar.classList.toggle('collapsed');
});

/* ── 8. THEME TOGGLE ── */
const html = document.documentElement;
const dashThemeBtn = document.getElementById('dash-theme-toggle');

const saved = localStorage.getItem('ns-theme') || 'dark';
html.setAttribute('data-theme', saved);
updateThemeIcon();

// Sync toggle state on settings switch on load
const settingDarkmode = document.getElementById('setting-darkmode');
if (settingDarkmode) {
  settingDarkmode.checked = (saved === 'dark');
}

dashThemeBtn?.addEventListener('click', () => {
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('ns-theme', next);
  updateThemeIcon();
  if (settingDarkmode) {
    settingDarkmode.checked = (next === 'dark');
  }
});

/* ── 7. MOBILE TOPBAR MENU ── */
document.getElementById('topbar-menu')?.addEventListener('click', () => {
  const isOpen = sidebar.classList.toggle('mobile-open');
  document.getElementById('sidebar-overlay')?.classList.toggle('active', isOpen);
});
// Tap dark overlay area to close sidebar
document.getElementById('sidebar-overlay')?.addEventListener('click', () => {
  sidebar.classList.remove('mobile-open');
  document.getElementById('sidebar-overlay').classList.remove('active');
});

function updateThemeIcon() {
  if (!dashThemeBtn) return;
  const isDark = html.getAttribute('data-theme') === 'dark';
  dashThemeBtn.innerHTML = isDark
    ? `<svg viewBox="0 0 20 20" fill="currentColor" width="18"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"/></svg>`
    : `<svg viewBox="0 0 20 20" fill="currentColor" width="18"><circle cx="10" cy="10" r="4" fill="currentColor"/><g stroke="currentColor" stroke-width="1.5"><line x1="10" y1="1" x2="10" y2="3"/><line x1="10" y1="17" x2="10" y2="19"/><line x1="1" y1="10" x2="3" y2="10"/><line x1="17" y1="10" x2="19" y2="10"/><line x1="3.5" y1="3.5" x2="5" y2="5"/><line x1="15" y1="15" x2="16.5" y2="16.5"/><line x1="16.5" y1="3.5" x2="15" y2="5"/><line x1="5" y1="15" x2="3.5" y2="16.5"/></g></svg>`;
  // Sync Android system nav bar color with current theme
  const tc = document.querySelector('meta[name="theme-color"]');
  if (tc) tc.setAttribute('content', isDark ? '#050810' : '#ffffff');
}

/* ── 9. LOGOUT ── */
document.getElementById('logout-btn')?.addEventListener('click', () => {
  localStorage.removeItem('ns_user');
  localStorage.removeItem('ns_sm_user');
  localStorage.removeItem('ns_session_customer');
  localStorage.removeItem('ns_session_serviceman');
  window.location.href = 'index.html';
});

/* Cross-tab session guard */
window.addEventListener('storage', (e) => {
  if (
    e.key === 'ns_user' ||
    e.key === 'ns_sm_user' ||
    e.key === 'ns_session_customer' ||
    e.key === 'ns_session_serviceman'
  ) {
    const userNow = localStorage.getItem('ns_session_customer') || localStorage.getItem('ns_user');
    const smNow   = localStorage.getItem('ns_session_serviceman') || localStorage.getItem('ns_sm_user');
    // If session was cleared or switched to SM in another tab, redirect
    if (!userNow || smNow) {
      window.location.href = 'index.html';
    }
  }
});

/* ── 10. NOTIFICATION BELL ── */
document.getElementById('topbar-notif')?.addEventListener('click', () => switchPanel('notifications'));

/* ── 11. QUICK BOOK REDIRECT ── */
const qbMap = {
  'Electrical': 'elec',
  'Plumbing': 'plum',
  'Deep Cleaning': 'clean',
  'AC Service': 'ac',
  'Carpentry': 'carp',
  'Relocation': 'move',
  'Refrigerator Repair': 'ref',
  'Geyser Repair': 'gey',
  'Water Purifier Repair': 'ro',
  'Washing Machine Repair': 'wash',
  'Solar': 'solar',
  'Water Pump': 'pump',
  'Painting': 'paint'
};
document.querySelectorAll('.quick-book-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    let s = btn.dataset.service;
    let qs = s && qbMap[s] ? '?service=' + qbMap[s] : '';
    window.location.href = 'booking.html' + qs;
  });
});

/* ── Overview service pills (Uber-style) ── */
document.querySelectorAll('.ov-svc-pill').forEach(btn => {
  btn.addEventListener('click', () => {
    const s = btn.dataset.service;
    const qs = s && qbMap[s] ? '?service=' + qbMap[s] : '';
    window.location.href = 'booking.html' + qs;
  });
});

/* ── Overview "See all" → services panel on mobile, booking.html on desktop ── */
document.getElementById('ov-services-see-all')?.addEventListener('click', (e) => {
  if (window.innerWidth < 769) {
    e.preventDefault();
    switchPanel('services');
  }
});

/* ── Banner carousel — dot sync + drag-to-scroll ── */
(function initBannerCarousel() {
  const carousel = document.querySelector('.ov-banner-carousel');
  const dots     = document.querySelectorAll('.ov-carousel-dots .ov-dot');
  if (!carousel || !dots.length) return;

  // Sync dots on scroll
  const syncDots = () => {
    const idx = Math.round(carousel.scrollLeft / carousel.offsetWidth);
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));
  };
  carousel.addEventListener('scroll', syncDots, { passive: true });

  // Click dot to jump
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      carousel.scrollTo({ left: i * carousel.offsetWidth, behavior: 'smooth' });
    });
  });

  // Mouse drag to scroll
  let isDragging = false, startX = 0, scrollStart = 0;
  carousel.addEventListener('mousedown', e => {
    isDragging = true;
    startX = e.pageX;
    scrollStart = carousel.scrollLeft;
    carousel.style.cursor = 'grabbing';
  });
  window.addEventListener('mousemove', e => {
    if (!isDragging) return;
    carousel.scrollLeft = scrollStart - (e.pageX - startX);
  });
  window.addEventListener('mouseup', () => {
    if (!isDragging) return;
    isDragging = false;
    carousel.style.cursor = 'grab';
    const idx = Math.round(carousel.scrollLeft / carousel.offsetWidth);
    carousel.scrollTo({ left: idx * carousel.offsetWidth, behavior: 'smooth' });
  });

  // Auto-advance every 4s
  let autoTimer = setInterval(() => {
    const current = Math.round(carousel.scrollLeft / carousel.offsetWidth);
    const next = (current + 1) % dots.length;
    carousel.scrollTo({ left: next * carousel.offsetWidth, behavior: 'smooth' });
  }, 4000);

  // Pause auto-advance on touch/drag
  carousel.addEventListener('touchstart', () => clearInterval(autoTimer), { passive: true });
  carousel.addEventListener('mousedown', () => clearInterval(autoTimer));
})();

/* ── Overview "View all" / "See all" buttons ── */
document.querySelectorAll('.ov-see-all[data-panel]').forEach(btn => {
  btn.addEventListener('click', () => {
    const panelId = btn.dataset.panel;
    const target = document.querySelector(`.nav-item[data-panel="${panelId}"]`);
    if (target) target.click();
  });
});
['mob-nav-book','sidebar-book-btn','new-booking-btn','bookings-new-btn'].forEach(id => {
  document.getElementById(id)?.addEventListener('click', () => {
    window.location.href = 'booking.html';
  });
});

/* ── 12. PROFILE FORM SAVE ── */

// Phone field: enforce only digits, max 10
document.getElementById('pf-phone')?.addEventListener('input', e => {
  let val = e.target.value.replace(/\D/g, '');
  if (val.length > 10) val = val.slice(0, 10);
  e.target.value = val;
});

document.getElementById('profile-form')?.addEventListener('submit', async e => {
  e.preventDefault();
  const btn = document.getElementById('profile-save-btn');
  const fn = document.getElementById('pf-fname').value.trim();
  const ln = document.getElementById('pf-lname').value.trim();
  const ph = document.getElementById('pf-phone')?.value.replace(/\D/g, '').slice(-10) || '';

  // Validate phone
  if (ph.length > 0 && ph.length !== 10) {
    showToast('⚠️ Phone number must be exactly 10 digits.', 'error');
    return;
  }

  btn.textContent = 'Saving…'; btn.disabled = true;
  await new Promise(r => setTimeout(r, 600));
  const name = `${fn} ${ln}`.trim();
  // Persist to NSStore if user has email
  if (user.email) {
    await NSStore.updateCustomer(user.email, { name, phone: ph });
    // Update session
    const sess = NSStore.getCurrentCustomer();
    if (sess) {
      sess.firstName = fn;
      sess.lastName = ln;
      sess.phone = ph;
      localStorage.setItem('ns_user', JSON.stringify(sess));
      localStorage.setItem('ns_session_customer', JSON.stringify(sess));
    }
  }
  // Store phone for auto-transfer to booking page
  if (ph.length === 10) {
    sessionStorage.setItem('ns_profile_phone', ph);
  }
  setEl('profile-fullname', name);
  setEl('user-name-sm', name);
  setEl('greeting-name', formatGreetingName(fn));
  const init = (fn[0] || 'G').toUpperCase();
  setEl('profile-avatar-large', init);
  setEl('user-avatar-sm', init);
  setEl('topbar-avatar', init);
  btn.textContent = 'Save Changes'; btn.disabled = false;
  showToast('✅ Profile updated successfully!', 'success');
});

/* ── 13. PASSWORD FORM ── (connected to Supabase) */

// Inline confirm-password mismatch feedback
document.getElementById('pwd-confirm')?.addEventListener('input', () => {
  const np = document.getElementById('pwd-new').value;
  const cp = document.getElementById('pwd-confirm').value;
  const confirmInput = document.getElementById('pwd-confirm');
  if (cp.length > 0 && np !== cp) {
    confirmInput.style.borderColor = 'var(--red, #ff4d4d)';
    confirmInput.style.boxShadow = '0 0 0 3px rgba(255,77,77,0.15)';
  } else if (cp.length > 0 && np === cp) {
    confirmInput.style.borderColor = 'var(--green, #00ff88)';
    confirmInput.style.boxShadow = '0 0 0 3px rgba(0,255,136,0.12)';
  } else {
    confirmInput.style.borderColor = '';
    confirmInput.style.boxShadow = '';
  }
});

// Eye toggles for password fields
['pwd-current', 'pwd-new', 'pwd-confirm'].forEach(id => {
  const toggleBtn = document.getElementById(id + '-toggle');
  if (!toggleBtn) return;
  toggleBtn.addEventListener('click', () => {
    const input = document.getElementById(id);
    if (!input) return;
    const isPass = input.type === 'password';
    input.type = isPass ? 'text' : 'password';
    toggleBtn.style.color = isPass ? 'var(--cyan)' : '';
    // Swap icon
    toggleBtn.innerHTML = isPass
      ? `<svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18"><path fill-rule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" clip-rule="evenodd"/><path d="M12.454 16.697L9.75 13.992a4 4 0 01-3.742-3.741L2.335 6.578A9.98 9.98 0 00.458 10c1.274 4.057 5.065 7 9.542 7 .847 0 1.669-.105 2.454-.303z"/></svg>`
      : `<svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18"><path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/><path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd"/></svg>`;
  });
});

document.getElementById('pwd-form')?.addEventListener('submit', async e => {
  e.preventDefault();
  const cur = document.getElementById('pwd-current').value;
  const np  = document.getElementById('pwd-new').value;
  const cp  = document.getElementById('pwd-confirm').value;
  if (!cur) { showToast('⚠️ Please enter your current password.', 'error'); return; }
  if (np.length < 8) { showToast('⚠️ New password must be at least 8 characters.', 'error'); return; }
  if (np !== cp)     { showToast('⚠️ New passwords do not match.', 'error'); return; }
  // Verify current password against stored session
  if (user.password && cur !== user.password) {
    showToast('❌ Current password is incorrect.', 'error');
    return;
  }
  const btn = e.submitter;
  btn.textContent = 'Updating…'; btn.disabled = true;
  try {
    if (user.email && typeof NSStore !== 'undefined') {
      // Update in Supabase customers table
      const ok = await NSStore.updatePassword(user.email, np);
      if (!ok) throw new Error('DB update failed');
      // Update cached session password so verify works after page reload
      const sess = NSStore.getCurrentCustomer();
      if (sess) {
        sess.password = np;
        localStorage.setItem('ns_user', JSON.stringify(sess));
        localStorage.setItem('ns_session_customer', JSON.stringify(sess));
      }
    }
    document.getElementById('pwd-form').reset();
    // Reset confirm field styles
    const confirmEl = document.getElementById('pwd-confirm');
    if (confirmEl) { confirmEl.style.borderColor = ''; confirmEl.style.boxShadow = ''; }
    showToast('✅ Password updated successfully in your account!', 'success');
  } catch {
    showToast('❌ Failed to update password. Try again.', 'error');
  } finally {
    btn.textContent = 'Update Password'; btn.disabled = false;
  }
});

/* ── 14. SETTINGS TOGGLES ── */
document.getElementById('setting-darkmode')?.addEventListener('change', e => {
  const next = e.target.checked ? 'dark' : 'light';
  html.setAttribute('data-theme', next);
  localStorage.setItem('ns-theme', next);
  updateThemeIcon();
  // Sync theme toggle switch in sidebar
  if (settingDarkmode) settingDarkmode.checked = (next === 'dark');
});



document.getElementById('delete-account-btn')?.addEventListener('click', async () => {
  if (!confirm('Are you sure you want to permanently delete your account? This cannot be undone.')) return;
  try {
    if (user.email && typeof NSStore !== 'undefined') {
      await NSStore.deleteCustomer(user.email);
    }
    localStorage.removeItem('ns_user');
    localStorage.removeItem('ns_session_customer');
    localStorage.removeItem('ns_active_jobs');
    showToast('Account deleted. Redirecting…', 'error');
    setTimeout(() => { window.location.href = 'index.html'; }, 2000);
  } catch {
    showToast('❌ Could not delete account. Contact support.', 'error');
  }
});
document.getElementById('export-data-btn')?.addEventListener('click', () => {
  showToast('Data export initiated — check your email.', 'success');
});

/* ── 15. HELPERS ── */
function capitalise(str) { return str.charAt(0).toUpperCase() + str.slice(1); }

function statusLabel(s, b) {
  // cancellation_reason is only set when preferred SM rejected AND no SM in city after broadcast
  if (b && s === 'cancelled' && (b.cancellation_reason || b.cancellationReason)) {
    return 'Auto Cancelled';
  }
  const map = {
    pending:            'Pending',
    city_broadcast:     'Finding Pro',
    assigned:           'Assigned',
    accepted_by_sm:     'Accepted by Serviceman',
    estimated:          'Estimate Ready',
    bargaining:         'Bargaining',
    counter_bargaining: 'Counter Offer',
    estimate_accepted:  'Estimate Accepted',
    awaiting_arrival_confirm: 'Confirm Arrival',
    arrival_disputed:   'Arrival Check',
    arrival_confirmed:  'Providing Final Price',
    final_price_sent:   'Final Bill',
    awaiting_completion:'Ready to Complete',
    upcoming:           'Ongoing',
    ongoing:            'Ongoing',
    completed:          'Completed',
    cancelled:          'Cancelled',
  };
  return map[s] || capitalise(s);
}

function formatDate(d) {
  if (!d) return '—';
  if (typeof d === 'string') {
    try { d = new Date(d); } catch { return d; }
  }
  return d.toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' });
}

function serviceIcon(s) {
  let baseS = s || '';
  if (baseS.includes(' — ')) {
    baseS = baseS.split(' — ')[0].trim();
  } else if (baseS.includes(' - ')) {
    baseS = baseS.split(' - ')[0].trim();
  }
  baseS = baseS.replace(/^[^a-zA-Z0-9]+/, '').trim();
  const map = {
    'Deep Cleaning':'🧹','Plumbing':'🔧','Electrical':'⚡',
    'Painting':'🎨','Carpentry':'🪚','AC Service':'❄️','AC Servicing':'❄️',
    'Refrigerator Repair':'🧊','Geyser Repair':'🚿',
    'Water Purifier Repair':'💧','Washing Machine Repair':'🫧',
    'Solar':'☀️','Water Pump':'🔧',
  };
  return map[baseS] || '🏠';
}

function serviceIconHTML(s, size) {
  size = size || '28px';
  let baseS = (s || '').toString();
  if (baseS.includes(' — ')) {
    baseS = baseS.split(' — ')[0].trim();
  } else if (baseS.includes(' - ')) {
    baseS = baseS.split(' - ')[0].trim();
  }
  baseS = baseS.replace(/^[^a-zA-Z0-9]+/, '').trim();
  const normalized = baseS.toLowerCase();
  const imgMap = {
    'Deep Cleaning':       'assets/icons/deep-cleaning.png',
    'Plumbing':            'assets/icons/plumbing.png',
    'Electrical':          'assets/icons/electrical.png',
    'Painting':            'assets/icons/painting.png',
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
    'Water Pump':          'assets/icons/pump.png',
  };
  const keywordMap = [
    { key: 'deep clean', src: 'assets/icons/deep-cleaning.png', label: 'Deep Cleaning' },
    { key: 'plumb', src: 'assets/icons/plumbing.png', label: 'Plumbing' },
    { key: 'elect', src: 'assets/icons/electrical.png', label: 'Electrical' },
    { key: 'paint', src: 'assets/icons/painting.png', label: 'Painting' },
    { key: 'carpent', src: 'assets/icons/carpentry.png', label: 'Carpentry' },
    { key: 'ac ', src: 'assets/icons/ac-service.png', label: 'AC Service' },
    { key: 'refrigerator', src: 'assets/icons/refrigerator.png', label: 'Refrigerator Repair' },
    { key: 'fridge', src: 'assets/icons/refrigerator.png', label: 'Refrigerator Repair' },
    { key: 'geyser', src: 'assets/icons/geyser.png', label: 'Geyser Repair' },
    { key: 'purifier', src: 'assets/icons/water-purifier.png', label: 'Water Purifier Repair' },
    { key: 'washing', src: 'assets/icons/washing-machine.png', label: 'Washing Machine Repair' },
    { key: 'relocation', src: 'assets/icons/relocation.png', label: 'Relocation' },
    { key: 'solar', src: 'assets/icons/solar.png', label: 'Solar' },
    { key: 'pump', src: 'assets/icons/pump.png', label: 'Water Pump' },
  ];

  let src = imgMap[baseS];
  let alt = baseS || 'Service';
  if (!src) {
    const hit = keywordMap.find(item => normalized.includes(item.key));
    if (hit) {
      src = hit.src;
      alt = hit.label;
    }
  }

  // Never fallback to emoji in cards/tables/modals; keep visual consistency with image icons.
  if (!src) src = 'assets/logo.png';
  return '<img src="' + src + '" alt="' + alt + '" style="width:' + size + ';height:' + size + ';object-fit:contain;border-radius:6px;display:block;">';
}

function servicePrice(s) {
  const map = {
    'Deep Cleaning':749,'Plumbing':499,'Electrical':599,
    'Painting':999,'Carpentry':799,'AC Service':899,
    'Refrigerator Repair':699,'Geyser Repair':599,
    'Water Purifier Repair':499,'Washing Machine Repair':699,
    'Solar':1899,'Water Pump':699,
  };
  return map[s] || 599;
}

function showToast(msg, type='success') {
  const t = document.getElementById('dash-toast');
  t.textContent = msg;
  t.className = `dash-toast ${type}`;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3800);
}

/* ----------------------------------------------------------
   MESSAGES — Customer Dashboard (Real-time via Supabase)
---------------------------------------------------------- */
let custActiveOrder  = null;
let custMsgChannel   = null;
let custPendingPhotos = [];

document.getElementById('nav-messages')?.addEventListener('click', initCustMessages);

async function initCustMessages() {
  const listEl = document.getElementById('cust-contact-list');
  listEl.innerHTML = '<p style="color:#8b97a9;font-size:.8rem;padding:12px">Loading…</p>';

  try {
    const user = NSStore.getCurrentCustomer();
    if (!user?.id) { listEl.innerHTML = '<p style="color:#8b97a9;font-size:.8rem;padding:12px">Please log in.</p>'; return; }

    const bookings = await NSStore.getBookingsForCustomer(user.id);
    const active = bookings.filter(b => b.smId && b.smId !== 'null');

    if (!active.length) {
      listEl.innerHTML = '<p style="color:#8b97a9;font-size:.8rem;padding:12px">No active bookings with a serviceman.</p>';
      return;
    }

    listEl.innerHTML = active.map(b => {
      const isCompleted = b.status === 'completed' || b.status === 'cancelled';
      const smInitials = (b.smName || 'S').split(' ').map(w => w[0]).join('').toUpperCase().slice(0,2);
      return `<div class="contact-item" data-orderid="${b.id}" data-smname="${b.smName || 'Serviceman'}" data-sminit="${smInitials}" data-status="${b.status}"
        style="display:flex;align-items:center;gap:10px;padding:10px 14px;cursor:pointer;transition:background .2s;border-bottom:1px solid rgba(255,255,255,.05);">
        <div style="width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#7c3aed,#a855f7);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:.82rem;color:#fff;flex-shrink:0;">${smInitials}</div>
        <div style="flex:1;min-width:0;">
          <div style="font-weight:600;font-size:.88rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${b.smName || 'Serviceman'}</div>
          <div style="font-size:.72rem;color:#8b97a9;">${b.id} · ${b.service || 'Service'} · ${isCompleted ? '🔒 Closed' : '✅ Active'}</div>
        </div>
      </div>`;
    }).join('');

    document.querySelectorAll('#cust-contact-list .contact-item').forEach(el => {
      el.addEventListener('click', () => {
        document.querySelectorAll('#cust-contact-list .contact-item').forEach(x => x.style.background = '');
        el.style.background = 'rgba(0,245,255,.07)';
        // Open the fullscreen overlay
        const overlay = document.getElementById('cust-chat-overlay');
        if (overlay) { overlay.style.display = 'flex'; document.body.style.overflow = 'hidden'; }
        custOpenChat(el.dataset.orderid, el.dataset.smname, el.dataset.sminit, el.dataset.status);
      });
      el.addEventListener('mouseenter', () => { el.style.background = 'rgba(255,255,255,.04)'; });
      el.addEventListener('mouseleave', () => {});
    });

    // Wire up back button
    document.getElementById('cust-chat-back')?.addEventListener('click', () => {
      const overlay = document.getElementById('cust-chat-overlay');
      if (overlay) { overlay.style.display = 'none'; document.body.style.overflow = ''; }
    });
  } catch(e) {
    listEl.innerHTML = '<p style="color:#ff6b6b;font-size:.8rem;padding:12px">Error loading chats.</p>';
  }
}

async function custOpenChat(orderId, smName, smInitials, orderStatus) {
  if (custMsgChannel) { custMsgChannel.unsubscribe(); custMsgChannel = null; }
  custPendingPhotos = [];
  custRenderPhotoPreview();

  custActiveOrder = { orderId, smName, smInitials, status: orderStatus };
  const isCompleted = orderStatus === 'completed' || orderStatus === 'cancelled';

  const emptyEl = document.getElementById('cust-chat-empty');
  if (emptyEl) emptyEl.style.display = 'none';
  // Render Bargain/Estimate UI if applicable
  const estContainer = document.getElementById('cust-chat-estimate');
  if (estContainer) {
    const b = typeof BOOKINGS !== 'undefined' ? BOOKINGS.find(x => x.id === orderId) : null;
    if (b && (b.status === 'estimated' || b.status === 'counter_bargaining')) {
      estContainer.style.display = 'block';
      const est = b.estimate || {};
      const total = est.total || b.rawAmount || 'TBD';
      
      let html = `<div style="background:rgba(0,245,255,.05); border:1px solid rgba(0,245,255,.2); border-radius:12px; padding:12px;">`;
      
      if (b.status === 'estimated') {
        html += `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                   <div style="color:#00f5ff;font-weight:700;font-size:.9rem;">Professional's Estimate</div>
                   <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.1rem;color:#fff;">₹` + total + `</div>
                 </div>
                 <div style="font-size:.75rem;color:var(--text-m);margin-bottom:12px;">Breakdown: Travel ₹`+(est.travel||0)+` + Material ₹`+(est.material||0)+` + Service ₹`+(est.service||0)+`</div>`;
      } else {
        html += `<div style="color:#00f5ff;font-weight:700;font-size:.9rem;margin-bottom:8px;">Negotiation (service fee)</div>
                 <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:12px;text-align:center;">
                   <div style="background:rgba(255,255,255,.05);border-radius:6px;padding:6px;"><div style="font-size:.65rem;color:var(--text-m);">Orig. Service</div><div style="font-weight:700;">₹`+(est.service||'--')+`</div></div>
                   <div style="background:rgba(255,179,71,.1);border-radius:6px;padding:6px;"><div style="font-size:.65rem;color:var(--amber);">Your Service</div><div style="font-weight:700;color:var(--amber);">₹`+(b.bargainAmount||'--')+`</div></div>
                   <div style="background:rgba(123,97,255,.1);border-radius:6px;padding:6px;"><div style="font-size:.65rem;color:var(--purple);">Pro Counter</div><div style="font-weight:700;color:var(--purple);">₹`+(b.counterBargain||'--')+`</div></div>
                 </div>`;
      }
      
      html += `<div style="display:flex;gap:8px;">
                 <button onclick="openBookingDetail('`+b.id+`')" style="flex:1;background:linear-gradient(135deg,#00f5ff,#00ff88);border:none;border-radius:8px;padding:8px;cursor:pointer;color:#0a0a0f;font-weight:700;font-size:.8rem;">View Details & Respond</button>
               </div></div>`;
      estContainer.innerHTML = html;
    } else {
      estContainer.style.display = 'none';
      estContainer.innerHTML = '';
    }
  }
  document.getElementById('cust-chat-avatar').textContent = smInitials;
  document.getElementById('cust-chat-name').textContent = smName;
  document.getElementById('cust-chat-status').textContent = isCompleted ? '🔒 Closed' : '🟢 Active Job';

  const supportHint = document.getElementById('cust-chat-support-hint');
  if (supportHint) {
    supportHint.style.display = isCompleted ? 'none' : 'flex';
  }

  const input = document.getElementById('cust-chat-input');
  const sendBtn = document.getElementById('cust-send-btn');
  const photoBtn = document.getElementById('cust-photo-btn');
  const inputRow = document.getElementById('cust-chat-input-row');
  if (isCompleted) {
    input.disabled = true; input.placeholder = '🔒 Messaging closed after service completion.';
    sendBtn.disabled = true; if (photoBtn) photoBtn.disabled = true; inputRow.style.opacity = '0.45';
  } else {
    input.disabled = false; input.placeholder = 'Type a message…';
    sendBtn.disabled = false; if (photoBtn) photoBtn.disabled = false; inputRow.style.opacity = '1';
  }

  const user = NSStore.getCurrentCustomer();
  const msgs = await NSStore.getMessages(orderId);
  const msgsEl = document.getElementById('cust-chat-messages');
  msgsEl.innerHTML = msgs.map(m => custBuildRow(m, user?.id)).join('');
  msgsEl.scrollTop = msgsEl.scrollHeight;

  custMsgChannel = NSStore.subscribeToMessages(orderId, (newMsg) => {
    if (newMsg.senderrole === 'customer') return;
    const el = document.getElementById('cust-chat-messages');
    el.insertAdjacentHTML('beforeend', custBuildRow(newMsg, user?.id));
    el.scrollTop = el.scrollHeight;
  });
}

function custBuildRow(m, myId) {
  if (m.senderrole === 'system' || m.senderid === 'system') {
    const t = m.createdat ? new Date(m.createdat).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'}) : '';
    return `<div class="chat-msg-system" style="width:100%;margin:6px 0;padding:10px 14px;border-radius:10px;background:rgba(255,77,77,0.10);border:1.5px solid rgba(255,77,77,0.3);color:#ff9999;font-size:.8rem;line-height:1.5;display:flex;align-items:flex-start;gap:8px;"><span style="font-size:1rem;flex-shrink:0;">🛡️</span><div style="flex:1;"><div>${m.text||''}</div><div style="font-size:.65rem;color:rgba(255,153,153,0.6);margin-top:4px;">${t} · NeonServe Safety</div></div></div>`;
  }
  const isSupport = m.senderrole === 'support' || m.senderrole === 'admin';
  if (isSupport) {
    const time = m.createdat ? new Date(m.createdat).toLocaleTimeString('en-IN', {hour:'2-digit', minute:'2-digit'}) : '';
    const photosHtml = (m.photos || []).map(p => `<img src="${p}" class="chat-msg-photo" style="max-width:160px;max-height:120px;border-radius:8px;margin-top:4px;display:block;cursor:pointer" onclick="window.zoomImage('${p}')">`).join('');
    const bubbleStyle = 'background:rgba(255,51,102,0.15); border:1px solid rgba(255,51,102,0.3);';
    return `<div style="display:flex;gap:8px;align-items:flex-end;flex-direction:row;margin:8px 0;"><div class="chat-msg-avatar chat-msg-avatar-support" style="width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,#ff3366,#ff0055);display:flex;align-items:center;justify-content:center;font-size:.85rem;font-weight:700;color:#fff;flex-shrink:0;">🛡️</div><div style="max-width:65%;display:flex;flex-direction:column;gap:2px;">${m.text ? `<div class="chat-msg-bubble chat-msg-bubble-support" style="${bubbleStyle}border-radius:12px;padding:8px 12px;font-size:.87rem;color:#fff;"><strong class="chat-msg-support-header" style="color:#ff3366;font-size:.72rem;display:block;margin-bottom:2px;letter-spacing:0.5px;">🛡️ SUPPORT TEAM</strong>${m.text}</div>` : ''}${photosHtml}<div class="chat-msg-time chat-msg-time-support" style="font-size:.68rem;color:#ff99bb;">${time}</div></div></div>`;
  }
  const isMe = m.senderid === myId || m.senderrole === 'customer';
  const avatar = isMe ? 'Y' : (custActiveOrder?.smInitials?.[0] || 'S');
  const time = m.createdat ? new Date(m.createdat).toLocaleTimeString('en-IN', {hour:'2-digit', minute:'2-digit'}) : '';
  const photosHtml = (m.photos || []).map(p => `<img src="${p}" class="chat-msg-photo" style="max-width:160px;max-height:120px;border-radius:8px;margin-top:4px;display:block;cursor:pointer" onclick="window.zoomImage('${p}')">`).join('');
  const bubbleStyle = isMe ? 'background:linear-gradient(135deg,rgba(0,245,255,.2),rgba(0,255,136,.15));border:1px solid rgba(0,245,255,.2);' : 'background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.1);';
  return `<div style="display:flex;gap:8px;align-items:flex-end;flex-direction:${isMe ? 'row-reverse' : 'row'};"><div class="chat-msg-avatar ${isMe ? 'chat-msg-avatar-me' : 'chat-msg-avatar-other'}" style="width:30px;height:30px;border-radius:50%;background:${isMe ? 'linear-gradient(135deg,#00f5ff,#00ff88)' : 'linear-gradient(135deg,#7c3aed,#a855f7)'};display:flex;align-items:center;justify-content:center;font-size:.75rem;font-weight:700;color:${isMe ? '#0a0a0f' : '#fff'};flex-shrink:0;">${avatar}</div><div style="max-width:65%;${isMe ? 'align-items:flex-end;' : ''}display:flex;flex-direction:column;gap:2px;">${m.text ? `<div class="chat-msg-bubble ${isMe ? 'chat-msg-bubble-me' : 'chat-msg-bubble-other'}" style="${bubbleStyle}border-radius:12px;padding:8px 12px;font-size:.87rem;color:#fff;">${m.text}</div>` : ''}${photosHtml}<div class="chat-msg-time ${isMe ? 'chat-msg-time-me' : 'chat-msg-time-other'}" style="font-size:.68rem;color:#8b97a9;${isMe ? 'text-align:right;' : ''}">${time}</div></div></div>`;
}

function custRenderPhotoPreview() {
  const prev = document.getElementById('cust-photo-preview');
  if (!prev) return;
  prev.innerHTML = custPendingPhotos.map((p, i) => `
    <div style="position:relative;display:inline-block">
      <img src="${p}" style="width:56px;height:56px;object-fit:cover;border-radius:8px;border:1px solid #00f5ff">
      <button onclick="custRemovePhoto(${i})" style="position:absolute;top:-6px;right:-6px;background:#ff4757;color:#fff;border:none;border-radius:50%;width:18px;height:18px;font-size:11px;cursor:pointer;line-height:1">✕</button>
    </div>`).join('');
}

window.custRemovePhoto = (i) => { custPendingPhotos.splice(i, 1); custRenderPhotoPreview(); };

document.getElementById('cust-photo-btn')?.addEventListener('click', () => document.getElementById('cust-file-input')?.click());
document.getElementById('cust-file-input')?.addEventListener('change', function() {
  const files = Array.from(this.files); this.value = '';
  if (custPendingPhotos.length >= 3) { showToast('Max 3 photos per message.', 'error'); return; }
  files.slice(0, 3 - custPendingPhotos.length).forEach(file => {
    if (file.size > 5 * 1024 * 1024) { showToast(`“${file.name}” exceeds 5 MB limit.`, 'error'); return; }
    const reader = new FileReader();
    reader.onload = e => { custPendingPhotos.push(e.target.result); custRenderPhotoPreview(); };
    reader.readAsDataURL(file);
  });
});

/* ── CUSTOMER CHAT SAFETY ENGINE v2 ── */

// 1. Phone — all Indian mobile formats (+91, spaces, dashes, dots)
const PHONE_REGEX_CUST = /(?<!\d)(\+91[\s\-.]?|91[\s\-.]?|0)?[6-9]\d[\s\-.]?\d{2}[\s\-.]?\d{2}[\s\-.]?\d{2}[\s\-.]?\d{2}(?!\d)/;

// 2. Email — plain and obfuscated (user at gmail dot com)
const EMAIL_REGEX_CUST = /[a-zA-Z0-9._%+\-]+\s*(@|\[at\]|\(at\)|\bat\b)\s*[a-zA-Z0-9.\-]+\s*(\.|\bdot\b)\s*[a-zA-Z]{2,}/i;

// 3. UPI IDs — user@paytm, user@phonepe, user@gpay etc.
const UPI_REGEX_CUST = /[a-zA-Z0-9.\-_+]+@(paytm|upi|phonepe|gpay|ybl|ibl|oksbi|okicici|okhdfcbank|pytm|apl|okaxis|freecharge|airtel|jio|sbi|icici|hdfc|kotak|np|rbl)/i;

// 4. External URLs — wa.me, t.me, bit.ly, any http link
const URL_REGEX_CUST = /(?:https?:\/\/|www\.)\w[\w\-.]+\.[a-z]{2,}|(?:wa\.me|t\.me|fb\.com|ig\.me|bit\.ly|tinyurl\.com|goo\.gl)[\s\/]/i;

// 5. Social handles — @username pattern
const SOCIAL_HANDLE_REGEX_CUST = /(?<![a-zA-Z])@[a-zA-Z][a-zA-Z0-9._]{2,}/;

// 6. Forbidden keywords — all natural language bypass attempts
const CUST_FORBIDDEN_KEYWORDS = [
  // Phone/contact requests
  /\bcall me\b/i, /\bphone\s*(number|no|num|#)\b/i,
  /\bmobile\s*(number|no|num)\b/i, /\bmy\s*(number|num|no|contact|mobile|phone)\b/i,
  /\bcontact\s*(me|number|no|detail)\b/i,
  /\b(give|send|share)\s*(me\s+)?your\s*(number|no|contact|mobile)\b/i,
  // WhatsApp
  /\bwhatsapp\s*(no|number|num|id|link|me|pe|par|karo)\b/i,
  /\bwatsapp\b/i, /\bwtsapp\b/i, /\bwsp\b/i, /\bwa\.me\b/i,
  // Telegram / Signal
  /\btelegram\s*(id|username|handle|pe|me)\b/i,
  /\bsignal\s*(app|me|number|id)\b/i,
  // Instagram / Facebook
  /\binstagram\s*(id|handle|pe|link|me|username)\b/i,
  /\b(insta|ig)\s*(id|handle|pe|username|me|link)\b/i,
  /\bfacebook\s*(id|me|pe|link|profile)\b/i,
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

// Master check function
function checkCustViolation(text) {
  if (!text) return null;
  if (PHONE_REGEX_CUST.test(text))                             return 'phone_number';
  if (EMAIL_REGEX_CUST.test(text))                             return 'email_address';
  if (UPI_REGEX_CUST.test(text))                               return 'upi_id';
  if (URL_REGEX_CUST.test(text))                               return 'external_link';
  if (SOCIAL_HANDLE_REGEX_CUST.test(text)) {
    // Whitelist "@support" (case-insensitive) so summon command isn't blocked as a social handle
    const cleanText = text.replace(/@support\b/gi, '').trim();
    if (SOCIAL_HANDLE_REGEX_CUST.test(cleanText)) return 'social_handle';
  }
  if (CUST_FORBIDDEN_KEYWORDS.some(kw => kw.test(text)))       return 'forbidden_keyword';
  return null;
}

async function logChatViolationCust({ orderId, messageText, violationType }) {
  try {
    if (typeof NSStore === 'undefined' || !NSStore.supabase) return;
    const u = NSStore.getCurrentCustomer();
    await NSStore.supabase.from('chat_violations').insert([{
      sm_id:          null,
      sm_name:        null,
      customer_id:    u?.id || null,
      customer_name:  u ? `${u.firstName||''} ${u.lastName||''}`.trim() : null,
      order_id:       orderId,
      message_text:   messageText,
      violation_type: violationType,
      sender_role:    'customer',
      violated_at:    new Date().toISOString(),
      reviewed:       false,
    }]);
  } catch(e) {
    console.warn('[NeonServe] Customer chat violation log failed:', e.message);
  }
}

async function custSendMsg() {
  const input = document.getElementById('cust-chat-input');
  const text = input.value.trim();
  if (!custActiveOrder || (!text && custPendingPhotos.length === 0)) return;
  if (custActiveOrder.status === 'completed' || custActiveOrder.status === 'cancelled') return;
  const btn = document.getElementById('cust-send-btn'); // may be null if button hidden

  // Run comprehensive safety check
  if (text) {
    const violationType = checkCustViolation(text);
    if (violationType) {
      input.value = '';
      const toastMsgs = {
        phone_number:     '🚫 Phone number blocked. Violation reported to admin.',
        email_address:    '🚫 Email address blocked. No personal info in chat.',
        upi_id:           '🚫 UPI/Payment ID blocked. All payments via platform.',
        external_link:    '🚫 External link blocked. No off-platform communication.',
        social_handle:    '🚫 Social media handle blocked. Violation reported.',
        forbidden_keyword:'⚠️ Message blocked — contact exchange not allowed.',
      };
      showToast(toastMsgs[violationType] || '🚫 Message blocked.', 'error');
      logChatViolationCust({ orderId: custActiveOrder.orderId, messageText: text, violationType });
      // Show warning ONLY locally (not saved to DB — SM won't see it)
      const warnMsgs = {
        phone_number:     '🚨 [Admin Notice] Phone number blocked. Offline deals are NOT covered by NeonServe — no refund guarantee.',
        email_address:    '🚨 [Admin Notice] Email address blocked. Keep all communication inside the app.',
        upi_id:           '🚨 [Admin Notice] UPI ID blocked. All payments must go through NeonServe platform.',
        external_link:    '🚨 [Admin Notice] External link blocked. No off-platform communication allowed.',
        social_handle:    '🚨 [Admin Notice] Social handle blocked. This violation has been logged.',
        forbidden_keyword:'⚠️ [Admin Notice] Message blocked. Contact exchange removed your in-app protection.',
      };
      const warningText = warnMsgs[violationType] || '🚨 [Admin Notice] Message blocked.';
      const msgsEl = document.getElementById('cust-chat-messages');
      const u2 = NSStore.getCurrentCustomer();
      msgsEl.insertAdjacentHTML('beforeend', custBuildRow({ senderid:'system', senderrole:'system', text: warningText, createdat: new Date().toISOString(), photos:[] }, u2?.id));
      msgsEl.scrollTop = msgsEl.scrollHeight;
      input.focus();
      return;
    }
  }

  if (btn) btn.disabled = true;
  try {
    const user = NSStore.getCurrentCustomer();
    const sent = await NSStore.sendMessage({
      orderId: custActiveOrder.orderId,
      senderId: user?.id || 'customer',
      senderRole: 'customer',
      text,
      photos: [...custPendingPhotos],
    });
    if (sent) {
      const msgsEl = document.getElementById('cust-chat-messages');
      msgsEl.insertAdjacentHTML('beforeend', custBuildRow(sent, user?.id));
      msgsEl.scrollTop = msgsEl.scrollHeight;
    }
    input.value = ''; custPendingPhotos = []; custRenderPhotoPreview();
  } catch(e) { showToast('Send failed: ' + e.message, 'error'); }
  finally { if (btn) btn.disabled = false; input.focus(); }
}

document.getElementById('cust-send-btn')?.addEventListener('click', custSendMsg);
document.getElementById('cust-chat-input')?.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) custSendMsg(); });
document.getElementById('cust-chat-search')?.addEventListener('input', e => {
  const q = e.target.value.toLowerCase();
  document.querySelectorAll('#cust-contact-list .contact-item').forEach(el => {
    el.style.display = el.dataset.smname?.toLowerCase().includes(q) ? '' : 'none';
  });
});

/* ── 16. LIVE TIMERS ── */
setInterval(() => {
  document.querySelectorAll('.timer-cell').forEach(el => {
    const at = el.dataset.assignedAt;
    if (!at || at === 'null') return;
    const assignedTime = new Date(at).getTime();
    if (isNaN(assignedTime)) return;
    
    // 10 minutes
    const expiresAt = assignedTime + 10 * 60 * 1000;
    const diff = expiresAt - Date.now();
    
    if (diff <= 0) {
      el.textContent = '⏳ Reassigning...';
      const orderId = el.dataset.id;
      if (!el.dataset.triggered) {
         el.dataset.triggered = "true";
         if (typeof NSStore !== 'undefined' && NSStore.autoReassignExpiredOrder) {
           NSStore.autoReassignExpiredOrder(orderId).catch(err => console.error("Reassign failed:", err));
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
   FEEDBACK SYSTEM
   ================================================================ */

const FB_KEY = 'ns_feedback_done';
let FB_SUBMIT_IN_PROGRESS = false;

function scoreFromFiveStar(value) {
  const stars = Number(value || 0);
  if (!stars) return 0;
  return Math.round(((stars / 5) * 2) * 100) / 100;
}

function scoreTimeliness(value) {
  const v = String(value || '').toLowerCase();
  if (v === 'yes' || v === 'yes, on time' || v === 'early') return 2;
  return 0;
}

function scoreQuality(value) {
  const v = String(value || '').toLowerCase();
  if (v === 'excellent') return 2;
  if (v === 'good') return 1.5;
  if (v === 'average') return 0.5;
  return 0;
}

function buildReviewScore(answers) {
  const q1Points = scoreFromFiveStar(answers.q1);
  const q2Points = scoreTimeliness(answers.q2);
  const q3Points = scoreFromFiveStar(answers.q3);
  const q4Points = scoreQuality(answers.q4);
  const totalPoints = Math.round((q1Points + q2Points + q3Points + q4Points) * 100) / 100;
  return {
    q1Points,
    q2Points,
    q3Points,
    q4Points,
    totalPoints,
    safetyScore: totalPoints,
    isSafe: totalPoints >= 5
  };
}

function getPendingFeedbackBooking() {
  // Check localStorage (current device) AND Supabase feedback field (all devices)
  const done = JSON.parse(localStorage.getItem(FB_KEY) || '[]');
  return BOOKINGS.find(b =>
    b.status === 'completed' &&
    !done.includes(b.id) &&   // not done on this device
    !b.feedback               // not done on any device (Supabase sync)
  );
}

function isFeedbackRequired() {
  return !!getPendingFeedbackBooking();
}

function openFeedbackModal(bookingId) {
  const b = BOOKINGS.find(x => x.id === bookingId) || getPendingFeedbackBooking();
  if (!b) return;

  // Close booking detail modal if open
  const bdBackdrop = document.getElementById('bd-backdrop');
  if (bdBackdrop) bdBackdrop.hidden = true;

  // Populate booking info panel
  document.getElementById('fb-booking-id').textContent  = b.id;
  document.getElementById('fb-info-service').textContent = b.service || '—';
  document.getElementById('fb-info-tech').textContent    = b.tech || b.smName || '—';
  document.getElementById('fb-info-issue').textContent   = b.note || b.issue || 'Not specified';
  document.getElementById('fb-info-spec').textContent    = b.specialization || b.type || b.service || '—';

  // Reset form
  document.querySelectorAll('.fb-star').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.fb-choice-btn').forEach(s => s.classList.remove('selected'));
  ['fb-q1','fb-q2','fb-q3','fb-q4','fb-q5'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  const commentEl = document.getElementById('fb-comment');
  if (commentEl) commentEl.value = '';
  document.getElementById('fb-error').style.display = 'none';

  document.getElementById('feedback-backdrop').hidden = false;
}

// Star click handlers — uses data-group="fb-q1" / "fb-q3"
document.querySelectorAll('.fb-star').forEach(star => {
  star.addEventListener('click', () => {
    const hiddenId = star.dataset.group;   // e.g. "fb-q1"
    const val = parseInt(star.dataset.val);
    // Highlight all stars in same group up to clicked value
    const group = star.closest('div');
    group.querySelectorAll('.fb-star').forEach((s, i) => {
      s.classList.toggle('active', i < val);
    });
    const hidden = document.getElementById(hiddenId);
    if (hidden) hidden.value = val;
  });
});

// Choice button handlers — data-q now correctly matches "fb-q2", "fb-q4", "fb-q5"
document.querySelectorAll('.fb-choice-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const q = btn.dataset.q;  // e.g. "fb-q2"
    document.querySelectorAll(`.fb-choice-btn[data-q="${q}"]`).forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    const hidden = document.getElementById(q);
    if (hidden) hidden.value = btn.dataset.val;
  });
});

// Form submit
document.getElementById('feedback-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (FB_SUBMIT_IN_PROGRESS) return;
  const answers = {
    q1: document.getElementById('fb-q1')?.value || '',
    q2: document.getElementById('fb-q2')?.value || '',
    q3: document.getElementById('fb-q3')?.value || '',
    q4: document.getElementById('fb-q4')?.value || '',
    q5: document.getElementById('fb-q5')?.value || '',
  };
  const allAnswered = Object.values(answers).every(v => v !== '');
  if (!allAnswered) {
    document.getElementById('fb-error').style.display = 'block';
    return;
  }
  document.getElementById('fb-error').style.display = 'none';
  const submitBtn = document.getElementById('fb-submit-btn');
  submitBtn.textContent = 'Submitting...';
  submitBtn.disabled = true;
  FB_SUBMIT_IN_PROGRESS = true;

  const bookingId = document.getElementById('fb-booking-id').textContent;
  const comment   = document.getElementById('fb-comment')?.value || '';
  const b         = BOOKINGS.find(x => x.id === bookingId);

  const feedbackData = {
    ...answers,
    comment,
    serviceman:      b?.tech || b?.smName || '',
    service:         b?.service || '',
    issue:           b?.note   || b?.issue || '',
    specialization:  b?.specialization || b?.type || b?.service || '',
    bookingId,
    submittedAt: new Date().toISOString()
  };
  const score = buildReviewScore(answers);
  feedbackData.totalPoints = score.totalPoints;
  feedbackData.safetyScore = score.safetyScore;
  feedbackData.isSafe = score.isSafe;

  // Save to Supabase
  try {
    if (typeof NSStore !== 'undefined') {
      await NSStore.updateOrderStatus(bookingId, { feedback: feedbackData });
      await NSStore.submitCustomerReview({
        order_id: bookingId,
        customer_id: b?.customerId || user?.id || null,
        customer_name: b?.customerName || `${user?.firstName || ''} ${user?.lastName || ''}`.trim(),
        sm_id: b?.smId || null,
        sm_name: b?.tech || b?.smName || '',
        service_name: b?.service || '',
        issue_name: b?.note || b?.issue || '',
        q1_stars: Number(answers.q1),
        q2_timeliness: answers.q2,
        q3_stars: Number(answers.q3),
        q4_quality: answers.q4,
        q5_experience: answers.q5,
        comment,
        total_points: score.totalPoints,
        safety_score: score.safetyScore,
        is_safe: score.isSafe,
        submitted_at: feedbackData.submittedAt
      });
    }
  } catch(err) { console.warn('Feedback save error:', err); }

  // Mark done in localStorage
  const done = JSON.parse(localStorage.getItem(FB_KEY) || '[]');
  if (!done.includes(bookingId)) done.push(bookingId);
  localStorage.setItem(FB_KEY, JSON.stringify(done));

  document.getElementById('feedback-backdrop').hidden = true;
  showToast('Thank you for your feedback! You can now book a new service.', 'success');

  submitBtn.textContent = 'Submit Feedback';
  submitBtn.disabled = false;
  FB_SUBMIT_IN_PROGRESS = false;

  renderBookingsTable(document.querySelector('.filter-tab.active')?.dataset.filter || 'all');
});

// Gate: intercept booking buttons
function checkFeedbackGate(e) {
  if (isFeedbackRequired()) {
    e.preventDefault();
    e.stopImmediatePropagation();
    openFeedbackModal(getPendingFeedbackBooking()?.id);
  }
}

function attachFeedbackGates() {
  ['mob-nav-book','new-booking-btn','bookings-new-btn','sidebar-book-btn'].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.removeEventListener('click', checkFeedbackGate);
      btn.addEventListener('click', checkFeedbackGate, true);
    }
  });
  document.querySelectorAll('.quick-book-btn, .ov-svc-pill').forEach(btn => {
    btn.removeEventListener('click', checkFeedbackGate);
    btn.addEventListener('click', checkFeedbackGate, true);
  });
}

setTimeout(() => {
  attachFeedbackGates();
  if (isFeedbackRequired()) {
    setTimeout(() => openFeedbackModal(getPendingFeedbackBooking()?.id), 1800);
  }
}, 2000);












// Duplicate legacy feedback listeners removed.






/* --- Discount Code Application --- */
window.applyDiscount = async function(orderId, originalAmt) {
  const codeInp = document.getElementById('discount-code-' + orderId);
  const msgEl = document.getElementById('discount-msg-' + orderId);
  if (!codeInp || !msgEl) return;
  
  const code = codeInp.value.trim().toUpperCase();
  if (!code) { msgEl.textContent = 'Please enter a code.'; msgEl.style.color = '#ff6b6b'; return; }
  
  msgEl.textContent = 'Checking code...';
  msgEl.style.color = 'var(--text-muted)';
  
  if (typeof NSStore !== 'undefined' && NSStore.getAdminSettings) {
    const settings = await NSStore.getAdminSettings();
    const discounts = settings.discounts || {};
    
    if (discounts[code]) {
      let d = discounts[code];
      if (typeof d === 'number') d = { value: d, type: 'percentage', category: 'All' };
      
      const b = BOOKINGS.find(x => x.id === orderId);
      const serviceCat = b ? b.service : '';
      
      if (d.category !== 'All' && d.category !== serviceCat) {
        msgEl.textContent = `❌ Code only applicable for ${d.category}.`;
        msgEl.style.color = '#ffb300';
        return;
      }
      
      let discountVal = 0;
      let label = '';
      if (d.type === 'percentage') {
        discountVal = Math.round(originalAmt * (d.value / 100));
        label = `${d.value}% discount applied!`;
      } else {
        discountVal = d.value;
        label = `₹${d.value} flat discount applied!`;
      }
      
      // Ensure discount doesn't exceed amount
      if (discountVal > originalAmt) discountVal = originalAmt;
      
      const newAmt = originalAmt - discountVal;
      
      msgEl.innerHTML = `<span style="color:var(--green);">✅ ${label} (-₹${discountVal})</span>`;
      
      // Update the "Pay Online" button to use the new amount
      const btn = document.getElementById('btn-pay-online-' + orderId);
      if (btn) {
        btn.setAttribute('onclick', `processCustomerPayment('${orderId}', ${newAmt}, 'online')`);
      }
      const span = document.getElementById('amt-online-' + orderId);
      if (span) span.textContent = newAmt;
      
    } else {
      msgEl.textContent = '❌ Invalid or expired code.';
      msgEl.style.color = '#ff6b6b';
      
      // Reset
      const btn = document.getElementById('btn-pay-online-' + orderId);
      if (btn) btn.setAttribute('onclick', `processCustomerPayment('${orderId}', ${originalAmt}, 'online')`);
      const span = document.getElementById('amt-online-' + orderId);
      if (span) span.textContent = originalAmt;
    }
  }
};

/* --- Premium In-App Image Zoom Lightbox Overlay --- */
window.zoomImage = function(src) {
  const modal = document.getElementById('image-zoom-modal');
  const img = document.getElementById('image-zoom-img');
  if (!modal || !img) return;

  img.src = src;
  modal.style.display = 'flex';
  
  // Force browser layout reflow before triggering transitions
  void modal.offsetWidth;
  
  modal.style.opacity = '1';
  img.style.transform = 'scale(1)';
  document.body.style.overflow = 'hidden'; // Lock scrolling
};

window.closeZoomModal = function() {
  const modal = document.getElementById('image-zoom-modal');
  const img = document.getElementById('image-zoom-img');
  if (!modal || !img) return;

  modal.style.opacity = '0';
  img.style.transform = 'scale(0.9)';
  document.body.style.overflow = ''; // Unlock scrolling

  setTimeout(() => {
    modal.style.display = 'none';
    img.src = '';
  }, 300); // Wait for transition duration
};

// Wire up click listeners to close when clicking the backdrop or close button
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('image-zoom-modal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      // Close on clicking modal container (backdrop) or the close button inside it
      if (e.target === modal || e.target.tagName === 'BUTTON' || e.target.textContent === '✕') {
        window.closeZoomModal();
      }
    });
  }
});


/* ============================================================
   REFER & EARN — HELPER FUNCTIONS
   ============================================================ */

(function initReferral() {
  // Generate a deterministic referral code from user identity
  const raw = user.firstName && user.lastName
    ? (user.firstName.slice(0, 2) + user.lastName.slice(0, 2)).toUpperCase()
    : 'NS';
  const idPart = String(user.id || user.customerId || Math.floor(Math.random() * 9000) + 1000)
    .slice(-4)
    .padStart(4, '0');
  const refCode = `NS-${raw}${idPart}`;

  // Persist code
  localStorage.setItem('ns_ref_code', refCode);

  // Populate all code elements
  const codeEls = document.querySelectorAll('#pf-ref-code, .ns-ref-code-display');
  codeEls.forEach(el => { el.textContent = refCode; });

  // Populate referred count (stored locally; real count would come from backend)
  const refCount = parseInt(localStorage.getItem('ns_ref_count') || '0', 10);
  const countEls = document.querySelectorAll('#pf-ref-count, .ns-ref-count-display');
  countEls.forEach(el => { el.textContent = refCount; });
})();

/**
 * Copy referral code to clipboard and show toast feedback.
 */
window.copyReferralCode = function copyReferralCode() {
  const code = localStorage.getItem('ns_ref_code') || 'NS-XXXXXX';
  navigator.clipboard.writeText(code).then(() => {
    showReferralToast('Referral code copied! 🎉');
    // Visual feedback on all copy buttons
    document.querySelectorAll('#pf-ref-copy-btn, #ov-referral-copy-btn').forEach(btn => {
      const orig = btn.innerHTML;
      btn.innerHTML = '✓ Copied!';
      btn.style.background = '#16a34a';
      setTimeout(() => {
        btn.innerHTML = orig;
        btn.style.background = '';
      }, 2000);
    });
  }).catch(() => {
    // Fallback for older browsers
    const ta = document.createElement('textarea');
    ta.value = code;
    ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showReferralToast('Referral code copied! 🎉');
  });
};

/**
 * Copy full referral link to clipboard.
 */
window.copyReferralLink = function copyReferralLink() {
  const code = localStorage.getItem('ns_ref_code') || 'NS-XXXXXX';
  const link = `${location.origin}/booking.html?ref=${code}`;
  navigator.clipboard.writeText(link).then(() => {
    showReferralToast('Referral link copied! Share it with your friends 🔗');
  }).catch(() => {
    showReferralToast('Copy failed. Try again.');
  });
};

/**
 * Native share (mobile) or copy link fallback.
 */
window.shareReferral = function shareReferral() {
  const code = localStorage.getItem('ns_ref_code') || 'NS-XXXXXX';
  const link = `${location.origin}/booking.html?ref=${code}`;
  const text = `🏡 Get ₹100 off your first home service on NeonServe! Use my referral code: ${code}\n\nBook here: ${link}`;

  if (navigator.share) {
    navigator.share({ title: 'NeonServe — Get ₹100 Off!', text, url: link })
      .catch(() => {}); // User cancelled — silent fail
  } else {
    // Fallback to copy
    navigator.clipboard.writeText(text).then(() => {
      showReferralToast('Referral message copied — paste it anywhere! 📋');
    }).catch(() => {
      window.copyReferralLink();
    });
  }
};

/**
 * Small toast notification for referral actions.
 */
function showReferralToast(message) {
  // Reuse existing toast system if available
  if (typeof window.showToast === 'function') {
    window.showToast(message, 'success');
    return;
  }

  // Minimal self-contained toast
  const existing = document.getElementById('ns-ref-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id = 'ns-ref-toast';
  toast.textContent = message;
  Object.assign(toast.style, {
    position: 'fixed',
    bottom: 'calc(env(safe-area-inset-bottom, 0px) + 80px)',
    left: '50%',
    transform: 'translateX(-50%)',
    background: '#1A1A1A',
    color: '#fff',
    padding: '10px 20px',
    borderRadius: '50px',
    fontSize: '0.82rem',
    fontWeight: '600',
    fontFamily: "'Inter', sans-serif",
    zIndex: '99999',
    boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
    whiteSpace: 'nowrap',
    opacity: '0',
    transition: 'opacity 220ms ease',
    pointerEvents: 'none',
  });
  document.body.appendChild(toast);
  requestAnimationFrame(() => { toast.style.opacity = '1'; });
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 250);
  }, 2800);
}
