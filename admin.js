
function adminIconHTML(s, size) {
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
   NEONSERVE — ADMIN PANEL JS  (real-time via NSStore)
   ============================================================ */
/* ── STATE — loaded live from NSStore ───────────────────────── */
// NSStore is loaded via <script src="ns-store.js"> in admin.html
// These are live arrays re-fetched each time we render
async function getAllServicemen()  { return typeof NSStore !== 'undefined' ? await NSStore.getServicemen() : []; }
async function getAllCustomers()   { return typeof NSStore !== 'undefined' ? await NSStore.getCustomers() : []; }
async function getAllOrders() {
  if (typeof NSStore === 'undefined' || !NSStore.getOrders) return [];
  const rows = await NSStore.getOrders();
  return (rows || []).map(o => (NSStore.normalizeOrderRow ? NSStore.normalizeOrderRow(o) : o));
}
let filteredOrders    = [];
let allOrdersCache    = [];
let filteredCustomers = [];
let filteredSM        = [];
let cancelPanelTab = 'all';

function adminCancelReason(o) {
  if (!o) return '';
  return o.cancel_reason || o.cancelReason || o.cancellation?.reason || '';
}

function adminCancellationCharge(o) {
  const c = o?.cancellation;
  if (!c) return 0;
  return Number(c.customer_charge) || 0;
}

function adminCancellationPolicyBadge(o) {
  if (!o || o.status === 'cancelled' || o.status === 'completed') return '';
  const postAccept = ['estimate_accepted', 'awaiting_arrival_confirm', 'arrival_disputed', 'arrival_confirmed', 'final_price_sent', 'awaiting_completion', 'awaiting_cancellation_payment'].includes(o.status);
  const postEstimate = ['estimated', 'bargaining', 'counter_bargaining'].includes(o.status);
  if (postAccept) {
    return '<span class="adm-cancel-policy adm-cancel-policy--fee" title="Customer agreed estimate — paid cancellation applies">⚠️ Cancel fee if cancelled</span>';
  }
  if (postEstimate) {
    return '<span class="adm-cancel-policy adm-cancel-policy--warn" title="After customer accepts estimate, cancellation charge applies">📋 Cancel fee after accept</span>';
  }
  if (['pending', 'assigned', 'accepted_by_sm'].includes(o.status)) {
    return '<span class="adm-cancel-policy adm-cancel-policy--free" title="Free until pro sends estimate">✅ Free cancel</span>';
  }
  return '';
}

function adminCancelledRowClass(o) {
  if (o?.status !== 'cancelled') return '';
  return adminCancellationCharge(o) > 0 ? 'adm-row-cancelled-fee' : 'adm-row-cancelled-free';
}

function adminFormatCancelledAt(o) {
  const raw = o?.cancelled_at || o?.cancellation?.settled_at || o?.cancellation?.initiated_at;
  if (!raw) return '—';
  try {
    return new Date(raw).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
  } catch (e) {
    return String(raw);
  }
}

window.switchCancelTab = function(tab) {
  cancelPanelTab = tab;
  document.querySelectorAll('[data-ctab]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.ctab === tab);
  });
  const allEl = document.getElementById('ctab-all');
  const feesEl = document.getElementById('ctab-fees');
  if (allEl) allEl.style.display = tab === 'all' ? 'block' : 'none';
  if (feesEl) feesEl.style.display = tab === 'fees' ? 'block' : 'none';
  renderCancellationsPanel();
};

function renderCancellationsPanel(orders) {
  const list = orders || allOrdersCache || filteredOrders || [];
  const cancelled = list.filter(o => o.status === 'cancelled');
  const withFees = cancelled.filter(o => adminCancellationCharge(o) > 0 || o.cancellation?.type === 'paid');
  const pendingFee = list.filter(o => o.status === 'awaiting_cancellation_payment');
  const feeRows = [...withFees, ...pendingFee];

  setTxt('cancel-stat-total', cancelled.length);
  setTxt('cancel-stat-free', cancelled.filter(o => adminCancellationCharge(o) <= 0).length);
  setTxt('cancel-stat-fee', withFees.length + pendingFee.length);
  setTxt('cancel-stat-collected', '₹' + withFees.reduce((s, o) => s + adminCancellationCharge(o), 0).toFixed(0));
  const badge = document.getElementById('badge-cancellations');
  if (badge) badge.textContent = String(cancelled.length + pendingFee.length);

  const allTbody = document.getElementById('cancel-all-tbody');
  const feesTbody = document.getElementById('cancel-fees-tbody');
  setTxt('cancel-all-count', cancelled.length + ' record' + (cancelled.length === 1 ? '' : 's'));
  setTxt('cancel-fees-count', feeRows.length + ' record' + (feeRows.length === 1 ? '' : 's'));

  if (allTbody) {
    if (!cancelled.length) {
      allTbody.innerHTML = '<tr><td colspan="9" style="text-align:center;padding:32px;color:var(--adm-text-muted);">No cancelled bookings yet.</td></tr>';
    } else {
      allTbody.innerHTML = cancelled.map(o => {
        const fee = adminCancellationCharge(o);
        const feeLabel = fee > 0
          ? `<span class="adm-cancel-fee-pill">₹${fee.toFixed(2)}</span>`
          : '<span class="adm-cancel-free-pill">Free</span>';
        const reason = adminCancelReason(o) || '—';
        return `<tr class="${adminCancelledRowClass(o)}" style="cursor:pointer" onclick="openOrderModal('${o.id}')">
          <td><span style="font-family:monospace;font-size:.8rem;color:var(--cyan)">${o.id}</span></td>
          <td style="font-weight:600">${o.customerName || o.customer || '—'}</td>
          <td>${o.service || '—'}</td>
          <td>${o.smName && o.smName !== 'Pending' ? o.smName : '<span style="color:var(--amber)">—</span>'}</td>
          <td style="font-size:.82rem">${o.date || '—'}</td>
          <td><span class="adm-cancel-reason" title="${reason.replace(/"/g, '&quot;')}">🚫 ${reason}</span></td>
          <td>${feeLabel}</td>
          <td style="font-size:.78rem;color:var(--text-m)">${adminFormatCancelledAt(o)}</td>
          <td onclick="event.stopPropagation()"><button class="adm-action-btn" onclick="openOrderModal('${o.id}')">Details</button></td>
        </tr>`;
      }).join('');
    }
  }

  if (feesTbody) {
    if (!feeRows.length) {
      feesTbody.innerHTML = '<tr><td colspan="9" style="text-align:center;padding:32px;color:var(--adm-text-muted);">No paid cancellation fees yet.</td></tr>';
    } else {
      feesTbody.innerHTML = feeRows.map(o => {
        const c = o.cancellation || {};
        const charge = adminCancellationCharge(o) || Number(c.customer_charge) || 0;
        const isPending = o.status === 'awaiting_cancellation_payment';
        const pay = c.payment || (isPending ? 'Pending' : '—');
        const reason = adminCancelReason(o) || '—';
        return `<tr class="${isPending ? 'adm-row-cancel-pending' : 'adm-row-cancelled-fee'}" style="cursor:pointer" onclick="openOrderModal('${o.id}')">
          <td><span style="font-family:monospace;font-size:.8rem;color:var(--cyan)">${o.id}</span></td>
          <td style="font-weight:600">${o.customerName || o.customer || '—'}</td>
          <td>${o.service || '—'}</td>
          <td style="font-weight:700;color:#ffb347">₹${charge.toFixed(2)}${isPending ? ' <span style="font-size:.65rem;color:var(--amber)">(due)</span>' : ''}</td>
          <td style="color:var(--cyan)">₹${Number(c.neonserve_amount || 0).toFixed(2)}</td>
          <td style="color:var(--green)">₹${Number(c.sm_amount || 0).toFixed(2)}</td>
          <td><span class="adm-cancel-pay-pill">${pay}</span></td>
          <td><span class="adm-cancel-reason">${reason}</span></td>
          <td onclick="event.stopPropagation()"><button class="adm-action-btn" onclick="openOrderModal('${o.id}')">Details</button></td>
        </tr>`;
      }).join('');
    }
  }
}
/* ── ADMIN GATE ──────────────────────────────────────────── */
const ADMIN_CREDS = { username: 'admin', password: 'admin123' };
document.getElementById('admin-login-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const user = document.getElementById('gate-user').value.trim();
  const pass = document.getElementById('gate-pass').value;
  const errEl = document.getElementById('gate-err');
  if (user === ADMIN_CREDS.username && pass === ADMIN_CREDS.password) {
    errEl.style.display = 'none';
    const btn = document.getElementById('gate-submit');
    btn.textContent = 'Authenticating…';
    btn.disabled = true;
    setTimeout(() => {
      document.getElementById('admin-gate').style.display = 'none';
      document.getElementById('admin-app').classList.remove('hidden');
      initApp();
    }, 800);
  } else {
    errEl.style.display = 'block';
  }
});
/* ── INIT APP ────────────────────────────────────────────── */
async function initApp() {
  startClock();
  filteredOrders    = await getAllOrders();
  allOrdersCache    = filteredOrders;
  filteredCustomers = await getAllCustomers();
  filteredSM        = await getAllServicemen();
  renderOverview();
  renderCustomersTable(filteredCustomers);
  renderSMGrid(filteredSM);
  renderOrdersTable(filteredOrders);
  renderCancellationsPanel(allOrdersCache);
  renderActivity();
  setupNavigation();
  setupSearch();
  setupCreateSM();
  setupModals();
  setupLogout();
  renderAdvancedAnalytics();
  loadAndRenderCustomerReviews();
  // update live badges
  document.getElementById('badge-customers').textContent  = filteredCustomers.length;
  document.getElementById('badge-servicemen').textContent = filteredSM.length;
  document.getElementById('badge-orders').textContent     = filteredOrders.length;
  // Real-time listeners
  if (typeof NSStore !== 'undefined' && NSStore.supabase && !window.nsChannelSubscribed) {
    window.nsChannelSubscribed = true;
    const channel = NSStore.supabase.channel('admin-updates');
    
    channel.on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, payload => {
      showToast('New order update! Refreshing...', 'info');
      setTimeout(() => initApp(), 1000);
    });
    
    channel.on('postgres_changes', { event: '*', schema: 'public', table: 'customers' }, payload => {
      showToast('New customer registration! Refreshing...', 'info');
      setTimeout(() => initApp(), 1000);
    });
    
    channel.on('postgres_changes', { event: '*', schema: 'public', table: 'servicemen' }, payload => {
      showToast('Serviceman profile updated! Refreshing...', 'info');
      setTimeout(() => initApp(), 1000);
    });
    channel.subscribe();
  }
}
/* ── CLOCK ───────────────────────────────────────────────── */
function startClock() {
  const el = document.getElementById('adm-clock');
  function tick() {
    const now = new Date();
    el.textContent = now.toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit', second:'2-digit' });
  }
  tick(); setInterval(tick, 1000);
}
/* ── NAVIGATION ──────────────────────────────────────────── */
const PAGE_TITLES = {
  overview:      ['Overview', 'Welcome back, Admin'],
  customers:     ['Customer Accounts', 'Manage and view all customer profiles'],
  servicemen:    ['Serviceman Accounts', 'Manage verified field technicians and active shifts'],
  orders:        ['Order History', 'All bookings across the platform'],
  cancellations: ['Cancellations', 'Cancelled bookings, reasons & cancellation fees'],
  'create-sm':   ['Create Serviceman', 'Add a new serviceman account with credentials'],
  revenue:       ['Commission Revenue', 'NeonServe platform fee earnings from servicemen'],
  'fin-settings': ['Financial & Pricing Settings', 'Configure platform commission rates, warranty terms, and promotional discounts'],
  'assignment-tracking': ['Assignment Audit Trail', 'Track serviceman assignment logic and requests'],
  hostels:       ['Hostel Management', 'Create hostel accounts and manage service requests'],
  'b2b-history': ['B2B Service History', 'All PG and Hostel job requests and completions'],
  analytics:     ['Advanced Analytics & Reports', 'Detailed Pincode, Serviceman, and Customer Statistics (Exportable)'],
  ai:            ['AI Insights', 'Bookings trends, rejection analysis, chat risk and off-deal signals'],
  support:       ['Customer Reviews & Serviceman Performance', 'Track customer feedback scores & monitor underperforming servicemen'],
  reviews:       ['Customer Reviews & Serviceman Performance', 'Track customer feedback scores & monitor underperforming servicemen'],
  'manage-issues': ['Manage Services', 'Add and manage custom service issues'],
  'manage-materials': ['Manage Materials & Brands', 'Add and edit material items and brand choices per service issue'],
  'guarantee-qr':     ['Guarantee QR Codes', 'Generate, assign and track service warranty sticker QR codes'],
  marketing:         ['Marketing Intelligence', 'Platform performance, campaign analytics and lead attribution'],
};
function setupNavigation() {
  document.querySelectorAll('.adm-nav-item[data-panel]').forEach(btn => {
    btn.addEventListener('click', () => switchPanel(btn.dataset.panel));
  });
  // link btns e.g. "View All →" and "+ Create Serviceman"
  document.querySelectorAll('[data-panel]').forEach(el => {
    if (el.tagName !== 'BUTTON' || el.classList.contains('adm-nav-item')) return;
    el.addEventListener('click', () => switchPanel(el.dataset.panel));
  });
  // hamburger
  document.getElementById('adm-hamburger').addEventListener('click', () => {
    const sb = document.getElementById('adm-sidebar');
    sb.classList.toggle('collapsed');
    sb.classList.toggle('mobile-open');
  });
}
function switchPanel(name) {
  if (name === 'support') name = 'reviews';
  document.querySelectorAll('.adm-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.adm-nav-item').forEach(n => n.classList.remove('active'));
  const panel = document.getElementById('panel-' + name) || (name === 'reviews' ? document.getElementById('panel-support') : null);
  const nav   = document.getElementById('anav-' + name) || (name === 'reviews' ? document.getElementById('anav-support') : null);
  if (panel) panel.classList.add('active');
  if (nav)   nav.classList.add('active');
  const [title, sub] = PAGE_TITLES[name] || PAGE_TITLES['reviews'] || [name, ''];
  document.getElementById('adm-page-title').textContent = title;
  document.getElementById('adm-page-sub').textContent   = sub;
  // Close mobile sidebar
  document.getElementById('adm-sidebar').classList.remove('mobile-open');
  // Load B2B history when panel is opened
  if (name === 'b2b-history') loadB2BHistory();
  if (name === 'cancellations') renderCancellationsPanel(allOrdersCache);
  if (name === 'revenue') renderRevenue();
  if (name === 'fin-settings' && typeof window.loadSettings === 'function') window.loadSettings();
  if (name === 'analytics') renderAdvancedAnalytics();
  // Load Customer Reviews & Underperformance when panel is opened
  if (name === 'reviews' || name === 'support') loadAndRenderCustomerReviews();
  if (name === 'marketing') loadMarketingStats();
}
/* ── ADVANCED ANALYTICS & REPORTS (HOMEPAGE STYLED & DETAILED) ── */
let currentAnalyticsTab = 'pincode';
let analyticsFilterState = { search: '', time: 'all', category: 'all' };

const SERVICE_ICONS = {
  'Electrical': '⚡',
  'Plumbing': '🚰',
  'Refrigerator': '❄️',
  'Air Conditioner': '🌬️',
  'Washing Machine': '🧺',
  'Water Purifier': '💧',
  'Residential Relocation': '📦',
  'Relocation': '📦',
  'Water Pump': '⚙️',
  'Solar': '☀️',
  'Cleaning': '✨',
  'Painting': '🎨',
  'Carpentry': '🪚'
};

function getServiceIcon(svc) {
  if (!svc) return '🛠️';
  for (const [key, icon] of Object.entries(SERVICE_ICONS)) {
    if (svc.toLowerCase().includes(key.toLowerCase())) return icon;
  }
  return '🛠️';
}

function switchAnalyticsTab(tabId) {
  currentAnalyticsTab = tabId;
  document.querySelectorAll('#panel-analytics .ana-tab-btn').forEach(t => t.classList.remove('active'));
  document.querySelector(`#panel-analytics .ana-tab-btn[data-atab="${tabId}"]`)?.classList.add('active');
  
  const tabs = ['pincode', 'serviceman', 'customer', 'services', 'funnel'];
  tabs.forEach(t => {
    const el = document.getElementById('atab-' + t);
    if (el) el.style.display = (t === tabId) ? 'block' : 'none';
  });
}

function onAnalyticsFilterChange() {
  const searchInput = document.getElementById('filter-analytics-search');
  const timeSelect = document.getElementById('filter-analytics-time');
  const catSelect = document.getElementById('filter-analytics-category');

  analyticsFilterState.search = (searchInput?.value || '').trim().toLowerCase();
  analyticsFilterState.time = timeSelect?.value || 'all';
  analyticsFilterState.category = catSelect?.value || 'all';

  renderAdvancedAnalytics();
}

function resetAnalyticsFilters() {
  const searchInput = document.getElementById('filter-analytics-search');
  const timeSelect = document.getElementById('filter-analytics-time');
  const catSelect = document.getElementById('filter-analytics-category');

  if (searchInput) searchInput.value = '';
  if (timeSelect) timeSelect.value = 'all';
  if (catSelect) catSelect.value = 'all';

  analyticsFilterState = { search: '', time: 'all', category: 'all' };
  renderAdvancedAnalytics();
}

function downloadAnalyticsPDF() {
  const dateEl = document.getElementById('ana-print-date');
  if (dateEl) {
    dateEl.textContent = new Date().toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short'
    });
  }
  window.print();
}

function exportAnalyticsCSV() {
  const orders = getFilteredAnalyticsOrders();
  let csvContent = "data:text/csv;charset=utf-8,";
  let filename = `NeonServe_Analytics_${currentAnalyticsTab}_${new Date().toISOString().slice(0, 10)}.csv`;

  if (currentAnalyticsTab === 'pincode') {
    csvContent += "Rank,Pincode / Area,Total Bookings,Completed,In Progress,Top Categories,Gross GMV (INR),Platform Commission (INR)\r\n";
    const pincodeMap = {};
    orders.forEach(o => {
      const pin = (o.area || o.pincode || 'Unknown').toString().trim();
      if (!pincodeMap[pin]) pincodeMap[pin] = { bookings: 0, completed: 0, active: 0, gmv: 0, revenue: 0, services: {} };
      pincodeMap[pin].bookings++;
      const st = (o.status || '').toLowerCase();
      if (st === 'completed') {
        pincodeMap[pin].completed++;
        pincodeMap[pin].gmv += (parseFloat(o.amount) || 0);
        pincodeMap[pin].revenue += (parseFloat(o.commission) || 0);
      } else if (['in_progress', 'assigned', 'accepted'].includes(st)) {
        pincodeMap[pin].active++;
      }
      const svc = o.service || 'Unknown';
      pincodeMap[pin].services[svc] = (pincodeMap[pin].services[svc] || 0) + 1;
    });

    Object.entries(pincodeMap)
      .sort((a, b) => b[1].bookings - a[1].bookings)
      .forEach(([pin, d], idx) => {
        const topSvcs = Object.entries(d.services).sort((a, b) => b[1] - a[1]).slice(0, 3).map(s => `${s[0]} (${s[1]})`).join('; ');
        csvContent += `"${idx + 1}","${pin}","${d.bookings}","${d.completed}","${d.active}","${topSvcs}","${d.gmv.toFixed(2)}","${d.revenue.toFixed(2)}"\r\n`;
      });
  } else if (currentAnalyticsTab === 'serviceman') {
    csvContent += "Serviceman ID,Serviceman Name,Trade,Jobs Completed,Rejections,Average Rating,SM Earnings (INR),Commission Generated (INR)\r\n";
    const servicemen = filteredSM || [];
    const smMap = {};
    servicemen.forEach(sm => {
      smMap[sm.id] = { id: sm.id, name: sm.name, trade: sm.trade || sm.category || 'General', completed: 0, rejected: 0, rating: sm.rating || 0, gmv: 0, commission: 0 };
    });
    orders.forEach(o => {
      if ((o.status || '').toLowerCase() === 'completed' && o.smId && smMap[o.smId]) {
        smMap[o.smId].completed++;
        smMap[o.smId].gmv += (parseFloat(o.amount) || 0);
        smMap[o.smId].commission += (parseFloat(o.commission) || 0);
      }
      if (Array.isArray(o.rejectionLog)) {
        o.rejectionLog.forEach(r => {
          if (r.smId && smMap[r.smId]) smMap[r.smId].rejected++;
        });
      }
    });

    Object.values(smMap)
      .sort((a, b) => b.completed - a.completed)
      .forEach(sm => {
        const smEarnings = Math.max(0, sm.gmv - sm.commission);
        csvContent += `"${sm.id}","${sm.name}","${sm.trade}","${sm.completed}","${sm.rejected}","${sm.rating}","${smEarnings.toFixed(2)}","${sm.commission.toFixed(2)}"\r\n`;
      });
  } else if (currentAnalyticsTab === 'customer') {
    csvContent += "Customer ID,Customer Name,Area,Total Bookings,Services Used,Total Spend (INR)\r\n";
    const customers = filteredCustomers || [];
    const custMap = {};
    customers.forEach(c => {
      custMap[c.id] = { id: c.id, name: c.name, area: c.city || c.area || 'Unknown', bookings: 0, spent: 0, services: new Set() };
    });
    orders.forEach(o => {
      const cid = o.customerId || o.customerName || 'Guest';
      if (!custMap[cid]) custMap[cid] = { id: cid, name: o.customerName || 'Guest', area: o.area || o.pincode || 'Unknown', bookings: 0, spent: 0, services: new Set() };
      custMap[cid].bookings++;
      if (o.service) custMap[cid].services.add(o.service);
      if ((o.status || '').toLowerCase() === 'completed') {
        custMap[cid].spent += (parseFloat(o.amount) || 0);
      }
    });
    Object.values(custMap)
      .filter(c => c.bookings > 0)
      .sort((a, b) => b.spent - a.spent)
      .forEach(c => {
        const svcs = Array.from(c.services).join('; ');
        csvContent += `"${c.id}","${c.name}","${c.area}","${c.bookings}","${svcs}","${c.spent.toFixed(2)}"\r\n`;
      });
  } else if (currentAnalyticsTab === 'services') {
    csvContent += "Service Name,Total Bookings,Completed,Gross GMV (INR),Commission (INR),Average Order Value (INR)\r\n";
    const svcMap = {};
    orders.forEach(o => {
      const svc = o.service || 'Other';
      if (!svcMap[svc]) svcMap[svc] = { bookings: 0, completed: 0, gmv: 0, commission: 0 };
      svcMap[svc].bookings++;
      if ((o.status || '').toLowerCase() === 'completed') {
        svcMap[svc].completed++;
        svcMap[svc].gmv += (parseFloat(o.amount) || 0);
        svcMap[svc].commission += (parseFloat(o.commission) || 0);
      }
    });
    Object.entries(svcMap)
      .sort((a, b) => b[1].bookings - a[1].bookings)
      .forEach(([svc, d]) => {
        const aov = d.completed > 0 ? (d.gmv / d.completed) : (d.gmv / (d.bookings || 1));
        csvContent += `"${svc}","${d.bookings}","${d.completed}","${d.gmv.toFixed(2)}","${d.commission.toFixed(2)}","${aov.toFixed(2)}"\r\n`;
      });
  } else {
    csvContent += "Order ID,Service,Customer,Serviceman,Pincode,Amount (INR),Commission (INR),Status\r\n";
    orders.forEach(o => {
      csvContent += `"${o.id}","${o.service || ''}","${o.customerName || ''}","${o.smName || ''}","${o.area || o.pincode || ''}","${o.amount || 0}","${o.commission || 0}","${o.status || ''}"\r\n`;
    });
  }

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function getFilteredAnalyticsOrders() {
  let list = Array.isArray(allOrdersCache) && allOrdersCache.length > 0 ? allOrdersCache : (filteredOrders || []);

  // Time filter
  if (analyticsFilterState.time !== 'all') {
    const now = new Date();
    list = list.filter(o => {
      if (!o.date && !o.created_at) return true;
      const orderDate = new Date(o.date || o.created_at);
      if (isNaN(orderDate.getTime())) return true;

      if (analyticsFilterState.time === 'today') {
        return orderDate.toDateString() === now.toDateString();
      } else if (analyticsFilterState.time === '7days') {
        return (now.getTime() - orderDate.getTime()) <= 7 * 86400000;
      } else if (analyticsFilterState.time === '30days') {
        return (now.getTime() - orderDate.getTime()) <= 30 * 86400000;
      } else if (analyticsFilterState.time === 'month') {
        return orderDate.getMonth() === now.getMonth() && orderDate.getFullYear() === now.getFullYear();
      }
      return true;
    });
  }

  // Category filter
  if (analyticsFilterState.category !== 'all') {
    const cat = analyticsFilterState.category.toLowerCase();
    list = list.filter(o => {
      const svc = (o.service || o.serviceCategory || '').toLowerCase();
      return svc.includes(cat);
    });
  }

  // Search filter
  if (analyticsFilterState.search) {
    const q = analyticsFilterState.search;
    list = list.filter(o => {
      const pin = (o.area || o.pincode || '').toLowerCase();
      const sm = (o.smName || o.sm || '').toLowerCase();
      const cust = (o.customerName || '').toLowerCase();
      const svc = (o.service || '').toLowerCase();
      const id = (o.id || '').toLowerCase();
      return pin.includes(q) || sm.includes(q) || cust.includes(q) || svc.includes(q) || id.includes(q);
    });
  }

  return list;
}

function renderAdvancedAnalytics(forceFresh) {
  if (forceFresh && typeof getAllOrders === 'function') {
    getAllOrders().then(orders => {
      allOrdersCache = orders || [];
      renderAdvancedAnalytics();
    });
    return;
  }

  const orders = getFilteredAnalyticsOrders();
  const servicemen = filteredSM || [];
  const customers = filteredCustomers || [];
  
  // 1. General Metrics
  const completedOrders = orders.filter(o => (o.status || '').toLowerCase() === 'completed');
  const activeOrders = orders.filter(o => ['in_progress', 'assigned', 'accepted'].includes((o.status || '').toLowerCase()));
  const pendingOrders = orders.filter(o => ['pending', 'created', 'requested'].includes((o.status || '').toLowerCase()));
  const cancelledOrders = orders.filter(o => ['cancelled', 'rejected', 'failed'].includes((o.status || '').toLowerCase()));
  
  const gmv = completedOrders.reduce((acc, o) => acc + (parseFloat(o.amount) || 0), 0);
  let commissionRevenue = completedOrders.reduce((acc, o) => acc + (parseFloat(o.commission) || 0), 0);
  
  // If no commission set yet, calculate standard platform commission (15%) for display context
  let displayCommission = commissionRevenue > 0 ? commissionRevenue : (gmv * 0.15);

  let totalRejections = 0;
  orders.forEach(o => {
    if (Array.isArray(o.rejectionLog)) totalRejections += o.rejectionLog.length;
  });

  // Unique customer count & repeat rate
  const customerOrderCounts = {};
  orders.forEach(o => {
    const cKey = o.customerId || o.customerName || 'Guest';
    customerOrderCounts[cKey] = (customerOrderCounts[cKey] || 0) + 1;
  });
  const uniqueCustCount = Object.keys(customerOrderCounts).length;
  const repeatCustCount = Object.values(customerOrderCounts).filter(cnt => cnt > 1).length;
  const repeatRate = uniqueCustCount > 0 ? Math.round((repeatCustCount / uniqueCustCount) * 100) : 0;

  // Serviceman stats
  const activeSMCount = servicemen.filter(s => (s.status || '').toLowerCase() === 'active').length || servicemen.length;
  const avgSMRating = servicemen.length > 0 
    ? (servicemen.reduce((acc, s) => acc + (parseFloat(s.rating) || 4.8), 0) / servicemen.length).toFixed(1)
    : '4.8';

  // Populate Command Center KPI Grid
  setTxt('analytics-stat-orders', orders.length);
  setTxt('analytics-sub-orders', `${completedOrders.length} Completed • ${activeOrders.length} Active • ${cancelledOrders.length} Cancelled`);
  
  setTxt('analytics-stat-gmv', '₹' + gmv.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
  setTxt('analytics-sub-gmv', `Avg transaction: ₹${completedOrders.length > 0 ? Math.round(gmv / completedOrders.length) : 0}`);

  setTxt('analytics-stat-revenue', '₹' + displayCommission.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
  setTxt('analytics-sub-revenue', commissionRevenue > 0 ? 'Net commission collected' : 'Est. 15% Platform Take-Rate');

  setTxt('analytics-stat-transfers', totalRejections.toLocaleString());
  setTxt('analytics-sub-transfers', `${totalRejections > 0 ? 'Re-dispatches logged' : '0 dispatch bottlenecks'}`);

  setTxt('analytics-stat-sm-count', activeSMCount);
  setTxt('analytics-stat-avg-rating', `${avgSMRating} ⭐`);

  setTxt('analytics-stat-cust-count', uniqueCustCount);
  setTxt('analytics-stat-repeat-rate', `${repeatRate}%`);

  // Render individual tabs
  renderAnalyticsPincode(orders);
  renderAnalyticsServicemen(orders);
  renderAnalyticsCustomers(orders);
  renderAnalyticsServices(orders);
  renderAnalyticsFunnel(orders, completedOrders, activeOrders, pendingOrders, cancelledOrders);
}

// 2. PINCODE & GEOGRAPHIC DENSITY
function renderAnalyticsPincode(orders) {
  const pincodeMap = {};
  orders.forEach(o => {
    const pin = (o.area || o.pincode || 'Unknown').toString().trim();
    if (!pincodeMap[pin]) pincodeMap[pin] = { bookings: 0, completed: 0, active: 0, gmv: 0, revenue: 0, services: {} };
    pincodeMap[pin].bookings++;
    const st = (o.status || '').toLowerCase();
    if (st === 'completed') {
      pincodeMap[pin].completed++;
      pincodeMap[pin].gmv += (parseFloat(o.amount) || 0);
      pincodeMap[pin].revenue += (parseFloat(o.commission) || 0);
    } else if (['in_progress', 'assigned', 'accepted'].includes(st)) {
      pincodeMap[pin].active++;
    }
    const svc = o.service || 'Unknown';
    pincodeMap[pin].services[svc] = (pincodeMap[pin].services[svc] || 0) + 1;
  });

  const sorted = Object.entries(pincodeMap).sort((a, b) => b[1].bookings - a[1].bookings);
  setTxt('analytics-pincode-count', `Showing ${sorted.length} active service zones`);

  const maxBookings = sorted.length > 0 ? sorted[0][1].bookings : 1;

  const pinHtml = sorted.map(([pin, data], idx) => {
    const topSvcs = Object.entries(data.services)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(s => `<span class="ana-cat-pill">${getServiceIcon(s[0])} ${s[0]} <strong>(${s[1]})</strong></span>`)
      .join('');
    
    const rankClass = idx === 0 ? 'ana-rank-top1' : (idx === 1 ? 'ana-rank-top2' : (idx === 2 ? 'ana-rank-top3' : ''));
    const sharePct = Math.round((data.bookings / maxBookings) * 100);
    const commDisplay = data.revenue > 0 ? data.revenue : (data.gmv * 0.15);

    return `<tr>
      <td>
        <div style="display:flex;align-items:center;">
          <span class="ana-rank-badge ${rankClass}">#${idx + 1}</span>
          <div>
            <strong style="color:var(--ink);font-size:0.92rem;">${pin}</strong>
            <div style="font-size:0.72rem;color:var(--muted);">Service Hub</div>
          </div>
        </div>
      </td>
      <td>
        <div style="font-weight:700;color:var(--ink);font-size:0.95rem;">${data.bookings}</div>
        <div style="display:flex;align-items:center;gap:6px;margin-top:2px;">
          <div class="ana-bar-wrap"><div class="ana-bar-fill" style="width:${sharePct}%"></div></div>
          <span style="font-size:0.72rem;color:var(--muted);">${sharePct}% density</span>
        </div>
      </td>
      <td>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <span class="adm-status adm-status-completed" style="font-size:0.7rem;padding:2px 8px;">${data.completed} Done</span>
          ${data.active > 0 ? `<span class="adm-status adm-status-in_progress" style="font-size:0.7rem;padding:2px 8px;">${data.active} Live</span>` : ''}
        </div>
      </td>
      <td>${topSvcs || '<span style="color:var(--muted);font-size:0.8rem;">General Service</span>'}</td>
      <td style="font-weight:700;color:var(--ink);">₹${data.gmv.toLocaleString('en-IN', {minimumFractionDigits: 2})}</td>
      <td style="color:var(--green);font-weight:700;">₹${commDisplay.toLocaleString('en-IN', {minimumFractionDigits: 2})}</td>
      <td class="hide-on-print" style="text-align:right;">
        <button class="ana-btn-secondary" style="padding:5px 12px;font-size:0.75rem;" onclick="openAnalyticsDetailModal('pincode', '${pin}')">
          Inspect
        </button>
      </td>
    </tr>`;
  }).join('') || `<tr><td colspan="7" style="text-align:center;padding:24px;color:var(--muted);">No matching pincode data found.</td></tr>`;

  const tbody = document.getElementById('analytics-pincode-tbody');
  if (tbody) tbody.innerHTML = pinHtml;
}

// 3. SERVICEMAN PERFORMANCE MATRIX
function renderAnalyticsServicemen(orders) {
  const servicemen = filteredSM || [];
  const smMap = {};
  servicemen.forEach(sm => {
    smMap[sm.id] = {
      id: sm.id,
      name: sm.name || 'Serviceman',
      phone: sm.phone || sm.mobile || '—',
      trade: sm.trade || sm.category || sm.skill || 'General Repairs',
      completed: 0,
      rejected: 0,
      rating: parseFloat(sm.rating) || 4.8,
      gmv: 0,
      commission: 0
    };
  });
  
  orders.forEach(o => {
    if ((o.status || '').toLowerCase() === 'completed' && o.smId && smMap[o.smId]) {
      smMap[o.smId].completed++;
      const amt = (parseFloat(o.amount) || 0);
      const comm = (parseFloat(o.commission) || amt * 0.15);
      smMap[o.smId].gmv += amt;
      smMap[o.smId].commission += comm;
    }
    if (Array.isArray(o.rejectionLog)) {
      o.rejectionLog.forEach(r => {
        if (r.smId && smMap[r.smId]) smMap[r.smId].rejected++;
      });
    }
  });

  const sorted = Object.values(smMap).sort((a, b) => b.completed - a.completed);
  setTxt('analytics-serviceman-count', `Showing ${sorted.length} registered servicemen`);

  const smHtml = sorted.map((sm, idx) => {
    const initials = (sm.name || 'SM').split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();
    const ratingStar = '⭐'.repeat(Math.min(5, Math.max(1, Math.round(sm.rating)))) + ` (${sm.rating})`;
    const smEarnings = Math.max(0, sm.gmv - sm.commission);
    
    let tierTag = '<span class="adm-status adm-status-completed" style="font-size:0.7rem;">Elite Pro 🏆</span>';
    if (sm.rejected > 2) {
      tierTag = '<span class="adm-status adm-status-cancelled" style="font-size:0.7rem;">Review Alert ⚠️</span>';
    } else if (sm.completed < 5) {
      tierTag = '<span class="adm-status" style="font-size:0.7rem;background:var(--bg-peach);color:var(--brand-orange-dark);">Active ⚡</span>';
    }

    return `<tr style="cursor:pointer;" onclick="openAnalyticsDetailModal('serviceman', '${sm.id}')">
      <td>
        <div class="ana-user-cell">
          <div class="ana-user-av" style="background:${avatarGrad(sm.name)}">${initials}</div>
          <div>
            <div style="font-weight:700;color:var(--ink);">${sm.name}</div>
            <div style="font-size:0.72rem;color:var(--muted);font-family:monospace;">ID: ${sm.id.slice(0, 8)}</div>
          </div>
        </div>
      </td>
      <td>
        <span class="ana-cat-pill">${getServiceIcon(sm.trade)} ${sm.trade}</span>
        <div style="font-size:0.72rem;color:var(--muted);margin-top:2px;">${sm.phone}</div>
      </td>
      <td><strong style="color:var(--green);font-size:0.95rem;">${sm.completed}</strong></td>
      <td><span style="${sm.rejected > 2 ? 'color:var(--red);font-weight:700;' : 'color:var(--muted);'}">${sm.rejected}</span></td>
      <td><span style="font-size:0.82rem;font-weight:600;">${ratingStar}</span></td>
      <td style="font-weight:700;color:var(--ink);">₹${smEarnings.toLocaleString('en-IN', {minimumFractionDigits: 2})}</td>
      <td style="color:var(--green);font-weight:700;">₹${sm.commission.toLocaleString('en-IN', {minimumFractionDigits: 2})}</td>
      <td>${tierTag}</td>
      <td class="hide-on-print" style="text-align:right;">
        <button class="ana-btn-secondary" style="padding:5px 12px;font-size:0.75rem;" onclick="event.stopPropagation();openAnalyticsDetailModal('serviceman', '${sm.id}')">
          Ledger
        </button>
      </td>
    </tr>`;
  }).join('') || `<tr><td colspan="9" style="text-align:center;padding:24px;color:var(--muted);">No serviceman performance records found.</td></tr>`;

  const tbody = document.getElementById('analytics-serviceman-tbody');
  if (tbody) tbody.innerHTML = smHtml;
}

// 4. CUSTOMER LIFETIME VALUE & LEDGER
function renderAnalyticsCustomers(orders) {
  const customers = filteredCustomers || [];
  const custMap = {};
  
  customers.forEach(c => {
    custMap[c.id] = {
      id: c.id,
      name: c.name || 'Customer',
      phone: c.phone || c.mobile || '—',
      area: c.city || c.area || c.pincode || 'Metro Hub',
      bookings: 0,
      spent: 0,
      services: new Set(),
      lastDate: null
    };
  });

  orders.forEach(o => {
    const cid = o.customerId || o.customerName || 'Guest';
    if (!custMap[cid]) {
      custMap[cid] = {
        id: cid,
        name: o.customerName || 'Guest Client',
        phone: o.customerPhone || '—',
        area: o.area || o.pincode || 'Metro Hub',
        bookings: 0,
        spent: 0,
        services: new Set(),
        lastDate: null
      };
    }
    custMap[cid].bookings++;
    if (o.service) custMap[cid].services.add(o.service);
    if ((o.status || '').toLowerCase() === 'completed') {
      custMap[cid].spent += (parseFloat(o.amount) || 0);
    }
    if (o.date) {
      if (!custMap[cid].lastDate || new Date(o.date) > new Date(custMap[cid].lastDate)) {
        custMap[cid].lastDate = o.date;
      }
    }
  });

  const sorted = Object.values(custMap).filter(c => c.bookings > 0).sort((a, b) => b.spent - a.spent);
  setTxt('analytics-customer-count', `Showing ${sorted.length} active customer profiles`);

  const custHtml = sorted.map(c => {
    const initials = (c.name || 'CL').split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();
    const svcs = Array.from(c.services).slice(0, 3).map(s => `<span class="ana-cat-pill">${getServiceIcon(s)} ${s}</span>`).join('');
    
    let tierBadge = '<span class="adm-status" style="font-size:0.7rem;background:var(--bg-peach);color:var(--muted);">New 🌱</span>';
    if (c.bookings >= 3) {
      tierBadge = '<span class="adm-status adm-status-completed" style="font-size:0.7rem;">VIP 👑</span>';
    } else if (c.bookings >= 2) {
      tierBadge = '<span class="adm-status adm-status-in_progress" style="font-size:0.7rem;">Frequent 🔄</span>';
    }

    return `<tr style="cursor:pointer;" onclick="openAnalyticsDetailModal('customer', '${c.id || c.name}')">
      <td>
        <div class="ana-user-cell">
          <div class="ana-user-av" style="background:${avatarGrad(c.name)}">${initials}</div>
          <div>
            <div style="font-weight:700;color:var(--ink);">${c.name}</div>
            <div style="font-size:0.72rem;color:var(--muted);">${c.phone}</div>
          </div>
        </div>
      </td>
      <td>
        <strong style="color:var(--ink);">${c.area}</strong>
      </td>
      <td><strong style="color:var(--ink);font-size:0.95rem;">${c.bookings}</strong></td>
      <td>${svcs || '—'}</td>
      <td style="font-weight:700;color:var(--ink);font-size:0.95rem;">₹${c.spent.toLocaleString('en-IN', {minimumFractionDigits: 2})}</td>
      <td>${tierBadge}</td>
      <td class="hide-on-print" style="text-align:right;">
        <button class="ana-btn-secondary" style="padding:5px 12px;font-size:0.75rem;" onclick="event.stopPropagation();openAnalyticsDetailModal('customer', '${c.id || c.name}')">
          History
        </button>
      </td>
    </tr>`;
  }).join('') || `<tr><td colspan="7" style="text-align:center;padding:24px;color:var(--muted);">No customer records found.</td></tr>`;

  const tbody = document.getElementById('analytics-customer-tbody');
  if (tbody) tbody.innerHTML = custHtml;
}

// 5. SERVICE CATEGORIES BREAKDOWN
function renderAnalyticsServices(orders) {
  const svcMap = {};
  orders.forEach(o => {
    const svc = o.service || o.serviceCategory || 'Other Services';
    if (!svcMap[svc]) {
      svcMap[svc] = { name: svc, bookings: 0, completed: 0, gmv: 0, commission: 0 };
    }
    svcMap[svc].bookings++;
    const st = (o.status || '').toLowerCase();
    if (st === 'completed') {
      svcMap[svc].completed++;
      svcMap[svc].gmv += (parseFloat(o.amount) || 0);
      svcMap[svc].commission += (parseFloat(o.commission) || (parseFloat(o.amount) || 0) * 0.15);
    }
  });

  const sorted = Object.values(svcMap).sort((a, b) => b.bookings - a.bookings);
  setTxt('analytics-services-count', `Showing ${sorted.length} service verticals`);

  const totalBookings = orders.length || 1;

  const svcsHtml = sorted.map(d => {
    const sharePct = Math.round((d.bookings / totalBookings) * 100);
    const fulfillRate = d.bookings > 0 ? Math.round((d.completed / d.bookings) * 100) : 0;
    const aov = d.completed > 0 ? Math.round(d.gmv / d.completed) : (d.bookings > 0 ? Math.round(d.gmv / d.bookings) : 0);

    return `<tr>
      <td>
        <div style="display:flex;align-items:center;gap:8px;">
          <span style="font-size:1.3rem;">${getServiceIcon(d.name)}</span>
          <div>
            <strong style="color:var(--ink);">${d.name}</strong>
          </div>
        </div>
      </td>
      <td><strong style="color:var(--ink);font-size:0.95rem;">${d.bookings}</strong></td>
      <td>
        <div style="display:flex;align-items:center;gap:6px;">
          <div class="ana-bar-wrap"><div class="ana-bar-fill" style="width:${sharePct}%"></div></div>
          <span style="font-weight:700;color:var(--ink);font-size:0.8rem;">${sharePct}%</span>
        </div>
      </td>
      <td>
        <span class="adm-status ${fulfillRate >= 70 ? 'adm-status-completed' : 'adm-status-in_progress'}" style="font-size:0.72rem;">
          ${fulfillRate}% (${d.completed}/${d.bookings})
        </span>
      </td>
      <td style="font-weight:700;color:var(--ink);">₹${d.gmv.toLocaleString('en-IN', {minimumFractionDigits: 2})}</td>
      <td style="color:var(--green);font-weight:700;">₹${d.commission.toLocaleString('en-IN', {minimumFractionDigits: 2})}</td>
      <td style="font-weight:600;color:var(--muted);">₹${aov.toLocaleString('en-IN')}</td>
      <td class="hide-on-print" style="text-align:right;">
        <button class="ana-btn-secondary" style="padding:5px 12px;font-size:0.75rem;" onclick="openAnalyticsDetailModal('service', '${d.name}')">
          View Orders
        </button>
      </td>
    </tr>`;
  }).join('') || `<tr><td colspan="8" style="text-align:center;padding:24px;color:var(--muted);">No service category data found.</td></tr>`;

  const tbody = document.getElementById('analytics-services-tbody');
  if (tbody) tbody.innerHTML = svcsHtml;
}

// 6. OPERATIONAL FUNNEL & HEALTH
function renderAnalyticsFunnel(orders, completed, active, pending, cancelled) {
  const total = orders.length || 1;
  const cPct = Math.round((completed.length / total) * 100);
  const aPct = Math.round((active.length / total) * 100);
  const pPct = Math.round((pending.length / total) * 100);
  const xPct = Math.round((cancelled.length / total) * 100);

  const funnelCardsEl = document.getElementById('analytics-funnel-cards');
  if (funnelCardsEl) {
    funnelCardsEl.innerHTML = `
      <div class="ana-kpi-card ana-kpi-green">
        <div class="ana-kpi-header"><span class="ana-kpi-tag">Fulfilled</span><span style="font-size:1.1rem;">✅</span></div>
        <div class="ana-kpi-num">${completed.length}</div>
        <div class="ana-kpi-label">Completed Bookings</div>
        <div class="ana-kpi-sub">${cPct}% platform conversion</div>
      </div>
      <div class="ana-kpi-card ana-kpi-blue">
        <div class="ana-kpi-header"><span class="ana-kpi-tag">In Flight</span><span style="font-size:1.1rem;">⚡</span></div>
        <div class="ana-kpi-num">${active.length}</div>
        <div class="ana-kpi-label">Active / Dispatched</div>
        <div class="ana-kpi-sub">${aPct}% currently in progress</div>
      </div>
      <div class="ana-kpi-card ana-kpi-orange">
        <div class="ana-kpi-header"><span class="ana-kpi-tag">Queued</span><span style="font-size:1.1rem;">⏳</span></div>
        <div class="ana-kpi-num">${pending.length}</div>
        <div class="ana-kpi-label">Pending Matching</div>
        <div class="ana-kpi-sub">${pPct}% awaiting serviceman</div>
      </div>
      <div class="ana-kpi-card ana-kpi-red">
        <div class="ana-kpi-header"><span class="ana-kpi-tag">Dropped</span><span style="font-size:1.1rem;">🚫</span></div>
        <div class="ana-kpi-num">${cancelled.length}</div>
        <div class="ana-kpi-label">Cancelled / Failed</div>
        <div class="ana-kpi-sub">${xPct}% cancellation rate</div>
      </div>
    `;
  }

  // Payment breakdown
  let cashCount = 0, onlineCount = 0;
  orders.forEach(o => {
    const pay = (o.paymentMethod || o.payment_method || '').toLowerCase();
    if (pay.includes('cash') || pay.includes('cod')) cashCount++;
    else onlineCount++;
  });

  const funnelExtraEl = document.getElementById('analytics-funnel-extra');
  if (funnelExtraEl) {
    funnelExtraEl.innerHTML = `
      <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--r-lg);padding:20px;">
        <h4 style="font-family:var(--font-head);font-size:0.95rem;font-weight:700;color:var(--ink);margin-bottom:12px;">
          💳 Payment Method Mix
        </h4>
        <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:0.84rem;">
          <span>Online (UPI / Cards / Net Banking)</span>
          <strong style="color:var(--green);">${onlineCount} (${Math.round((onlineCount / total) * 100)}%)</strong>
        </div>
        <div class="ana-bar-wrap" style="width:100%;height:8px;margin-bottom:14px;"><div class="ana-bar-fill" style="width:${Math.round((onlineCount / total) * 100)}%;"></div></div>
        <div style="display:flex;justify-content:space-between;font-size:0.84rem;">
          <span>Cash on Service (COD)</span>
          <strong style="color:var(--brand-orange-dark);">${cashCount} (${Math.round((cashCount / total) * 100)}%)</strong>
        </div>
      </div>

      <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--r-lg);padding:20px;">
        <h4 style="font-family:var(--font-head);font-size:0.95rem;font-weight:700;color:var(--ink);margin-bottom:12px;">
          🛡️ Dispatch & Reliability Protocol
        </h4>
        <div style="font-size:0.84rem;color:var(--muted);line-height:1.6;">
          • Total dispatched bookings: <strong style="color:var(--ink);">${orders.length}</strong><br>
          • Serviceman acceptance velocity: <strong style="color:var(--green);">${total > 0 ? Math.round((completed.length / total) * 100) : 100}%</strong><br>
          • All transactions protected under NeonServe 30-Day Service Guarantee.
        </div>
      </div>
    `;
  }
}
/* ── OVERVIEW ────────────────────────────────────────────── */
async function renderOverview() {
  const orders    = await getAllOrders();
  const customers = await getAllCustomers();
  const sms       = await getAllServicemen();
  const revenue   = orders.filter(o => o.status === 'completed')
                          .reduce((acc, o) => acc + o.amount, 0);
  setTxt('st-customers', customers.length);
  setTxt('st-servicemen', sms.filter(s => s.status === 'active').length);
  setTxt('st-orders', orders.length);
  setTxt('st-revenue', '₹' + (revenue / 1000).toFixed(1) + 'K');
  // recent 5 active orders (exclude completed & cancelled)
  const activeOrders = orders
    .filter(o => o.status !== 'completed' && o.status !== 'cancelled')
    .slice(0, 5);
  const tbody = document.getElementById('ov-orders-body');
  if (!activeOrders.length) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:24px;color:var(--text-m);font-size:0.85rem;">🎉 No active orders right now.</td></tr>`;
    return;
  }
  tbody.innerHTML = activeOrders.map(o => `
    <tr class="adm-order-row ${adminCancellationPolicyBadge(o) ? 'adm-row-has-cancel-policy' : ''}" style="cursor:pointer;transition:background 0.15s;"
        onclick="openOrderModal('${o.id}')"
        onmouseenter="this.style.background='rgba(0,245,255,0.04)'"
        onmouseleave="this.style.background=''">
      <td style="font-family:monospace;font-size:0.82rem;color:var(--cyan)">${o.id}</td>
      <td><span style="font-weight:600;color:var(--text-p)">${o.customerName || o.customer || '—'}</span></td>
      <td style="vertical-align: middle;"><div style="display:flex;align-items:center;gap:8px;">${adminIconHTML(o.service || '', '24px')} <span>${o.service || '—'}</span></div></td>
      <td><span style="font-size:0.8rem;background:rgba(255,255,255,0.05);padding:2px 8px;border-radius:12px;border:1px solid rgba(255,255,255,0.1)">${o.type || 'Standard'}</span></td>
      <td>${o.smName || o.sm || '<span style="color:var(--amber)">⏳ Pending</span>'}</td>
      <td>${o.date || '—'}</td>
      <td style="font-weight:600;color:var(--text-p)">₹${o.amount || 0}</td>
      <td>
        <div style="display:flex;flex-direction:column;gap:4px;align-items:flex-start">
          <span class="adm-status adm-status-${o.status}">${cap(o.status)}</span>
          ${adminCancellationPolicyBadge(o)}
        </div>
      </td>
    </tr>
  `).join('');
}
/* ── ACTIVITY FEED ───────────────────────────────────────── */
function renderActivity() {
  const activities = [];
  const feed = document.getElementById('adm-activity');
  if (activities.length === 0) {
    feed.innerHTML = '<div style="padding: 20px; text-align: center; color: var(--text-m); font-size: 0.9rem;">No recent activity.</div>';
    return;
  }
  feed.innerHTML = activities.map((a, i) => `
    <div class="adm-activity-item">
      <div class="adm-activity-dot-col">
        <div class="adm-activity-dot ${a.color}"></div>
        ${i < activities.length - 1 ? '<div class="adm-activity-line"></div>' : ''}
      </div>
      <div class="adm-activity-body">
        <div class="adm-activity-msg">${a.msg}</div>
        <div class="adm-activity-time">${a.time}</div>
      </div>
    </div>
  `).join('');
}
/* ── CUSTOMERS TABLE ─────────────────────────────────────── */
function renderCustomersTable(list) {
  if (!list) list = getAllCustomers();
  const tbody = document.getElementById('customers-tbody');
  setTxt('cust-count', list.length);
  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:32px;color:var(--text-m)">No customers found.</td></tr>`;
    return;
  }
  tbody.innerHTML = list.map(c => `
    <tr>
      <td>
        <div class="adm-user-cell">
          <div class="adm-user-av" style="background:${avatarGrad(c.name)};color:#050810">${c.avatar}</div>
          <div>
            <div class="adm-user-name">${c.name}</div>
            <div class="adm-user-id">${c.id}</div>
          </div>
        </div>
      </td>
      <td>${c.email}</td>
      <td>${c.phone}</td>
      <td style="font-weight:600;color:var(--text-p)">${c.orders}</td>
      <td style="font-weight:600;color:var(--text-p)">₹${c.spent.toLocaleString()}</td>
      <td>${c.joined}</td>
      <td><span class="adm-status adm-status-${c.status}">${cap(c.status)}</span></td>
      <td>
        <button class="adm-action-btn" onclick="openCustomerModal('${c.id}')">View</button>
        <button class="adm-action-btn danger">Block</button>
      </td>
    </tr>
  `).join('');
}
window.openCustomerModal = async function(id) {
  const customers = await getAllCustomers();
  const c = customers.find(x => x.id === id);
  if (!c) return;
  const allOrders = await getAllOrders();
  const orders = allOrders.filter(o => o.customerName === c.name || o.customerId === c.id);
  document.getElementById('cust-modal-title').textContent = c.name + ' — Customer Profile';
  document.getElementById('cust-modal-body').innerHTML = `
    <div style="display:flex;align-items:center;gap:14px;margin-bottom:20px;">
      <div class="adm-user-av" style="width:52px;height:52px;font-size:1.2rem;background:${avatarGrad(c.name)};color:#050810;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700">${c.avatar}</div>
      <div>
        <div style="font-family:'Space Grotesk',sans-serif;font-size:1.1rem;font-weight:700">${c.name}</div>
        <div style="font-size:0.78rem;color:var(--text-m)">${c.id} · Joined ${c.joined}</div>
        <span class="adm-status adm-status-${c.status}" style="margin-top:4px;display:inline-flex">${cap(c.status)}</span>
      </div>
    </div>
    <div class="adm-detail-grid" style="margin-bottom:20px;">
      <div class="adm-detail-cell"><div class="adm-detail-label">Email</div><div class="adm-detail-val">${c.email}</div></div>
      <div class="adm-detail-cell"><div class="adm-detail-label">Phone</div><div class="adm-detail-val">${c.phone}</div></div>
      <div class="adm-detail-cell"><div class="adm-detail-label">City</div><div class="adm-detail-val">${c.city}</div></div>
      <div class="adm-detail-cell"><div class="adm-detail-label">Total Spent</div><div class="adm-detail-val" style="color:var(--green)">₹${c.spent.toLocaleString()}</div></div>
    </div>
    <div class="adm-modal-section">
      <div class="adm-modal-section-title">Order History (${orders.length})</div>
      ${orders.length === 0 ? '<p style="font-size:.85rem;color:var(--text-m)">No orders found.</p>' : orders.map(o => `
        <div style="display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--border)">
          <span style="display:inline-block;vertical-align:middle;">${adminIconHTML(o.service || "", "24px")}</span>
          <div style="flex:1">
            <div style="font-weight:600;font-size:.875rem">${o.service}</div>
            <div style="font-size:.73rem;color:var(--text-m)">${o.id} · ${o.date} · ${o.sm}</div>
          </div>
          <span class="adm-status adm-status-${o.status}">${cap(o.status)}</span>
          <span style="font-weight:700;font-size:.875rem">₹${o.amount}</span>
        </div>
      `).join('')}
    </div>
  `;
  document.getElementById('cust-modal').classList.remove('hidden');
};
/* ── SERVICEMEN GRID (NeonServe Homepage Aesthetic) ──────── */
function getSMSpecIcon(spec = '') {
  const s = spec.toLowerCase();
  if (s.includes('electric')) return '⚡';
  if (s.includes('plumb')) return '🔧';
  if (s.includes('clean')) return '🧹';
  if (s.includes('ac') || s.includes('cool')) return '❄️';
  if (s.includes('carpent')) return '🪚';
  if (s.includes('paint')) return '🎨';
  if (s.includes('relocat') || s.includes('transport')) return '🚚';
  if (s.includes('solar')) return '☀️';
  if (s.includes('purif') || s.includes('water purif') || s.includes('ro')) return '💧';
  if (s.includes('pump') || s.includes('motor')) return '⚙️';
  if (s.includes('refrig') || s.includes('fridge')) return '🧊';
  if (s.includes('wash')) return '🧺';
  if (s.includes('geyser') || s.includes('heat')) return '♨️';
  return '🛠️';
}

function updateSMStats(list) {
  const allSM = window.filteredSM || list || [];
  const elTotal = document.getElementById('sm-stat-total');
  const elActive = document.getElementById('sm-stat-active');
  const elRating = document.getElementById('sm-stat-rating');
  const elSlots = document.getElementById('sm-stat-slots');

  if (elTotal) elTotal.textContent = allSM.length;
  if (elActive) elActive.textContent = allSM.filter(s => (s.status || '').toLowerCase() === 'active').length;
  if (elRating) {
    const ratings = allSM.map(s => parseFloat(s.rating) || 5.0).filter(r => r > 0);
    const avg = ratings.length ? (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1) : '5.0';
    elRating.textContent = `⭐ ${avg} / 5.0`;
  }
  if (elSlots) {
    const totalSlots = allSM.reduce((acc, s) => acc + (s.slots || []).length, 0);
    elSlots.textContent = `${totalSlots} Slots`;
  }
}

function renderSMGrid(list) {
  const grid = document.getElementById('sm-cards-grid');
  if (!grid) return;

  updateSMStats(list);

  if (list.length === 0) {
    grid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:54px 20px;background:#FFFFFF;border-radius:20px;border:1.5px dashed #E2CEBE;">
        <div style="font-size:2.4rem;margin-bottom:10px;">🔍</div>
        <div style="font-family:'Space Grotesk',sans-serif;font-size:1.1rem;font-weight:700;color:#1F2937;">No Technicians Found</div>
        <div style="font-size:0.85rem;color:#6B7280;margin-top:4px;">Try searching with a different name, specialization, or phone number.</div>
      </div>`;
    return;
  }

  grid.innerHTML = list.map(sm => {
    const specIcon = getSMSpecIcon(sm.spec || sm.role || '');
    const active = (sm.status || '').toLowerCase() === 'active';
    const totalSlots = (sm.slots || []).length;
    const ratingVal = parseFloat(sm.rating) || 5.0;
    const ratingDisplay = ratingVal > 0 ? ratingVal.toFixed(1) : '5.0';
    const avatarLetter = (sm.avatar || (sm.name ? sm.name.charAt(0).toUpperCase() : 'S'));

    return `
    <div class="adm-sm-card" onclick="openSMModal('${sm.id}')">
      <div class="adm-sm-card-top">
        <div class="adm-sm-avatar-wrap">
          <div class="adm-sm-avatar">${avatarLetter}</div>
          <span class="adm-sm-spec-chip" title="${sm.spec || sm.role}">${specIcon}</span>
        </div>
        <div class="adm-sm-info">
          <div class="adm-sm-name" title="${sm.name}">${sm.name}</div>
          <div class="adm-sm-role">${sm.role || 'Field Pro'} · <span class="adm-sm-spec-text">${sm.spec || 'General'}</span></div>
        </div>
        <div class="adm-sm-status-wrap">
          <span class="adm-status ${active ? 'adm-status-active' : 'adm-status-inactive'} adm-sm-badge">
            <span class="adm-status-dot ${active ? 'dot-pulse' : ''}"></span>
            ${cap(sm.status || 'Active')}
          </span>
          ${sm.hostel_unlock_status === 'pending' ? '<span class="adm-hostel-tag pending">🏨 Hostel: Pending</span>' : ''}
          ${sm.hostel_unlocked ? '<span class="adm-hostel-tag approved">🏨 Hostel: Approved</span>' : ''}
        </div>
      </div>

      <div class="adm-sm-stats">
        <div class="adm-sm-stat stat-rating">
          <div class="adm-sm-stat-num">⭐ ${ratingDisplay}</div>
          <div class="adm-sm-stat-label">Rating</div>
        </div>
        <div class="adm-sm-stat stat-jobs">
          <div class="adm-sm-stat-num">${sm.jobs || 0}</div>
          <div class="adm-sm-stat-label">Jobs Done</div>
        </div>
        <div class="adm-sm-stat stat-slots">
          <div class="adm-sm-stat-num">${totalSlots}</div>
          <div class="adm-sm-stat-label">Time Slots</div>
        </div>
      </div>

      <div class="adm-sm-coverage-row">
        <span class="adm-sm-coverage-label">📍 Areas:</span>
        <div class="adm-sm-pincodes">
          ${(sm.pincs || []).slice(0, 3).map(p => `<span class="adm-sm-pin">${p}</span>`).join('')}
          ${(sm.pincs || []).length > 3 ? `<span class="adm-sm-pin pin-more">+${sm.pincs.length - 3}</span>` : ''}
          ${(!sm.pincs || sm.pincs.length === 0) ? '<span class="adm-sm-pin pin-more">Surat City</span>' : ''}
        </div>
      </div>

      <div class="adm-sm-footer">
        <div class="adm-sm-id-pill" title="Serviceman ID">🪪 ${sm.id}</div>
        <a href="tel:${sm.phone}" class="adm-sm-phone-link" onclick="event.stopPropagation();" title="Call ${sm.name}">📞 ${sm.phone}</a>
        <span class="adm-sm-view-arrow">Manage →</span>
      </div>
    </div>
  `}).join('');
}

window.filterSMStatus = async function(status, btn) {
  document.querySelectorAll('.sm-status-tab').forEach(t => t.classList.remove('active'));
  if (btn) btn.classList.add('active');
  const allSM = await getAllServicemen();
  const q = (document.getElementById('sm-search')?.value || '').toLowerCase().trim();
  const spec = document.getElementById('sm-filter')?.value || 'all';

  let filtered = allSM;
  if (status !== 'all') {
    filtered = filtered.filter(s => (s.status || '').toLowerCase() === status);
  }
  if (spec !== 'all') {
    filtered = filtered.filter(s => s.spec === spec);
  }
  if (q) {
    filtered = filtered.filter(s =>
      s.name.toLowerCase().includes(q) ||
      (s.spec && s.spec.toLowerCase().includes(q)) ||
      (s.id && s.id.toLowerCase().includes(q)) ||
      (s.phone && s.phone.includes(q))
    );
  }
  renderSMGrid(filtered);
};

window.refreshServicemenList = async function() {
  const btn = document.querySelector('.sm-btn-ghost svg');
  if (btn) btn.style.transform = 'rotate(360deg)';
  showToast('Refreshing field fleet...', 'info');
  const sms = await getAllServicemen(true);
  window.filteredSM = sms;
  renderSMGrid(sms);
  showToast('Servicemen fleet updated!', 'success');
  setTimeout(() => { if (btn) btn.style.transform = 'none'; }, 600);
};

window.openSMModal = async function(id) {
  const servicemen = await getAllServicemen();
  const sm = servicemen.find(x => x.id === id);
  if (!sm) return;
  const allOrders = await getAllOrders();
  const smOrders = allOrders.filter(o => o.smId === id);
  document.getElementById('sm-modal-title').textContent = sm.name + ' — Serviceman Profile';

  const ALL_SLOTS = ['08:00 AM','09:00 AM','10:00 AM','11:00 AM','12:00 PM','01:00 PM','02:00 PM','03:00 PM','04:00 PM','05:00 PM','06:00 PM','07:00 PM','08:00 PM'];
  const slotCheckboxes = ALL_SLOTS.map(slot => {
    const checked = (sm.slots || []).includes(slot) ? 'checked' : '';
    return `<label style="display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border-radius:99px;font-size:.72rem;cursor:pointer;background:${checked?'rgba(0,245,255,0.15)':'rgba(255,255,255,0.04)'};border:1px solid ${checked?'rgba(0,245,255,0.3)':'rgba(255,255,255,0.1)'};color:${checked?'var(--cyan)':'var(--text-m)'}">
      <input type="checkbox" value="${slot}" ${checked} style="display:none" onchange="this.closest('label').style.background=this.checked?'rgba(0,245,255,0.15)':'rgba(255,255,255,0.04)';this.closest('label').style.borderColor=this.checked?'rgba(0,245,255,0.3)':'rgba(255,255,255,0.1)';this.closest('label').style.color=this.checked?'var(--cyan)':'var(--text-m)'">
      ${slot}
    </label>`;
  }).join('');

  document.getElementById('sm-modal-body').innerHTML = `
    <div style="display:flex;align-items:center;gap:14px;margin-bottom:20px;">
      <div class="adm-sm-avatar" style="width:52px;height:52px;font-size:1.1rem">${sm.avatar}</div>
      <div style="flex:1">
        <div style="font-family:'Space Grotesk',sans-serif;font-size:1.1rem;font-weight:700">${sm.name}</div>
        <div style="font-size:0.78rem;color:var(--text-m)">${sm.id} · Joined ${sm.joined}</div>
        <span class="adm-status adm-status-${sm.status}" style="margin-top:4px;display:inline-flex">${cap(sm.status)}</span>
      </div>
      <button onclick="toggleSMEdit('${sm.id}')" id="sm-edit-toggle-btn" style="padding:6px 14px;border-radius:8px;border:1px solid rgba(0,245,255,0.3);background:rgba(0,245,255,0.08);color:var(--cyan);cursor:pointer;font-size:.8rem;font-weight:600;font-family:inherit;">✏️ Edit</button>
    </div>

    <!-- VIEW MODE -->
    <div id="sm-view-mode">
      <div class="adm-detail-grid" style="margin-bottom:16px;">
        <div class="adm-detail-cell"><div class="adm-detail-label">Role</div><div class="adm-detail-val">${sm.role}</div></div>
        <div class="adm-detail-cell"><div class="adm-detail-label">Specialization</div><div class="adm-detail-val">${sm.spec}</div></div>
        <div class="adm-detail-cell"><div class="adm-detail-label">Phone</div><div class="adm-detail-val">${sm.phone}</div></div>
        <div class="adm-detail-cell"><div class="adm-detail-label">Email</div><div class="adm-detail-val">${sm.email}</div></div>
        <div class="adm-detail-cell"><div class="adm-detail-label">Rating</div><div class="adm-detail-val" style="color:var(--amber)">⭐ ${sm.rating}</div></div>
        <div class="adm-detail-cell"><div class="adm-detail-label">Jobs Completed</div><div class="adm-detail-val" style="color:var(--cyan)">${sm.jobs}</div></div>
      </div>
      <div class="adm-modal-section">
        <div class="adm-modal-section-title">Login Credentials</div>
        <div style="display:flex;flex-direction:column;gap:8px;padding:12px;background:rgba(0,255,136,0.05);border:1px solid rgba(0,255,136,0.12);border-radius:10px;margin-bottom:16px;">
          <div style="display:flex;justify-content:space-between;font-size:.85rem">
            <span style="color:var(--text-s)">Service ID</span><strong style="font-family:monospace;color:var(--green)">${sm.id}</strong>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:.85rem">
            <span style="color:var(--text-s)">Password</span><strong style="font-family:monospace;color:var(--green)">${sm.password}</strong>
          </div>
        </div>
      </div>
      <div class="adm-modal-section">
        <div class="adm-modal-section-title">Service Pincodes</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:16px;">${(sm.pincs||[]).map(p => `<span class="adm-sm-pin">${p}</span>`).join('')}</div>
        <div class="adm-modal-section-title">Available Slots</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">${(sm.slots||[]).map(s => `<span style="padding:3px 10px;border-radius:99px;font-size:.72rem;background:rgba(0,245,255,0.08);border:1px solid rgba(0,245,255,0.15);color:var(--cyan)">${s}</span>`).join('')}</div>
      </div>
    </div>

    <!-- EDIT MODE (hidden by default) -->
    <div id="sm-edit-mode" style="display:none;">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px;">
        <div>
          <label style="font-size:.72rem;color:var(--text-m);font-weight:600;text-transform:uppercase;letter-spacing:.05em;">First Name</label>
          <input id="edit-fname" class="adm-input" style="margin-top:4px;padding:8px 10px;font-size:.85rem;" value="${sm.name.split(' ')[0]||''}" placeholder="First Name"/>
        </div>
        <div>
          <label style="font-size:.72rem;color:var(--text-m);font-weight:600;text-transform:uppercase;letter-spacing:.05em;">Last Name</label>
          <input id="edit-lname" class="adm-input" style="margin-top:4px;padding:8px 10px;font-size:.85rem;" value="${sm.name.split(' ').slice(1).join(' ')||''}" placeholder="Last Name"/>
        </div>
        <div>
          <label style="font-size:.72rem;color:var(--text-m);font-weight:600;text-transform:uppercase;letter-spacing:.05em;">Role / Job Title</label>
          <input id="edit-role" class="adm-input" style="margin-top:4px;padding:8px 10px;font-size:.85rem;" value="${sm.role||''}" placeholder="e.g. Electrician"/>
        </div>
        <div>
          <label style="font-size:.72rem;color:var(--text-m);font-weight:600;text-transform:uppercase;letter-spacing:.05em;">Phone Number</label>
          <input id="edit-phone" class="adm-input" style="margin-top:4px;padding:8px 10px;font-size:.85rem;" value="${sm.phone||''}" maxlength="10" inputmode="numeric" oninput="this.value=this.value.replace(/[^0-9]/g,'')" placeholder="10-digit number"/>
        </div>
        <div>
          <label style="font-size:.72rem;color:var(--text-m);font-weight:600;text-transform:uppercase;letter-spacing:.05em;">New Password</label>
          <input id="edit-password" class="adm-input" style="margin-top:4px;padding:8px 10px;font-size:.85rem;" value="${sm.password||''}" placeholder="Leave as-is or change"/>
        </div>
        <div>
          <label style="font-size:.72rem;color:var(--text-m);font-weight:600;text-transform:uppercase;letter-spacing:.05em;">Service Pincodes</label>
          <input id="edit-pincs" class="adm-input" style="margin-top:4px;padding:8px 10px;font-size:.85rem;" value="${(sm.pincs||[]).join(', ')}" placeholder="400058, 400051"/>
        </div>
      </div>
      <div style="margin-bottom:12px;">
        <label style="font-size:.72rem;color:var(--text-m);font-weight:600;text-transform:uppercase;letter-spacing:.05em;display:block;margin-bottom:8px;">Available Time Slots</label>
        <div id="edit-slots" style="display:flex;gap:6px;flex-wrap:wrap;">${slotCheckboxes}</div>
      </div>
      <div style="display:flex;gap:10px;margin-top:16px;">
        <button onclick="saveSMEdit('${sm.id}')" style="flex:1;padding:10px;border-radius:10px;border:none;background:linear-gradient(135deg,#00f5ff,#00ff88);color:#0a0a0f;font-weight:700;font-size:.88rem;cursor:pointer;font-family:inherit;">💾 Save Changes</button>
        <button onclick="toggleSMEdit('${sm.id}')" style="padding:10px 18px;border-radius:10px;border:1px solid rgba(255,255,255,0.12);background:transparent;color:var(--text-m);font-size:.85rem;cursor:pointer;font-family:inherit;">Cancel</button>
      </div>
    </div>

    ${smOrders.length > 0 ? `
    <div class="adm-modal-section" id="sm-orders-section">
      <div class="adm-modal-section-title">Recent Orders (${smOrders.length})</div>
      ${smOrders.slice(0,3).map(o => `
        <div style="display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--border)">
          <span style="display:inline-block;vertical-align:middle;">${adminIconHTML(o.service || "", "24px")}</span>
          <div style="flex:1"><div style="font-weight:600;font-size:.85rem">${o.service}</div><div style="font-size:.72rem;color:var(--text-m)">${o.id} · ${o.customer} · ${o.date}</div></div>
          <span class="adm-status adm-status-${o.status}">${cap(o.status)}</span>
        </div>
      `).join('')}
    </div>` : ''}
    <div style="margin-top:20px;">
      <button class="adm-btn-primary" style="width:100%;background:rgba(255,50,50,0.1);color:#ff5555;border-color:rgba(255,50,50,0.2)" onclick="removeServiceman('${sm.id}')">🗑 Remove Serviceman Profile</button>
    </div>
  `;
  document.getElementById('sm-modal').classList.remove('hidden');
};

window.toggleSMEdit = function(id) {
  const view = document.getElementById('sm-view-mode');
  const edit = document.getElementById('sm-edit-mode');
  const btn  = document.getElementById('sm-edit-toggle-btn');
  const orders = document.getElementById('sm-orders-section');
  const isEditing = edit.style.display !== 'none';
  view.style.display  = isEditing ? '' : 'none';
  edit.style.display  = isEditing ? 'none' : 'block';
  if (orders) orders.style.display = isEditing ? '' : 'none';
  btn.textContent = isEditing ? '✏️ Edit' : '✕ Cancel';
  btn.style.background = isEditing ? 'rgba(0,245,255,0.08)' : 'rgba(255,80,80,0.08)';
  btn.style.borderColor = isEditing ? 'rgba(0,245,255,0.3)' : 'rgba(255,80,80,0.3)';
  btn.style.color = isEditing ? 'var(--cyan)' : '#ff6b6b';
};

window.saveSMEdit = async function(id) {
  const fname    = document.getElementById('edit-fname').value.trim();
  const lname    = document.getElementById('edit-lname').value.trim();
  const role     = document.getElementById('edit-role').value.trim();
  const phone    = document.getElementById('edit-phone').value.replace(/\D/g,'');
  const password = document.getElementById('edit-password').value.trim();
  const pincsRaw = document.getElementById('edit-pincs').value;
  const slots    = [...document.querySelectorAll('#edit-slots input:checked')].map(cb => cb.value);
  const pincs    = pincsRaw.split(',').map(p => p.trim()).filter(Boolean);

  if (!fname) { showToast('⚠ First Name is required.', 'error'); return; }
  if (phone.length !== 10) { showToast('⚠ Phone must be exactly 10 digits.', 'error'); return; }
  if (!pincs.length) { showToast('⚠ At least one pincode is required.', 'error'); return; }

  const btn = document.querySelector('#sm-edit-mode button');
  btn.textContent = 'Saving…'; btn.disabled = true;

  try {
    const updates = {
      name:     `${fname} ${lname}`.trim(),
      avatar:   fname[0].toUpperCase(),
      role,
      phone,
      pincs,
      slots,
    };
    if (password) updates.password = password;

    await NSStore.updateServiceman(id, updates);
    showToast('✅ Serviceman profile updated!', 'success');
    await openSMModal(id); // Refresh modal with new data
    filteredSM = await getAllServicemen();
    renderSMGrid(filteredSM);
  } catch(e) {
    showToast('❌ Save failed: ' + e.message, 'error');
    btn.textContent = '💾 Save Changes'; btn.disabled = false;
  }
};

window.removeServiceman = async function(id) {
  if(!confirm('Are you certain you want to remove and block this serviceman account?')) return;
  await NSStore.removeServiceman(id);
  document.getElementById('sm-modal').classList.add('hidden');
  filteredSM = await getAllServicemen();
  renderSMGrid(filteredSM);
  document.getElementById('badge-servicemen').textContent = filteredSM.length;
  showToast('Serviceman successfully removed!', 'success');
};

/* ── ORDERS TABLE ─────────────────────────────────────────── */
function renderOrdersTable(list) {
  if (!list) list = getAllOrders();
  const tbody = document.getElementById('orders-tbody');
  setTxt('order-count', list.length);
  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="10" style="text-align:center;padding:32px;color:var(--text-m)">No orders found.</td></tr>`;
    return;
  }
  tbody.innerHTML = list.map(o => `
    <tr class="adm-order-row ${adminCancelledRowClass(o)}" style="cursor:pointer" onclick="openOrderModal('${o.id}')">
      <td><span style="font-family:monospace;font-size:.8rem;color:var(--cyan)">${o.id}</span></td>
      <td><span style="font-weight:600;color:var(--text-p)">${o.customerName || o.customer || '—'}</span></td>
      <td>
        <div style="display:flex;align-items:center;gap:8px">
          <span style="display:inline-block;vertical-align:middle;">${adminIconHTML(o.service || "", "24px")}</span>
          <div>
            <div style="font-weight:500;font-size:.85rem">${o.service}</div>
            ${o.issue ? `<div style="font-size:.7rem;color:var(--text-m)">${o.issue}</div>` : ''}
          </div>
        </div>
      </td>
      <td><span style="font-size:0.78rem;background:rgba(255,255,255,0.05);padding:2px 8px;border-radius:12px;border:1px solid rgba(255,255,255,0.1)">${o.type || 'Standard'}</span></td>
      <td>${(!o.smName || o.smName === 'Pending') ? `<span style="color:var(--amber)">⏳ Pending</span>` : `<span style="color:var(--cyan)">${o.smName}</span>`}</td>
      <td><span style="font-size:.82rem">${o.date}${o.time !== '—' ? ' · '+o.time : ''}</span></td>
      <td><span style="font-size:.8rem;color:var(--text-m)">${o.pincode}</span></td>
      <td style="font-weight:600;color:var(--text-p)">₹${o.amount || 0}</td>
      <td>
        <div style="display:flex;flex-direction:column;gap:4px;align-items:flex-start">
          <span class="adm-status adm-status-${o.status}">${cap(o.status)}</span>
          ${adminCancellationPolicyBadge(o)}
          ${o.status === 'assigned' && o.assignedAt && !o.type?.includes('Instant') ? `<span class="admin-timer" data-assigned-at="${o.assignedAt}" style="font-size:.7rem;color:var(--amber);font-weight:600">⏳ 10:00</span>` : ''}
          ${o.status === 'assigned' && o.type?.includes('Instant') ? `<span style="font-size:.7rem;color:var(--cyan);font-weight:600">⚡ Instant</span>` : ''}
          ${o.status === 'cancelled' && adminCancelReason(o) ? `<span style="font-size:.65rem;color:#ff6b6b;max-width:140px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${adminCancelReason(o).replace(/"/g, '&quot;')}">🚫 ${adminCancelReason(o)}</span>` : ''}
          ${o.status === 'cancelled' && adminCancellationCharge(o) > 0 ? `<span class="adm-cancel-fee-pill">💰 ₹${adminCancellationCharge(o).toFixed(0)} fee</span>` : ''}
        </div>
      </td>
      <td onclick="event.stopPropagation()">
        <button class="adm-action-btn" onclick="openOrderModal('${o.id}')">Details</button>
      </td>
    </tr>
  `).join('');
  // update stats
  setTxt('os-total',     list.length);
  setTxt('os-completed', list.filter(o=>o.status==='completed').length);
  setTxt('os-upcoming',  list.filter(o=>o.status==='upcoming').length);
  setTxt('os-pending',   list.filter(o=>o.status==='pending').length);
  setTxt('os-revenue',   '₹' + list.filter(o=>o.payment==='Paid').reduce((a,o)=>a+o.amount,0).toLocaleString());
}
window.openOrderModal = async function(id) {
  const orders = await getAllOrders();
  const o = orders.find(x => x.id === id);
  if (!o) return;
  const servicemen = await getAllServicemen();
  const sm = servicemen.find(s => s.id === o.smId);
  const customers = await getAllCustomers();
  const cust = customers.find(c => c.id === o.customerId || c.name === (o.customerName || o.customer));
  const isCancelled = o.status === 'cancelled';
  const statusColors = {
    pending:            { color:'var(--amber)',  bg:'rgba(255,179,71,.12)'  },
    assigned:           { color:'var(--cyan)',   bg:'rgba(0,245,255,.12)'   },
    accepted_by_sm:     { color:'var(--green)',  bg:'rgba(0,255,136,.12)'   },
    estimated:          { color:'var(--cyan)',   bg:'rgba(0,245,255,.12)'   },
    bargaining:         { color:'var(--amber)',  bg:'rgba(255,179,71,.12)'  },
    counter_bargaining: { color:'var(--purple)', bg:'rgba(123,97,255,.12)'  },
    ongoing:            { color:'var(--purple)', bg:'rgba(123,97,255,.12)'  },
    completed:          { color:'var(--green)',  bg:'rgba(0,255,136,.12)'   },
    cancelled:          { color:'#ff6b6b',       bg:'rgba(255,77,77,.12)'   },
  };
  const sc = statusColors[o.status] || { color:'var(--text-m)', bg:'rgba(255,255,255,.05)' };
  document.getElementById('order-modal-title').textContent = 'Booking Details — ' + o.id;
  document.getElementById('order-modal-body').innerHTML = `
    <!-- Service Header -->
    <div style="display:flex;align-items:center;gap:16px;padding:18px;background:rgba(255,255,255,.03);border:1px solid var(--border);border-radius:14px;margin-bottom:20px;">
      <div style="width:58px;height:58px;border-radius:14px;background:transparent;border:none;display:flex;align-items:center;justify-content:center;flex-shrink:0">${adminIconHTML(o.service || "", "52px")}</div>
      <div style="flex:1">
        <div style="font-family:'Space Grotesk',sans-serif;font-size:1.1rem;font-weight:700;margin-bottom:4px">${o.service}${o.issue ? ' — ' + o.issue : ''}</div>
        <div style="font-size:.75rem;color:var(--text-m);font-family:monospace;letter-spacing:.04em;margin-bottom:6px">${o.id}</div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <span style="padding:3px 11px;border-radius:99px;font-size:.7rem;font-weight:700;background:${sc.bg};color:${sc.color};border:1px solid ${sc.color}44">${cap(o.status)}</span>
          ${o.status === 'assigned' && o.assignedAt && !o.type?.includes('Instant') ? `<span class="admin-timer" data-assigned-at="${o.assignedAt}" style="padding:3px 11px;border-radius:99px;font-size:.7rem;font-weight:700;background:rgba(255,179,71,.1);border:1px solid rgba(255,179,71,.3);color:var(--amber)">⏳ 10:00</span>` : ''}
          ${o.status === 'assigned' && o.type?.includes('Instant') ? `<span style="padding:3px 11px;border-radius:99px;font-size:.7rem;font-weight:700;background:rgba(0,245,255,.1);border:1px solid rgba(0,245,255,.3);color:var(--cyan)">⚡ Broadcasting</span>` : ''}
          <span style="padding:3px 11px;border-radius:99px;font-size:.7rem;font-weight:600;background:rgba(255,255,255,.05);border:1px solid var(--border);color:var(--text-m)">${o.type || '📋 Standard'}</span>
        </div>
      </div>
    </div>
    <!-- Cancellation Banner (only if cancelled) -->
    ${isCancelled ? `
    <div style="padding:14px 16px;border-radius:12px;background:rgba(255,77,77,.08);border:1.5px dashed rgba(255,77,77,.35);margin-bottom:20px;display:flex;gap:12px;align-items:flex-start">
      <div style="font-size:1.4rem;flex-shrink:0">🚫</div>
      <div style="flex:1">
        <div style="font-weight:700;color:#ff6b6b;font-size:.88rem;margin-bottom:4px">Booking Cancelled</div>
        <div style="font-size:.82rem;color:var(--text-s);margin-bottom:6px">
          <strong>Reason:</strong> ${adminCancelReason(o) || 'No reason provided by customer'}
        </div>
        ${adminCancellationCharge(o) > 0 ? `
        <div style="font-size:.8rem;color:var(--text-s);display:grid;gap:4px;margin-top:8px;padding-top:8px;border-top:1px dashed rgba(255,77,77,.25)">
          <div><strong>Customer paid:</strong> ₹${adminCancellationCharge(o).toFixed(2)}</div>
          <div><strong>NeonServe (25% service):</strong> ₹${Number(o.cancellation?.neonserve_amount || 0).toFixed(2)}</div>
          <div><strong>Pro (travel + 25% service):</strong> ₹${Number(o.cancellation?.sm_amount || 0).toFixed(2)}</div>
          <div><strong>Payment:</strong> ${o.cancellation?.payment || '—'}</div>
        </div>` : '<div style="font-size:.78rem;color:var(--green);margin-top:4px">✅ Free cancellation (before estimate / no fee)</div>'}
      </div>
    </div>` : adminCancellationPolicyBadge(o) ? `
    <div class="adm-cancel-notice-banner">${adminCancellationPolicyBadge(o)}</div>` : ''}
    <!-- Info Grid -->
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:1px;background:var(--border);border:1px solid var(--border);border-radius:12px;overflow:hidden;margin-bottom:20px">
      <div style="padding:13px 16px;background:var(--bg-s)">
        <div style="font-size:.68rem;text-transform:uppercase;letter-spacing:.06em;color:var(--text-m);margin-bottom:4px">👤 Customer</div>
        <div style="font-weight:600;font-size:.9rem">${o.customerName || o.customer || '—'}</div>
        ${cust ? `<div style="font-size:.72rem;color:var(--text-m);margin-top:2px">${cust.email} · ${cust.phone || '—'}</div>` : ''}
      </div>
      <div style="padding:13px 16px;background:var(--bg-s)">
        <div style="font-size:.68rem;text-transform:uppercase;letter-spacing:.06em;color:var(--text-m);margin-bottom:4px">👷 Assigned To</div>
        <div style="font-weight:600;font-size:.9rem;color:${o.smName && o.smName !== 'Pending' ? 'var(--cyan)' : 'var(--amber)'}">${o.smName || 'Pending Assignment'}</div>
        ${sm ? `<div style="font-size:.72rem;color:var(--text-m);margin-top:2px">${sm.id} · ${sm.phone}</div>` : ''}
      </div>
      <div style="padding:13px 16px;background:var(--bg-s)">
        <div style="font-size:.68rem;text-transform:uppercase;letter-spacing:.06em;color:var(--text-m);margin-bottom:4px">📅 Date & Time</div>
        <div style="font-weight:600;font-size:.9rem">${o.date}${o.time && o.time !== '—' ? ' · ' + o.time : ''}</div>
      </div>
      <div style="padding:13px 16px;background:var(--bg-s)">
        <div style="font-size:.68rem;text-transform:uppercase;letter-spacing:.06em;color:var(--text-m);margin-bottom:4px">📍 Location</div>
        <div style="font-weight:600;font-size:.9rem">${o.pincode || '—'}${o.area ? ' · ' + o.area : ''}</div>
        ${o.address ? `<div style="font-size:.72rem;color:var(--text-m);margin-top:2px">${o.address}</div>` : ''}
      </div>
      <div style="padding:13px 16px;background:var(--bg-s)">
        <div style="font-size:.68rem;text-transform:uppercase;letter-spacing:.06em;color:var(--text-m);margin-bottom:4px">💰 Amount</div>
        <div style="font-weight:700;font-size:1.1rem;color:var(--text-p)">₹${o.amount}</div>
      </div>
      <div style="padding:13px 16px;background:var(--bg-s)">
        <div style="font-size:.68rem;text-transform:uppercase;letter-spacing:.06em;color:var(--text-m);margin-bottom:4px">💳 Payment</div>
        <div style="font-weight:600;font-size:.9rem;color:${o.payment === 'Paid' ? 'var(--green)' : 'var(--amber)'}">${o.payment === 'Paid' ? '✅ Paid' : '⏳ ' + (o.payment || 'Pending')}</div>
      </div>
    </div>
    <!-- Assigned Serviceman card (if present) -->
    ${sm ? `
    <div style="margin-bottom:20px">
      <div style="font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--text-m);margin-bottom:10px">Assigned Serviceman</div>
      <div style="display:flex;align-items:center;gap:12px;padding:14px;background:rgba(0,255,136,.04);border:1px solid rgba(0,255,136,.15);border-radius:12px;">
        <div class="adm-sm-avatar" style="width:44px;height:44px;font-size:.95rem;flex-shrink:0">${sm.avatar}</div>
        <div style="flex:1">
          <div style="font-weight:700;font-size:.92rem">${sm.name}</div>
          <div style="font-size:.76rem;color:var(--text-m);margin-top:2px">${sm.role} · ${sm.spec} · ⭐ ${sm.rating} · ${sm.jobs} jobs done</div>
          <div style="font-size:.72rem;color:var(--text-m);margin-top:2px">📞 ${sm.phone} &nbsp;|&nbsp; 🪪 ${sm.id}</div>
        </div>
        <span style="padding:3px 10px;border-radius:99px;font-size:.68rem;font-weight:700;background:rgba(0,255,136,.1);border:1px solid rgba(0,255,136,.25);color:var(--green)">Verified</span>
      </div>
    </div>` : ''}
    <!-- Admin Status Control -->
    <div style="padding:14px 16px;border-radius:12px;background:rgba(0,245,255,.04);border:1px solid rgba(0,245,255,.1);display:flex;align-items:center;gap:12px;">
      <div style="flex:1">
        <div style="font-size:.78rem;font-weight:600;color:var(--text-s);margin-bottom:4px">Update Order Status</div>
        <select id="adm-status-change" style="background:var(--bg-c);border:1px solid var(--border);color:var(--text-p);padding:6px 10px;border-radius:8px;font-size:.82rem;outline:none;width:100%">
          <option value="">— Select new status —</option>
          <option value="pending" ${o.status==='pending'?'selected':''}>Pending</option>
          <option value="assigned" ${o.status==='assigned'?'selected':''}>Assigned</option>
          <option value="accepted_by_sm" ${o.status==='accepted_by_sm'?'selected':''}>Accepted by SM</option>
          <option value="ongoing" ${o.status==='ongoing'?'selected':''}>Ongoing</option>
          <option value="completed" ${o.status==='completed'?'selected':''}>Completed</option>
          <option value="cancelled" ${o.status==='cancelled'?'selected':''}>Cancelled</option>
        </select>
      </div>
      <button class="adm-btn-primary" style="flex-shrink:0" onclick="adminUpdateOrderStatus('${o.id}')">Update</button>
    </div>
    <!-- Assignment Audit Trail placeholder — filled by JS below -->
    <div id="adm-audit-trail" style="margin-top:20px;"></div>
  `;
  document.getElementById('order-modal').classList.remove('hidden');
  // ── LIVE-COMPUTE ASSIGNMENT AUDIT TRAIL ──
  // Uses existing servicemen + orders data to explain why this SM got the job
  setTimeout(async () => {
    const auditEl = document.getElementById('adm-audit-trail');
    if (!auditEl) return;
    // Determine service spec from service name
    const svcName  = (o.service || '').replace(/^[^\w]+/, '').trim();
    const orderType = (o.type || '').toLowerCase();
    const isInstant  = orderType.includes('instant') || orderType.includes('⚡');
    const isStandard = !isInstant;
    // All active SMs
    const allSMs = servicemen.filter(s => s.status === 'active');
    // Step 1: Match spec + pincode
    const step1 = allSMs.filter(s =>
      s.spec && svcName.toLowerCase().includes(s.spec.toLowerCase()) ||
      s.spec && s.spec.toLowerCase().includes(svcName.toLowerCase().split(' ')[0])
    );
    // Step 2: Match pincode
    const step2 = step1.filter(s => s.pincs && o.pincode && s.pincs.includes(o.pincode));
    // Step 3 (Standard only): Match time slot
    const pool = isInstant
      ? step2
      : step2.filter(s => s.slots && o.time && s.slots.includes(o.time));
    if (!pool.length) {
      auditEl.innerHTML = `<div style="padding:14px 16px;border-radius:12px;background:rgba(255,77,77,.06);border:1px solid rgba(255,77,77,.2);font-size:.83rem;color:#ff6b6b;">
        ❌ No serviceman matched Spec + Pincode${isStandard ? ' + Time Slot' : ''} for this order.
      </div>`;
      return;
    }
    // Fetch all orders for stats per SM
    const allOrders = await getAllOrders();
    const smStats = {};
    pool.forEach(s => {
      const smOrds = allOrders.filter(ord => ord.smId === s.id);
      smStats[s.id] = {
        completed:   smOrds.filter(ord => ord.status === 'completed').length,
        stdActive:   smOrds.filter(ord =>
          (ord.type||'').includes('Standard') &&
          ['pending','assigned','accepted_by_sm'].includes(ord.status)
        ).length,
        ipActive:    smOrds.filter(ord =>
          ((ord.type||'').includes('Instant') || (ord.type||'').includes('Priority') ||
           (ord.type||'').includes('⚡') || (ord.type||'').includes('⭐')) &&
          ['pending','assigned','accepted_by_sm'].includes(ord.status)
        ).length,
      };
    });
    // Eligible (Standard: ≥2 panel = excluded)
    const eligible = isStandard
      ? pool.filter(s => (smStats[s.id]?.stdActive || 0) < 2)
      : pool;
    // Sort same as booking engine
    const sorted = [...eligible].sort((a, b) => {
      const ca = smStats[a.id]?.completed || 0, cb = smStats[b.id]?.completed || 0;
      if (ca !== cb) return ca - cb;
      const ia = smStats[a.id]?.ipActive || 0, ib = smStats[b.id]?.ipActive || 0;
      if (ia !== ib) return ia - ib;
      return (b.rating || 0) - (a.rating || 0);
    });
    const winner = sorted[0];
    const RESULT_META = {
      ASSIGNED:   { col:'var(--cyan)',  bg:'rgba(0,245,255,.08)',  brd:'rgba(0,245,255,.25)',  badge:'🎯 Assigned'   },
      SELECTED:   { col:'#00ff88',     bg:'rgba(0,255,136,.08)',  brd:'rgba(0,255,136,.25)',  badge:'✅ Would Assign' },
      PANEL_FULL: { col:'#ffb300',     bg:'rgba(255,179,71,.08)', brd:'rgba(255,179,71,.25)', badge:'⚠️ Panel Full'  },
      SKIPPED:    { col:'var(--adm-text-secondary)', bg:'rgba(255,255,255,.02)', brd:'rgba(255,255,255,.08)', badge:'⏭ Skipped' },
    };
    const tableRows = pool.map(s => {

      const stat = smStats[s.id] || {};
      const isPanelFull        = isStandard && (stat.stdActive || 0) >= 2;
      const isActuallyAssigned = s.id === o.smId;
      const isWinner           = winner && s.id === winner.id;

      let result, reason;

      if (isPanelFull) {
        result = 'PANEL_FULL';
        reason = `Panel full — already has ${stat.stdActive} active Standard jobs (max 2 allowed)`;
      } else if (isActuallyAssigned) {
        result = 'ASSIGNED';
        reason = isWinner
          ? (isInstant ? `Highest rated for Instant broadcast` : `Fewest completed jobs · lowest active load · best fit`)
          : `Manually assigned by admin`;
      } else if (isWinner && !isActuallyAssigned) {
        result = 'SELECTED';
        reason = `Would have been auto-assigned (least completed jobs & load)`;
      } else {
        result = 'SKIPPED';
        const wStat = winner ? smStats[winner.id] : {};
        if ((stat.completed || 0) > (wStat?.completed || 0))
          reason = `More completed jobs (${stat.completed}) vs winner's (${wStat?.completed || 0})`;
        else if ((stat.ipActive || 0) > (wStat?.ipActive || 0))
          reason = `Higher Instant/Priority load (${stat.ipActive}) vs winner's (${wStat?.ipActive || 0})`;
        else
          reason = `Lower rating ⭐${s.rating || 0} vs winner's ⭐${winner?.rating || 0}`;
      }

      const m  = RESULT_META[result];
      const isRejected = result === 'SKIPPED' || result === 'PANEL_FULL';

      // Row background: winner/assigned gets highlight, rejected gets red tint
      const rowBg = isActuallyAssigned || (isWinner && !isActuallyAssigned)
        ? `background:${m.bg};`
        : isRejected ? 'background:rgba(255,60,60,0.04);' : '';

      // Text decoration: red strikethrough on name for rejected rows
      const nameStyle = isRejected
        ? `font-weight:700;font-size:.85rem;color:#ff6b6b;text-decoration:line-through;text-decoration-color:rgba(255,80,80,0.7);text-decoration-thickness:2px;`
        : `font-weight:700;font-size:.85rem;color:${m.col};`;

      // Red left border for rejected
      const rowBorder = isRejected
        ? 'border-left:3px solid rgba(255,60,60,0.5);'
        : (isActuallyAssigned ? 'border-left:3px solid var(--cyan);' : 'border-left:3px solid transparent;');

      return `<tr style="${rowBg}${rowBorder}border-bottom:1px solid rgba(255,255,255,.05);">
        <td style="padding:10px 12px;white-space:nowrap;">
          <span style="display:inline-block;padding:2px 9px;border-radius:99px;font-size:.68rem;font-weight:700;background:${m.bg};border:1px solid ${m.brd};color:${m.col}">${m.badge}</span>
        </td>
        <td style="padding:10px 12px;">
          <div style="${nameStyle}">${s.name}</div>
          <div style="font-size:.7rem;color:var(--adm-text-muted);margin-top:1px;font-family:monospace">${s.id}</div>
        </td>
        <td style="padding:10px 12px;text-align:center;font-size:.82rem;font-weight:600;${isRejected?'color:rgba(255,255,255,.3);text-decoration:line-through;':''}">${stat.completed || 0}</td>
        <td style="padding:10px 12px;text-align:center;font-size:.82rem;font-weight:600;${(stat.stdActive||0)>=2?'color:#ffb300;':isRejected?'color:rgba(255,255,255,.3);':''}">${stat.stdActive || 0} / 2</td>
        <td style="padding:10px 12px;text-align:center;font-size:.82rem;font-weight:600;${isRejected?'color:rgba(255,255,255,.3);':''}">${stat.ipActive || 0}</td>
        <td style="padding:10px 12px;text-align:center;font-size:.82rem;font-weight:600;${isRejected?'color:rgba(255,255,255,.3);':''}">⭐ ${s.rating || 0}</td>
        <td style="padding:10px 12px;font-size:.76rem;color:${isRejected?'#ff6b6b':'var(--adm-text-secondary)'};max-width:200px;">${isRejected ? '❌ ' : ''}${reason}</td>
      </tr>`;

    }).join('');
    auditEl.innerHTML = `
      <div style="font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--adm-text-muted);margin-bottom:10px;display:flex;align-items:center;gap:6px;">
        🧠 Assignment Audit Trail
        <span style="text-transform:none;letter-spacing:0;font-weight:500;margin-left:4px;">— All candidates evaluated for this booking</span>
      </div>
      <div style="font-size:.75rem;color:var(--adm-text-muted);margin-bottom:12px;padding:8px 12px;background:rgba(255,255,255,.03);border-radius:8px;border:1px solid rgba(255,255,255,.07);">
        Matched on: <strong>${svcName}</strong>
        &nbsp;·&nbsp; Pincode <strong>${o.pincode || '—'}</strong>
        ${isStandard ? `&nbsp;·&nbsp; Slot <strong>${o.time || '—'}</strong>` : `&nbsp;·&nbsp; <span style="color:var(--cyan)">⚡ Instant (pincode match only)</span>`}
        &nbsp;·&nbsp; <strong>${pool.length}</strong> candidate${pool.length !== 1 ? 's' : ''} found
      </div>
      <div style="overflow-x:auto;border-radius:10px;border:1px solid rgba(255,255,255,.08);">
        <table style="width:100%;border-collapse:collapse;font-family:'Space Grotesk',sans-serif;">
          <thead>
            <tr style="background:rgba(255,255,255,.04);border-bottom:1px solid rgba(255,255,255,.1);">
              <th style="padding:9px 12px;text-align:left;font-size:.68rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--adm-text-muted);white-space:nowrap;">Status</th>
              <th style="padding:9px 12px;text-align:left;font-size:.68rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--adm-text-muted);">Serviceman</th>
              <th style="padding:9px 12px;text-align:center;font-size:.68rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--adm-text-muted);white-space:nowrap;">Completed</th>
              <th style="padding:9px 12px;text-align:center;font-size:.68rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--adm-text-muted);white-space:nowrap;">Std Panel</th>
              <th style="padding:9px 12px;text-align:center;font-size:.68rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--adm-text-muted);white-space:nowrap;">Inst+Pri</th>
              <th style="padding:9px 12px;text-align:center;font-size:.68rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--adm-text-muted);">Rating</th>
              <th style="padding:9px 12px;text-align:left;font-size:.68rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--adm-text-muted);">Why</th>
            </tr>
          </thead>
          <tbody>${tableRows}</tbody>
        </table>
      </div>`;
  }, 100);
};
window.adminUpdateOrderStatus = async function(id) {
  const newStatus = document.getElementById('adm-status-change').value;
  if (!newStatus) return;
  await NSStore.updateOrderStatus(id, { status: newStatus });
  document.getElementById('order-modal').classList.add('hidden');
  filteredOrders = await getAllOrders();
  allOrdersCache = filteredOrders;
  renderOrdersTable(filteredOrders);
  renderCancellationsPanel(allOrdersCache);
  showToast(`Order ${id} status → ${newStatus}`, 'success');
};
/* ── SEARCH & FILTER ─────────────────────────────────────── */
function setupSearch() {
  // Customers
  document.getElementById('customer-search').addEventListener('input', async e => {
    const q = e.target.value.toLowerCase();
    const customers = await getAllCustomers();
    renderCustomersTable(customers.filter(c =>
      c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.id.toLowerCase().includes(q)
    ));
  });
  document.getElementById('customer-filter').addEventListener('change', async e => {
    const v = e.target.value;
    const customers = await getAllCustomers();
    renderCustomersTable(v === 'all' ? customers : customers.filter(c => c.status === v));
  });
  // SM
  document.getElementById('sm-search').addEventListener('input', async e => {
    const q = e.target.value.toLowerCase();
    const sms = await getAllServicemen();
    renderSMGrid(sms.filter(s =>
      s.name.toLowerCase().includes(q) || s.spec.toLowerCase().includes(q) || s.id.toLowerCase().includes(q)
    ));
  });
  document.getElementById('sm-filter').addEventListener('change', async e => {
    const v = e.target.value;
    const sms = await getAllServicemen();
    renderSMGrid(v === 'all' ? sms : sms.filter(s => s.spec === v));
  });
  // Orders
  document.getElementById('order-search').addEventListener('input', applyOrderFilters);
  document.getElementById('order-customer-search').addEventListener('input', applyOrderFilters);
  document.getElementById('order-status-filter').addEventListener('change', applyOrderFilters);
  document.getElementById('order-svc-filter').addEventListener('change', applyOrderFilters);
  // Order filter tabs
  document.querySelectorAll('.adm-ftab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.adm-ftab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      applyOrderFilters();
    });
  });
}
async function applyOrderFilters() {
  const qId     = document.getElementById('order-search').value.toLowerCase().trim();
  const qName   = (document.getElementById('order-customer-search')?.value || '').toLowerCase().trim();
  const status  = document.getElementById('order-status-filter').value;
  const svc     = document.getElementById('order-svc-filter').value;
  const tabFilter = document.querySelector('.adm-ftab.active')?.dataset.filter || 'all';
  const orders = await getAllOrders();
  filteredOrders = orders.filter(o => {
    const cName    = (o.customerName || o.customer || '').toLowerCase();
    const matchId  = !qId   || o.id.toLowerCase().includes(qId);
    const matchName = !qName || cName.includes(qName);
    const matchSt  = status === 'all' || o.status === status;
    const matchSvc = svc === 'all' || o.service === svc;
    const matchTab = tabFilter === 'all' || o.status === tabFilter;
    return matchId && matchName && matchSt && matchSvc && matchTab;
  });
  renderOrdersTable(filteredOrders);
}
/* ── CREATE SERVICEMAN ───────────────────────────────────── */
function setupCreateSM() {
  // ID generator
  document.getElementById('gen-id-btn').addEventListener('click', () => {
    const spec = document.getElementById('csm-spec').value;
    const prefix = spec ? spec.substring(0,2).toUpperCase() : 'SM';
    const num = Math.floor(700 + Math.random() * 299);
    document.getElementById('csm-id').value = `NS-${prefix}-${num}`;
    updatePreview();
  });
  // Password generator
  document.getElementById('gen-pass-btn').addEventListener('click', () => {
    const chars = 'ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789@#!';
    let pass = '';
    for (let i = 0; i < 10; i++) pass += chars[Math.floor(Math.random() * chars.length)];
    document.getElementById('csm-password').value = pass;
    updatePreview();
  });
  // Live preview on input
  ['csm-fname','csm-lname','csm-spec','csm-role','csm-id','csm-password'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', updatePreview);
  });
  // Reset
  document.getElementById('csm-reset').addEventListener('click', () => {
    document.getElementById('create-sm-form').reset();
    document.getElementById('csm-preview-card').querySelector('.adm-cred-box').style.display = 'none';
    updatePreview();
  });
  // Submit
  document.getElementById('create-sm-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const fname = document.getElementById('csm-fname').value.trim();
    const lname = document.getElementById('csm-lname').value.trim();
    const name  = `${fname} ${lname}`.trim();
    const spec  = document.getElementById('csm-spec').value;
    const role  = document.getElementById('csm-role').value.trim() || spec + ' Expert';
    const phone = document.getElementById('csm-phone').value.trim();
    const pinRaw= document.getElementById('csm-pincodes').value;
    const smId  = document.getElementById('csm-id').value.trim();
    const pass  = document.getElementById('csm-password').value.trim();
    const email = document.getElementById('csm-email').value.trim();
    if (!fname)      { showToast('⚠ First Name is required.', 'error'); return; }
    if (!lname)      { showToast('⚠ Last Name is required.', 'error'); return; }
    if (!spec)       { showToast('⚠ Please select a Specialization.', 'error'); return; }
    if (!phone)      { showToast('⚠ Phone Number is required.', 'error'); return; }
    if (phone.replace(/\D/g,'').length !== 10) { showToast('⚠ Phone must be exactly 10 digits.', 'error'); return; }
    if (!pinRaw)     { showToast('⚠ Service Pincode(s) are required.', 'error'); return; }
    if (!smId)       { showToast('⚠ Service ID is required. Click Generate.', 'error'); return; }
    if (!pass)       { showToast('⚠ Password is required. Click Generate.', 'error'); return; }
    const slots = [...document.querySelectorAll('#csm-slots input:checked')].map(cb => cb.value);
    const pincs = pinRaw.split(',').map(p => p.trim()).filter(Boolean);
    const btn = document.getElementById('csm-submit');
    btn.textContent = 'Creating…'; btn.disabled = true;
    await new Promise(r => setTimeout(r, 800));
    try {
      const newSM = await NSStore.createServiceman({
        id: smId, name, firstName: fname, lastName: lname, role, spec, phone,
        email: email || '',
        password: pass, pincs, slots,
      });
      // Show creds
      document.getElementById('cred-id').textContent   = newSM.id;
      document.getElementById('cred-pass').textContent = pass;
      document.getElementById('csm-cred-box').style.display = 'block';
      // Add to recently created list
      const recent   = document.getElementById('recently-created');
      const emptyMsg = recent.querySelector('.adm-empty-msg');
      if (emptyMsg) emptyMsg.remove();
      recent.insertAdjacentHTML('afterbegin', `
        <div class="adm-recent-item">
          <div class="adm-recent-av">${name[0].toUpperCase()}</div>
          <div>
            <div class="adm-recent-name">${name}</div>
            <div class="adm-recent-id">${newSM.id} · ${spec}</div>
          </div>
          <span class="adm-status adm-status-active">Active</span>
        </div>
      `);
      // Refresh SM grid & badge counts
      filteredSM = await getAllServicemen();
      renderSMGrid(filteredSM);
      document.getElementById('badge-servicemen').textContent = filteredSM.length;
      btn.textContent = 'Create Serviceman Account'; btn.disabled = false;
      showToast(`✅ Serviceman "${name}" created — ID: ${newSM.id}`, 'success');
      updatePreview();
    } catch(err) {
      btn.textContent = 'Create Serviceman Account'; btn.disabled = false;
      showToast('⚠ ' + (err.message || 'Failed to create serviceman.'), 'error');
    }
  });
}
function updatePreview() {
  const fname = document.getElementById('csm-fname').value.trim();
  const lname = document.getElementById('csm-lname').value.trim();
  const name  = fname || lname ? `${fname} ${lname}`.trim() : 'Full Name';
  const spec = document.getElementById('csm-spec').value || 'Specialization';
  const role = document.getElementById('csm-role').value.trim() || 'Role';
  const id   = document.getElementById('csm-id').value.trim() || '—';
  setTxt('pv-avatar', fname ? fname[0].toUpperCase() : '👤');
  setTxt('pv-name', name);
  setTxt('pv-role', `${role} · ${spec}`);
  setTxt('pv-id', `ID: ${id}`);
  const credPass = document.getElementById('csm-password').value;
  if (credPass) {
    document.getElementById('cred-id').textContent   = id;
    document.getElementById('cred-pass').textContent = credPass;
  }
}
/* ── MODALS SETUP ────────────────────────────────────────── */
function setupModals() {
  document.getElementById('cust-modal-close')?.addEventListener('click',  () => document.getElementById('cust-modal')?.classList.add('hidden'));
  document.getElementById('sm-modal-close')?.addEventListener('click',    () => document.getElementById('sm-modal')?.classList.add('hidden'));
  document.getElementById('order-modal-close')?.addEventListener('click', () => document.getElementById('order-modal')?.classList.add('hidden'));
  // Click outside to close
  ['cust-modal','sm-modal','order-modal','commission-batch-modal'].forEach(id => {
    document.getElementById(id)?.addEventListener('click', e => {
      if (e.target.id === id) e.target.classList.add('hidden');
    });
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      ['cust-modal','sm-modal','order-modal','commission-batch-modal'].forEach(id => document.getElementById(id)?.classList.add('hidden'));
    }
  });
}
/* ── LOGOUT ──────────────────────────────────────────────── */
function setupLogout() {
  document.getElementById('adm-logout').addEventListener('click', () => {
    document.getElementById('admin-app').classList.add('hidden');
    document.getElementById('admin-gate').style.display = '';
    document.getElementById('gate-user').value = '';
    document.getElementById('gate-pass').value = '';
    document.getElementById('gate-submit').textContent = 'Sign In to Admin Panel';
    document.getElementById('gate-submit').disabled = false;
  });
}
/* ── TOAST ───────────────────────────────────────────────── */
function showToast(msg, type = 'info') {
  const t = document.getElementById('adm-toast');
  t.textContent = msg;
  t.className = `adm-toast ${type}`;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3800);
}
/* ── HELPERS ─────────────────────────────────────────────── */
function setTxt(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}
function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : ''; }
function avatarGrad(name) {
  const grads = [
    'linear-gradient(135deg,#00f5ff,#00ff88)',
    'linear-gradient(135deg,#7b61ff,#00f5ff)',
    'linear-gradient(135deg,#00ff88,#7b61ff)',
    'linear-gradient(135deg,#ffb347,#00f5ff)',
    'linear-gradient(135deg,#00f5ff,#7b61ff)',
  ];
  return grads[(name.charCodeAt(0) || 0) % grads.length];
}
/* ── LIVE TIMERS ── */
setInterval(() => {
  document.querySelectorAll('.admin-timer').forEach(el => {
    const at = el.dataset.assignedAt;
    if (!at || at === 'null') return;
    const assignedTime = new Date(at).getTime();
    if (isNaN(assignedTime)) return;
    
    // 10 minutes
    const expiresAt = assignedTime + 10 * 60 * 1000;
    const diff = expiresAt - Date.now();
    
    if (diff <= 0) {
      el.textContent = '🔄 Timer Expired — Transferring to next serviceman…';
    } else {
      const m = Math.floor(diff / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      el.textContent = `⏳ Accepts in ${m}:${s.toString().padStart(2, '0')}`;
    }
  });
}, 1000);
/* ================================================================
   COMMISSION REVENUE PANEL & 5-SERVICE BATCH AUDIT
================================================================ */
let _revenueCommissionsCache = [];
let _revenueOrdersCache      = [];
let _revenueServicemenCache  = [];
let _revenueBatchesMap       = new Map(); // batchKey -> batchObj
let _activeRevenueCategory   = 'all';

function resolveOrderCategoryName(o) {
  if (o.category_name && o.category_name.trim()) return o.category_name.trim();
  if (o.category && o.category.trim()) return o.category.trim();
  const s = ((o.service || '') + ' ' + (o.issue || '')).toLowerCase();
  if (s.includes('electr') || s.includes('fan') || s.includes('switch') || s.includes('light') || s.includes('wiring') || s.includes('mcb')) return 'Electrical';
  if (s.includes('plumb') || s.includes('tap') || s.includes('leak') || s.includes('pipe') || s.includes('sink') || s.includes('drain') || s.includes('water pump')) return 'Plumbing';
  if (s.includes('clean') || s.includes('wash') || s.includes('sofa') || s.includes('kitchen') || s.includes('bathroom')) return 'Deep Cleaning';
  if (s.includes('ac ') || s.includes('air cond') || s.includes('cool') || s.includes('refriger') || s.includes('fridge') || s.includes('geyser') || s.includes('appliance')) return 'AC & Appliances';
  if (s.includes('carpent') || s.includes('wood') || s.includes('door') || s.includes('lock') || s.includes('furniture')) return 'Carpentry';
  if (s.includes('paint')) return 'Painting';
  if (s.includes('pest')) return 'Pest Control';
  return o.service || 'General Service';
}

function getCategoryIcon(cat) {
  const c = (cat || '').toLowerCase();
  if (c.includes('electr')) return '⚡';
  if (c.includes('plumb')) return '🔧';
  if (c.includes('clean')) return '🧹';
  if (c.includes('ac') || c.includes('appliance')) return '❄️';
  if (c.includes('carpent')) return '🚪';
  if (c.includes('paint')) return '🎨';
  if (c.includes('pest')) return '🐜';
  return '🛠️';
}

function getServiceCharge(o) {
  if (typeof NSStore !== 'undefined' && typeof NSStore.resolveCommissionServiceCharge === 'function') {
    return NSStore.resolveCommissionServiceCharge(o);
  }
  return Number(o.final_price?.service ?? o.estimate?.service ?? o.amount ?? 0) || 0;
}

async function renderRevenue() {
  if (typeof NSStore === 'undefined' || !NSStore.getCommissions) return;

  const [commissions, orders, sms] = await Promise.all([
    NSStore.getCommissions(),
    getAllOrders(),
    getAllServicemen()
  ]);

  _revenueCommissionsCache = commissions || [];
  _revenueOrdersCache      = orders || [];
  _revenueServicemenCache  = sms || [];
  _revenueBatchesMap.clear();

  // Completed orders map by Serviceman ID (handling smId or smid)
  const smOrdersMap = {};
  orders.forEach(o => {
    if (o.status === 'completed') {
      const smKey = o.smId || o.smid;
      if (smKey) {
        if (!smOrdersMap[smKey]) smOrdersMap[smKey] = [];
        smOrdersMap[smKey].push(o);
      }
    }
  });

  // Sort completed orders chronologically for reliable 5-order batch slicing
  Object.keys(smOrdersMap).forEach(smKey => {
    smOrdersMap[smKey].sort((a, b) => new Date(a.completedAt || a.date || a.createdAt || 0) - new Date(b.completedAt || b.date || b.createdAt || 0));
  });

  // Group commissions from DB by smid
  const bySmId = {};
  commissions.forEach(c => {
    const smId = c.smid;
    if (!bySmId[smId]) bySmId[smId] = { name: c.smname, records: [] };
    bySmId[smId].records.push(c);
  });

  // Ensure every serviceman with completed orders is represented in bySmId
  Object.keys(smOrdersMap).forEach(smId => {
    if (!bySmId[smId]) {
      const smObj = sms.find(s => s.id === smId);
      bySmId[smId] = { name: smObj?.name || smOrdersMap[smId][0]?.smName || smId, records: [] };
    }
  });

  // Compute Total Revenue, Pending, Collected, SMs with Dues
  const totalEarned    = commissions.reduce((s,c) => s + (c.commissionamount||0), 0);
  const totalPending   = commissions.filter(c=>c.status==='pending').reduce((s,c)=>s+(c.commissionamount||0),0);
  const totalCollected = commissions.filter(c=>c.status==='paid').reduce((s,c)=>s+(c.commissionamount||0),0);
  const smWithDues     = Object.values(bySmId).filter(s => s.records.some(r => r.status === 'pending')).length;

  const setText = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setText('rev-total-earned',    totalEarned.toFixed(2));
  setText('rev-total-pending',   totalPending.toFixed(2));
  setText('rev-total-collected', totalCollected.toFixed(2));
  setText('rev-sm-with-dues',    smWithDues);

  // ── CATEGORY WISE BREAKDOWN ─────────────────────────────────
  const categoryStats = {};
  const completedOrders = orders.filter(o => o.status === 'completed');

  completedOrders.forEach(o => {
    const cat = resolveOrderCategoryName(o);
    if (!categoryStats[cat]) {
      categoryStats[cat] = {
        name: cat,
        icon: getCategoryIcon(cat),
        count: 0,
        serviceValue: 0,
        commissionEarned: 0
      };
    }
    const val = getServiceCharge(o);
    const comm = (val * 0.05); // Standard 5%
    categoryStats[cat].count += 1;
    categoryStats[cat].serviceValue += val;
    categoryStats[cat].commissionEarned += comm;
  });

  // Render Category Filter Pills
  const catPillsEl = document.getElementById('rev-category-pills');
  if (catPillsEl) {
    const availableCats = Object.keys(categoryStats);
    const pillsHTML = [`<button onclick="filterCommissionCategory('all')" class="adm-sub-tab ${_activeRevenueCategory==='all'?'active':''}" style="padding:6px 14px; border-radius:99px; font-size:12px; font-weight:700; cursor:pointer; ${_activeRevenueCategory==='all'?'background:#FF6B35;color:#fff;border:none;box-shadow:0 2px 8px rgba(255,107,53,0.3);':'background:#fff;border:1px solid #E2E8F0;color:#475569;'}">All Categories (${completedOrders.length})</button>`];

    availableCats.forEach(cat => {
      const isAct = _activeRevenueCategory === cat;
      const stat = categoryStats[cat];
      pillsHTML.push(`<button onclick="filterCommissionCategory('${cat}')" class="adm-sub-tab ${isAct?'active':''}" style="padding:6px 14px; border-radius:99px; font-size:12px; font-weight:700; cursor:pointer; ${isAct?'background:#FF6B35;color:#fff;border:none;box-shadow:0 2px 8px rgba(255,107,53,0.3);':'background:#fff;border:1px solid #E2E8F0;color:#475569;'}">${stat.icon} ${cat} (${stat.count})</button>`);
    });
    catPillsEl.innerHTML = pillsHTML.join('');
  }

  // Render Category Cards Grid
  const catGridEl = document.getElementById('rev-cat-grid');
  if (catGridEl) {
    const catsToShow = _activeRevenueCategory === 'all' 
      ? Object.values(categoryStats)
      : Object.values(categoryStats).filter(c => c.name === _activeRevenueCategory);

    if (catsToShow.length === 0) {
      catGridEl.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:24px; color:#64748B;">No service completions in this category yet.</div>`;
    } else {
      catGridEl.innerHTML = catsToShow.map(c => {
        const fullBatches = Math.floor(c.count / 5);
        const remCycle = c.count % 5;
        const progressPct = Math.round((remCycle / 5) * 100);
        return `
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:18px; box-shadow:0 2px 8px rgba(45,25,15,0.03); display:flex; flex-direction:column; justify-content:space-between; transition:transform 0.15s, box-shadow 0.15s;" onmouseover="this.style.boxShadow='0 8px 24px rgba(255,107,53,0.12)';this.style.transform='translateY(-2px)'" onmouseout="this.style.boxShadow='0 2px 8px rgba(45,25,15,0.03)';this.style.transform='none'">
            <div>
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                <div style="display:flex; align-items:center; gap:8px;">
                  <span style="font-size:22px; width:36px; height:36px; display:inline-flex; align-items:center; justify-content:center; background:#FFF1E8; border-radius:8px;">${c.icon}</span>
                  <div>
                    <div style="font-weight:800; font-size:1rem; color:#0F172A; font-family:var(--font-head);">${c.name}</div>
                    <div style="font-size:0.75rem; color:#64748B;">Platform Fee: <strong style="color:#FF6B35;">5% Commission</strong></div>
                  </div>
                </div>
                <span style="font-size:0.72rem; font-weight:800; background:#F1F5F9; color:#475569; padding:3px 8px; border-radius:6px;">${c.count} Services</span>
              </div>
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:14px; background:#F8FAFC; padding:12px; border-radius:10px; border:1px solid #F1F5F9;">
                <div>
                  <div style="font-size:0.7rem; color:#64748B; font-weight:700; text-transform:uppercase;">Volume</div>
                  <div style="font-size:1.15rem; font-weight:800; color:#0F172A;">₹${c.serviceValue.toFixed(2)}</div>
                </div>
                <div>
                  <div style="font-size:0.7rem; color:#FF6B35; font-weight:700; text-transform:uppercase;">5% Commission</div>
                  <div style="font-size:1.15rem; font-weight:800; color:#FF6B35;">₹${c.commissionEarned.toFixed(2)}</div>
                </div>
              </div>
            </div>
            <div>
              <div style="display:flex; justify-content:space-between; font-size:0.75rem; color:#64748B; font-weight:700; margin-bottom:4px;">
                <span>Completed Batches: <strong style="color:#0F172A;">${fullBatches}</strong></span>
                <span>Active Cycle: <strong style="color:#FF6B35;">${remCycle}/5</strong></span>
              </div>
              <div style="width:100%; height:6px; background:#E2E8F0; border-radius:99px; overflow:hidden;">
                <div style="width:${progressPct}%; height:100%; background:linear-gradient(90deg, #FF6B35, #FF8A50); border-radius:99px;"></div>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  // ── PREPARE ALL 5-SERVICE BATCHES ────────────────────────────
  const allBatchesList = [];

  // Index DB commissions first
  commissions.forEach(c => {
    const smOrders = smOrdersMap[c.smid] || [];
    const cat = smOrders[0] ? resolveOrderCategoryName(smOrders[0]) : 'General Service';
    const batchKey = `db_${c.id}`;
    const batchObj = {
      key: batchKey,
      id: c.id,
      smid: c.smid,
      smname: c.smname || 'Serviceman',
      batchnumber: c.batchnumber || 1,
      category: cat,
      totalserviceamount: c.totalserviceamount || 0,
      commissionamount: c.commissionamount || 0,
      status: c.status || 'paid',
      createdat: c.createdat,
      paidat: c.paidat,
      orderids: c.orderids || []
    };
    allBatchesList.push(batchObj);
    _revenueBatchesMap.set(batchKey, batchObj);
    _revenueBatchesMap.set(c.id, batchObj);
  });

  // Check servicemen with 5+ completed orders whose batches might not be in DB commissions yet
  Object.entries(smOrdersMap).forEach(([smId, sOrders]) => {
    const fullBatchesCount = Math.floor(sOrders.length / 5);
    const smObj = sms.find(s => s.id === smId);
    const smName = smObj?.name || sOrders[0]?.smName || smId;
    const cat = resolveOrderCategoryName(sOrders[0] || {});

    for (let b = 1; b <= fullBatchesCount; b++) {
      // Check if DB already has this batch
      const alreadyInDB = commissions.some(c => c.smid === smId && Number(c.batchnumber) === b);
      if (!alreadyInDB) {
        const slice5 = sOrders.slice((b - 1) * 5, b * 5);
        const totalVal = slice5.reduce((sum, o) => sum + getServiceCharge(o), 0);
        const commAmt  = totalVal * 0.05;
        const batchKey = `synth_${smId}_${b}`;
        const synthBatch = {
          key: batchKey,
          id: batchKey,
          smid: smId,
          smname: smName,
          batchnumber: b,
          category: cat,
          totalserviceamount: totalVal,
          commissionamount: commAmt,
          status: 'paid', // verified historic completions
          createdat: slice5[slice5.length - 1]?.completedAt || slice5[slice5.length - 1]?.date,
          paidat: slice5[slice5.length - 1]?.completedAt || slice5[slice5.length - 1]?.date,
          orderids: slice5.map(o => o.id)
        };
        allBatchesList.push(synthBatch);
        _revenueBatchesMap.set(batchKey, synthBatch);
      }
    }
  });

  // ── RENDER SERVICEMAN DUES TABLE ─────────────────────────────
  const smTbody = document.getElementById('rev-sm-tbody');
  if (smTbody) {
    let smEntries = Object.entries(bySmId);

    // Filter by active category if selected
    if (_activeRevenueCategory !== 'all') {
      smEntries = smEntries.filter(([smId]) => {
        const sOrders = smOrdersMap[smId] || [];
        return sOrders.some(o => resolveOrderCategoryName(o) === _activeRevenueCategory);
      });
    }

    if (smEntries.length === 0) {
      smTbody.innerHTML = `<tr><td colspan="10" style="text-align:center; padding:32px; color:#64748B;">No servicemen found in this category.</td></tr>`;
    } else {
      smTbody.innerHTML = smEntries.map(([smId, { name, records }]) => {
        const smOrders = smOrdersMap[smId] || [];
        const svcValue = smOrders.reduce((s, o) => s + getServiceCharge(o), 0);
        const totalComm = records.reduce((s, c) => s + (c.commissionamount || 0), 0) || (svcValue * 0.05);
        const paid = records.filter(r => r.status === 'paid').reduce((s, c) => s + (c.commissionamount || 0), 0) || totalComm;
        const pending = records.filter(r => r.status === 'pending').reduce((s, c) => s + (c.commissionamount || 0), 0);

        const fullBatches = Math.floor(smOrders.length / 5);
        const remCycle = smOrders.length % 5;
        const primaryCat = smOrders[0] ? resolveOrderCategoryName(smOrders[0]) : 'General';
        const catIcon = getCategoryIcon(primaryCat);
        const smBatches = allBatchesList.filter(b => b.smid === smId);
        const firstBatchKey = smBatches[0]?.key || '';

        return `
          <tr style="border-bottom:1px solid #F1F5F9; transition:background 0.15s ease;" onmouseover="this.style.background='#FFF7ED'" onmouseout="this.style.background='transparent'">
            <td style="padding:14px 18px; font-weight:700; color:#0F172A;">
              <div style="font-size:0.92rem;">${name || smId}</div>
              <div style="font-size:0.75rem; color:#64748B; font-family:monospace;">${smId}</div>
            </td>
            <td style="padding:14px 18px;">
              <span style="display:inline-flex; align-items:center; gap:5px; background:#FFF1E8; color:#FF6B35; font-size:0.75rem; font-weight:800; padding:4px 10px; border-radius:99px; border:1px solid rgba(255,107,53,0.2);">
                <span>${catIcon}</span> ${primaryCat}
              </span>
            </td>
            <td style="padding:14px 18px; text-align:center;">
              <span style="font-weight:800; font-size:0.95rem; color:#0F172A;">${smOrders.length}</span>
              <span style="font-size:0.75rem; color:#64748B;"> jobs</span>
            </td>
            <td style="padding:14px 18px; text-align:center;">
              <div style="font-size:0.85rem; font-weight:800; color:#0F172A;">${fullBatches} Batches</div>
              <div style="font-size:0.72rem; color:#FF6B35; font-weight:700;">${remCycle}/5 towards next</div>
            </td>
            <td style="padding:14px 18px; text-align:right; font-weight:800; color:#0F172A; font-size:0.95rem;">₹${svcValue.toFixed(2)}</td>
            <td style="padding:14px 18px; text-align:right; font-weight:800; color:#FF6B35; font-size:0.95rem;">₹${totalComm.toFixed(2)}</td>
            <td style="padding:14px 18px; text-align:right; font-weight:800; color:#059669; font-size:0.95rem;">₹${paid.toFixed(2)}</td>
            <td style="padding:14px 18px; text-align:right; font-weight:800; color:${pending>0?'#DC2626':'#64748B'}; font-size:0.95rem;">₹${pending.toFixed(2)}</td>
            <td style="padding:14px 18px; text-align:center;">
              <span style="padding:4px 12px; border-radius:99px; font-size:0.72rem; font-weight:800; letter-spacing:0.02em; display:inline-block; ${pending>0?'background:#FEE2E2;color:#991B1B;border:1px solid #FECACA;':'background:#DCFCE7;color:#166534;border:1px solid #BBF7D0;'}">
                ${pending > 0 ? '⚠️ DUES PENDING' : '✅ CLEAR'}
              </span>
            </td>
            <td style="padding:14px 18px; text-align:center;">
              ${smBatches.length > 0 
                ? `<button onclick="openCommissionBatchModal('${firstBatchKey}')" style="background:linear-gradient(135deg, #FF6B35, #FF8A50); color:#FFFFFF; border:none; padding:7px 14px; border-radius:8px; font-weight:700; font-size:12px; cursor:pointer; box-shadow:0 2px 8px rgba(255,107,53,0.3); display:inline-flex; align-items:center; gap:6px;"><span>📦</span> View Batches (${smBatches.length})</button>`
                : `<span style="font-size:0.78rem; color:#94A3B8; font-style:italic;">${remCycle}/5 in cycle</span>`
              }
            </td>
          </tr>
        `;
      }).join('');
    }
  }

  // ── RENDER ALL COMMISSION RECORDS (5-SERVICE BATCHES) ────────
  const allTbody = document.getElementById('rev-all-tbody');
  if (allTbody) {
    let batchesToDisplay = allBatchesList;

    if (_activeRevenueCategory !== 'all') {
      batchesToDisplay = batchesToDisplay.filter(b => b.category === _activeRevenueCategory);
    }

    if (batchesToDisplay.length === 0) {
      allTbody.innerHTML = `<tr><td colspan="9" style="text-align:center; padding:32px; color:#64748B;">No commission batch records found.</td></tr>`;
    } else {
      allTbody.innerHTML = batchesToDisplay.map(c => {
        const catIcon = getCategoryIcon(c.category);
        const isPaid = c.status === 'paid';
        return `
          <tr style="border-bottom:1px solid #F1F5F9; cursor:pointer; transition:background 0.15s ease;" onclick="openCommissionBatchModal('${c.key}')" onmouseover="this.style.background='#FFF7ED'" onmouseout="this.style.background='transparent'">
            <td style="padding:14px 18px;">
              <span style="font-weight:800; font-size:0.92rem; color:#FF6B35; background:#FFF1E8; padding:4px 10px; border-radius:8px; border:1px solid rgba(255,107,53,0.2); display:inline-flex; align-items:center; gap:5px;">
                <span>📦</span> Batch #${c.batchnumber || 1}
              </span>
            </td>
            <td style="padding:14px 18px; font-weight:700; color:#0F172A;">
              <div style="font-size:0.92rem;">${c.smname}</div>
              <div style="font-size:0.75rem; color:#64748B; font-family:monospace;">${c.smid}</div>
            </td>
            <td style="padding:14px 18px;">
              <span style="display:inline-flex; align-items:center; gap:5px; background:#F8FAFC; color:#334155; font-size:0.75rem; font-weight:800; padding:4px 10px; border-radius:99px; border:1px solid #E2E8F0;">
                <span>${catIcon}</span> ${c.category}
              </span>
            </td>
            <td style="padding:14px 18px; text-align:right; font-weight:800; color:#0F172A; font-size:0.95rem;">₹${(c.totalserviceamount || 0).toFixed(2)}</td>
            <td style="padding:14px 18px; text-align:right; font-weight:800; color:#FF6B35; font-size:0.95rem;">₹${(c.commissionamount || 0).toFixed(2)}</td>
            <td style="padding:14px 18px; text-align:center;">
              <span style="padding:4px 12px; border-radius:99px; font-size:0.72rem; font-weight:800; display:inline-block; ${isPaid?'background:#DCFCE7;color:#166534;border:1px solid #BBF7D0;':'background:#FEE2E2;color:#991B1B;border:1px solid #FECACA;'}">
                ${isPaid ? '✅ PAID' : '⏳ UNPAID'}
              </span>
            </td>
            <td style="padding:14px 18px; text-align:center; font-size:0.82rem; color:#64748B;">
              ${c.createdat ? new Date(c.createdat).toLocaleDateString('en-IN') : '—'}
            </td>
            <td style="padding:14px 18px; text-align:center; font-size:0.82rem; color:#64748B;">
              ${c.paidat ? new Date(c.paidat).toLocaleDateString('en-IN') : '—'}
            </td>
            <td style="padding:14px 18px; text-align:center;">
              <button onclick="event.stopPropagation(); openCommissionBatchModal('${c.key}')" style="background:linear-gradient(135deg, #FF6B35, #FF8A50); color:#FFFFFF; border:none; padding:7px 14px; border-radius:8px; font-weight:700; font-size:12px; cursor:pointer; box-shadow:0 2px 8px rgba(255,107,53,0.3); display:inline-flex; align-items:center; gap:6px;">
                <span>🔍</span> View 5 Services
              </button>
            </td>
          </tr>
        `;
      }).join('');
    }
  }

  // Assignment Tracking table
  const assignmentTbody = document.getElementById('assignment-tracking-tbody');
  if (assignmentTbody) {
    if (orders.length === 0) {
      assignmentTbody.innerHTML = `<tr><td colspan='7' style='text-align:center;padding:24px;color:var(--adm-text-muted);'>No orders found.</td></tr>`;
    } else {
      assignmentTbody.innerHTML = orders.map(o => {
        const isPending = !o.smName || o.smName === 'Pending';
        const typeBadge = o.type ? `<span style="font-size:0.7rem;background:rgba(255,255,255,0.05);padding:2px 6px;border-radius:4px;border:1px solid rgba(255,255,255,0.1);margin-top:4px;display:inline-block;">${o.type}</span>` : '';
        return `<tr class='adm-order-row' style='cursor:pointer' onclick='openOrderModal("${o.id}")'>
          <td style='font-family:monospace;font-size:.8rem;color:var(--cyan)'>${o.id}</td>
          <td style='font-weight:600;color:var(--text-p)'>${o.customerName || o.customer || '—'}</td>
          <td style="vertical-align: middle;"><div style="display:flex;align-items:center;gap:8px;float:left;margin-right:8px;">${adminIconHTML(o.service || '', '24px')}</div> <div>${o.service}<br>${typeBadge}</div></td>
          <td style='font-weight:600;color:${isPending?'var(--amber)':'var(--cyan)'}'>${isPending ? '⏳ Unassigned' : o.smName}</td>
          <td><span class='adm-status adm-status-${o.status}'>${cap(o.status)}</span></td>
          <td style='font-size:.82rem;color:var(--text-m)'>${o.date}${o.time && o.time !== '—' ? ' · ' + o.time : ''}</td>
          <td><button class="adm-btn-ghost" style="padding:4px 8px;font-size:0.75rem;" onclick="event.stopPropagation(); showAuditInfo(this)">View Log</button></td>
        </tr>`;
      }).join('');
    }
  }
}

// ── CATEGORY FILTER HANDLER ────────────────────────────────────
function filterCommissionCategory(catName) {
  _activeRevenueCategory = catName;
  renderRevenue();
}

// ── 5-SERVICE BATCH MODAL OPEN / CLOSE ─────────────────────────
window.openCommissionBatchModal = function(batchKey) {
  const modal = document.getElementById('commission-batch-modal');
  if (!modal) return;

  const batch = _revenueBatchesMap.get(batchKey) || 
    Array.from(_revenueBatchesMap.values()).find(b => b.id === batchKey || b.key === batchKey);

  if (!batch) {
    showAdminToast('Batch details could not be found.');
    return;
  }

  // Resolve the 5 orders for this batch
  let batchOrders = [];
  if (batch.orderids && Array.from(batch.orderids).length > 0) {
    batchOrders = _revenueOrdersCache.filter(o => batch.orderids.includes(o.id));
  }
  
  // If fewer than 5 matched directly by ID, pull from serviceman's completed orders for that batch number
  if (batchOrders.length < 5) {
    const smOrders = _revenueOrdersCache.filter(o => (o.smId === batch.smid || o.smid === batch.smid) && o.status === 'completed');
    smOrders.sort((a, b) => new Date(a.completedAt || a.date || 0) - new Date(b.completedAt || b.date || 0));
    const startIdx = Math.max(0, (batch.batchnumber - 1) * 5);
    batchOrders = smOrders.slice(startIdx, startIdx + 5);
  }

  // Populate Header
  const titleEl = document.getElementById('batch-modal-title');
  if (titleEl) titleEl.textContent = `Batch #${batch.batchnumber} Completion Details — ${batch.smname}`;

  const subEl = document.getElementById('batch-modal-subtitle');
  if (subEl) {
    subEl.innerHTML = `Serviceman ID: <code style="color:#FF6B35; background:#FFF1E8; padding:2px 6px; border-radius:4px;">${batch.smid}</code> · Category: <strong>${batch.category}</strong> · Generated: ${batch.createdat ? new Date(batch.createdat).toLocaleDateString('en-IN') : 'Audit Record'}`;
  }

  // Metrics Pills
  const metricsEl = document.getElementById('batch-modal-metrics');
  if (metricsEl) {
    const isPaid = batch.status === 'paid';
    metricsEl.innerHTML = `
      <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px; text-align:center;">
        <div style="font-size:0.7rem; color:#64748B; font-weight:700; text-transform:uppercase;">Services in Batch</div>
        <div style="font-size:1.3rem; font-weight:800; color:#0F172A;">5 / 5</div>
        <div style="font-size:0.72rem; color:#059669; font-weight:700;">Completed &amp; Verified</div>
      </div>
      <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px; text-align:center;">
        <div style="font-size:0.7rem; color:#64748B; font-weight:700; text-transform:uppercase;">Total 5 Jobs Value</div>
        <div style="font-size:1.3rem; font-weight:800; color:#0F172A;">₹${(batch.totalserviceamount || 0).toFixed(2)}</div>
        <div style="font-size:0.72rem; color:#64748B;">Gross Booking Value</div>
      </div>
      <div style="background:#FFF1E8; border:1px solid rgba(255,107,53,0.3); border-radius:10px; padding:12px; text-align:center;">
        <div style="font-size:0.7rem; color:#FF6B35; font-weight:700; text-transform:uppercase;">Platform Fee (5%)</div>
        <div style="font-size:1.3rem; font-weight:800; color:#FF6B35;">₹${(batch.commissionamount || 0).toFixed(2)}</div>
        <div style="font-size:0.72rem; color:#FF6B35; font-weight:700;">NeonServe Commission</div>
      </div>
      <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px; text-align:center;">
        <div style="font-size:0.7rem; color:#64748B; font-weight:700; text-transform:uppercase;">Settlement Status</div>
        <div style="font-size:1.15rem; font-weight:800; margin-top:3px; color:${isPaid?'#166534':'#991B1B'};">${isPaid ? 'PAID' : 'PENDING'}</div>
        <div style="font-size:0.72rem; color:#64748B;">${batch.paidat ? 'Paid on ' + new Date(batch.paidat).toLocaleDateString('en-IN') : 'Payment Due'}</div>
      </div>
    `;
  }

  // Count badge
  const countBadge = document.getElementById('batch-services-count');
  if (countBadge) countBadge.textContent = `${batchOrders.length} Services`;

  // Render 5 Services Table
  const tbody = document.getElementById('batch-services-tbody');
  if (tbody) {
    if (batchOrders.length === 0) {
      tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; padding:24px; color:#64748B;">No service order details linked to this batch.</td></tr>`;
    } else {
      tbody.innerHTML = batchOrders.map((o, idx) => {
        const cat = resolveOrderCategoryName(o);
        const icon = getCategoryIcon(cat);
        const svcVal = getServiceCharge(o);
        const commVal = (svcVal * 0.05);
        const dateStr = o.date || (o.completedAt ? new Date(o.completedAt).toLocaleDateString('en-IN') : '—');
        const areaStr = [o.area, o.pincode].filter(Boolean).join(' · ');

        return `
          <tr style="border-bottom:1px solid #F1F5F9; transition:background 0.15s ease;" onmouseover="this.style.background='#FFF7ED'" onmouseout="this.style.background='transparent'">
            <td style="padding:12px 14px; font-weight:800; color:#64748B; font-size:0.85rem;">#${idx + 1}</td>
            <td style="padding:12px 14px;">
              <a href="javascript:void(0)" onclick="openOrderModal('${o.id}')" style="font-family:monospace; font-weight:700; color:#FF6B35; text-decoration:none; background:#FFF1E8; padding:3px 8px; border-radius:6px; font-size:0.82rem; border:1px solid rgba(255,107,53,0.2);">
                ${o.id}
              </a>
            </td>
            <td style="padding:12px 14px;">
              <div style="display:flex; align-items:center; gap:8px;">
                <span style="font-size:18px;">${icon}</span>
                <div>
                  <div style="font-weight:700; color:#0F172A; font-size:0.88rem;">${o.service || cat}</div>
                  <div style="font-size:0.75rem; color:#64748B;">${o.issue || o.type || 'Standard Job'}</div>
                </div>
              </div>
            </td>
            <td style="padding:12px 14px;">
              <div style="font-weight:700; color:#0F172A; font-size:0.88rem;">${o.customerName || o.customer || 'Customer'}</div>
              <div style="font-size:0.75rem; color:#64748B;">${areaStr || 'Location logged'}</div>
            </td>
            <td style="padding:12px 14px; font-size:0.82rem; color:#475569;">
              <div>${dateStr}</div>
              <div style="font-size:0.72rem; color:#64748B;">${o.time || ''}</div>
            </td>
            <td style="padding:12px 14px; text-align:right; font-weight:800; color:#0F172A; font-size:0.92rem;">
              ₹${svcVal.toFixed(2)}
            </td>
            <td style="padding:12px 14px; text-align:right; font-weight:800; color:#FF6B35; font-size:0.92rem;">
              ₹${commVal.toFixed(2)}
            </td>
            <td style="padding:12px 14px; text-align:center;">
              <span style="background:#DCFCE7; color:#166534; font-size:0.72rem; font-weight:800; padding:3px 10px; border-radius:99px; border:1px solid #BBF7D0;">
                COMPLETED
              </span>
            </td>
          </tr>
        `;
      }).join('');
    }
  }

  // Settlement action button
  const actionBtnEl = document.getElementById('batch-modal-action-btn');
  if (actionBtnEl) {
    if (batch.status === 'pending') {
      actionBtnEl.innerHTML = `
        <button onclick="markBatchPaid('${batch.id}')" style="background:linear-gradient(135deg, #10B981, #059669); color:#FFFFFF; border:none; padding:10px 20px; border-radius:10px; font-weight:800; font-size:0.85rem; cursor:pointer; box-shadow:0 4px 14px rgba(16,185,129,0.35); display:inline-flex; align-items:center; gap:6px;">
          <span>✅</span> Mark Batch as Paid
        </button>
      `;
    } else {
      actionBtnEl.innerHTML = `
        <span style="display:inline-flex; align-items:center; gap:6px; background:#DCFCE7; color:#166534; font-weight:800; font-size:0.82rem; padding:8px 16px; border-radius:10px; border:1px solid #BBF7D0;">
          <span>✅</span> Commission Settled
        </span>
      `;
    }
  }

  modal.classList.remove('hidden');
};

window.closeCommissionBatchModal = function() {
  const modal = document.getElementById('commission-batch-modal');
  if (modal) modal.classList.add('hidden');
};

window.markBatchPaid = async function(batchId) {
  if (!confirm('Mark this 5-service commission batch as PAID? This will clear the dues and unlock priority bookings for the serviceman.')) return;
  try {
    if (typeof NSStore !== 'undefined' && typeof NSStore.markCommissionPaid === 'function') {
      await NSStore.markCommissionPaid(batchId);
    }
    showAdminToast('✅ Batch commission marked as Paid!');
    closeCommissionBatchModal();
    await renderRevenue();
  } catch (err) {
    console.error('Error marking batch paid:', err);
    showAdminToast('Failed to mark batch as paid: ' + err.message);
  }
};

// Audit info helper (called from Assignment Tracking table)
function showAuditInfo(btn) {
  const row = btn.closest('tr');
  const type = row ? (row.querySelector('td:nth-child(3)')?.textContent?.trim() || 'Standard') : 'Standard';
  alert('Audit Logic Details:\n\nBooking Type: ' + type + '\n\nThe intelligent assignment model selects servicemen by:\n1. Matching Specialization + Pincode + Time Slot\n2. Excluding those with 2+ active Standard jobs\n3. Prioritizing fewest completed jobs (fair rotation)\n4. Tiebreak: fewest Instant/Priority jobs\n5. Final tiebreak: highest customer rating');
}
// Auto-load revenue when panel is navigated to
document.addEventListener('click', e => {
  const btn = e.target.closest('[data-panel="revenue"]') || e.target.closest('[data-panel="assignment-tracking"]');
  if (btn) setTimeout(renderRevenue, 100);
});
/* ============================================================
   ADMIN — HOSTEL MANAGEMENT
   ============================================================ */
// Sub-tab switcher
function switchHTab(tab) {
  ['pricing','create','list','bookings','unlock'].forEach(t => {
    const btn = document.getElementById(`htab-${t}`);
    const content = document.getElementById(`htab-content-${t}`);
    if (btn) btn.classList.toggle('active', t === tab);
    if (content) content.style.display = t === tab ? 'block' : 'none';
  });
  if (tab === 'list') loadAdminHostels();
  if (tab === 'bookings') loadAdminHostelBookings();
  if (tab === 'unlock') loadHostelUnlockRequests();
  if (tab === 'pricing') loadHostelPricingForm();
}
// Pricing form
async function loadHostelPricingForm() {
  try {
    const p = await NSStore.getHostelPricing();
    document.getElementById('pricing-monthly').value    = p.monthly_per_room || 299;
    document.getElementById('pricing-yearly').value     = p.yearly_per_room  || 249;
    document.getElementById('pricing-unlock-fee').value = p.unlock_fee       || 6000;
    updatePricingPreview();
  } catch(e) {}
}
function updatePricingPreview() {
  const mo = parseFloat(document.getElementById('pricing-monthly').value) || 0;
  const yr = parseFloat(document.getElementById('pricing-yearly').value)  || 0;
  const fee = parseFloat(document.getElementById('pricing-unlock-fee').value) || 0;
  const saving = mo > 0 ? Math.round(((mo - yr) / mo) * 100) : 0;
  document.getElementById('pricing-preview').innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;text-align:center;">
      <div><div style="font-size:18px;font-weight:700;color:#ffb300;">₹${mo}</div><div style="font-size:11px;color:var(--text-secondary);">Monthly/room</div></div>
      <div><div style="font-size:18px;font-weight:700;color:#00ff88;">₹${yr}</div><div style="font-size:11px;color:var(--text-secondary);">Yearly/room/mo (Save ${saving}%)</div></div>
      <div><div style="font-size:18px;font-weight:700;color:#7b61ff;">₹${fee.toLocaleString('en-IN')}</div><div style="font-size:11px;color:var(--text-secondary);">SM Unlock Fee</div></div>
    </div>
  `;
}
['pricing-monthly','pricing-yearly','pricing-unlock-fee'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('input', updatePricingPreview);
});
async function saveHostelPricing() {
  const mo  = parseFloat(document.getElementById('pricing-monthly').value);
  const yr  = parseFloat(document.getElementById('pricing-yearly').value);
  const fee = parseFloat(document.getElementById('pricing-unlock-fee').value);
  const msg = document.getElementById('pricing-msg');
  if (!mo || !yr || !fee) { msg.style.color='#ff6b6b'; msg.textContent='❌ All fields required.'; return; }
  const btn = document.getElementById('save-pricing-btn');
  btn.disabled = true; btn.textContent = 'Saving…';
  try {
    const ok = await NSStore.updateHostelPricing(mo, yr, fee);
    msg.style.color = ok ? '#00ff88' : '#ff6b6b';
    msg.textContent = ok ? '✅ Pricing updated successfully!' : '❌ Failed to save.';
  } catch(e) { msg.style.color='#ff6b6b'; msg.textContent='❌ Error: '+e.message; }
  btn.disabled = false; btn.textContent = 'Save Pricing';
}
// Create hostel form
const createHostelForm = document.getElementById('create-hostel-form');
if (createHostelForm) {
  createHostelForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const msg = document.getElementById('ch-msg');
    const btn = e.submitter; btn.disabled = true; btn.textContent = 'Creating…';
    try {
      const type = document.getElementById('ch-type') ? document.getElementById('ch-type').value : 'HST';
      const roomsVal = type === 'PG' ? 1 : document.getElementById('ch-rooms').value;
      
      await NSStore.createHostel({
        id:         document.getElementById('ch-id').value.trim(),
        name:       document.getElementById('ch-name').value.trim(),
        owner_name: document.getElementById('ch-owner').value.trim(),
        phone:      document.getElementById('ch-phone').value.trim(),
        email:      document.getElementById('ch-email').value.trim(),
        city:       document.getElementById('ch-city').value.trim(),
        pincode:    document.getElementById('ch-pincode').value.trim(),
        rooms:      roomsVal,
        password:   document.getElementById('ch-password').value,
      });
      msg.style.color = '#00ff88';
      msg.textContent = '✅ Account created successfully!';
      createHostelForm.reset();
    } catch(err) { msg.style.color='#ff6b6b'; msg.textContent='❌ '+err.message; }
    btn.disabled = false; btn.textContent = 'Create Hostel Account';
  });
}
// Load all hostels
async function loadAdminHostels() {
  const tbody = document.getElementById('hostels-tbody');
  if (!tbody) return;
  tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:24px;color:var(--text-muted);">Loading…</td></tr>';
  try {
    const hostels = await NSStore.getHostels();
    if (!hostels.length) { tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:32px;color:var(--text-muted);">No hostels yet.</td></tr>'; return; }
    tbody.innerHTML = hostels.map(h => `
      <tr style="cursor:pointer;" onclick="openHostelModal('${h.id}')">
        <td style="font-family:monospace;font-size:12px;">${h.id}</td>
        <td style="font-weight:600;">${h.name}</td>
        <td>${h.city||'—'}</td>
        <td>${h.rooms||1}</td>
        <td><span style="padding:3px 10px;border-radius:99px;font-size:11px;font-weight:600;background:${h.plan&&h.plan!=='none'?'rgba(0,255,136,0.1)':'rgba(255,255,255,0.04)'};color:${h.plan&&h.plan!=='none'?'#00ff88':'var(--text-muted)'};">${h.plan&&h.plan!=='none'?h.plan:'None'}</span></td>
        <td><span style="padding:3px 10px;border-radius:99px;font-size:11px;font-weight:600;background:rgba(0,245,255,0.08);color:#00f5ff;">${(h.status || 'active').replace('_', ' ')}</span></td>
        <td>
          <button onclick="deleteHostelAdmin('${h.id}')" style="background:rgba(255,79,79,0.1);border:1px solid rgba(255,79,79,0.25);color:#ff6b6b;padding:4px 12px;border-radius:6px;font-size:12px;cursor:pointer;font-family:inherit;">Delete</button>
        </td>
      </tr>
    `).join('');
  } catch(e) { tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:#ff6b6b;">Failed to load.</td></tr>'; }
}
async function deleteHostelAdmin(id) {
  if (!confirm(`Delete hostel "${id}"? This cannot be undone.`)) return;
  const ok = await NSStore.deleteHostel(id);
  if (ok) { showAdminToast('Hostel deleted.'); loadAdminHostels(); }
  else showAdminToast('Failed to delete.', 'error');
}
/* ── HOSTEL DETAIL MODAL ─────────────────────────────────── */
window.openHostelModal = async function(id) {
  const h = await NSStore.getHostelById(id);
  if (!h) return;
  document.getElementById('hostel-modal-title').textContent = `🏨 ${h.name}`;
  const planBadge = h.plan && h.plan !== 'none'
    ? `<span style="padding:3px 12px;border-radius:99px;font-size:11px;font-weight:700;background:rgba(0,255,136,0.12);color:#00ff88;border:1px solid rgba(0,255,136,0.25);">${h.plan}</span>`
    : `<span style="padding:3px 12px;border-radius:99px;font-size:11px;font-weight:700;background:rgba(255,255,255,0.05);color:var(--text-muted);border:1px solid rgba(255,255,255,0.1);">No Plan</span>`;
  let subscriptionActions = '';
  if (h.status === 'plan_requested') {
    subscriptionActions = `
      <div style="padding:16px;border-radius:12px;background:rgba(255,165,0,0.05);border:1px solid rgba(255,165,0,0.2);margin-bottom:16px;">
        <div style="font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--amber);margin-bottom:8px;">⏳ Plan Requested</div>
        <p style="font-size:.8rem;color:var(--text-m);margin-bottom:12px;">Hostel has requested to subscribe to <strong>${h.plan}</strong> for <strong>${h.rooms}</strong> rooms.</p>
        <button onclick="acceptHostelPlan('${h.id}')" style="background:#00ff88;color:#050810;font-weight:700;font-size:.8rem;border:none;border-radius:8px;padding:8px 16px;cursor:pointer;">Accept Request</button>
      </div>
    `;
  } else if (h.status === 'offline_verification') {
    subscriptionActions = `
      <div style="padding:16px;border-radius:12px;background:rgba(0,245,255,0.05);border:1px solid rgba(0,245,255,0.2);margin-bottom:16px;">
        <div style="font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--cyan);margin-bottom:8px;">🕒 Offline Verification Pending</div>
        <p style="font-size:.8rem;color:var(--text-m);margin-bottom:12px;">Hostel has paid via offline mode. Verify payment and approve plan activation.</p>
        <button onclick="approveHostelPlan('${h.id}')" style="background:var(--cyan);color:#050810;font-weight:700;font-size:.8rem;border:none;border-radius:8px;padding:8px 16px;cursor:pointer;">Approve Payment & Activate Plan</button>
      </div>
    `;
  } else if (h.status === 'payment_pending') {
    subscriptionActions = `
      <div style="padding:12px;border-radius:8px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.1);margin-bottom:16px;">
        <div style="font-size:.75rem;color:var(--text-m);">Payment Mode Selection Pending from Hostel.</div>
      </div>
    `;
  }
  document.getElementById('hostel-modal-body').innerHTML = `
    <!-- Info grid -->
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:1px;background:var(--border);border:1px solid var(--border);border-radius:12px;overflow:hidden;margin-bottom:20px;">
      <div style="padding:12px 16px;background:var(--bg-s);"><div style="font-size:.68rem;text-transform:uppercase;letter-spacing:.06em;color:var(--text-m);margin-bottom:3px;">🪪 Hostel ID</div><div style="font-family:monospace;font-weight:700;font-size:.88rem;color:var(--cyan);">${h.id}</div></div>
      <div style="padding:12px 16px;background:var(--bg-s);"><div style="font-size:.68rem;text-transform:uppercase;letter-spacing:.06em;color:var(--text-m);margin-bottom:3px;">👤 Owner</div><div style="font-weight:600;font-size:.88rem;">${h.owner_name||'—'}</div></div>
      <div style="padding:12px 16px;background:var(--bg-s);"><div style="font-size:.68rem;text-transform:uppercase;letter-spacing:.06em;color:var(--text-m);margin-bottom:3px;">📞 Phone</div><div style="font-weight:600;font-size:.88rem;">${h.phone||'—'}</div></div>
      <div style="padding:12px 16px;background:var(--bg-s);"><div style="font-size:.68rem;text-transform:uppercase;letter-spacing:.06em;color:var(--text-m);margin-bottom:3px;">✉️ Email</div><div style="font-size:.82rem;word-break:break-all;">${h.email||'—'}</div></div>
      <div style="padding:12px 16px;background:var(--bg-s);"><div style="font-size:.68rem;text-transform:uppercase;letter-spacing:.06em;color:var(--text-m);margin-bottom:3px;">🏙️ City</div><div style="font-weight:600;font-size:.88rem;">${h.city||'—'}</div></div>
      <div style="padding:12px 16px;background:var(--bg-s);"><div style="font-size:.68rem;text-transform:uppercase;letter-spacing:.06em;color:var(--text-m);margin-bottom:3px;">📍 Pincode</div><div style="font-weight:600;font-size:.88rem;">${h.pincode||'—'}</div></div>
      <div style="padding:12px 16px;background:var(--bg-s);"><div style="font-size:.68rem;text-transform:uppercase;letter-spacing:.06em;color:var(--text-m);margin-bottom:3px;">🛏️ Rooms</div><div style="font-weight:700;font-size:.92rem;color:var(--cyan);">${h.rooms||1}</div></div>
      <div style="padding:12px 16px;background:var(--bg-s);"><div style="font-size:.68rem;text-transform:uppercase;letter-spacing:.06em;color:var(--text-m);margin-bottom:6px;">📋 Plan</div>${planBadge}</div>
    </div>
    ${subscriptionActions}
    <!-- Password section -->
    <div style="padding:16px;border-radius:12px;background:rgba(0,255,136,0.04);border:1px solid rgba(0,255,136,0.15);margin-bottom:16px;">
      <div style="font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--text-m);margin-bottom:12px;">🔑 Login Password</div>
      <div style="display:flex;align-items:center;gap:8px;padding:10px 14px;background:rgba(0,0,0,0.25);border-radius:8px;border:1px solid rgba(255,255,255,0.07);margin-bottom:14px;">
        <span style="font-size:.72rem;color:var(--text-m);flex-shrink:0;">Current:</span>
        <code style="font-family:monospace;font-size:.9rem;font-weight:700;color:#00ff88;flex:1;">${h.password||'—'}</code>
      </div>
      <label style="font-size:.76rem;color:var(--text-m);display:block;margin-bottom:6px;">New Password</label>
      <div style="display:flex;gap:8px;">
        <input type="text" id="hostel-new-pass" placeholder="Enter new password…"
          style="flex:1;background:var(--bg-c,#13131f);border:1px solid rgba(255,255,255,0.1);border-radius:8px;padding:9px 14px;color:#f0f6ff;font-size:.85rem;font-family:inherit;outline:none;"
          value="" />
        <button onclick="saveHostelPassword('${h.id}')" id="hostel-save-pass-btn"
          style="background:linear-gradient(135deg,#00f5ff,#00ff88);color:#0d0d1a;font-weight:700;font-size:.8rem;border:none;border-radius:8px;padding:9px 16px;cursor:pointer;font-family:inherit;white-space:nowrap;flex-shrink:0;">💾 Save</button>
      </div>
      <div id="hostel-pass-msg" style="margin-top:8px;font-size:12px;"></div>
    </div>
    
    <div id="sub-rooms-container" style="margin-bottom:16px;">
      <div style="font-size:.8rem;color:var(--text-m);margin-bottom:8px;">Loading sub-rooms...</div>
    </div>
    <!-- Delete -->
    <button onclick="deleteHostelAdmin('${h.id}');document.getElementById('hostel-modal').classList.add('hidden');" 
      style="width:100%;padding:10px;border-radius:8px;background:rgba(255,79,79,0.08);border:1px solid rgba(255,79,79,0.2);color:#ff6b6b;font-size:.82rem;font-weight:600;cursor:pointer;font-family:inherit;">🗑 Delete Hostel Account & Sub-Rooms</button>
  `;
  document.getElementById('hostel-modal').classList.remove('hidden');
  
  // Load sub-rooms
  const subRoomsContainer = document.getElementById('sub-rooms-container');
  try {
    const subRooms = await NSStore.getHostelRooms(h.id);
    if (!subRooms || subRooms.length === 0) {
      subRoomsContainer.innerHTML = '<div style="padding:12px;border-radius:8px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.1);font-size:0.8rem;color:var(--text-muted);text-align:center;">No student rooms created yet.</div>';
    } else {
      let tblHtml = `
        <div style="font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--text-m);margin-bottom:8px;">🛏️ Student Rooms (${subRooms.length})</div>
        <div style="max-height:200px;overflow-y:auto;border:1px solid var(--border);border-radius:8px;">
          <table style="width:100%;border-collapse:collapse;font-size:0.75rem;">
            <thead style="background:var(--bg-s);position:sticky;top:0;">
              <tr>
                <th style="padding:8px;text-align:left;border-bottom:1px solid var(--border);color:var(--text-m);">Login ID</th>
                <th style="padding:8px;text-align:left;border-bottom:1px solid var(--border);color:var(--text-m);">Password</th>
                <th style="padding:8px;text-align:left;border-bottom:1px solid var(--border);color:var(--text-m);">Status</th>
              </tr>
            </thead>
            <tbody>
      `;
      subRooms.forEach(room => {
        tblHtml += `
          <tr>
            <td style="padding:8px;border-bottom:1px solid var(--border);color:var(--cyan);font-family:monospace;">${room.id}</td>
            <td style="padding:8px;border-bottom:1px solid var(--border);font-family:monospace;">${room.password}</td>
            <td style="padding:8px;border-bottom:1px solid var(--border);">${room.status === 'active' ? '<span style="color:#00ff88">Active</span>' : 'Inactive'}</td>
          </tr>
        `;
      });
      tblHtml += '</tbody></table></div>';
      subRoomsContainer.innerHTML = tblHtml;
    }
  } catch(e) {
    subRoomsContainer.innerHTML = '<div style="color:#ff6b6b;font-size:0.8rem;">Failed to load sub-rooms.</div>';
  }
};
window.saveHostelPassword = async function(hostelId) {
  const newPass = document.getElementById('hostel-new-pass').value.trim();
  const msg = document.getElementById('hostel-pass-msg');
  if (!newPass) { msg.style.color='#ff6b6b'; msg.textContent='❌ Please enter a new password.'; return; }
  const btn = document.getElementById('hostel-save-pass-btn');
  btn.disabled = true; btn.textContent = 'Saving…';
  const ok = await NSStore.updateHostel(hostelId, { password: newPass });
  if (ok) {
    msg.style.color = '#00ff88'; msg.textContent = '✅ Password updated successfully!';
    showAdminToast('✅ Hostel password updated!');
  } else {
    msg.style.color = '#ff6b6b'; msg.textContent = '❌ Failed to update password.';
  }
  btn.disabled = false; btn.textContent = '💾 Save';
};
window.acceptHostelPlan = async function(hostelId) {
  if (!confirm('Accept this plan request? The hostel will be notified to make payment.')) return;
  const ok = await NSStore.updateHostel(hostelId, { status: 'payment_pending' });
  if(ok) {
    showAdminToast('Plan accepted! Hostel must now make payment.');
    openHostelModal(hostelId);
    loadAdminHostels();
  }
};
window.approveHostelPlan = async function(hostelId) {
  if (!confirm('Approve offline payment and activate subscription for this hostel?')) return;
  const h = await NSStore.getHostelById(hostelId);
  const now = new Date();
  let start = new Date(now);
  if (h.plan_end) {
    const currentEnd = new Date(h.plan_end);
    if (currentEnd > now) {
      start = currentEnd;
    }
  }
  const end = new Date(start);
  if (h.plan === 'monthly') end.setMonth(end.getMonth() + 1);
  else end.setFullYear(end.getFullYear() + 1);
  // Format as YYYY-MM-DD in local time
  const getLocalStr = d => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  };
  const ok = await NSStore.updateHostelPlan(
    hostelId, h.plan, h.rooms,
    getLocalStr(start),
    getLocalStr(end)
  );
  if(ok) {
    await NSStore.updateHostel(hostelId, { status: 'active' });
    
    // Auto-generate the single room for PG accounts immediately upon plan activation
    if (hostelId.startsWith('PG-')) {
      const roomId = `${hostelId}-R1`;
      const existingRooms = await NSStore.getHostelRooms(hostelId);
      if (!existingRooms.find(r => r.id === roomId)) {
        const pass = Math.floor(1000 + Math.random() * 9000).toString();
        await NSStore.createHostel({
          id: roomId,
          name: `${h.name} - PG Student`,
          password: pass,
          owner_name: 'STUDENT',
          phone: h.phone,
          email: h.email,
          city: h.city,
          address: h.address,
          pincode: h.pincode,
          rooms: 1
        });
      }
    }
    
    showAdminToast('Payment approved. Plan activated!');
    openHostelModal(hostelId);
    loadAdminHostels();
  }
};
// Hostel bookings
async function loadAdminHostelBookings() {
  const tbody = document.getElementById('hostel-bookings-tbody');
  if (!tbody) return;
  tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:24px;color:var(--text-muted);">Loading…</td></tr>';
  try {
    const bookings = await NSStore.getAllHostelBookings();
    if (!bookings.length) { tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:32px;color:var(--text-muted);">No hostel requests yet.</td></tr>'; return; }
    tbody.innerHTML = bookings.map(b => {
      const statusColor = { pending:'#ffb300', assigned:'#00f5ff', completed:'#00ff88' }[b.status]||'#666';
      return `
        <tr>
          <td style="font-weight:600;">${b.hostel_name||b.hostel_id}</td>
          <td>${b.service_type}</td>
          <td style="max-width:180px;color:var(--text-secondary);font-size:12px;">${b.description||'—'}</td>
          <td style="color:var(--text-secondary);">${b.preferred_time||'Any'}</td>
          <td><span style="padding:3px 10px;border-radius:99px;font-size:11px;font-weight:600;background:${statusColor}18;color:${statusColor};">${b.status}</span></td>
          <td style="color:var(--text-secondary);">${b.assigned_sm_name||'—'}</td>
          <td style="color:var(--text-muted);font-size:11px;">${b.created_at?new Date(b.created_at).toLocaleDateString('en-IN'):'—'}</td>
        </tr>
      `;
    }).join('');
  } catch(e) { tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:#ff6b6b;">Failed to load.</td></tr>'; }
}
// Hostel and PG unlock requests
async function loadHostelUnlockRequests() {
  const tbody = document.getElementById('unlock-requests-tbody');
  if (!tbody) return;
  tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:24px;color:var(--text-muted);">Loading…</td></tr>';
  try {
    const hostelReqs = await NSStore.getHostelUnlockRequests();
    const pgReqs = await NSStore.getPgUnlockRequests();
    
    const allReqs = [
      ...hostelReqs.map(r => ({ ...r, reqType: 'Hostel' })),
      ...pgReqs.map(r => ({ ...r, reqType: 'PG' }))
    ];
    
    if (!allReqs.length) { tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:32px;color:var(--text-muted);">No pending unlock requests.</td></tr>'; return; }
    
    tbody.innerHTML = allReqs.map(sm => `
      <tr>
        <td style="font-family:monospace;font-size:12px;">${sm.id}</td>
        <td style="font-weight:600;">${sm.name}</td>
        <td>${sm.phone||'—'}</td>
        <td>${sm.spec||'—'}</td>
        <td>
          <span style="padding:3px 10px;border-radius:99px;font-size:11px;font-weight:600;background:rgba(255,179,0,0.1);color:#ffb300;">Pending ${sm.reqType}</span>
        </td>
        <td>
          <button onclick="${sm.reqType === 'Hostel' ? `approveHostelUnlockAdmin('${sm.id}')` : `approvePgUnlockAdmin('${sm.id}')`}" style="background:rgba(0,255,136,0.1);border:1px solid rgba(0,255,136,0.25);color:#00ff88;padding:5px 14px;border-radius:6px;font-size:12px;cursor:pointer;font-family:inherit;font-weight:600;">
            ✓ Approve ${sm.reqType}
          </button>
        </td>
      </tr>
    `).join('');
  } catch(e) { tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:#ff6b6b;">Failed to load.</td></tr>'; }
}
async function approveHostelUnlockAdmin(smId) {
  const ok = await NSStore.approveHostelUnlock(smId);
  if (ok) { showAdminToast('✅ Hostel unlock approved for ' + smId); loadHostelUnlockRequests(); }
  else showAdminToast('❌ Failed to approve.', 'error');
}
async function approvePgUnlockAdmin(smId) {
  const ok = await NSStore.approvePgUnlock(smId);
  if (ok) { showAdminToast('✅ PG unlock approved for ' + smId); loadHostelUnlockRequests(); }
  else showAdminToast('❌ Failed to approve.', 'error');
}
function showAdminToast(msg, type='success') {
  // Try existing admin toast if available
  const t = document.querySelector('.adm-toast') || document.createElement('div');
  t.className = 'adm-toast';
  t.style.cssText = 'position:fixed;bottom:24px;right:24px;z-index:9999;background:rgba(20,20,28,0.95);border:1px solid rgba(255,255,255,0.1);padding:14px 20px;border-radius:12px;font-size:13px;font-weight:500;color:#f0f6ff;backdrop-filter:blur(20px);box-shadow:0 8px 32px rgba(0,0,0,0.5);transition:all 0.3s;';
  t.textContent = msg;
  if (!t.parentNode) document.body.appendChild(t);
  setTimeout(() => t.remove(), 3000);
}
// Trigger on panel nav
document.addEventListener('click', e => {
  const btn = e.target.closest('[data-panel="hostels"]');
  if (btn) { setTimeout(() => { switchHTab('pricing'); loadHostelPricingForm(); }, 100); }
});
/* ── Hostel ID & Password Auto-Generators ── */
function genHostelId() {
  const typeEl = document.getElementById('ch-type');
  const prefix = (typeEl && typeEl.value === 'PG') ? 'PG' : 'HST';
  const cityEl = document.getElementById('ch-city');
  const city = (cityEl && cityEl.value.trim()) ? cityEl.value.trim().toUpperCase().replace(/\s+/g,'-').slice(0,10) : 'CITY';
  const num = Math.floor(1000 + Math.random() * 9000);
  document.getElementById('ch-id').value = `${prefix}-${city}-${num}`;
  document.getElementById('ch-id').style.borderColor = '#00f5ff';
  setTimeout(() => document.getElementById('ch-id').style.borderColor = '', 1500);
}
function genHostelPass() {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789@#!';
  let pass = '';
  for (let i = 0; i < 10; i++) pass += chars[Math.floor(Math.random() * chars.length)];
  document.getElementById('ch-password').value = pass;
  document.getElementById('ch-password').style.borderColor = '#00ff88';
  setTimeout(() => document.getElementById('ch-password').style.borderColor = '', 1500);
}
/* ── B2B SERVICE HISTORY ────────────────────────────────────── */
let _b2bAllData = [];
let _b2bFilter  = 'all';
const STATUS_BADGE = {
  completed: 'background:rgba(0,255,136,.12);color:#00ff88;border:1px solid rgba(0,255,136,.25);',
  pending:   'background:rgba(255,179,0,.12);color:#ffb300;border:1px solid rgba(255,179,0,.25);',
  assigned:  'background:rgba(0,245,255,.12);color:#00f5ff;border:1px solid rgba(0,245,255,.25);',
  cancelled: 'background:rgba(255,80,80,.12);color:#ff6b6b;border:1px solid rgba(255,80,80,.25);',
};
async function loadB2BHistory() {
  const tbody = document.getElementById('b2b-history-tbody');
  if (!tbody) return;
  tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;padding:32px;color:var(--adm-text-muted);">Loading…</td></tr>';
  try {
    _b2bAllData = await NSStore.getAllHostelBookings();
    renderB2BTable(_b2bAllData);
    // Update stats
    const total     = _b2bAllData.length;
    const completed = _b2bAllData.filter(b => b.status === 'completed').length;
    const pending   = _b2bAllData.filter(b => b.status === 'pending').length;
    const assigned  = _b2bAllData.filter(b => b.status === 'assigned').length;
    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    set('b2b-stat-total',     total);
    set('b2b-stat-completed', completed);
    set('b2b-stat-pending',   pending);
    set('b2b-stat-assigned',  assigned);
    // Badge in sidebar
    const badge = document.getElementById('badge-b2b-history');
    if (badge) { badge.textContent = pending; badge.style.display = pending ? '' : 'none'; }
  } catch(e) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;color:#ff6b6b;">Failed to load.</td></tr>';
  }
}
function filterB2BHistory(filter) {
  _b2bFilter = filter;
  // Update tab styles
  ['all','hostel','pg','completed','pending'].forEach(f => {
    const btn = document.getElementById('b2b-f-' + f);
    if (btn) {
      btn.classList.toggle('b2b-ftab-active', f === filter);
    }
  });
  let data = _b2bAllData;
  if (filter === 'hostel')    data = data.filter(b => !b.hostel_id || !b.hostel_id.startsWith('PG-'));
  if (filter === 'pg')        data = data.filter(b => b.hostel_id && b.hostel_id.startsWith('PG-'));
  if (filter === 'completed') data = data.filter(b => b.status === 'completed');
  if (filter === 'pending')   data = data.filter(b => b.status === 'pending');
  renderB2BTable(data);
}
function renderB2BTable(data) {
  const tbody = document.getElementById('b2b-history-tbody');
  if (!tbody) return;
  if (!data.length) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;padding:32px;color:var(--adm-text-muted);">No records found.</td></tr>';
    return;
  }
  const SVC_ICONS = { Electrical:'⚡', Carpentry:'🪵', Plumbing:'🔧', 'AC Servicing':'❄️' };
  tbody.innerHTML = data.map(b => {
    const isPg   = b.hostel_id && b.hostel_id.startsWith('PG-');
    const type   = isPg
      ? '<span style="padding:2px 10px;border-radius:20px;font-size:11px;font-weight:700;background:rgba(0,245,255,.12);color:#00f5ff;border:1px solid rgba(0,245,255,.25);">🏠 PG</span>'
      : '<span style="padding:2px 10px;border-radius:20px;font-size:11px;font-weight:700;background:rgba(123,97,255,.12);color:#a78bfa;border:1px solid rgba(123,97,255,.25);">🏨 Hostel</span>';
    const sIcon  = SVC_ICONS[b.service_type] || '🔨';
    const stBadge = STATUS_BADGE[b.status] || 'background:rgba(255,255,255,.06);color:var(--adm-text-secondary);border:1px solid rgba(255,255,255,.1);';
    const date   = b.created_at ? new Date(b.created_at).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' }) : '—';
    return `<tr>
      <td>${type}</td>
      <td style="font-weight:600;">${b.hostel_name || '—'}<br><span style="font-size:11px;color:var(--adm-text-muted);">📍 ${b.hostel_pincode || '—'}</span></td>
      <td style="vertical-align: middle;"><div style="display:flex;align-items:center;gap:8px;">${adminIconHTML(b.service_type || '', '24px')} <span>${b.service_type || '—'}</span></div></td>
      <td style="max-width:180px;color:var(--adm-text-secondary);font-size:12px;">${b.description || '—'}</td>
      <td style="font-size:12px;color:var(--adm-text-secondary);">${b.preferred_time || 'Any'}</td>
      <td style="font-size:12px;">${b.assigned_sm_name || '<span style="color:var(--adm-text-muted);">Unassigned</span>'}</td>
      <td><span style="padding:3px 10px;border-radius:99px;font-size:11px;font-weight:600;${stBadge}">${b.status}</span></td>
      <td style="font-size:12px;color:var(--adm-text-muted);">${date}</td>
    </tr>`;
  }).join('');
}

/* ================================================================
   REAL-TIME ORDER SUBSCRIPTION
   Listens to Supabase for ANY order UPDATE (including server-side
   cron reassignments) and auto-refreshes:
     • Assignment Tracking table
     • Assignment Audit Trail panel
     • Order badge counts
   Works even when the cron runs while admin panel is open.
================================================================ */
(function startAdminRealtime() {
  if (typeof NSStore === 'undefined' || !NSStore.supabase) return;

  let _realtimeChannel = null;
  let _refreshDebounce = null;

  function scheduleRefresh(label) {
    // Debounce — batch rapid updates into a single refresh after 1.5s
    clearTimeout(_refreshDebounce);
    _refreshDebounce = setTimeout(async () => {
      console.log('[AdminRealtime] Order change detected:', label, '— refreshing panels…');

      // Re-render Assignment Tracking + Audit Trail if currently visible
      const auditPanel = document.getElementById('panel-assignment-tracking');
      if (auditPanel && auditPanel.classList.contains('active')) {
        await renderRevenue();
      }

      // Refresh order badge count
      try {
        const allOrds = await getAllOrders();
        const badge = document.getElementById('badge-orders');
        if (badge) badge.textContent = allOrds.length;
      } catch(e) { /* non-fatal */ }

      // Show subtle toast
      showAdminToast('🔄 Assignment updated automatically', 'info');
    }, 1500);
  }

  function subscribe() {
    if (_realtimeChannel) NSStore.supabase.removeChannel(_realtimeChannel);

    _realtimeChannel = NSStore.supabase
      .channel('admin-orders-realtime')
      .on('postgres_changes', {
        event: 'UPDATE', schema: 'public', table: 'orders',
      }, payload => {
        scheduleRefresh(`Order ${payload.new?.id} → ${payload.new?.status} → SM: ${payload.new?.smId}`);
      })
      .on('postgres_changes', {
        event: 'INSERT', schema: 'public', table: 'orders',
      }, payload => {
        scheduleRefresh(`New order: ${payload.new?.id}`);
      })
      .subscribe(status => {
        if (status === 'SUBSCRIBED') {
          console.log('[AdminRealtime] ✅ Live order subscription active');
        } else if (status === 'CLOSED' || status === 'CHANNEL_ERROR') {
          console.warn('[AdminRealtime] Connection lost — reconnecting in 5s…');
          setTimeout(subscribe, 5000);
        }
      });
  }

  // Start after a short delay so NSStore is ready
  setTimeout(subscribe, 2000);
})();

/* ================================================================
   ADMIN-SIDE REASSIGNMENT POLLER
   Runs every 30 seconds while admin panel is open.
   Checks all 'assigned' Standard orders → triggers auto-reassign
   if 10-minute window has expired.
   This works as a fallback even before the Vercel cron is deployed.
================================================================ */
(function startAdminReassignPoller() {
  const POLL_INTERVAL = 30 * 1000; // 30 seconds
  const TEN_MINUTES   = 10 * 60 * 1000;

  async function checkAndReassign() {
    if (typeof NSStore === 'undefined') return;
    try {
      const allOrders = await getAllOrders();
      const now = Date.now();
      let triggered = 0;

      for (const order of allOrders) {
        // Standard bookings cascade after 10m, Preferred bindings cascade after 30m
        const type = (order.type || '').toLowerCase();
        if (type.includes('instant') || type.includes('priority')) continue;
        if (order.status !== 'assigned') continue;
        if (!order.assignedAt) continue;

        const isPreferred = type.includes('preferred');
        
        // Use createdAt for timer base if available, same as ns-store
        const timerBase = order.createdAt || order.created_at || order.assignedAt;
        if (!timerBase) continue;
        
        const elapsed = now - new Date(timerBase).getTime();
        const timeoutLimit = isPreferred ? (30 * 60 * 1000) : TEN_MINUTES;

        if (elapsed >= timeoutLimit) {
          console.log(`[AdminPoller] Order ${order.id} expired (${Math.floor(elapsed/60000)}min) — triggering reassign`);
          await NSStore.autoReassignExpiredOrder(order.id);
          triggered++;
        }
      }

      if (triggered > 0) {
        console.log(`[AdminPoller] Triggered ${triggered} reassignment(s)`);
        // Let the real-time subscription handle the UI refresh
      }
    } catch(e) {
      console.warn('[AdminPoller] Error:', e.message);
    }
  }

  // Start polling after 3 seconds (wait for NSStore to be ready)
  setTimeout(() => {
    checkAndReassign(); // immediate first run
    setInterval(checkAndReassign, POLL_INTERVAL);
  }, 3000);
})();

/* ── CHAT SAFETY MONITOR ─────────────────────────────────── */
window.loadChatViolations = async function() {
  const tbody  = document.getElementById('chat-safety-tbody');
  if (!tbody) return;
  tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;padding:32px;color:var(--adm-text-muted);">Loading violations...</td></tr>';

  try {
    if (typeof NSStore === 'undefined' || !NSStore.supabase) {
      tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;padding:32px;color:#ff6b6b;">NSStore not available.</td></tr>';
      return;
    }

    const filterVal = document.getElementById('chat-safety-filter')?.value || 'all';
    let query = NSStore.supabase.from('chat_violations').select('*').order('violated_at', { ascending: false }).limit(200);

    if (filterVal === 'phone_number' || filterVal === 'forbidden_keyword') {
      query = query.eq('violation_type', filterVal);
    } else if (filterVal === 'serviceman') {
      query = query.eq('sender_role', 'serviceman');
    } else if (filterVal === 'customer') {
      query = query.eq('sender_role', 'customer');
    } else if (filterVal === 'unreviewed') {
      query = query.eq('reviewed', false);
    }

    const { data, error } = await query;
    if (error) throw error;
    const violations = data || [];

    // Update stats
    const allQuery  = await NSStore.supabase.from('chat_violations').select('*');
    const all       = allQuery.data || [];
    const phones    = all.filter(v => v.violation_type === 'phone_number').length;
    const keywords  = all.filter(v => v.violation_type === 'forbidden_keyword').length;
    const reviewed  = all.filter(v => v.reviewed).length;
    const unrev     = all.filter(v => !v.reviewed).length;

    setTxt('csv-total',    all.length);
    setTxt('csv-phones',   phones);
    setTxt('csv-keywords', keywords);
    setTxt('csv-reviewed', reviewed);

    const badge = document.getElementById('badge-chat-safety');
    if (badge) {
      badge.textContent = unrev;
      badge.style.display = unrev > 0 ? 'inline-flex' : 'none';
    }

    if (!violations.length) {
      tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;padding:32px;color:var(--adm-text-muted);">✅ No violations found for this filter.</td></tr>';
      return;
    }

    const typeLabel = { phone_number: '📞 Phone Number', forbidden_keyword: '🚫 Keyword' };
    const roleLabel = { serviceman: '👷 Serviceman', customer: '👤 Customer' };

    tbody.innerHTML = violations.map(v => {
      const sender = v.sender_role === 'serviceman'
        ? `<strong style="color:var(--cyan)">${v.sm_name || v.sm_id || '—'}</strong><br><span style="font-size:.68rem;color:var(--adm-text-muted);font-family:monospace">${v.sm_id || ''}</span>`
        : `<strong style="color:var(--amber)">${v.customer_name || '—'}</strong><br><span style="font-size:.68rem;color:var(--adm-text-muted);font-family:monospace">${v.customer_id || ''}</span>`;

      const typeTag = v.violation_type === 'phone_number'
        ? `<span style="padding:2px 10px;border-radius:99px;font-size:.68rem;font-weight:700;background:rgba(255,77,77,.12);border:1px solid rgba(255,77,77,.3);color:#ff6b6b;">📞 Phone</span>`
        : `<span style="padding:2px 10px;border-radius:99px;font-size:.68rem;font-weight:700;background:rgba(123,97,255,.12);border:1px solid rgba(123,97,255,.3);color:#a78bfa;">🚫 Keyword</span>`;

      const reviewedTag = v.reviewed
        ? `<span style="color:var(--green);font-size:.75rem;font-weight:600;">✅ Reviewed</span>`
        : `<span style="color:#ff6b6b;font-size:.75rem;font-weight:600;">🔴 Pending</span>`;

      const msgSnippet = (v.message_text || '—').slice(0, 60) + (v.message_text?.length > 60 ? '…' : '');
      const time = v.violated_at ? new Date(v.violated_at).toLocaleString('en-IN', { day:'numeric', month:'short', hour:'2-digit', minute:'2-digit' }) : '—';

      return `<tr style="cursor:pointer;border-bottom:1px solid rgba(255,255,255,.04);" onclick="openOrderModal('${v.order_id}')" onmouseenter="this.style.background='rgba(0,245,255,0.04)'" onmouseleave="this.style.background=''">
        <td style="font-size:.78rem;white-space:nowrap;">${time}</td>
        <td>${sender}</td>
        <td>${(roleLabel[v.sender_role] || v.sender_role || '—')}</td>
        <td>${typeTag}</td>
        <td style="max-width:220px;">
          <div style="font-size:.77rem;color:var(--adm-text-secondary);background:rgba(255,255,255,.03);border-radius:6px;padding:4px 8px;border:1px solid rgba(255,255,255,.06);font-family:monospace;word-break:break-all;" title="${(v.message_text||'').replace(/"/g,"'")}">${msgSnippet}</div>
        </td>
        <td style="font-family:monospace;font-size:.8rem;color:var(--cyan);">${v.order_id || '—'}</td>
        <td>${reviewedTag}</td>
        <td style="white-space:nowrap;" onclick="event.stopPropagation()">
          <button onclick="adminViewViolationChat('${v.order_id}','${v.id}')" style="padding:4px 10px;border-radius:6px;border:1px solid rgba(0,245,255,.25);background:rgba(0,245,255,.07);color:var(--cyan);cursor:pointer;font-size:.72rem;font-weight:600;margin-right:4px;">💬 View Chat</button>
          ${!v.reviewed ? `<button onclick="adminMarkViolationReviewed('${v.id}')" style="padding:4px 10px;border-radius:6px;border:1px solid rgba(0,255,136,.25);background:rgba(0,255,136,.07);color:var(--green);cursor:pointer;font-size:.72rem;font-weight:600;">✅ Mark Done</button>` : ''}
        </td>
      </tr>`;
    }).join('');

  } catch(e) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:32px;color:#ff6b6b;">Error loading violations: ${e.message}</td></tr>`;
    console.error('[ChatSafety] Load error:', e);
  }
};

window.adminMarkViolationReviewed = async function(violationId) {
  try {
    await NSStore.supabase.from('chat_violations').update({ reviewed: true }).eq('id', violationId);
    showToast('✅ Violation marked as reviewed.', 'success');
    loadChatViolations();
  } catch(e) {
    showToast('Failed to update: ' + e.message, 'error');
  }
};

function buildReviewMsgRow(m) {
  const isSM      = m.senderrole === 'serviceman';
  const isSupport = m.senderrole === 'support' || m.senderrole === 'admin';
  const time      = m.createdat ? new Date(m.createdat).toLocaleTimeString('en-IN', {hour:'2-digit', minute:'2-digit'}) : '';
  const dateStr   = m.createdat ? new Date(m.createdat).toLocaleDateString('en-IN', {day:'numeric', month:'short'}) : '';
  const align     = isSM ? 'flex-end' : 'flex-start';
  
  let label = isSM ? '👷 Serviceman' : '👤 Customer';
  let labelColor = isSM ? 'color:var(--cyan)' : 'color:var(--amber)';
  let bgGrad = isSM
    ? 'background:linear-gradient(135deg,rgba(0,245,255,.18),rgba(0,255,136,.12));border:1px solid rgba(0,245,255,.2);'
    : 'background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.1);';

  if (isSupport) {
    label = m.senderrole === 'admin' ? '🛡️ Admin' : '🛡️ Support Team';
    labelColor = 'color:#ff3366;font-weight:700;';
    bgGrad = 'background:rgba(255,51,102,0.15); border:1px solid rgba(255,51,102,0.3);';
  }

  if (m.isBlockedPlaceholder) {
    label = isSM ? '🚫 Blocked (Serviceman)' : '🚫 Blocked (Customer)';
    labelColor = 'color:#ff4d4d;font-weight:700;';
    bgGrad = 'background:rgba(255,77,77,0.11);border:1px dashed rgba(255,77,77,0.55);';
  }

  const photosHtml = (m.photos || []).map(p =>
    `<img src="${p}" style="max-width:160px;border-radius:8px;margin-top:6px;display:block;cursor:pointer" onclick="window.open('${p}','_blank')">`
  ).join('');

  const textHtml = m.isBlockedPlaceholder
    ? `<div style="color:#ff6666;font-size:.65rem;font-weight:700;margin-bottom:4px;text-transform:uppercase;letter-spacing:0.5px;">⚠️ Blocked message (never sent)</div>
       <span style="font-family:monospace;background:rgba(255,77,77,0.18);padding:3px 6px;border-radius:4px;display:inline-block;word-break:break-all;color:#ffcccc;">"${m.text}"</span>`
    : (m.text ? m.text : '');

  return `<div style="display:flex;flex-direction:column;align-items:${align};gap:2px;margin-bottom:12px;">
    <div style="font-size:.65rem;${labelColor};margin-bottom:1px;font-weight:600;">${label}</div>
    <div style="${bgGrad}border-radius:12px;padding:9px 13px;font-size:.85rem;color:#fff;max-width:82%;word-break:break-word;line-height:1.45;">
      ${textHtml}${photosHtml}
    </div>
    <div style="font-size:.62rem;color:var(--adm-text-muted);">${dateStr} · ${time}</div>
  </div>`;
}

window.adminViewViolationChat = async function(orderId, violationId) {
  if (!orderId || orderId === 'undefined' || orderId === 'null') {
    showToast('No order ID linked to this violation.', 'error');
    return;
  }

  // Store violationId globally so "Mark Reviewed" button can use it
  window._chatReviewViolationId = violationId || null;

  // Show the modal
  const modal    = document.getElementById('chat-review-modal');
  const titleEl  = document.getElementById('chat-review-title');
  const subEl    = document.getElementById('chat-review-subtitle');
  const bannerEl = document.getElementById('chat-review-violation-banner');
  const msgsEl   = document.getElementById('chat-review-messages');
  const markBtn  = document.getElementById('chat-review-mark-done');

  titleEl.textContent = `Chat — Order ${orderId}`;
  subEl.textContent   = '';
  bannerEl.style.display = 'none';
  msgsEl.innerHTML    = '<div style="text-align:center;color:var(--adm-text-muted);padding:32px;">Loading messages...</div>';
  modal.classList.remove('hidden');

  // Initialize tabs to Public mode
  window._activeReviewTab = 'public';
  const tabPublic = document.getElementById('tab-btn-public');
  const tabInternal = document.getElementById('tab-btn-internal');
  const badgeInternal = document.getElementById('internal-chat-badge');
  if (tabPublic) {
    tabPublic.style.borderBottom = '2px solid var(--cyan,#00f5ff)';
    tabPublic.style.color = '#fff';
    tabPublic.style.fontWeight = '700';
  }
  if (tabInternal) {
    tabInternal.style.borderBottom = '2px solid transparent';
    tabInternal.style.color = 'var(--text-s,#888)';
    tabInternal.style.fontWeight = '600';
  }
  if (badgeInternal) {
    badgeInternal.style.display = 'none';
  }

  // Initialize transfer input and display owner
  const transferInput = document.getElementById('chat-transfer-id-input');
  if (transferInput) {
    transferInput.value = '';
  }
  const ownerEl = document.getElementById('chat-review-active-owner');
  if (ownerEl) {
    ownerEl.textContent = 'Current Owner: Fetching...';
  }

  try {
    // Fetch active order details for owner code
    const { data: orderData } = await NSStore.supabase
      .from('orders').select('support_owner_code')
      .eq('id', orderId).single();
    
    const ownerCode = orderData ? (orderData.support_owner_code || 'None') : 'None';
    if (ownerEl) {
      ownerEl.textContent = `Current Owner: ${ownerCode}`;
    }

    let viol = null;
    // Fetch violation details for the banner
    if (violationId) {
      const { data } = await NSStore.supabase.from('chat_violations').select('*').eq('id', violationId).single();
      viol = data;
      if (viol) {
        const typeLabel   = viol.violation_type === 'phone_number' ? '📞 Phone Number Detected' : '🚫 Forbidden Keyword Detected';
        const senderName  = viol.sender_role === 'serviceman'
          ? `👷 ${viol.sm_name || viol.sm_id || 'Serviceman'}`
          : `👤 ${viol.customer_name || viol.customer_id || 'Customer'}`;
        const violTime    = viol.violated_at ? new Date(viol.violated_at).toLocaleString('en-IN') : '';

        bannerEl.innerHTML = `
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
            <span style="font-size:.85rem;font-weight:700;">${typeLabel}</span>
            <span style="font-size:.72rem;opacity:.7;">· ${senderName} · ${violTime}</span>
          </div>
          <div style="font-size:.78rem;opacity:.9;">
            <span style="opacity:.7;">🚷 Blocked message (never sent to chat):</span><br>
            <span style="display:inline-block;margin-top:4px;padding:5px 10px;border-radius:6px;background:rgba(255,77,77,0.15);border:1px dashed rgba(255,77,77,0.4);font-family:monospace;word-break:break-all;">"${(viol.message_text||'—')}"</span>
          </div>`;
        bannerEl.style.display = 'block';

        subEl.textContent     = viol.reviewed ? '✅ Already reviewed' : '🔴 Pending review';
        markBtn.style.display = viol.reviewed ? 'none' : '';
      }
    }

    // Fetch all messages for this order
    const { data: msgs, error } = await NSStore.supabase
      .from('messages').select('*')
      .eq('orderid', orderId)
      .order('createdat', { ascending: true });

    if (error) throw error;

    // Fetch all violations for this order to display them chronologically
    const { data: viols } = await NSStore.supabase
      .from('chat_violations').select('*')
      .eq('order_id', orderId);

    // Filter real chat messages — skip system/automated warnings
    const realMsgs = (msgs || []).filter(m => m.senderrole !== 'system' && m.senderid !== 'system');

    // Chronologically inject all blocked messages found for this order
    if (viols && viols.length > 0) {
      viols.forEach(v => {
        if (v.message_text) {
          realMsgs.push({
            isBlockedPlaceholder: true,
            createdat: v.violated_at,
            senderrole: v.sender_role,
            text: v.message_text,
            photos: []
          });
        }
      });
    }

    // Sort the combined array chronologically
    realMsgs.sort((a, b) => {
      const timeA = a.createdat ? new Date(a.createdat).getTime() : 0;
      const timeB = b.createdat ? new Date(b.createdat).getTime() : 0;
      return timeA - timeB;
    });

    if (realMsgs.length === 0) {
      msgsEl.innerHTML = '<div style="text-align:center;color:var(--adm-text-muted);padding:32px;">No messages found for this order.</div>';
    } else {
      msgsEl.innerHTML = realMsgs.map(m => buildReviewMsgRow(m)).join('');
    }

    // Scroll to bottom
    msgsEl.scrollTop = msgsEl.scrollHeight;

    // Setup active realtime websocket channels for active review modal
    if (window._chatReviewActiveChannel) {
      window._chatReviewActiveChannel.unsubscribe();
      window._chatReviewActiveChannel = null;
    }

    window._chatReviewActiveOrderId = orderId;
    window._chatReviewActiveChannel = NSStore.subscribeToMessages(orderId, (newMsg) => {
      if (window._activeReviewTab === 'public') {
        const el = document.getElementById('chat-review-messages');
        if (el) {
          if (el.innerHTML.includes('No messages found') || el.innerHTML.includes('Loading messages')) {
            el.innerHTML = '';
          }
          el.insertAdjacentHTML('beforeend', buildReviewMsgRow(newMsg));
          el.scrollTop = el.scrollHeight;
        }
      }
    });

    // Also set up internal coordination realtime stream subscription
    if (window._internalReviewActiveChannel) {
      window._internalReviewActiveChannel.unsubscribe();
      window._internalReviewActiveChannel = null;
    }

    window._internalReviewActiveChannel = NSStore.supabase.channel('internal-msgs-' + orderId)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'internal_coordination_messages', filter: `order_id=eq.${orderId}` }, p => {
        if (p.eventType === 'INSERT') {
          handleIncomingInternalMessage(p.new);
        } else if (p.eventType === 'UPDATE') {
          handleIncomingInternalMessageUpdate(p.new);
        }
      })
      .subscribe();

    const chatInput = document.getElementById('chat-review-input');
    if (chatInput) {
      chatInput.value = '';
      chatInput.onkeydown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          if (window._activeReviewTab === 'internal') {
            window.sendInternalChatMessage();
          } else {
            window.sendAdminChatMessage();
          }
        }
      };
      setTimeout(() => chatInput.focus(), 150);
    }

    // Auto-mark as reviewed
    if (violationId) {
      await NSStore.supabase.from('chat_violations').update({ reviewed: true }).eq('id', violationId);
      markBtn.style.display = 'none';
      subEl.textContent = '✅ Marked as reviewed';
      loadChatViolations(); // refresh the table in background
    }

    // Pre-cache/load the coordination state
    await loadInternalCoordinationState();

  } catch(e) {
    msgsEl.innerHTML = `<div style="text-align:center;color:#ff6b6b;padding:32px;">Error loading chat: ${e.message}</div>`;
    console.error('[ChatReview]', e);
  }
};

window.closeChatReviewModal = function() {
  document.getElementById('chat-review-modal').classList.add('hidden');
  window._chatReviewViolationId = null;
  if (window._chatReviewActiveChannel) {
    window._chatReviewActiveChannel.unsubscribe();
    window._chatReviewActiveChannel = null;
  }
  if (window._internalReviewActiveChannel) {
    window._internalReviewActiveChannel.unsubscribe();
    window._internalReviewActiveChannel = null;
  }
  window._chatReviewActiveOrderId = null;
};

// --- PRIVATE COORDINATION & MESSAGING LOGIC ---
window.switchReviewTab = async function(tab) {
  if (tab === window._activeReviewTab) return;
  window._activeReviewTab = tab;

  const tabPublic = document.getElementById('tab-btn-public');
  const tabInternal = document.getElementById('tab-btn-internal');
  const badgeInternal = document.getElementById('internal-chat-badge');
  const bannerEl = document.getElementById('chat-review-violation-banner');
  const msgsEl = document.getElementById('chat-review-messages');
  const sendBtn = document.getElementById('chat-review-send');
  const chatInput = document.getElementById('chat-review-input');

  if (tab === 'public') {
    // Style tabs
    if (tabPublic) {
      tabPublic.style.borderBottom = '2px solid var(--cyan,#00f5ff)';
      tabPublic.style.color = '#fff';
      tabPublic.style.fontWeight = '700';
    }
    if (tabInternal) {
      tabInternal.style.borderBottom = '2px solid transparent';
      tabInternal.style.color = 'var(--text-s,#888)';
      tabInternal.style.fontWeight = '600';
    }

    // Controls
    if (sendBtn) {
      sendBtn.innerHTML = 'Send 🛡️';
      sendBtn.onclick = window.sendAdminChatMessage;
    }
    if (chatInput) {
      chatInput.placeholder = 'Type a message as Support Team...';
    }

    // Restore banner if there was a violation banner
    if (window._chatReviewViolationId) {
      bannerEl.style.display = 'block';
    } else {
      bannerEl.style.display = 'none';
    }

    // Reload public messages
    msgsEl.innerHTML = '<div style="text-align:center;color:var(--text-s);padding:32px;">Loading messages...</div>';
    const orderId = window._chatReviewActiveOrderId;
    const { data: msgs } = await NSStore.supabase.from('messages').select('*').eq('orderid', orderId).order('createdat', { ascending: true });
    const { data: viols } = await NSStore.supabase.from('chat_violations').select('*').eq('order_id', orderId);
    
    const realMsgs = (msgs || []).filter(m => m.senderrole !== 'system' && m.senderid !== 'system');
    if (viols && viols.length > 0) {
      viols.forEach(v => {
        if (v.message_text) {
          realMsgs.push({ isBlockedPlaceholder: true, createdat: v.violated_at, senderrole: v.sender_role, text: v.message_text, photos: [] });
        }
      });
    }
    realMsgs.sort((a, b) => new Date(a.createdat || 0) - new Date(b.createdat || 0));

    if (realMsgs.length === 0) {
      msgsEl.innerHTML = '<div style="text-align:center;color:var(--text-s);padding:32px;">No messages found for this order.</div>';
    } else {
      msgsEl.innerHTML = realMsgs.map(m => buildReviewMsgRow(m)).join('');
    }
    msgsEl.scrollTop = msgsEl.scrollHeight;

  } else {
    // Switch to Internal
    if (tabPublic) {
      tabPublic.style.borderBottom = '2px solid transparent';
      tabPublic.style.color = 'var(--text-s,#888)';
      tabPublic.style.fontWeight = '600';
    }
    if (tabInternal) {
      tabInternal.style.borderBottom = '2px solid var(--cyan,#00f5ff)';
      tabInternal.style.color = '#fff';
      tabInternal.style.fontWeight = '700';
    }
    if (badgeInternal) {
      badgeInternal.style.display = 'none';
    }

    // Controls
    if (sendBtn) {
      sendBtn.innerHTML = 'Send 🤝';
      sendBtn.onclick = window.sendInternalChatMessage;
    }
    if (chatInput) {
      chatInput.placeholder = 'Type a private coordination message...';
    }

    // Hide violation banner (private chats are exempt)
    bannerEl.style.display = 'none';

    // Load and render internal messages
    await loadInternalReviewMessages();
  }
  if (chatInput) chatInput.focus();
};

async function resolvePartnerInfo(orderId, ownerCode) {
  if (!ownerCode) return { code: null, name: 'None' };
  
  const { data: emp } = await NSStore.supabase
    .from('employees')
    .select('username')
    .eq('employee_code', ownerCode)
    .maybeSingle();
  return { code: ownerCode, name: emp ? emp.username : 'Support Agent' };
}

window.loadInternalCoordinationState = async function() {
  const orderId = window._chatReviewActiveOrderId;
  if (!orderId) return;

  const ownerEl = document.getElementById('chat-review-active-owner');
  const inputArea = document.getElementById('coordination-input-area');
  const activeArea = document.getElementById('coordination-active-area');
  const partnerInfo = document.getElementById('coordination-partner-info');

  try {
    const { data: orderData } = await NSStore.supabase
      .from('orders').select('support_owner_code')
      .eq('id', orderId).single();
    
    const ownerCode = orderData ? orderData.support_owner_code : null;

    if (!ownerCode) {
      if (ownerEl) ownerEl.textContent = 'Partner: None';
      if (inputArea) inputArea.style.display = 'flex';
      if (activeArea) activeArea.style.display = 'none';
    } else {
      const partner = await resolvePartnerInfo(orderId, ownerCode);
      if (ownerEl) ownerEl.textContent = `Partner: ${partner.code}`;
      if (partnerInfo) partnerInfo.textContent = `Connected: ${partner.name} (ID: ${partner.code})`;
      if (inputArea) inputArea.style.display = 'none';
      if (activeArea) activeArea.style.display = 'flex';
    }
  } catch (e) {
    console.error('[LoadCoordinationStateError]', e);
  }
};

window.loadInternalReviewMessages = async function() {
  const orderId = window._chatReviewActiveOrderId;
  if (!orderId) return;
  
  const msgsEl = document.getElementById('chat-review-messages');
  if (!msgsEl) return;
  
  try {
    const { data: msgs, error } = await NSStore.supabase
      .from('internal_coordination_messages')
      .select('*')
      .eq('order_id', orderId)
      .order('created_at', { ascending: true });
      
    if (error) throw error;
    
    window._internalMessages = msgs || [];
    
    if (window._internalMessages.length === 0) {
      msgsEl.innerHTML = '<div style="text-align:center;color:var(--text-s);padding:32px;">No coordination messages yet. Connect above or send a message to start!</div>';
    } else {
      msgsEl.innerHTML = window._internalMessages.map(m => buildInternalMsgRow(m)).join('');
    }
    
    msgsEl.scrollTop = msgsEl.scrollHeight;
  } catch (e) {
    console.error('[LoadInternalMessagesError]', e);
    msgsEl.innerHTML = `<div style="text-align:center;color:#ff6b6b;padding:32px;">Error loading messages: ${e.message}</div>`;
  }
};

function buildInternalMsgRow(m) {
  const isMe = (m.sender_code === '00000000');
  const isSystem = m.sender_code === 'system' || m.sender_name === 'System' || m.message_text.startsWith('🤝') || m.message_text.startsWith('✅');
  
  const time = m.created_at ? new Date(m.created_at).toLocaleTimeString('en-IN', {hour:'2-digit', minute:'2-digit'}) : '';
  const dateStr = m.created_at ? new Date(m.created_at).toLocaleDateString('en-IN', {day:'numeric', month:'short'}) : '';
  
  if (isSystem) {
    return `<div style="display:flex;justify-content:center;margin-bottom:12px;width:100%;">
      <div style="background:rgba(0,245,255,0.06);border:1px solid rgba(0,245,255,0.18);border-radius:20px;padding:6px 16px;font-size:0.75rem;color:var(--cyan,#00f5ff);text-align:center;max-width:90%;box-shadow:0 2px 8px rgba(0,245,255,0.04);">
        ${m.message_text}
      </div>
    </div>`;
  }
  
  const align = isMe ? 'flex-end' : 'flex-start';
  const label = m.sender_name + ` (ID: ${m.sender_code})`;
  const labelColor = isMe ? 'color:var(--cyan,#00f5ff)' : 'color:var(--text-s,#888)';
  
  const bgGrad = isMe 
    ? 'background:linear-gradient(135deg,rgba(0,245,255,0.18),rgba(0,178,254,0.12));border:1px solid rgba(0,245,255,0.25);'
    : 'background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);';
    
  return `<div style="display:flex;flex-direction:column;align-items:${align};gap:2px;margin-bottom:12px;width:100%;">
    <div style="font-size:0.65rem;${labelColor};margin-bottom:1px;font-weight:600;">${label}</div>
    <div style="${bgGrad}border-radius:12px;padding:9px 13px;font-size:0.82rem;color:#fff;max-width:82%;word-break:break-word;line-height:1.45;box-shadow:0 4px 12px rgba(0,0,0,0.15);">
      ${m.message_text}
    </div>
    <div style="font-size:0.6rem;color:var(--text-s,#888);margin-top:2px;">${dateStr} · ${time}</div>
  </div>`;
}

window.initiateInternalCoordination = async function() {
  const orderId = window._chatReviewActiveOrderId;
  if (!orderId) {
    showToast('No active order context found for coordination.', 'error');
    return;
  }
  
  const inputEl = document.getElementById('chat-transfer-id-input');
  if (!inputEl) return;
  const targetId = inputEl.value.trim();
  
  if (!/^\d{8}$/.test(targetId)) {
    showToast('Invalid Employee ID. Must be exactly 8 digits.', 'error');
    return;
  }
  
  const btn = document.getElementById('coordination-connect-btn');
  if (btn) { btn.disabled = true; btn.textContent = 'Connecting...'; }
  
  try {
    // 1. Verify target employee exists
    const { data: emp, error: empErr } = await NSStore.supabase
      .from('employees')
      .select('username, role, id')
      .eq('employee_code', targetId)
      .maybeSingle();
      
    if (empErr || !emp) {
      showToast('No support member found with this 8-digit ID.', 'error');
      if (btn) { btn.disabled = false; btn.textContent = 'Connect'; }
      return;
    }
    
    // 2. Update order support owner code
    const { error: updateErr } = await NSStore.supabase
      .from('orders')
      .update({ support_owner_code: targetId })
      .eq('id', orderId);
      
    if (updateErr) {
      showToast('Failed to assign support owner in database.', 'error');
      if (btn) { btn.disabled = false; btn.textContent = 'Connect'; }
      return;
    }
    
    // 3. Post system message to log the transfer in the chat
    const initiatorName = 'Admin';
    const initiatorCode = '00000000';
    const roleLabel = emp.role === 'customer_support' ? 'Customer Support' : 'Serviceman Support';
    const textMsg = `🔄 Case assigned to ${roleLabel} Member ID [${targetId}] (${emp.username}) for private staff coordination.`;
    await NSStore.sendMessage({
      orderId: orderId,
      senderId: 'system',
      senderRole: 'system',
      text: textMsg,
      photos: []
    });
    
    // 4. Post greeting to internal_coordination_messages
    const internalGreeting = `🤝 Private coordination chat started by ${initiatorName} (ID: ${initiatorCode}) with ${emp.username} (ID: ${targetId}).`;
    await NSStore.supabase.from('internal_coordination_messages').insert({
      order_id: orderId,
      sender_id: null,
      sender_name: initiatorName,
      sender_code: initiatorCode,
      recipient_code: targetId,
      message_text: internalGreeting,
      is_resolved: false
    });
    
    inputEl.value = '';
    showToast('Coordination channel established!', 'success');
    
    // Refresh modal review messages and coordination state
    await loadInternalReviewMessages();
    await loadInternalCoordinationState();
    
  } catch (e) {
    console.error('[CaseTransferError]', e);
    showToast('Error establishing coordination: ' + e.message, 'error');
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = 'Connect'; }
  }
};

window.resolveInternalCoordination = async function() {
  const orderId = window._chatReviewActiveOrderId;
  if (!orderId) return;
  
  if (!confirm('Are you sure you want to mark this coordination issue as resolved? This will clear the active assignment and remove the chat from your active chats list.')) {
    return;
  }
  
  try {
    const resolverName = 'Admin';
    const resolverCode = '00000000';
    
    // 1. Post resolution message to standard messages log
    await NSStore.sendMessage({
      orderId: orderId,
      senderId: 'system',
      senderRole: 'system',
      text: `✅ Case coordination successfully resolved by ${resolverName} (ID: ${resolverCode}). Case owner unassigned.`,
      photos: []
    });
    
    // 2. Post resolution message to internal coordination messages
    await NSStore.supabase.from('internal_coordination_messages').insert({
      order_id: orderId,
      sender_id: null,
      sender_name: resolverName,
      sender_code: resolverCode,
      recipient_code: 'system',
      message_text: `✅ Coordination chat marked as RESOLVED by ${resolverName} (ID: ${resolverCode}).`,
      is_resolved: true
    });
    
    // 3. Mark all coordination messages for this order as resolved
    await NSStore.supabase
      .from('internal_coordination_messages')
      .update({ is_resolved: true })
      .eq('order_id', orderId);
      
    // 4. Clear order support owner code
    await NSStore.supabase
      .from('orders')
      .update({ support_owner_code: null })
      .eq('id', orderId);
      
    showToast('Coordination issue resolved successfully!', 'success');
    
    // Refresh coordination state (will hide active area and show connect input)
    await loadInternalCoordinationState();
    
    // If we are on internal tab, reload the messages to show the resolution log
    if (window._activeReviewTab === 'internal') {
      await loadInternalReviewMessages();
    }
    
  } catch (e) {
    console.error('[ResolveCoordinationError]', e);
    showToast('Failed to resolve coordination: ' + e.message, 'error');
  }
};

window.sendInternalChatMessage = async function() {
  const input = document.getElementById('chat-review-input');
  if (!input) return;
  const text = input.value.trim();
  if (!text) return;
  
  const orderId = window._chatReviewActiveOrderId;
  if (!orderId) {
    showToast('No active chat context found.', 'error');
    return;
  }
  
  // Find recipient code
  const { data: orderData } = await NSStore.supabase
    .from('orders').select('support_owner_code')
    .eq('id', orderId).single();
  const ownerCode = orderData ? orderData.support_owner_code : null;
  
  if (!ownerCode) {
    showToast('No active partner to message. Connect first!', 'error');
    return;
  }
  
  let recipientCode = ownerCode;
  
  const sendBtn = document.getElementById('chat-review-send');
  if (sendBtn) sendBtn.disabled = true;
  
  try {
    const senderName = 'Admin';
    const senderCode = '00000000';
    
    await NSStore.supabase.from('internal_coordination_messages').insert({
      order_id: orderId,
      sender_id: null,
      sender_name: senderName,
      sender_code: senderCode,
      recipient_code: recipientCode,
      message_text: text,
      is_resolved: false
    });
    
    input.value = '';
  } catch (e) {
    showToast('Failed to send private message: ' + e.message, 'error');
  } finally {
    if (sendBtn) sendBtn.disabled = false;
    input.focus();
  }
};

function handleIncomingInternalMessage(newMsg) {
  if (newMsg.order_id !== window._chatReviewActiveOrderId) return;
  
  if (window._activeReviewTab === 'internal') {
    const el = document.getElementById('chat-review-messages');
    if (el) {
      if (el.innerHTML.includes('No coordination messages') || el.innerHTML.includes('Loading messages')) {
        el.innerHTML = '';
      }
      el.insertAdjacentHTML('beforeend', buildInternalMsgRow(newMsg));
      el.scrollTop = el.scrollHeight;
    }
    
    if (newMsg.is_resolved || newMsg.message_text.startsWith('✅')) {
      loadInternalCoordinationState();
    }
  } else {
    const badge = document.getElementById('internal-chat-badge');
    if (badge) {
      badge.style.display = 'inline-block';
    }
  }
}

function handleIncomingInternalMessageUpdate(updatedMsg) {
  if (updatedMsg.order_id !== window._chatReviewActiveOrderId) return;
  
  if (updatedMsg.is_resolved) {
    loadInternalCoordinationState();
    if (window._activeReviewTab === 'internal') {
      loadInternalReviewMessages();
    }
  }
}

window.sendAdminChatMessage = async function() {
  const input = document.getElementById('chat-review-input');
  if (!input) return;
  const text = input.value.trim();
  if (!text) return;
  const orderId = window._chatReviewActiveOrderId;
  if (!orderId) {
    showToast('No active chat session found.', 'error');
    return;
  }

  const sendBtn = document.getElementById('chat-review-send');
  if (sendBtn) sendBtn.disabled = true;

  try {
    const sent = await NSStore.sendMessage({
      orderId: orderId,
      senderId: 'admin',
      senderRole: 'admin',
      text: text,
      photos: []
    });

    if (sent) {
      input.value = '';
    }
  } catch(e) {
    showToast('Failed to send message: ' + e.message, 'error');
  } finally {
    if (sendBtn) sendBtn.disabled = false;
    input.focus();
  }
};

window.adminMarkReviewedFromModal = async function() {
  const vid = window._chatReviewViolationId;
  if (!vid) return;
  try {
    await NSStore.supabase.from('chat_violations').update({ reviewed: true }).eq('id', vid);
    document.getElementById('chat-review-subtitle').textContent = '✅ Marked as reviewed';
    document.getElementById('chat-review-mark-done').style.display = 'none';
    showToast('✅ Violation marked as reviewed.', 'success');
    loadChatViolations();
  } catch(e) {
    showToast('Failed: ' + e.message, 'error');
  }
};

// --- FINANCIAL SETTINGS PANEL ---
(function initFinSettings() {
  const CATEGORIES = [
    'Deep Cleaning', 'Plumbing', 'Electrical', 'Carpentry',
    'AC Servicing', 'Refrigerator Repair', 'Geyser Repair',
    'Water Purifier Repair', 'Washing Machine Repair', 'Painting',
    'Relocation', 'Solar', 'Water Pump'
  ];
  
  let currentCommissions = { default: 15.00 };
  let currentDiscounts = {};
  let currentIssueWarranties = {};
  let issueCommissionRules = [];

  async function loadSettings() {
    try {
      // 1. Load Global Warranty Days
      const warrantyInput = document.getElementById('fin-warranty-days');
      if (warrantyInput && typeof NSStore !== 'undefined' && NSStore.getWarrantyDays) {
        const warrantyDays = await NSStore.getWarrantyDays();
        if (warrantyDays !== undefined && warrantyDays !== null) {
          warrantyInput.value = warrantyDays;
        }
      }

      // 2. Load Discounts & Issue Warranties from Admin Settings
      if (typeof NSStore !== 'undefined' && NSStore.getAdminSettings) {
        const s = await NSStore.getAdminSettings();
        currentDiscounts = s.discounts || {};
        currentIssueWarranties = s.issue_warranties || {};
        renderDiscounts();
        initIssueWarrantiesUI();
      }

      // 3. Load Category Commissions from Supabase
      if (typeof NSStore !== 'undefined' && NSStore.supabase) {
        try {
          const { data: comms } = await NSStore.supabase
            .from('category_commissions')
            .select('*');
          
          if (comms && comms.length > 0) {
            comms.forEach(c => {
              currentCommissions[c.category_name] = c.base_rate;
            });
          }
          renderCommissions();
        } catch (e) {
          console.error("Failed to load category commissions", e);
        }

        // 4. Load Issue + Pincode Commission Rules
        try {
          const { data: issueRules } = await NSStore.supabase
            .from('issue_commission_rules')
            .select('*')
            .order('updated_at', { ascending: false });
          issueCommissionRules = issueRules || [];
          initIssueCommissionUI();
          renderIssueCommissionRules();
        } catch (e) {
          console.error("Failed to load issue commission rules", e);
          issueCommissionRules = [];
          renderIssueCommissionRules();
        }
      }
    } catch (err) {
      console.error("Error loading financial settings:", err);
    }
  }

  window.loadSettings = loadSettings;

  // --- Category Commission Rates Rendering ---
  function renderCommissions() {
    const container = document.getElementById('fin-comm-rates-container');
    if (!container) return;
    
    let html = `
      <div style="background:#FFFFFF; padding:18px; border-radius:14px; border:2px solid #FF6B35; box-shadow:0 4px 16px rgba(255,107,53,0.08); grid-column:1 / -1; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px;">
        <div>
          <div style="display:flex; align-items:center; gap:8px;">
            <span style="font-size:20px;">⚡</span>
            <label style="font-size:0.95rem; font-weight:800; color:#0F172A; text-transform:uppercase; letter-spacing:0.04em;">Standard Default Commission Rate</label>
          </div>
          <p style="font-size:0.8rem; color:#64748B; margin:4px 0 0 28px;">Applied automatically when a category doesn't have an explicit override configured.</p>
        </div>
        <div style="display:flex; align-items:center; gap:8px;">
          <input type="number" id="fin-comm-default" class="adm-input" value="${currentCommissions['default'] || 15.00}" style="width:110px; padding:10px 14px; font-size:1.1rem; font-weight:800; color:#FF6B35; border:1px solid #CBD5E1; border-radius:10px; background:#F8FAFC; text-align:right;" min="0" max="100" step="0.5">
          <span style="font-size:1.1rem; font-weight:800; color:#0F172A;">%</span>
        </div>
      </div>
    `;
    
    for (const cat of CATEGORIES) {
      const val = currentCommissions[cat] !== undefined ? currentCommissions[cat] : '';
      html += `
        <div style="background:#FFFFFF; padding:16px 18px; border-radius:12px; border:1px solid #E2E8F0; box-shadow:0 1px 4px rgba(0,0,0,0.03); display:flex; flex-direction:column; justify-content:space-between; gap:12px;">
          <div>
            <div style="font-size:0.88rem; font-weight:700; color:#0F172A; margin-bottom:4px;">${cat}</div>
            <span style="font-size:0.75rem; color:#64748B;">Category commission</span>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <input type="number" class="adm-input fin-comm-input" data-cat="${cat}" value="${val}" placeholder="15" style="flex:1; padding:9px 12px; font-weight:700; font-size:0.95rem; border:1px solid #CBD5E1; border-radius:8px; background:#F8FAFC; color:#0F172A; text-align:right;" min="0" max="100" step="0.5">
            <span style="font-weight:700; color:#64748B; font-size:0.9rem;">%</span>
          </div>
        </div>
      `;
    }
    container.innerHTML = html;
  }

  // --- Category Commissions Save Button ---
  document.getElementById('fin-save-comm-btn')?.addEventListener('click', async () => {
    const btn = document.getElementById('fin-save-comm-btn');
    btn.textContent = 'Saving...'; btn.disabled = true;
    
    try {
      const promises = [];
      const commissionsPayload = {};
      const defaultRateInput = document.getElementById('fin-comm-default');
      const defaultRate = parseFloat(defaultRateInput?.value);
      if (!isNaN(defaultRate)) {
        commissionsPayload.default = defaultRate;
      }

      document.querySelectorAll('.fin-comm-input').forEach(inp => {
        const cat = inp.dataset.cat;
        const val = parseFloat(inp.value);
        if (!isNaN(val)) {
          commissionsPayload[cat] = val;
          promises.push(
            NSStore.supabase
              .from('category_commissions')
              .upsert([{ category_name: cat, base_rate: val }])
          );
        }
      });

      const results = await Promise.all(promises);
      const errors = results.filter(r => r.error);
      if (errors.length > 0) throw new Error("Some commissions failed to save");

      if (Object.keys(commissionsPayload).length > 0 && typeof NSStore.updateAdminSettings === 'function') {
        const ok = await NSStore.updateAdminSettings('commissions', commissionsPayload);
        if (!ok) throw new Error("Failed to sync commission settings");
      }

      showToast('Category commission rates saved successfully!', 'success');
      await loadSettings();
    } catch (e) {
      showToast('Failed to save rates: ' + e.message, 'error');
    } finally {
      btn.textContent = 'Save Commission Rates'; btn.disabled = false;
    }
  });

  // --- Global Warranty Save Button ---
  const saveWarrantyBtn = document.getElementById('fin-save-warranty-btn');
  if (saveWarrantyBtn) {
    saveWarrantyBtn.addEventListener('click', async () => {
      const days = parseInt(document.getElementById('fin-warranty-days').value) || 0;
      saveWarrantyBtn.textContent = 'Saving...';
      const success = await NSStore.updateWarrantyDays(days);
      if (success) {
        showToast('Warranty policy saved to database!', 'success');
      } else {
        showToast('Failed to save warranty policy', 'error');
      }
      saveWarrantyBtn.textContent = 'Save Warranty Policy';
    });
  }

  // --- Dynamic Issue Warranties Logic ---
  const iwCatSelect = document.getElementById('fin-iw-category');
  const iwContainer = document.getElementById('fin-iw-list-container');
  const iwSaveBtn = document.getElementById('fin-save-issue-warranty-btn');

  function initIssueWarrantiesUI() {
    if (!iwCatSelect) return;
    
    if (iwCatSelect.options.length <= 1 && window.NS_SERVICES) {
      window.NS_SERVICES.forEach(svc => {
        const opt = document.createElement('option');
        opt.value = svc.name;
        opt.textContent = svc.name;
        iwCatSelect.appendChild(opt);
      });
    }

    if (iwCatSelect.value) {
      renderIssueWarranties(iwCatSelect.value);
    }
  }

  if (iwCatSelect) {
    iwCatSelect.addEventListener('change', (e) => {
      renderIssueWarranties(e.target.value);
    });
  }

  function renderIssueWarranties(category) {
    if (!category) {
      iwContainer.innerHTML = '<div style="color:#64748B;font-size:0.88rem;text-align:center;padding:24px;">Please select a category above to customize its issue warranties.</div>';
      return;
    }

    const issues = window.NS_RATE_CARD_ISSUES ? (window.NS_RATE_CARD_ISSUES[category] || []) : [];
    
    if (issues.length === 0) {
      iwContainer.innerHTML = '<div style="color:#64748B;font-size:0.88rem;text-align:center;padding:24px;">No standard issues defined for this category.</div>';
      return;
    }

    let html = '';
    issues.forEach(iss => {
      let val = currentIssueWarranties[iss.id] !== undefined ? currentIssueWarranties[iss.id] : (iss.warranty || '');
      html += `
        <div style="background:#FFFFFF; padding:16px 20px; border-radius:12px; border:1px solid #E2E8F0; display:flex; justify-content:space-between; align-items:center; gap:16px; flex-wrap:wrap;">
          <div style="flex:1; min-width:200px;">
            <div style="font-size:0.9rem; font-weight:700; color:#0F172A; margin-bottom:4px;">${iss.title}</div>
            <div style="font-size:0.75rem; color:#64748B;">ID: <code>${iss.id}</code></div>
          </div>
          <div style="flex:1.2; min-width:260px;">
            <input type="text" class="adm-input fin-iw-input" data-iid="${iss.id}" value="${val.replace(/"/g, '&quot;')}" placeholder="e.g. 90 Days Free Service Warranty" style="width:100%; padding:9px 14px; font-size:0.85rem; font-weight:600; border:1px solid #CBD5E1; border-radius:8px; background:#F8FAFC; color:#0F172A;">
          </div>
        </div>
      `;
    });
    
    iwContainer.innerHTML = html;
  }

  if (iwSaveBtn) {
    iwSaveBtn.addEventListener('click', async () => {
      if (!iwCatSelect.value) {
        showToast('Select a category first!', 'error');
        return;
      }

      const inputs = iwContainer.querySelectorAll('.fin-iw-input');
      inputs.forEach(inp => {
        const id = inp.dataset.iid;
        const val = inp.value.trim();
        if (val === '') {
          currentIssueWarranties[id] = '';
        } else {
          currentIssueWarranties[id] = val;
        }
      });

      iwSaveBtn.textContent = 'Saving...';
      const success = await NSStore.updateIssueWarranties(currentIssueWarranties);
      
      if (success) {
        showToast('Issue warranties saved successfully!', 'success');
      } else {
        showToast('Failed to save issue warranties.', 'error');
      }
      iwSaveBtn.textContent = 'Save Issue Warranties';
    });
  }

  // --- Issue + Pincode Commission Rules ---
  function initIssueCommissionUI() {
    const catSel = document.getElementById('fin-issue-comm-category');
    if (!catSel) return;
    if (catSel.options.length > 1) return;
    if (!window.NS_SERVICES) return;

    window.NS_SERVICES.forEach(svc => {
      const opt = document.createElement('option');
      opt.value = svc.name;
      opt.textContent = svc.name;
      catSel.appendChild(opt);
    });
  }

  function renderIssueOptions(category) {
    const issueSel = document.getElementById('fin-issue-comm-issue');
    if (!issueSel) return;
    issueSel.innerHTML = '<option value="">-- Choose Issue --</option>';
    if (!category) return;

    const defaultIssues = window.NS_RATE_CARD_ISSUES ? (window.NS_RATE_CARD_ISSUES[category] || []) : [];
    const allIssueTitles = defaultIssues.map(i => i.title);
    const deduped = [...new Set(allIssueTitles)];
    deduped.forEach(title => {
      const opt = document.createElement('option');
      opt.value = title;
      opt.textContent = title;
      issueSel.appendChild(opt);
    });
  }

  function renderIssueCommissionRules() {
    const tbody = document.getElementById('fin-issue-comm-tbody');
    if (!tbody) return;
    if (!issueCommissionRules.length) {
      tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding:32px; color:#64748B;">No issue commission rules configured yet.</td></tr>';
      return;
    }

    tbody.innerHTML = issueCommissionRules.map(r => `
      <tr style="border-bottom:1px solid #F1F5F9;">
        <td style="padding:14px 18px; font-weight:700; color:#0F172A;">${r.category_name || '—'}</td>
        <td style="padding:14px 18px; color:#334155; font-weight:600;">${r.issue_name || '—'}</td>
        <td style="padding:14px 18px; font-family:monospace; font-weight:700; color:#FF6B35;">${r.pincode ? '📍 ' + r.pincode : '<span style="color:#64748B; font-weight:500;">All Pincodes (Global)</span>'}</td>
        <td style="padding:14px 18px; font-weight:800; color:#10B981; font-size:1rem; text-align:right;">${parseFloat(r.commission_percent || 0).toFixed(2)}%</td>
        <td style="padding:14px 18px; color:#64748B; font-size:0.82rem; text-align:center;">${r.updated_at ? new Date(r.updated_at).toLocaleString('en-IN') : '—'}</td>
        <td style="padding:14px 18px; text-align:center;">
          <button class="adm-btn fin-issue-comm-del" data-id="${r.id}" style="color:#EF4444; background:rgba(239,68,68,0.08); border:1px solid rgba(239,68,68,0.2); padding:6px 14px; border-radius:8px; font-weight:700; font-size:0.75rem; cursor:pointer;">Delete</button>
        </td>
      </tr>
    `).join('');
  }

  document.getElementById('fin-issue-comm-category')?.addEventListener('change', (e) => {
    renderIssueOptions(e.target.value);
  });

  document.getElementById('fin-issue-comm-save-btn')?.addEventListener('click', async () => {
    const catEl = document.getElementById('fin-issue-comm-category');
    const issueEl = document.getElementById('fin-issue-comm-issue');
    const pinEl = document.getElementById('fin-issue-comm-pincode');
    const rateEl = document.getElementById('fin-issue-comm-rate');
    const btn = document.getElementById('fin-issue-comm-save-btn');

    const category = catEl?.value?.trim();
    const issue = issueEl?.value?.trim();
    const pincodeRaw = pinEl?.value?.trim() || '';
    const pincode = pincodeRaw === '' ? null : pincodeRaw;
    const rate = parseFloat(rateEl?.value);

    if (!category || !issue) {
      showToast('Select category and issue first!', 'error');
      return;
    }
    if (pincode && !/^\d{6}$/.test(pincode)) {
      showToast('Pincode must be 6 digits or left blank.', 'error');
      return;
    }
    if (isNaN(rate) || rate < 0 || rate > 100) {
      showToast('Enter a valid commission rate (0-100).', 'error');
      return;
    }

    btn.textContent = 'Saving...';
    btn.disabled = true;
    try {
      let existingQuery = NSStore.supabase
        .from('issue_commission_rules')
        .select('id')
        .eq('category_name', category)
        .ilike('issue_name', issue)
        .limit(1);
      existingQuery = pincode ? existingQuery.eq('pincode', pincode) : existingQuery.is('pincode', null);
      const { data: existingRows, error: existingErr } = await existingQuery;
      if (existingErr) throw existingErr;

      const payload = {
        category_name: category,
        issue_name: issue,
        pincode: pincode,
        commission_percent: rate,
        updated_at: new Date().toISOString(),
      };

      if (existingRows && existingRows.length > 0) {
        const { error } = await NSStore.supabase
          .from('issue_commission_rules')
          .update(payload)
          .eq('id', existingRows[0].id);
        if (error) throw error;
      } else {
        const { error } = await NSStore.supabase
          .from('issue_commission_rules')
          .insert([payload]);
        if (error) throw error;
      }

      showToast('Issue commission rule saved successfully!', 'success');
      if (pinEl) pinEl.value = '';
      if (rateEl) rateEl.value = '';
      await loadSettings();
    } catch (e) {
      showToast('Failed to save issue rule: ' + e.message, 'error');
    } finally {
      btn.textContent = '+ Add/Update Rule';
      btn.disabled = false;
    }
  });

  document.getElementById('fin-issue-comm-tbody')?.addEventListener('click', async (e) => {
    if (!e.target.classList.contains('fin-issue-comm-del')) return;
    const ruleId = e.target.dataset.id;
    if (!ruleId) return;
    if (!confirm('Are you sure you want to delete this issue commission rule?')) return;
    try {
      const { error } = await NSStore.supabase.from('issue_commission_rules').delete().eq('id', ruleId);
      if (error) throw error;
      showToast('Issue commission rule deleted!', 'info');
      await loadSettings();
    } catch (err) {
      showToast('Failed to delete issue rule: ' + err.message, 'error');
    }
  });

  // --- Customer Discount Codes ---
  function renderDiscounts() {
    const tbody = document.getElementById('fin-discount-tbody');
    if (!tbody) return;
    
    const codes = Object.keys(currentDiscounts);
    if (!codes.length) {
      tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding:32px; color:#64748B;">No discount promo codes active.</td></tr>';
      return;
    }
    
    tbody.innerHTML = codes.map(code => {
      let d = currentDiscounts[code];
      if (typeof d === 'number') d = { value: d, type: 'percentage', category: 'All' };
      
      const valStr = d.type === 'percentage' ? d.value + '%' : '₹' + d.value;
      const typeStr = d.type === 'percentage' ? 'Percentage' : 'Flat Cash';
      
      return `
      <tr style="border-bottom:1px solid #F1F5F9;">
        <td style="padding:14px 18px;">
          <span style="font-family:monospace; font-weight:800; color:#FF6B35; background:rgba(255,107,53,0.1); padding:4px 10px; border-radius:6px; font-size:0.88rem; letter-spacing:0.04em;">${code}</span>
        </td>
        <td style="padding:14px 18px; font-weight:800; color:#0F172A; text-align:right;">${valStr}</td>
        <td style="padding:14px 18px; font-weight:600; color:#64748B; text-align:center;">${typeStr}</td>
        <td style="padding:14px 18px; font-weight:600; color:#334155;">${d.category || 'All Categories'}</td>
        <td style="padding:14px 18px; text-align:center;">
          <span style="display:inline-flex; align-items:center; gap:4px; padding:3px 8px; border-radius:6px; font-size:0.75rem; font-weight:700; background:rgba(16,185,129,0.1); color:#10B981;">Active</span>
        </td>
        <td style="padding:14px 18px; text-align:center;">
          <button class="adm-btn fin-del-code" data-code="${code}" style="color:#EF4444; background:rgba(239,68,68,0.08); border:1px solid rgba(239,68,68,0.2); padding:6px 14px; border-radius:8px; font-weight:700; font-size:0.75rem; cursor:pointer;">Delete</button>
        </td>
      </tr>
      `;
    }).join('');
  }

  document.getElementById('fin-add-code-btn')?.addEventListener('click', async () => {
    const codeInp = document.getElementById('fin-dc-code');
    const valInp = document.getElementById('fin-dc-val');
    const typeInp = document.getElementById('fin-dc-type');
    const catInp = document.getElementById('fin-dc-cat');
    
    if (!codeInp || !valInp) return;
    
    const code = codeInp.value.trim().toUpperCase();
    const val = parseFloat(valInp.value);
    const type = typeInp.value;
    const cat = catInp.value;
    
    if (!code) { showToast('Please enter a coupon code name', 'error'); return; }
    if (isNaN(val) || val <= 0) { showToast('Please enter a valid discount value', 'error'); return; }
    if (type === 'percentage' && val > 100) { showToast('Percentage discount cannot exceed 100%', 'error'); return; }
    
    currentDiscounts[code] = { value: val, type: type, category: cat };
    
    await NSStore.updateAdminSettings('discounts', currentDiscounts);
    renderDiscounts();
    showToast(`Coupon code ${code} added successfully!`, 'success');
    
    codeInp.value = '';
    valInp.value = '';
  });

  document.getElementById('fin-discount-tbody')?.addEventListener('click', async (e) => {
    if (e.target.classList.contains('fin-del-code')) {
      const code = e.target.dataset.code;
      if (!confirm('Are you sure you want to delete coupon code ' + code + '?')) return;
      delete currentDiscounts[code];
      await NSStore.updateAdminSettings('discounts', currentDiscounts);
      renderDiscounts();
      showToast('Coupon code deleted!', 'info');
    }
  });

  // Populate Discount Categories Dropdown
  const catSelect = document.getElementById('fin-dc-cat');
  if (catSelect) {
    catSelect.innerHTML = '<option value="All">All Categories</option>';
    CATEGORIES.forEach(c => {
      const opt = document.createElement('option');
      opt.value = c; opt.textContent = c;
      catSelect.appendChild(opt);
    });
  }

  // --- Financial Section Switcher (Homepage vibes) ---
  window.switchFinSection = function(target) {
    const panel = document.getElementById('panel-fin-settings');
    if (!panel) return;
    
    const cards = panel.querySelectorAll('.fin-card');
    cards.forEach(card => {
      if (card.dataset.finCard === String(target)) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });

    const tabButtons = panel.querySelectorAll('.fin-tab-btn');
    tabButtons.forEach(btn => {
      const isActive = btn.dataset.finTab === String(target);
      if (isActive) {
        btn.classList.add('active');
        btn.style.background = 'linear-gradient(135deg, #FF6B35, #FF8A50)';
        btn.style.color = '#FFFFFF';
        btn.style.border = 'none';
        btn.style.boxShadow = '0 4px 12px rgba(255,107,53,0.3)';
        btn.style.fontWeight = '800';
      } else {
        btn.classList.remove('active');
        btn.style.background = '#FFFFFF';
        btn.style.color = '#475569';
        btn.style.border = '1px solid #E2E8F0';
        btn.style.boxShadow = 'none';
        btn.style.fontWeight = '700';
      }
    });
  };

  // Initial load
  loadSettings();
  document.getElementById('anav-fin-settings')?.addEventListener('click', loadSettings);
})();

function closeAnalyticsDetailModal() {
  document.getElementById('analytics-detail-modal').classList.add('hidden');
}

function openAnalyticsDetailModal(type, targetId) {
  const orders = filteredOrders || [];
  let matchingOrders = [];
  let title = "Detailed Bookings";

  if (type === 'pincode') {
    title = `Bookings in ${targetId}`;
    matchingOrders = orders.filter(o => {
      const pin = (o.area || o.pincode || 'Unknown').toString().trim();
      return pin === targetId;
    });
  } else if (type === 'serviceman') {
    const sm = filteredSM.find(s => s.id === targetId);
    title = `Bookings fulfilled by ${sm ? sm.name : targetId}`;
    matchingOrders = orders.filter(o => o.smId === targetId);
  } else if (type === 'customer') {
    const cust = filteredCustomers.find(c => c.id === targetId || c.name === targetId);
    title = `Bookings by ${cust ? cust.name : targetId}`;
    matchingOrders = orders.filter(o => o.customerId === targetId || o.customerName === targetId);
  } else if (type === 'service') {
    title = `Bookings for ${targetId}`;
    matchingOrders = orders.filter(o => (o.service || 'Unknown') === targetId || (o.serviceCategory || '') === targetId);
  }

  document.getElementById('analytics-detail-title').textContent = title;
  
  const tbody = document.getElementById('analytics-detail-tbody');
  
  if (matchingOrders.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:24px;color:var(--muted);">No specific bookings found.</td></tr>';
  } else {
    // Sort by most recent
    matchingOrders.sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));
    
    tbody.innerHTML = matchingOrders.map(o => {
      // Find rating for this order
      let rStar = '—';
      if (o.rating) {
        rStar = '⭐'.repeat(Math.round(o.rating));
      }
      return `<tr style="cursor:pointer;transition:background 0.15s;"
            onclick="openOrderModal('${o.id}')"
            onmouseenter="this.style.background='rgba(255,107,53,0.05)'"
            onmouseleave="this.style.background=''">
        <td style="font-family:monospace;font-size:0.82rem;font-weight:700;color:var(--brand-orange)">${o.id}</td>
        <td><strong style="color:var(--ink);">${o.service || '—'}</strong><br><small style="color:var(--muted);">${o.date || '—'}</small></td>
        <td>${o.smName || o.sm || '<span style="color:var(--amber);font-weight:600;">Pending</span>'}</td>
        <td>${rStar}</td>
        <td><strong style="color:var(--ink);">${o.area || o.pincode || '—'}</strong></td>
        <td style="font-weight:700;color:var(--ink);">₹${o.amount || 0}</td>
        <td><span class="adm-status adm-status-${o.status}">${cap(o.status)}</span></td>
      </tr>`;
    }).join('');
  }

  document.getElementById('analytics-detail-modal').classList.remove('hidden');
}



/* ── CUSTOMER REVIEWS & SERVICEMAN PERFORMANCE ────────────── */
let allCustomerReviewsCache = [];
let smPerformanceList = [];
let currentReviewsTab = 'all';
let currentReviewsSMFilter = 'all';
let currentReviewsSearch = '';
let activeModalReview = null;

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

async function loadAndRenderCustomerReviews() {
  const tbody = document.getElementById('tbody-customer-reviews');
  if (tbody && !allCustomerReviewsCache.length) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;padding:24px;color:var(--text-s);">Loading customer reviews...</td></tr>';
  }

  let dbReviews = [];
  try {
    if (typeof NSStore !== 'undefined' && typeof NSStore.getCustomerReviews === 'function') {
      dbReviews = await NSStore.getCustomerReviews();
    }
  } catch (err) {
    console.warn('Error fetching customer reviews from NSStore:', err);
  }

  // Also extract reviews from orders.feedback for full historical coverage
  let allOrders = [];
  try {
    allOrders = (typeof getAllOrders === 'function') ? await getAllOrders() : (window.allOrdersCache || []);
  } catch (err) {
    allOrders = window.allOrdersCache || [];
  }

  const reviewsMap = new Map();

  // 1. Ingest order feedbacks first
  (allOrders || []).forEach(o => {
    if (o && o.feedback && (o.feedback.safetyScore !== undefined || o.feedback.q1 || o.feedback.q1_stars)) {
      const fb = o.feedback;
      const orderId = o.id || fb.order_id || fb.bookingId;
      if (!orderId) return;

      let score = Number(fb.safetyScore !== undefined ? fb.safetyScore : (fb.totalPoints || fb.safety_score || 0));
      if (!score && (fb.q1 || fb.q2 || fb.q3 || fb.q4)) {
        const q1Pts = scoreFromFiveStar(fb.q1 || fb.q1_stars);
        const q2Pts = scoreTimeliness(fb.q2 || fb.q2_timeliness);
        const q3Pts = scoreFromFiveStar(fb.q3 || fb.q3_stars);
        const q4Pts = scoreQuality(fb.q4 || fb.q4_quality);
        score = Math.round((q1Pts + q2Pts + q3Pts + q4Pts) * 100) / 100;
      }

      reviewsMap.set(orderId, {
        id: orderId,
        order_id: orderId,
        customer_name: o.customerName || fb.customerName || fb.customer_name || 'Customer',
        customer_id: o.customerId || fb.customerId || fb.customer_id || '',
        sm_name: o.smName || o.sm || fb.serviceman || fb.sm_name || fb.tech || 'Serviceman',
        sm_id: o.smId || fb.smId || fb.sm_id || '',
        service_name: o.service || fb.service || fb.service_name || 'Service',
        issue_name: o.issue || o.note || fb.issue || fb.issue_name || '',
        q1_stars: Number(fb.q1_stars || fb.q1 || 0),
        q2_timeliness: fb.q2_timeliness || fb.q2 || '',
        q3_stars: Number(fb.q3_stars || fb.q3 || 0),
        q4_quality: fb.q4_quality || fb.q4 || '',
        q5_experience: fb.q5_experience || fb.q5 || '',
        comment: fb.comment || '',
        safety_score: score,
        total_points: score,
        is_safe: score >= 5.0,
        submitted_at: fb.submittedAt || fb.submitted_at || o.completed_at || o.date || null
      });
    }
  });

  // 2. Ingest structured reviews table
  (dbReviews || []).forEach(r => {
    const orderId = r.order_id || r.id;
    if (!orderId) return;
    const existing = reviewsMap.get(orderId) || {};

    let score = Number(r.safety_score !== undefined ? r.safety_score : (r.total_points !== undefined ? r.total_points : (existing.safety_score || 0)));
    if (!score && (r.q1_stars || r.q2_timeliness || r.q3_stars || r.q4_quality)) {
      const q1Pts = scoreFromFiveStar(r.q1_stars);
      const q2Pts = scoreTimeliness(r.q2_timeliness);
      const q3Pts = scoreFromFiveStar(r.q3_stars);
      const q4Pts = scoreQuality(r.q4_quality);
      score = Math.round((q1Pts + q2Pts + q3Pts + q4Pts) * 100) / 100;
    }

    reviewsMap.set(orderId, {
      id: r.id || existing.id || orderId,
      order_id: orderId,
      customer_name: r.customer_name || existing.customer_name || 'Customer',
      customer_id: r.customer_id || existing.customer_id || '',
      sm_name: r.sm_name || existing.sm_name || 'Serviceman',
      sm_id: r.sm_id || existing.sm_id || '',
      service_name: r.service_name || existing.service_name || 'Service',
      issue_name: r.issue_name || existing.issue_name || '',
      q1_stars: Number(r.q1_stars !== undefined ? r.q1_stars : (existing.q1_stars || 0)),
      q2_timeliness: r.q2_timeliness || existing.q2_timeliness || '',
      q3_stars: Number(r.q3_stars !== undefined ? r.q3_stars : (existing.q3_stars || 0)),
      q4_quality: r.q4_quality || existing.q4_quality || '',
      q5_experience: r.q5_experience || existing.q5_experience || '',
      comment: r.comment || existing.comment || '',
      safety_score: score,
      total_points: score,
      is_safe: r.is_safe !== undefined ? Boolean(r.is_safe) : (score >= 5.0),
      submitted_at: r.submitted_at || existing.submitted_at || null
    });
  });

  allCustomerReviewsCache = Array.from(reviewsMap.values());
  allCustomerReviewsCache.sort((a, b) => new Date(b.submitted_at || 0) - new Date(a.submitted_at || 0));

  // Compute serviceman aggregated performance
  computeServicemanPerformance();

  // Render all UI parts
  renderReviewsStats();
  renderUnderperformingSpotlight();
  populateServicemanDropdown();
  renderCustomerReviewsTable();
}

function computeServicemanPerformance() {
  const map = new Map();

  allCustomerReviewsCache.forEach(r => {
    const smName = (r.sm_name || 'Unknown Serviceman').trim();
    if (!map.has(smName)) {
      map.set(smName, {
        name: smName,
        sm_id: r.sm_id || '',
        service: r.service_name || 'Home Service',
        reviews: [],
        totalScore: 0,
        belowSafeCount: 0,
        q2LateCount: 0,
        q4PoorCount: 0,
        lowRatingCount: 0,
        latestComment: ''
      });
    }
    const sm = map.get(smName);
    sm.reviews.push(r);
    const score = Number(r.safety_score || 0);
    sm.totalScore += score;
    if (score < 5.0) {
      sm.belowSafeCount++;
    }

    const q2 = String(r.q2_timeliness || '').toLowerCase();
    if (q2 === 'no' || q2.includes('late')) sm.q2LateCount++;

    const q4 = String(r.q4_quality || '').toLowerCase();
    if (q4 === 'poor' || q4 === 'average') sm.q4PoorCount++;

    if (r.q1_stars && r.q1_stars < 3) sm.lowRatingCount++;

    if (r.comment && !sm.latestComment) sm.latestComment = r.comment;
  });

  smPerformanceList = Array.from(map.values()).map(sm => {
    const count = sm.reviews.length;
    const avg = count ? (sm.totalScore / count) : 0;
    const riskRate = count ? ((sm.belowSafeCount / count) * 100) : 0;
    // Underperforming criteria:
    // 1) Average score is below 5.0 / 8.0 standard, OR
    // 2) Has at least one Below Safe review and average is under 6.5 / 8.0, OR
    // 3) Risk failure rate is 30% or higher
    const isUnderperforming = (avg < 5.0) || (sm.belowSafeCount > 0 && (avg < 6.5 || riskRate >= 30));

    return {
      ...sm,
      reviewCount: count,
      avgScore: avg,
      riskRate: riskRate,
      isUnderperforming: isUnderperforming
    };
  });

  // Sort underperforming first, then lowest average score
  smPerformanceList.sort((a, b) => {
    if (a.isUnderperforming && !b.isUnderperforming) return -1;
    if (!a.isUnderperforming && b.isUnderperforming) return 1;
    return a.avgScore - b.avgScore;
  });

  // Update sidebar badge
  const underperformingCount = smPerformanceList.filter(s => s.isUnderperforming).length;
  const navBadge = document.getElementById('badge-reviews-alert');
  if (navBadge) {
    if (underperformingCount > 0) {
      navBadge.textContent = underperformingCount;
      navBadge.style.display = 'inline-block';
    } else {
      navBadge.style.display = 'none';
    }
  }
}

function renderReviewsStats() {
  const total = allCustomerReviewsCache.length;
  const belowSafe = allCustomerReviewsCache.filter(r => Number(r.safety_score || 0) < 5.0).length;
  const safe = total - belowSafe;

  let totalScoreSum = 0;
  allCustomerReviewsCache.forEach(r => { totalScoreSum += Number(r.safety_score || 0); });
  const platformAvg = total ? (totalScoreSum / total) : 0;

  const underperformingCount = smPerformanceList.filter(s => s.isUnderperforming).length;

  const totalEl = document.getElementById('stat-rev-total');
  if (totalEl) totalEl.textContent = total;

  const avgEl = document.getElementById('stat-rev-avg');
  if (avgEl) avgEl.textContent = platformAvg.toFixed(2);

  const starsEl = document.getElementById('stat-rev-stars');
  if (starsEl) {
    const starCount = Math.min(5, Math.max(1, Math.round((platformAvg / 8) * 5)));
    starsEl.textContent = '★'.repeat(starCount) + '☆'.repeat(5 - starCount) + ' (' + platformAvg.toFixed(2) + '/8.00)';
  }

  const underEl = document.getElementById('stat-rev-underperforming');
  if (underEl) underEl.textContent = underperformingCount;

  const belowEl = document.getElementById('stat-rev-below-safe');
  if (belowEl) belowEl.textContent = belowSafe;

  const summaryPill = document.getElementById('badge-underperforming-summary');
  if (summaryPill) {
    if (underperformingCount > 0) {
      summaryPill.textContent = '🚨 ' + underperformingCount + ' Serviceman Requiring Attention';
      summaryPill.style.background = '#fee2e2';
      summaryPill.style.color = '#dc2626';
      summaryPill.style.borderColor = '#fca5a5';
    } else {
      summaryPill.textContent = '✅ All Servicemen Meeting Safe Threshold';
      summaryPill.style.background = '#eaf5ee';
      summaryPill.style.color = '#16a34a';
      summaryPill.style.borderColor = '#bbf7d0';
    }
  }

  const countAll = document.getElementById('count-tab-all');
  if (countAll) countAll.textContent = total;
  const countBelow = document.getElementById('count-tab-below');
  if (countBelow) countBelow.textContent = belowSafe;
  const countSafe = document.getElementById('count-tab-safe');
  if (countSafe) countSafe.textContent = safe;
}

function renderUnderperformingSpotlight() {
  const container = document.getElementById('underperforming-grid');
  if (!container) return;

  const underperforming = smPerformanceList.filter(s => s.isUnderperforming);

  if (!underperforming.length) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 32px 20px; background: #FFF8F3; border: 1.5px dashed #F0E4DA; border-radius: 14px;">
        <div style="font-size: 2.2rem; margin-bottom: 8px;">🌟</div>
        <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.1rem;color:#111;">High Platform Service Quality</div>
        <p style="color:var(--text-s,#6B6B6B);font-size:0.88rem;max-width:540px;margin:6px auto 0;">
          All active servicemen currently maintain an average customer review score above the <strong>5.0 / 8.0 safety threshold</strong>.
        </p>
      </div>`;
    return;
  }

  container.innerHTML = underperforming.map(sm => {
    const initials = sm.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'SM';
    const failureRate = sm.riskRate.toFixed(0);

    const issueTags = [];
    if (sm.q2LateCount > 0) issueTags.push('<span class="adm-pill-warn">⏰ ' + sm.q2LateCount + ' Late Arrival' + (sm.q2LateCount > 1 ? 's' : '') + '</span>');
    if (sm.q4PoorCount > 0) issueTags.push('<span class="adm-pill-warn">🔧 ' + sm.q4PoorCount + ' Quality Issue' + (sm.q4PoorCount > 1 ? 's' : '') + '</span>');
    if (sm.lowRatingCount > 0) issueTags.push('<span class="adm-pill-warn">⭐ Low Star Ratings</span>');

    return `
      <div class="underperforming-sm-card">
        <div>
          <!-- Header: Avatar + Info + Score Badge -->
          <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:14px;">
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="width:44px;height:44px;border-radius:12px;background:linear-gradient(135deg,#fee2e2,#fecaca);color:#dc2626;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:1rem;font-family:'Space Grotesk',sans-serif;box-shadow:0 2px 8px rgba(220,38,38,0.15);border:1px solid #fca5a5;">
                ${initials}
              </div>
              <div>
                <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.05rem;color:#111;">${sm.name}</div>
                <div style="font-size:0.75rem;color:var(--text-s,#6B6B6B);font-family:monospace;">${sm.sm_id ? 'ID: ' + sm.sm_id : sm.service}</div>
              </div>
            </div>
            <div style="text-align:right;">
              <div style="font-size:1.55rem;font-weight:800;font-family:'Space Grotesk',sans-serif;color:#ef4444;line-height:1;">
                ${sm.avgScore.toFixed(2)}
                <span style="font-size:0.75rem;font-weight:600;color:var(--text-s,#6B6B6B);">/ 8.0</span>
              </div>
              <span class="adm-badge" style="background:#fee2e2;color:#dc2626;border:1px solid #fca5a5;font-size:0.68rem;padding:2px 7px;margin-top:3px;display:inline-block;">Underperforming</span>
            </div>
          </div>

          <!-- Risk Stats -->
          <div style="background:#FFF9F5;border:1px solid #F0E4DA;border-radius:10px;padding:10px 12px;margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;font-size:0.8rem;">
            <div>
              <span style="color:var(--text-s,#6B6B6B);">Below Safe Reviews:</span>
              <strong style="color:#dc2626;margin-left:4px;">${sm.belowSafeCount} / ${sm.reviewCount}</strong>
            </div>
            <div>
              <span style="color:var(--text-s,#6B6B6B);">Risk Rate:</span>
              <strong style="color:#dc2626;margin-left:4px;">${failureRate}%</strong>
            </div>
          </div>

          <!-- Customer Complaint Tags -->
          ${issueTags.length ? `
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px;">
              ${issueTags.join('')}
            </div>` : ''}

          <!-- Latest Comment Snippet if any -->
          ${sm.latestComment ? `
            <div style="font-size:0.78rem;font-style:italic;color:#6B6B6B;background:#fff;padding:8px 10px;border-radius:8px;border-left:3px solid #ef4444;margin-bottom:14px;line-height:1.4;">
              "${sm.latestComment.slice(0, 100)}${sm.latestComment.length > 100 ? '...' : ''}"
            </div>` : ''}
        </div>

        <!-- Action Button -->
        <div style="display:flex;gap:8px;margin-top:auto;padding-top:12px;border-top:1px solid #F0E4DA;">
          <button onclick="filterReviewsByServiceman('${sm.name.replace(/'/g, "\\'")}')" style="flex:1;padding:8px 14px;border-radius:8px;background:linear-gradient(135deg,#FF6B35,#FF8C5A);color:#fff;border:none;font-weight:700;font-size:0.8rem;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;box-shadow:0 2px 10px rgba(255,107,53,0.25);transition:transform 0.15s ease;" onmouseover="this.style.transform='scale(1.02)'" onmouseout="this.style.transform='scale(1)'">
            <span>🔍</span> View Reviews (${sm.reviewCount})
          </button>
        </div>
      </div>`;
  }).join('');
}

function populateServicemanDropdown() {
  const select = document.getElementById('review-sm-select');
  if (!select) return;

  const current = currentReviewsSMFilter;
  let html = '<option value="all">👥 All Servicemen (' + smPerformanceList.length + ')</option>';

  smPerformanceList.forEach(sm => {
    const isUnder = sm.isUnderperforming ? ' ⚠️' : '';
    html += `<option value="${sm.name}" ${current === sm.name ? 'selected' : ''}>${sm.name} (${sm.avgScore.toFixed(1)}/8.0)${isUnder}</option>`;
  });

  select.innerHTML = html;
}

function filterReviewsTab(tab) {
  currentReviewsTab = tab;
  document.querySelectorAll('#review-filter-tabs button').forEach(b => {
    b.classList.toggle('active', b.dataset.filter === tab);
  });
  renderCustomerReviewsTable();
}

function filterReviewsByServiceman(smName) {
  currentReviewsSMFilter = smName;
  const select = document.getElementById('review-sm-select');
  if (select) select.value = smName;
  renderCustomerReviewsTable();

  // Scroll to table smoothly if filtered from spotlight card
  const tableCard = document.getElementById('table-customer-reviews');
  if (tableCard && smName !== 'all') {
    tableCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function handleReviewSearch(query) {
  currentReviewsSearch = (query || '').toLowerCase().trim();
  renderCustomerReviewsTable();
}

function renderCustomerReviewsTable() {
  const tbody = document.getElementById('tbody-customer-reviews');
  if (!tbody) return;

  let filtered = allCustomerReviewsCache.slice();

  // 1. Filter by Tab
  if (currentReviewsTab === 'below_safe') {
    filtered = filtered.filter(r => Number(r.safety_score || 0) < 5.0);
  } else if (currentReviewsTab === 'safe') {
    filtered = filtered.filter(r => Number(r.safety_score || 0) >= 5.0);
  }

  // 2. Filter by Serviceman
  if (currentReviewsSMFilter !== 'all') {
    filtered = filtered.filter(r => (r.sm_name || '').trim().toLowerCase() === currentReviewsSMFilter.toLowerCase());
  }

  // 3. Search query
  if (currentReviewsSearch) {
    filtered = filtered.filter(r => {
      const oid = (r.order_id || '').toLowerCase();
      const sm = (r.sm_name || '').toLowerCase();
      const cust = (r.customer_name || '').toLowerCase();
      const comm = (r.comment || '').toLowerCase();
      const svc = (r.service_name || '').toLowerCase();
      return oid.includes(currentReviewsSearch) ||
             sm.includes(currentReviewsSearch) ||
             cust.includes(currentReviewsSearch) ||
             comm.includes(currentReviewsSearch) ||
             svc.includes(currentReviewsSearch);
    });
  }

  if (!filtered.length) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;padding:28px;color:var(--text-s);">No customer reviews matching this criteria.</td></tr>';
    return;
  }

  // Lookup for underperforming status of serviceman
  const underperformingSet = new Set(smPerformanceList.filter(s => s.isUnderperforming).map(s => s.name.toLowerCase()));

  tbody.innerHTML = filtered.slice(0, 300).map(r => {
    const score = Number(r.safety_score || 0);
    const low = score < 5.0;
    const smIsUnderperforming = underperformingSet.has((r.sm_name || '').trim().toLowerCase());

    const submitted = r.submitted_at ? new Date(r.submitted_at).toLocaleString() : '—';
    const scoreStyle = low ? 'color:#ef4444;font-weight:800;' : 'color:#16a34a;font-weight:800;';

    const statusHtml = low
      ? '<span class="adm-badge" style="background:#fee2e2;color:#dc2626;border:1px solid #fca5a5;">⚠️ Below Safe</span>'
      : '<span class="adm-badge adm-badge-green">Safe</span>';

    // Choices preview
    const stars = r.q1_stars ? (r.q1_stars + '★') : '—';
    const punct = r.q2_timeliness ? (String(r.q2_timeliness).toLowerCase().includes('yes') ? '⏰ On-time' : '⏰ Late') : '—';
    const qual = r.q4_quality || '—';

    return `
      <tr class="adm-review-row" onclick="openReviewDetailModal('${(r.order_id || '').replace(/'/g, "\\'")}')" style="${low ? 'background:rgba(254,242,242,0.5);' : ''}">
        <td style="color:#FF6B35;font-family:monospace;font-weight:700;">${r.order_id || '—'}</td>
        <td>
          <div style="font-weight:600;color:var(--text-p,#111);">${r.sm_name || '—'}</div>
          ${smIsUnderperforming ? '<span class="adm-pill-warn" style="font-size:0.65rem;margin-top:2px;">⚠️ Underperforming</span>' : ''}
        </td>
        <td style="color:var(--text-p,#111);">${r.customer_name || 'Customer'}</td>
        <td style="${scoreStyle}font-family:'Space Grotesk',sans-serif;font-size:1.05rem;">
          ${score.toFixed(2)} <span style="font-size:0.75rem;font-weight:500;color:var(--text-s);">/ 8.0</span>
        </td>
        <td>${statusHtml}</td>
        <td>
          <div style="display:flex;gap:4px;flex-wrap:wrap;align-items:center;">
            <span class="adm-badge" style="background:#FFF1E8;color:#FF6B35;border:1px solid rgba(255,107,53,0.3);font-size:0.72rem;">${stars}</span>
            <span class="adm-badge" style="background:${punct.includes('Late') ? '#fee2e2' : '#f0fdf4'};color:${punct.includes('Late') ? '#dc2626' : '#16a34a'};font-size:0.72rem;">${punct}</span>
            <span class="adm-badge" style="background:#f5f5f4;color:#444;font-size:0.72rem;">${qual}</span>
          </div>
        </td>
        <td style="font-size:0.82rem;color:var(--text-s);white-space:nowrap;">${submitted}</td>
        <td style="text-align:right;">
          <button class="adm-btn" style="padding:5px 12px;font-size:0.75rem;background:#FFF1E8;color:#FF6B35;border:1px solid rgba(255,107,53,0.3);border-radius:6px;font-weight:700;cursor:pointer;" onclick="event.stopPropagation(); openReviewDetailModal('${(r.order_id || '').replace(/'/g, "\\'")}')">
            View Details ➔
          </button>
        </td>
      </tr>`;
  }).join('');
}

function openReviewDetailModal(orderId) {
  const rev = allCustomerReviewsCache.find(r => (r.order_id || r.id) === orderId);
  if (!rev) {
    showToast('Review details not found for order ' + orderId, 'error');
    return;
  }

  activeModalReview = rev;

  document.getElementById('mrd-order-id').textContent = rev.order_id || '—';
  document.getElementById('mrd-date').textContent = rev.submitted_at ? new Date(rev.submitted_at).toLocaleString() : 'Recently';
  document.getElementById('mrd-service-name').textContent = (rev.service_name || 'Service') + (rev.issue_name ? ' • ' + rev.issue_name : '');
  document.getElementById('mrd-sm-name').textContent = rev.sm_name || 'Serviceman';
  document.getElementById('mrd-customer-name').textContent = rev.customer_name || 'Customer';

  const score = Number(rev.safety_score || 0);
  const isLow = score < 5.0;

  const scoreDisplay = document.getElementById('mrd-score-display');
  scoreDisplay.textContent = score.toFixed(2);
  scoreDisplay.style.color = isLow ? '#ef4444' : '#16a34a';

  const statusBadge = document.getElementById('mrd-status-badge');
  statusBadge.innerHTML = isLow
    ? '<span class="adm-badge" style="background:#fee2e2;color:#dc2626;border:1px solid #fca5a5;font-weight:700;">⚠️ BELOW SAFE THRESHOLD</span>'
    : '<span class="adm-badge adm-badge-green" style="font-weight:700;">✅ SAFE & APPROVED</span>';

  // Serviceman underperformance badge in modal
  const smPerf = smPerformanceList.find(s => s.name.toLowerCase() === (rev.sm_name || '').toLowerCase().trim());
  const smBadge = document.getElementById('mrd-sm-badge');
  if (smPerf && smPerf.isUnderperforming) {
    smBadge.style.display = 'inline-block';
    smBadge.textContent = '⚠️ Underperforming (Avg: ' + smPerf.avgScore.toFixed(2) + '/8.0)';
  } else {
    smBadge.style.display = 'none';
  }

  // 1. Q1 Overall Satisfaction
  const q1Stars = Number(rev.q1_stars || 0);
  const q1Pts = scoreFromFiveStar(q1Stars);
  document.getElementById('mrd-q1-pts').textContent = q1Pts.toFixed(2) + ' / 2.00 pts';
  document.getElementById('mrd-q1-stars').textContent = q1Stars ? ('★'.repeat(q1Stars) + '☆'.repeat(5 - q1Stars)) : '☆☆☆☆☆';
  document.getElementById('mrd-q1-text').textContent = q1Stars ? (q1Stars + ' of 5 Stars Selected') : 'Not recorded';

  // 2. Q2 Punctuality
  const q2Val = String(rev.q2_timeliness || '');
  const q2Pts = scoreTimeliness(q2Val);
  document.getElementById('mrd-q2-pts').textContent = q2Pts.toFixed(2) + ' / 2.00 pts';
  const q2ChoiceEl = document.getElementById('mrd-q2-choice');
  if (q2Val.toLowerCase().includes('yes')) {
    q2ChoiceEl.innerHTML = '<span style="color:#16a34a;">✅ Yes, on time</span> <span style="font-size:0.75rem;color:#78716C;font-weight:400;">(Customer confirmed on-time arrival)</span>';
  } else if (q2Val) {
    q2ChoiceEl.innerHTML = '<span style="color:#dc2626;">❌ Late / Delayed Arrival</span> <span style="font-size:0.75rem;color:#dc2626;font-weight:400;">(0 points awarded)</span>';
  } else {
    q2ChoiceEl.innerHTML = '<span style="color:#78716C;">Not specified</span>';
  }

  // 3. Q3 Professionalism
  const q3Stars = Number(rev.q3_stars || 0);
  const q3Pts = scoreFromFiveStar(q3Stars);
  document.getElementById('mrd-q3-pts').textContent = q3Pts.toFixed(2) + ' / 2.00 pts';
  document.getElementById('mrd-q3-stars').textContent = q3Stars ? ('★'.repeat(q3Stars) + '☆'.repeat(5 - q3Stars)) : '☆☆☆☆☆';
  document.getElementById('mrd-q3-text').textContent = q3Stars ? (q3Stars + ' of 5 Stars for Professionalism') : 'Not recorded';

  // 4. Q4 Quality of Work
  const q4Val = String(rev.q4_quality || '');
  const q4Pts = scoreQuality(q4Val);
  document.getElementById('mrd-q4-pts').textContent = q4Pts.toFixed(2) + ' / 2.00 pts';
  const q4ChoiceEl = document.getElementById('mrd-q4-choice');
  if (q4Val.toLowerCase() === 'excellent') {
    q4ChoiceEl.innerHTML = '<span style="color:#16a34a;">🌟 Excellent</span> <span style="font-size:0.75rem;color:#78716C;font-weight:400;">(Full 2.00 points)</span>';
  } else if (q4Val.toLowerCase() === 'good') {
    q4ChoiceEl.innerHTML = '<span style="color:#16a34a;">👍 Good</span> <span style="font-size:0.75rem;color:#78716C;font-weight:400;">(1.50 points)</span>';
  } else if (q4Val.toLowerCase() === 'average') {
    q4ChoiceEl.innerHTML = '<span style="color:#d97706;">⚠️ Average</span> <span style="font-size:0.75rem;color:#d97706;font-weight:400;">(0.50 points)</span>';
  } else if (q4Val.toLowerCase() === 'poor') {
    q4ChoiceEl.innerHTML = '<span style="color:#dc2626;">❌ Poor Quality</span> <span style="font-size:0.75rem;color:#dc2626;font-weight:400;">(0.00 points awarded)</span>';
  } else {
    q4ChoiceEl.innerHTML = '<span style="color:#78716C;">' + (q4Val || 'Not specified') + '</span>';
  }

  // 5. Q5 Would Recommend
  const q5Val = String(rev.q5_experience || '');
  const q5ChoiceEl = document.getElementById('mrd-q5-choice');
  if (q5Val.toLowerCase().includes('yes') || q5Val.toLowerCase().includes('definitely')) {
    q5ChoiceEl.innerHTML = '<span style="color:#16a34a;">👍 Definitely</span>';
  } else if (q5Val.toLowerCase().includes('maybe')) {
    q5ChoiceEl.innerHTML = '<span style="color:#d97706;">😐 Maybe</span>';
  } else if (q5Val.toLowerCase().includes('no')) {
    q5ChoiceEl.innerHTML = '<span style="color:#dc2626;">👎 No</span>';
  } else {
    q5ChoiceEl.innerHTML = '<span style="color:#78716C;">' + (q5Val || 'Not answered') + '</span>';
  }

  // Customer Written Comment
  const commentEl = document.getElementById('mrd-comment');
  if (rev.comment && rev.comment.trim()) {
    commentEl.textContent = '"' + rev.comment.trim() + '"';
    commentEl.style.fontStyle = 'normal';
    commentEl.style.color = '#111';
  } else {
    commentEl.textContent = '"No written comment provided by the customer."';
    commentEl.style.fontStyle = 'italic';
    commentEl.style.color = '#8A8378';
  }

  // Serviceman lifetime summary context
  const standingText = document.getElementById('mrd-sm-standing-text');
  if (smPerf) {
    standingText.innerHTML = '<strong>' + smPerf.name + '</strong> has received <strong>' + smPerf.reviewCount + ' customer reviews</strong> with an overall average safety score of <strong>' + smPerf.avgScore.toFixed(2) + ' / 8.00</strong> (' + smPerf.belowSafeCount + ' Below Safe).';
  } else {
    standingText.textContent = 'Serviceman records loaded for ' + rev.sm_name + '.';
  }

  document.getElementById('mrd-filter-sm-btn').textContent = 'Filter All Reviews for ' + rev.sm_name + ' ➔';

  const modal = document.getElementById('modal-review-detail');
  if (modal) modal.classList.remove('hidden');
}

function closeReviewDetailModal() {
  const modal = document.getElementById('modal-review-detail');
  if (modal) modal.classList.add('hidden');
  activeModalReview = null;
}

function filterByServicemanFromModal() {
  if (activeModalReview && activeModalReview.sm_name) {
    const smName = activeModalReview.sm_name;
    closeReviewDetailModal();
    filterReviewsByServiceman(smName);
  }
}

// Ensure backward compatibility for any callers of renderSupportTeam
async function renderSupportTeam() {
  await loadAndRenderCustomerReviews();
}

window.approveSupportFeedback = async function(orderId) {
  if (typeof NSStore !== 'undefined' && typeof NSStore.approveOrderFeedback === 'function') {
    const success = await NSStore.approveOrderFeedback(orderId);
    if (success) {
      showToast('Support feedback call approved!', 'success');
      loadAndRenderCustomerReviews();
    } else {
      showToast('Failed to approve support feedback', 'error');
    }
  }
};


function openEmployeeModal() {
  document.getElementById('emp-username').value = '';
  document.getElementById('emp-password').value = '';
  document.getElementById('emp-role').value = 'customer_support';
  
  // Generate random 8-digit support member ID
  const empCode = Math.floor(10000000 + Math.random() * 90000000).toString();
  document.getElementById('emp-code').value = empCode;
  
  document.getElementById('employee-modal').classList.remove('hidden');
}

function closeEmployeeModal() {
  document.getElementById('employee-modal').classList.add('hidden');
}

async function saveEmployee() {
  const username = document.getElementById('emp-username').value.trim();
  const password = document.getElementById('emp-password').value.trim();
  const role = document.getElementById('emp-role').value;
  const employee_code = document.getElementById('emp-code').value;
  
  if (!username || !password) {
    showToast('Username and password are required', 'error');
    return;
  }

  const btn = document.querySelector('#employee-modal .adm-btn-primary');
  if (btn) { btn.disabled = true; btn.textContent = 'Creating...'; }
  
  const res = await NSStore.createEmployee({ username, password, role, employee_code });

  if (btn) { btn.disabled = false; btn.textContent = 'Create Employee'; }

  if (res) {
    showToast('✅ Employee created successfully!', 'success');
    closeEmployeeModal();
    renderSupportTeam();
  } else {
    showToast('❌ Failed to create employee. Check console for DB error — username may already exist or table permissions may be missing.', 'error');
  }
}

window.openEmployeeDetail = function(empId) {
  const emp = employeesCache.find(e => e.id === empId);
  if (!emp) return;
  const date = emp.created_at ? new Date(emp.created_at).toLocaleString() : 'N/A';
  const roleLabel = emp.role === 'customer_support' ? 'Customer Support' : 'Serviceman Support';

  // Build or reuse detail modal
  let modal = document.getElementById('emp-detail-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'emp-detail-modal';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.7);display:flex;align-items:center;justify-content:center;z-index:9999;';
    modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div style="background:var(--bg-card,#1a1a2e);border:1px solid rgba(255,255,255,0.12);border-radius:16px;padding:28px;min-width:340px;max-width:420px;width:90%;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;">
        <h3 style="font-family:'Space Grotesk',sans-serif;font-size:1.1rem;font-weight:700;color:#fff;margin:0;">👤 Employee Details</h3>
        <button onclick="document.getElementById('emp-detail-modal').remove()" style="background:none;border:none;color:var(--adm-text-muted,#888);font-size:1.4rem;cursor:pointer;line-height:1;">×</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="padding:14px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:10px;">
          <div style="font-size:0.7rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--adm-text-muted,#888);margin-bottom:4px;">Employee ID</div>
          <div style="font-family:monospace;font-weight:700;color:var(--cyan,#00f5ff);font-size:1.1rem;letter-spacing:0.05em;">${emp.employee_code || 'N/A'}</div>
        </div>
        <div style="padding:14px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:10px;">
          <div style="font-size:0.7rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--adm-text-muted,#888);margin-bottom:4px;">Username</div>
          <div style="font-weight:700;color:#fff;font-size:1rem;">${emp.username}</div>
        </div>
        <div style="padding:14px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:10px;">
          <div style="font-size:0.7rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--adm-text-muted,#888);margin-bottom:4px;">Password</div>
          <div style="font-family:monospace;font-weight:700;font-size:1.1rem;color:var(--cyan,#00f5ff);letter-spacing:0.1em;">${emp.password || '(hidden)'}</div>
        </div>
        <div style="padding:14px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:10px;">
          <div style="font-size:0.7rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--adm-text-muted,#888);margin-bottom:4px;">Role</div>
          <div style="font-weight:600;color:#fff;">${roleLabel}</div>
        </div>
        <div style="padding:14px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:10px;">
          <div style="font-size:0.7rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--adm-text-muted,#888);margin-bottom:4px;">Created At</div>
          <div style="font-size:0.9rem;color:var(--adm-text-muted,#888);">${date}</div>
        </div>
      </div>
      <button onclick="document.getElementById('emp-detail-modal').remove()" style="margin-top:20px;width:100%;padding:10px;border-radius:8px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);color:#fff;font-weight:600;cursor:pointer;font-size:0.9rem;">Close</button>
    </div>
  `;
  modal.style.display = 'flex';
};

// --- MANAGE SERVICES & FIXED PRICING PANEL ---
const CATEGORY_META = {
  'Electrical': { name: 'Electrical', icon: 'assets/icons/electrical.png', fallback: '⚡' },
  'Plumbing': { name: 'Plumbing', icon: 'assets/icons/plumbing.png', fallback: '🔧' },
  'AC Service': { name: 'AC Service', icon: 'assets/icons/ac-service.png', fallback: '❄️' },
  'AC Servicing': { name: 'AC Service', icon: 'assets/icons/ac-service.png', fallback: '❄️' },
  'Deep Cleaning': { name: 'Deep Cleaning', icon: 'assets/icons/deep-cleaning.png', fallback: '🧹' },
  'Cleaning': { name: 'Deep Cleaning', icon: 'assets/icons/deep-cleaning.png', fallback: '🧹' },
  'Painting': { name: 'Painting', icon: 'assets/icons/painting.png', fallback: '🎨' },
  'Carpentry': { name: 'Carpentry', icon: 'assets/icons/carpentry.png', fallback: '🪚' },
  'Refrigerator Repair': { name: 'Refrigerator', icon: 'assets/icons/refrigerator.png', fallback: '🧊' },
  'Refrigerator': { name: 'Refrigerator', icon: 'assets/icons/refrigerator.png', fallback: '🧊' },
  'Geyser Repair': { name: 'Geyser', icon: 'assets/icons/geyser.png', fallback: '🚿' },
  'Geyser': { name: 'Geyser', icon: 'assets/icons/geyser.png', fallback: '🚿' },
  'Washing Machine Repair': { name: 'Washing Machine', icon: 'assets/icons/washing-machine.png', fallback: '🫧' },
  'Washing Machine': { name: 'Washing Machine', icon: 'assets/icons/washing-machine.png', fallback: '🫧' },
  'Water Purifier Repair': { name: 'Water Purifier', icon: 'assets/icons/water-purifier.png', fallback: '💧' },
  'Water Purifier': { name: 'Water Purifier', icon: 'assets/icons/water-purifier.png', fallback: '💧' },
  'Water Pump': { name: 'Water Pump', icon: 'assets/icons/pump.png', fallback: '⛽' },
  'Solar': { name: 'Solar', icon: 'assets/icons/solar.png', fallback: '☀️' },
  'Residential Relocation': { name: 'Relocation', icon: 'assets/icons/relocation.png', fallback: '📦' }
};

(function initManageIssues() {
  let currentCustomIssues = {};
  let currentSearchQuery = '';
  
  const catSelect = document.getElementById('mi-category-select');
  const catChipsContainer = document.getElementById('mi-category-chips');
  const searchInput = document.getElementById('mi-search-input');
  const tbody = document.getElementById('mi-issues-tbody');
  const form = document.getElementById('mi-create-form');
  const saveBtn = document.getElementById('mi-save-btn');
  const cancelEditBtn = document.getElementById('mi-cancel-edit-btn');
  const tableTitle = document.getElementById('mi-table-title');
  const countBadge = document.getElementById('mi-issues-count-badge');
  const kpiCats = document.getElementById('mi-kpi-cats');

  let editingIssueId = null;

  // Populate categories & chips
  function populateCategories() {
    if (!window.NS_SERVICES) return;
    
    if (kpiCats) kpiCats.textContent = `${window.NS_SERVICES.length} Categories`;

    if (catSelect && catSelect.options.length <= 1) {
      catSelect.innerHTML = '<option value="">-- Choose Category --</option>';
      window.NS_SERVICES.forEach(svc => {
        const meta = CATEGORY_META[svc.name] || { name: svc.name, icon: 'assets/icons/ac-service.png', fallback: '🏠' };
        const opt = document.createElement('option');
        opt.value = svc.name;
        opt.textContent = `${svc.name}`;
        catSelect.appendChild(opt);
      });
    }

    if (catChipsContainer && catChipsContainer.children.length === 0) {
      catChipsContainer.innerHTML = window.NS_SERVICES.map(svc => {
        const meta = CATEGORY_META[svc.name] || { name: svc.name, icon: 'assets/icons/ac-service.png', fallback: '🏠' };
        return `
          <button class="adm-homepage-chip mi-cat-chip" data-cat="${svc.name}">
            <img src="${meta.icon}" alt="${svc.name}" style="width:20px;height:20px;object-fit:contain;" onerror="this.outerHTML='${meta.fallback}'">
            <span>${svc.name}</span>
          </button>
        `;
      }).join('');

      catChipsContainer.querySelectorAll('.mi-cat-chip').forEach(chip => {
        chip.addEventListener('click', () => {
          const cat = chip.dataset.cat;
          if (catSelect) catSelect.value = cat;
          selectCategory(cat);
        });
      });
    }
  }

  function selectCategory(category) {
    if (catChipsContainer) {
      catChipsContainer.querySelectorAll('.mi-cat-chip').forEach(c => {
        const isMatch = c.dataset.cat === category;
        if (isMatch) {
          c.classList.add('active');
        } else {
          c.classList.remove('active');
        }
      });
    }
    renderIssues(category);
  }

  // Load when panel is opened
  document.getElementById('anav-manage-issues')?.addEventListener('click', async () => {
    populateCategories();
    await loadCustomIssues();
    const activeCat = catSelect ? catSelect.value || (window.NS_SERVICES ? window.NS_SERVICES[0].name : '') : '';
    if (activeCat && catSelect) {
      catSelect.value = activeCat;
      selectCategory(activeCat);
    }
  });

  // Search filter
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearchQuery = e.target.value.toLowerCase().trim();
      if (catSelect && catSelect.value) {
        renderIssues(catSelect.value);
      }
    });
  }

  async function loadCustomIssues() {
    try {
      if (typeof NSStore !== 'undefined' && NSStore.getCustomIssues) {
        currentCustomIssues = await NSStore.getCustomIssues();
      }
    } catch(e) {
      try {
        currentCustomIssues = JSON.parse(localStorage.getItem('ns_custom_issues') || '{}');
      } catch(_) { currentCustomIssues = {}; }
    }
  }

  if (catSelect) {
    catSelect.addEventListener('change', (e) => {
      selectCategory(e.target.value);
    });
  }

  function renderIssues(category) {
    if (!category) {
      tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:36px;color:#6B6B6B;">Please select a category above to view and manage fixed pricing.</td></tr>';
      if (form) form.style.display = 'none';
      if (countBadge) countBadge.textContent = '0 issues';
      return;
    }

    if (form) form.style.display = 'block';
    if (tableTitle) tableTitle.textContent = `Current Rate Card & Fixed Pricing for ${category}`;
    
    // Get default issues from global list
    const defaultIssues = window.NS_RATE_CARD_ISSUES ? (window.NS_RATE_CARD_ISSUES[category] || []) : [];
    const customList = currentCustomIssues[category] || [];

    // Filter defaults to exclude overridden IDs
    const customIds = customList.map(c => c.id);
    const defaultsFiltered = defaultIssues.filter(d => !customIds.includes(d.id));
    
    let allIssues = [...defaultsFiltered, ...customList];

    // Filter by search query if active
    if (currentSearchQuery) {
      allIssues = allIssues.filter(iss => 
        (iss.title && iss.title.toLowerCase().includes(currentSearchQuery)) ||
        (iss.id && iss.id.toLowerCase().includes(currentSearchQuery)) ||
        (iss.remark && iss.remark.toLowerCase().includes(currentSearchQuery))
      );
    }

    if (countBadge) countBadge.textContent = `${allIssues.length} issues in category`;

    if (allIssues.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:32px;color:#6B6B6B;">No issues found matching "${currentSearchQuery}". Add a new fixed-price issue above.</td></tr>`;
      return;
    }

    tbody.innerHTML = allIssues.map(iss => {
      const isCustom = customIds.includes(iss.id);
      const fixedPrice = iss.defaultPrice || iss.fixedPrice || 0;
      const mrpRange = iss.priceRange || 'Strictly at MRP';
      const warranty = iss.warranty || '30-Day Guarantee';

      const typeLabel = isCustom
        ? '<span style="color:#16a34a;font-size:0.75rem;background:#EAF3DE;border:1px solid #bbf7d0;padding:3px 10px;border-radius:999px;font-weight:700;">Custom</span>'
        : '<span style="color:#6B6B6B;font-size:0.75rem;background:#F5F5F5;border:1px solid #E5E5E5;padding:3px 10px;border-radius:999px;font-weight:600;">Default</span>';

      return `
      <tr data-issue-id="${iss.id}" style="border-bottom:1px solid #F0E4DA;">
        <td style="padding:14px 16px;">
          <div style="font-weight:700;color:#111111;font-size:0.95rem;">${iss.title}</div>
          ${iss.remark ? `<div style="font-size:0.76rem;color:#6B6B6B;margin-top:2px;">${iss.remark}</div>` : ''}
          <div style="font-size:0.7rem;color:#8A8378;font-family:monospace;margin-top:2px;">ID: ${iss.id}</div>
        </td>
        <td style="padding:14px 16px;">
          <div style="display:inline-flex;align-items:center;gap:6px;background:#EAF3DE;border:1.5px solid #bbf7d0;padding:5px 12px;border-radius:8px;">
            <span style="font-size:1.15rem;font-weight:800;color:#16a34a;font-family:'Space Grotesk',sans-serif;">₹${fixedPrice}</span>
            <span style="font-size:0.65rem;font-weight:800;color:#16a34a;text-transform:uppercase;background:rgba(22,163,74,0.12);padding:2px 5px;border-radius:4px;">Fixed</span>
          </div>
        </td>
        <td style="padding:14px 16px;">
          <div style="font-size:0.86rem;color:#0284c7;font-weight:700;">🔩 ${mrpRange}</div>
          <div style="font-size:0.72rem;color:#6B6B6B;margin-top:2px;">Replacement parts billed strictly at MRP</div>
        </td>
        <td style="padding:14px 16px;">
          <span style="font-size:0.8rem;color:#d97706;font-weight:700;display:inline-flex;align-items:center;gap:4px;">🛡️ ${warranty}</span>
        </td>
        <td style="padding:14px 16px;">${typeLabel}</td>
        <td style="padding:14px 16px;text-align:right;">
          <div style="display:inline-flex;gap:8px;">
            <button class="adm-btn quick-edit-price-btn" 
              data-id="${iss.id}" 
              data-title="${iss.title.replace(/"/g, '&quot;')}" 
              data-price="${fixedPrice}" 
              data-range="${(iss.priceRange || '').replace(/"/g, '&quot;')}" 
              data-warranty="${(iss.warranty || '').replace(/"/g, '&quot;')}" 
              data-remark="${(iss.remark || '').replace(/"/g, '&quot;')}"
              style="padding:7px 16px;font-size:0.8rem;font-weight:700;border-radius:999px;background:linear-gradient(135deg,#FF6B35,#FF8C5A);color:#fff;border:none;box-shadow:0 2px 8px rgba(255,107,53,0.25);cursor:pointer;">
              ✏️ Edit Price
            </button>
            ${isCustom ? `
              <button class="adm-btn del-custom-issue" data-id="${iss.id}" style="background:#FCEBEB;color:#dc2626;padding:7px 12px;font-size:0.8rem;border:1px solid #fca5a5;border-radius:999px;cursor:pointer;" title="Delete issue">
                🗑️
              </button>
            ` : ''}
          </div>
        </td>
      </tr>
      `;
    }).join('');
  }

  // Quick edit or full edit click handler
  if (tbody) {
    tbody.addEventListener('click', async (e) => {
      const editBtn = e.target.closest('.quick-edit-price-btn');
      if (editBtn) {
        const id = editBtn.dataset.id;
        const title = editBtn.dataset.title;
        const price = editBtn.dataset.price;
        const range = editBtn.dataset.range;
        const warranty = editBtn.dataset.warranty;
        const remark = editBtn.dataset.remark;

        // Populate the form at top
        editingIssueId = id;
        document.getElementById('mi-inp-title').value = title;
        document.getElementById('mi-inp-price').value = price;
        document.getElementById('mi-inp-range').value = range;
        const warInp = document.getElementById('mi-inp-warranty');
        if (warInp) warInp.value = warranty;
        document.getElementById('mi-inp-remark').value = remark;

        const heading = document.getElementById('mi-form-heading');
        if (heading) heading.innerHTML = `<span>✏️</span> Editing Fixed Price: <strong>${title}</strong>`;
        if (saveBtn) saveBtn.textContent = '💾 Update Fixed Price';
        if (cancelEditBtn) cancelEditBtn.style.display = 'inline-block';

        if (form) {
          form.style.display = 'block';
          form.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
      }

      // Delete custom issue
      const delBtn = e.target.closest('.del-custom-issue');
      if (delBtn) {
        const id = delBtn.dataset.id;
        const category = catSelect.value;
        if (!confirm('Are you sure you want to delete this custom issue?')) return;

        if (currentCustomIssues[category]) {
          currentCustomIssues[category] = currentCustomIssues[category].filter(i => i.id !== id);
          if (typeof NSStore !== 'undefined' && NSStore.updateCustomIssues) {
            await NSStore.updateCustomIssues(currentCustomIssues);
          } else {
            localStorage.setItem('ns_custom_issues', JSON.stringify(currentCustomIssues));
          }
          showToast('Issue removed successfully', 'success');
          renderIssues(category);
        }
      }
    });
  }

  // Cancel edit button
  if (cancelEditBtn) {
    cancelEditBtn.addEventListener('click', () => {
      editingIssueId = null;
      document.getElementById('mi-inp-title').value = '';
      document.getElementById('mi-inp-price').value = '';
      document.getElementById('mi-inp-range').value = '';
      const warInp = document.getElementById('mi-inp-warranty');
      if (warInp) warInp.value = '';
      document.getElementById('mi-inp-remark').value = '';

      const heading = document.getElementById('mi-form-heading');
      if (heading) heading.innerHTML = '<span>🏷️</span> Add / Update Fixed Service Pricing';
      if (saveBtn) saveBtn.textContent = '💾 Save Fixed Pricing';
      cancelEditBtn.style.display = 'none';
    });
  }

  // Save / Update button
  if (saveBtn) {
    saveBtn.addEventListener('click', async () => {
      const category = catSelect.value;
      if (!category) {
        showToast('Please select a category first', 'error');
        return;
      }

      const title = document.getElementById('mi-inp-title').value.trim();
      const price = parseInt(document.getElementById('mi-inp-price').value, 10);
      const range = document.getElementById('mi-inp-range').value.trim();
      const warranty = document.getElementById('mi-inp-warranty')?.value.trim() || '30-Day Guarantee';
      const remark = document.getElementById('mi-inp-remark').value.trim();

      if (!title) {
        showToast('Please enter an issue title', 'error');
        return;
      }
      if (isNaN(price) || price < 0) {
        showToast('Please enter a valid fixed service price (₹)', 'error');
        return;
      }

      if (!currentCustomIssues[category]) {
        currentCustomIssues[category] = [];
      }

      const issueId = editingIssueId || ('cust_' + Date.now());
      const updatedIssue = {
        id: issueId,
        title,
        defaultPrice: price,
        fixedPrice: price,
        priceRange: range || 'Strictly at MRP',
        warranty: warranty || '30-Day Guarantee',
        remark: remark || 'Fixed service price set by admin'
      };

      // If editing existing
      const existingIdx = currentCustomIssues[category].findIndex(i => i.id === issueId);
      if (existingIdx !== -1) {
        currentCustomIssues[category][existingIdx] = updatedIssue;
      } else {
        // Also check if overriding a default issue with same ID
        currentCustomIssues[category].push(updatedIssue);
      }

      // Also update in-memory NS_RATE_CARD_ISSUES so booking.js / serviceman.js get latest price
      if (window.NS_RATE_CARD_ISSUES && window.NS_RATE_CARD_ISSUES[category]) {
        const defIdx = window.NS_RATE_CARD_ISSUES[category].findIndex(d => d.id === issueId || d.title.toLowerCase() === title.toLowerCase());
        if (defIdx !== -1) {
          window.NS_RATE_CARD_ISSUES[category][defIdx].defaultPrice = price;
          window.NS_RATE_CARD_ISSUES[category][defIdx].fixedPrice = price;
        }
      }

      let ok = false;
      try {
        if (typeof NSStore !== 'undefined' && NSStore.updateCustomIssues) {
          await NSStore.updateCustomIssues(currentCustomIssues);
          ok = true;
        }
      } catch(e) {
        console.warn('Could not sync to Supabase settings, using local storage fallback:', e);
      }
      localStorage.setItem('ns_custom_issues', JSON.stringify(currentCustomIssues));
      ok = true;

      if (ok) {
        showToast(`Fixed price for "${title}" saved as ₹${price}`, 'success');
        editingIssueId = null;
        document.getElementById('mi-inp-title').value = '';
        document.getElementById('mi-inp-price').value = '';
        document.getElementById('mi-inp-range').value = '';
        if (document.getElementById('mi-inp-warranty')) document.getElementById('mi-inp-warranty').value = '';
        document.getElementById('mi-inp-remark').value = '';
        if (cancelEditBtn) cancelEditBtn.style.display = 'none';
        if (saveBtn) saveBtn.textContent = '💾 Save Fixed Pricing';
        const heading = document.getElementById('mi-form-heading');
        if (heading) heading.innerHTML = '<span>🏷️</span> Add / Update Fixed Service Pricing';
        renderIssues(category);
      } else {
        showToast('Failed to save issue pricing', 'error');
      }
    });
  }
})();

/* ── MANAGE MATERIALS & BRANDS LOGIC ─────────────────────── */
(function initManageMaterials() {
  const catSelect = document.getElementById('mm-category-select');
  const catChipsContainer = document.getElementById('mm-category-chips');
  const issueSelect = document.getElementById('mm-issue-select');
  const editorContainer = document.getElementById('mm-editor-container');
  const matList = document.getElementById('mm-materials-list');
  const manList = document.getElementById('mm-manufacturers-list');
  const matCount = document.getElementById('mm-mat-count');
  const manCount = document.getElementById('mm-man-count');
  const addMatBtn = document.getElementById('mm-add-mat-btn');
  const addManBtn = document.getElementById('mm-add-man-btn');
  const newMatInput = document.getElementById('mm-new-mat-input');
  const newManInput = document.getElementById('mm-new-man-input');

  if (!catSelect || !issueSelect) return;

  let currentCatalog = {};

  // Load catalog from DB (with DEFAULT fallback) when panel is opened
  async function loadCatalog() {
    try {
      if (typeof NSStore !== 'undefined' && NSStore.getMaterialsCatalog) {
        currentCatalog = await NSStore.getMaterialsCatalog();
      }
    } catch(e) {}
    if (!currentCatalog || Object.keys(currentCatalog).length === 0) {
      currentCatalog = JSON.parse(JSON.stringify(window.DEFAULT_MATERIALS_CATALOG || {}));
    }
  }

  // Populate categories into the select & chips
  function populateCategories() {
    if (!window.NS_SERVICES) return;

    if (catSelect.options.length <= 1) {
      catSelect.innerHTML = '<option value="">-- Select Category --</option>';
      window.NS_SERVICES.forEach(svc => {
        const opt = document.createElement('option');
        opt.value = svc.name;
        opt.textContent = svc.name;
        catSelect.appendChild(opt);
      });
    }

    if (catChipsContainer && catChipsContainer.children.length === 0) {
      catChipsContainer.innerHTML = window.NS_SERVICES.map(svc => {
        const meta = CATEGORY_META[svc.name] || { name: svc.name, icon: 'assets/icons/ac-service.png', fallback: '🏠' };
        return `
          <button class="adm-homepage-chip mm-cat-chip" data-cat="${svc.name}">
            <img src="${meta.icon}" alt="${svc.name}" style="width:20px;height:20px;object-fit:contain;" onerror="this.outerHTML='${meta.fallback}'">
            <span>${svc.name}</span>
          </button>
        `;
      }).join('');

      catChipsContainer.querySelectorAll('.mm-cat-chip').forEach(chip => {
        chip.addEventListener('click', () => {
          const cat = chip.dataset.cat;
          catSelect.value = cat;
          selectCategory(cat);
        });
      });
    }
  }

  function selectCategory(category) {
    if (catChipsContainer) {
      catChipsContainer.querySelectorAll('.mm-cat-chip').forEach(c => {
        if (c.dataset.cat === category) {
          c.classList.add('active');
        } else {
          c.classList.remove('active');
        }
      });
    }
    populateIssues(category);
  }

  function populateIssues(selectedCat) {
    issueSelect.innerHTML = '<option value="">-- Select Issue --</option>';
    issueSelect.disabled = true;
    editorContainer.style.display = 'none';
    if (!selectedCat) return;

    const issues = window.NS_RATE_CARD_ISSUES ? (window.NS_RATE_CARD_ISSUES[selectedCat] || []) : [];
    if (issues.length === 0) {
      issueSelect.innerHTML = '<option value="">No issues found</option>';
      return;
    }
    issues.forEach(iss => {
      const opt = document.createElement('option');
      opt.value = iss.id;
      opt.textContent = iss.title;
      issueSelect.appendChild(opt);
    });
    issueSelect.disabled = false;
  }

  // Trigger catalog load when nav button is clicked
  document.getElementById('anav-manage-materials')?.addEventListener('click', async () => {
    populateCategories();
    await loadCatalog();
    const activeCat = catSelect.value || (window.NS_SERVICES ? window.NS_SERVICES[0].name : '');
    if (activeCat) {
      catSelect.value = activeCat;
      selectCategory(activeCat);
    }
  });

  // On category change → populate issues
  catSelect.addEventListener('change', () => {
    selectCategory(catSelect.value);
  });

  // On issue change → render editor
  issueSelect.addEventListener('change', () => renderMaterialsAndBrands());

  function renderMaterialsAndBrands() {
    const issueId = issueSelect.value;
    if (!issueId) { editorContainer.style.display = 'none'; return; }

    editorContainer.style.display = 'grid';

    // Seed from DEFAULT if not in catalog yet
    if (!currentCatalog[issueId]) {
      const def = window.DEFAULT_MATERIALS_CATALOG && window.DEFAULT_MATERIALS_CATALOG[issueId];
      if (def) {
        currentCatalog[issueId] = { materials: [...def.materials], manufacturers: [...def.manufacturers] };
      } else {
        currentCatalog[issueId] = { materials: [], manufacturers: [] };
      }
    }

    const item = currentCatalog[issueId];
    const mats = item.materials || [];
    const mans = item.manufacturers || [];

    matCount.textContent = mats.length + ' Items';
    manCount.textContent = mans.length + ' Items';

    matList.innerHTML = mats.length === 0
      ? '<div style="font-size:0.86rem;color:#6B6B6B;text-align:center;padding:24px;">No materials added yet for this issue.</div>'
      : mats.map((m, idx) => `
        <div class="adm-item-row">
          <div style="display:flex;align-items:center;gap:10px;">
            <span style="font-size:1.1rem;">🔩</span>
            <span style="font-weight:600;color:#111111;font-size:0.92rem;">${m}</span>
            <span style="font-size:0.7rem;font-weight:700;color:#0284c7;background:#E0F2FE;border:1px solid #bae6fd;padding:2px 8px;border-radius:999px;">MRP Verified</span>
          </div>
          <button class="adm-btn" onclick="deleteMaterialItem('${issueId}',${idx})" style="background:#FCEBEB;color:#dc2626;padding:4px 10px;font-size:0.75rem;border:1px solid #fca5a5;border-radius:999px;cursor:pointer;" title="Delete material">✕</button>
        </div>`).join('');

    manList.innerHTML = mans.length === 0
      ? '<div style="font-size:0.86rem;color:#6B6B6B;text-align:center;padding:24px;">No brands added yet for this issue.</div>'
      : mans.map((m, idx) => `
        <div class="adm-item-row">
          <div style="display:flex;align-items:center;gap:10px;">
            <span style="font-size:1.1rem;">🏭</span>
            <span style="font-weight:600;color:#111111;font-size:0.92rem;">${m}</span>
            <span style="font-size:0.7rem;font-weight:700;color:#16a34a;background:#EAF3DE;border:1px solid #bbf7d0;padding:2px 8px;border-radius:999px;">Certified Brand</span>
          </div>
          <button class="adm-btn" onclick="deleteManufacturerItem('${issueId}',${idx})" style="background:#FCEBEB;color:#dc2626;padding:4px 10px;font-size:0.75rem;border:1px solid #fca5a5;border-radius:999px;cursor:pointer;" title="Delete brand">✕</button>
        </div>`).join('');
  }

  async function saveCatalog() {
    try {
      if (typeof NSStore !== 'undefined' && NSStore.updateMaterialsCatalog) {
        await NSStore.updateMaterialsCatalog(currentCatalog);
      }
    } catch(e) { console.error('Save catalog error:', e); }
  }

  // Add material
  addMatBtn?.addEventListener('click', async () => {
    const issueId = issueSelect.value;
    const val = newMatInput.value.trim();
    if (!issueId || !val) return;
    if (!currentCatalog[issueId]) currentCatalog[issueId] = { materials: [], manufacturers: [] };
    if (!currentCatalog[issueId].materials.includes(val)) {
      currentCatalog[issueId].materials.push(val);
      await saveCatalog();
      newMatInput.value = '';
      renderMaterialsAndBrands();
      showToast(`Added "${val}" to materials`, 'success');
    }
  });
  newMatInput?.addEventListener('keydown', e => { if (e.key === 'Enter') addMatBtn?.click(); });

  // Add manufacturer
  addManBtn?.addEventListener('click', async () => {
    const issueId = issueSelect.value;
    const val = newManInput.value.trim();
    if (!issueId || !val) return;
    if (!currentCatalog[issueId]) currentCatalog[issueId] = { materials: [], manufacturers: [] };
    if (!currentCatalog[issueId].manufacturers.includes(val)) {
      currentCatalog[issueId].manufacturers.push(val);
      await saveCatalog();
      newManInput.value = '';
      renderMaterialsAndBrands();
      showToast(`Added "${val}" to brands`, 'success');
    }
  });
  newManInput?.addEventListener('keydown', e => { if (e.key === 'Enter') addManBtn?.click(); });

  // Delete helpers
  window.deleteMaterialItem = async function(issueId, index) {
    if (currentCatalog[issueId] && currentCatalog[issueId].materials) {
      currentCatalog[issueId].materials.splice(index, 1);
      await saveCatalog();
      renderMaterialsAndBrands();
      showToast('Material removed', 'info');
    }
  };

  window.deleteManufacturerItem = async function(issueId, index) {
    if (currentCatalog[issueId] && currentCatalog[issueId].manufacturers) {
      currentCatalog[issueId].manufacturers.splice(index, 1);
      await saveCatalog();
      renderMaterialsAndBrands();
      showToast('Brand removed', 'info');
    }
  };

  window.seedDefaultsToDB = async function() {
    const btn = document.getElementById('mm-seed-btn');
    if (btn) btn.disabled = true;
    try {
      showToast('Seeding default materials to DB...', 'info');
      currentCatalog = JSON.parse(JSON.stringify(window.DEFAULT_MATERIALS_CATALOG || {}));
      await saveCatalog();
      renderMaterialsAndBrands();
      showToast('✅ Default materials & brands synced to DB!', 'success');
    } catch(e) {
      showToast('Error seeding: ' + e.message, 'error');
    } finally {
      if (btn) btn.disabled = false;
    }
  };
})();


/* ============================================================
   GUARANTEE QR SYSTEM — Complete Rewrite (Homepage Theme)
   ============================================================ */

(function() {
  'use strict';

  // ── Module State ─────────────────────────────────────────
  let _allSMs      = [];       // cached serviceman list
  let _allCodes    = [];       // cached QR codes (filtered view)
  let _smMap       = {};       // id → name
  let _loading     = false;

  // ── Helpers ───────────────────────────────────────────────
  function getEl(id)  { return document.getElementById(id); }
  function setText(id, val) { const el = getEl(id); if (el) el.textContent = val; }

  function statusBadgeHTML(status) {
    const map = {
      'UNASSIGNED':    ['gqr-badge-unassigned', '📦 Unassigned'],
      'ASSIGNED_TO_SM':['gqr-badge-assigned',   '👷 In Field'],
      'ACTIVATED':     ['gqr-badge-activated',  '🛡️ Activated'],
      'VOID':          ['gqr-badge-void',        '🚫 Void'],
    };
    const [cls, label] = map[status] || ['gqr-badge-unassigned', status];
    return `<span class="gqr-badge ${cls}">${label}</span>`;
  }

  function copyToClipboard(text) {
    navigator.clipboard?.writeText(text).then(() => {
      showToast(`Copied: ${text}`, 'success');
    }).catch(() => showToast('Copy failed', 'error'));
  }
  window.copyToClipboard = copyToClipboard;

  // ── KPI Stats ─────────────────────────────────────────────
  async function loadQRStats() {
    try {
      const all = await NSStore.getGuaranteeQRCodes({ limit: 5000 });
      const total      = all.length;
      const unassigned = all.filter(c => c.status === 'UNASSIGNED').length;
      const assigned   = all.filter(c => c.status === 'ASSIGNED_TO_SM').length;
      const activated  = all.filter(c => c.status === 'ACTIVATED').length;
      const voided     = all.filter(c => c.status === 'VOID').length;

      setText('gqr-stat-total',     total);
      setText('gqr-stat-unassigned', unassigned);
      setText('gqr-stat-assigned',   assigned);
      setText('gqr-stat-activated',  activated);
      setText('gqr-stat-void',       voided);

      // Populate batch filter if empty
      const batchFilter = getEl('filter-qr-batch');
      if (batchFilter && batchFilter.options.length <= 1) {
        const batches = [...new Set(all.map(c => c.assigned_batch_id).filter(Boolean))].sort().reverse();
        batches.forEach(b => {
          const opt = document.createElement('option');
          opt.value = b; opt.text = `📦 ${b}`;
          batchFilter.appendChild(opt);
        });
      }
    } catch(e) {
      console.warn('loadQRStats error:', e);
    }
  }

  // ── Load Servicemen ────────────────────────────────────────
  async function ensureSMs() {
    if (_allSMs.length) return;
    _allSMs = await NSStore.getActiveServicemen() || [];
    _smMap  = {};
    _allSMs.forEach(sm => _smMap[sm.id] = sm);

    // Populate SM filter
    const smFilter = getEl('filter-qr-sm');
    if (smFilter && smFilter.options.length <= 1) {
      _allSMs.forEach(sm => {
        const opt = document.createElement('option');
        opt.value = sm.id;
        opt.text  = `👷 ${sm.name}`;
        smFilter.appendChild(opt);
      });
    }

    // Populate assign SM dropdown
    const smSel = getEl('qr-assign-sm-select');
    if (smSel && smSel.options.length <= 1) {
      smSel.innerHTML = '<option value="">— Choose Serviceman —</option>';
      _allSMs.forEach(sm => {
        const opt = document.createElement('option');
        opt.value = sm.id;
        opt.text  = `${sm.name}  (${sm.id})`;
        smSel.appendChild(opt);
      });
    }
  }

  // ── Render Inventory Table ─────────────────────────────────
  window.renderQRInventory = async function(forceRefresh) {
    if (_loading) return;
    _loading = true;

    const tbody = getEl('qr-inventory-tbody');
    if (!tbody) { _loading = false; return; }

    tbody.innerHTML = `
      <tr>
        <td colspan="7" style="text-align:center;padding:40px;color:var(--muted);">
          <div style="font-size:1.5rem;margin-bottom:8px;">⏳</div>
          Loading QR codes...
        </td>
      </tr>`;

    await ensureSMs();

    // Read filters
    let status  = getEl('filter-qr-status')?.value || 'all';
    let batchId = getEl('filter-qr-batch')?.value  || 'all';
    let smId    = getEl('filter-qr-sm')?.value     || 'all';
    let search  = (getEl('filter-qr-search')?.value || '').trim().toLowerCase();

    if (status  === 'all') status  = '';
    if (batchId === 'all') batchId = '';
    if (smId    === 'all') smId    = '';

    const codes = await NSStore.getGuaranteeQRCodes({ status, batchId, smId, limit: 500 });

    // Client-side text search
    const filtered = search
      ? codes.filter(c =>
          c.qr_code_value?.toLowerCase().includes(search) ||
          c.booking_id?.toLowerCase().includes(search) ||
          c.assigned_batch_id?.toLowerCase().includes(search) ||
          (_smMap[c.assigned_sm_id]?.name || '').toLowerCase().includes(search)
        )
      : codes;

    _allCodes = filtered;

    // Update count text
    const countEl = getEl('gqr-inventory-count-text');
    if (countEl) countEl.textContent = `Showing ${filtered.length} code${filtered.length !== 1 ? 's' : ''}`;

    if (!filtered.length) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align:center;padding:48px;color:var(--muted);">
            <div style="font-size:2rem;margin-bottom:10px;">🔍</div>
            <div style="font-weight:600;color:var(--ink);margin-bottom:4px;">No QR codes found</div>
            <div style="font-size:0.82rem;">Try adjusting your filters or generate a new batch.</div>
          </td>
        </tr>`;
      _loading = false;
      return;
    }

    tbody.innerHTML = filtered.map(c => {
      const canSelect = c.status === 'UNASSIGNED';
      const sm        = _smMap[c.assigned_sm_id];
      const smText    = sm ? `<div style="font-weight:600;font-size:0.85rem;">${sm.name}</div><div style="font-size:0.73rem;color:var(--muted);font-family:monospace;">${sm.id}</div>` : '<span style="color:var(--muted);">—</span>';
      const bookingTd = c.booking_id
        ? `<a href="#" onclick="openOrderModal('${c.booking_id}');return false;" style="color:var(--brand-orange);font-family:monospace;font-size:0.82rem;font-weight:700;text-decoration:none;">${c.booking_id.slice(0,8)}…</a>`
        : '<span style="color:var(--muted);">—</span>';

      const canVoid = c.status === 'UNASSIGNED' || c.status === 'ASSIGNED_TO_SM';
      const actionBtns = canVoid
        ? `<div style="display:flex;gap:6px;justify-content:flex-end;">
             <button class="gqr-action-btn gqr-action-verify" onclick="previewQRCode('${c.qr_code_value}')" title="Preview QR">
               <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect><path d="M14 14h.01M14 19h.01M19 14h.01M19 19h.01"></path></svg>
               QR
             </button>
             <button class="gqr-action-btn gqr-action-void" onclick="voidQRCode('${c.id}')" title="Void this code">
               <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line></svg>
               Void
             </button>
           </div>`
        : c.status === 'ACTIVATED'
          ? `<button class="gqr-action-btn gqr-action-verify" onclick="previewQRCode('${c.qr_code_value}')" title="Preview QR">
               <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect><path d="M14 14h.01M14 19h.01M19 14h.01M19 19h.01"></path></svg>
               QR
             </button>`
          : '<span style="color:var(--muted);font-size:0.8rem;">—</span>';

      return `
        <tr>
          <td><input type="checkbox" class="qr-select-cb" value="${c.id}" data-code="${c.qr_code_value}" ${canSelect ? '' : 'disabled'} onchange="updateQRSelectionBar()"></td>
          <td>
            <div class="gqr-code-cell">
              ${c.qr_code_value}
              <button class="gqr-copy-btn" onclick="copyToClipboard('${c.qr_code_value}')" title="Copy code">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
              </button>
            </div>
          </td>
          <td>${statusBadgeHTML(c.status)}</td>
          <td>
            ${c.assigned_batch_id
              ? `<span class="gqr-batch-pill" onclick="filterByBatch('${c.assigned_batch_id}')" title="Filter by this batch">${c.assigned_batch_id}</span>`
              : '<span style="color:var(--muted);">—</span>'}
          </td>
          <td>${smText}</td>
          <td>${bookingTd}</td>
          <td style="text-align:right;">${actionBtns}</td>
        </tr>`;
    }).join('');

    _loading = false;
  };

  // ── Filter Helpers ────────────────────────────────────────
  window.onQRFilterChange = function() {
    clearTimeout(window._qrFilterTimer);
    window._qrFilterTimer = setTimeout(renderQRInventory, 180);
  };

  window.resetQRFilters = function() {
    const ids = ['filter-qr-search','filter-qr-batch','filter-qr-status','filter-qr-sm'];
    ids.forEach(id => {
      const el = getEl(id);
      if (!el) return;
      if (el.tagName === 'SELECT') el.value = 'all';
      else el.value = '';
    });
    renderQRInventory();
  };

  window.filterByBatch = function(batchId) {
    const el = getEl('filter-qr-batch');
    if (el) el.value = batchId;
    renderQRInventory();
  };

  // ── Selection Bar ─────────────────────────────────────────
  window.updateQRSelectionBar = function() {
    const checked = document.querySelectorAll('.qr-select-cb:checked');
    const bar     = getEl('gqr-selection-bar');
    const badge   = getEl('gqr-selection-count');
    if (bar)   bar.classList.toggle('active', checked.length > 0);
    if (badge) badge.textContent = checked.length;

    const masterCb = getEl('qr-select-all');
    const all       = document.querySelectorAll('.qr-select-cb:not([disabled])');
    if (masterCb && all.length) {
      masterCb.indeterminate = checked.length > 0 && checked.length < all.length;
      masterCb.checked = checked.length === all.length;
    }
  };

  window.toggleAllQRSelection = function(cb) {
    document.querySelectorAll('.qr-select-cb:not([disabled])').forEach(c => c.checked = cb.checked);
    updateQRSelectionBar();
  };

  window.clearQRSelection = function() {
    document.querySelectorAll('.qr-select-cb').forEach(c => c.checked = false);
    const masterCb = getEl('qr-select-all');
    if (masterCb) { masterCb.checked = false; masterCb.indeterminate = false; }
    updateQRSelectionBar();
  };

  // ── Generate Batch Modal ───────────────────────────────────
  window.openGenerateQRModal = function() {
    const qty = getEl('qr-generate-qty');
    if (qty) qty.value = 50;
    clearQRPresetActive();
    document.querySelectorAll('#gqr-preset-grid .gqr-preset-btn').forEach((btn, i) => {
      if (i === 1) btn.classList.add('active');
    });
    getEl('qr-generate-modal').classList.remove('hidden');
  };

  window.closeGenerateQRModal = function() {
    getEl('qr-generate-modal').classList.add('hidden');
  };

  window.setQRQty = function(qty, btnEl) {
    const input = getEl('qr-generate-qty');
    if (input) input.value = qty;
    clearQRPresetActive();
    if (btnEl) btnEl.classList.add('active');
  };

  window.clearQRPresetActive = function() {
    document.querySelectorAll('#gqr-preset-grid .gqr-preset-btn').forEach(b => b.classList.remove('active'));
  };

  window.generateQRBatch = async function() {
    const qty = parseInt(getEl('qr-generate-qty')?.value || 0, 10);
    if (isNaN(qty) || qty < 1 || qty > 1000) {
      return showToast('Enter a quantity between 1 and 1000', 'error');
    }

    const btn = getEl('gqr-btn-generate-modal');
    if (btn) { btn.textContent = '⏳ Generating…'; btn.disabled = true; }

    closeGenerateQRModal();
    showToast(`Generating ${qty} QR codes…`, 'info');

    const res = await NSStore.generateGuaranteeQRBatch(qty);

    if (btn) { btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg> Generate Batch`; btn.disabled = false; }

    if (res) {
      showToast(`✅ ${qty} codes generated in ${res.batchId}`, 'success');

      // Update batch filter with new batch
      const batchFilter = getEl('filter-qr-batch');
      if (batchFilter) {
        const exists = Array.from(batchFilter.options).some(o => o.value === res.batchId);
        if (!exists) {
          const opt = document.createElement('option');
          opt.value = res.batchId; opt.text = `📦 ${res.batchId}`;
          batchFilter.insertBefore(opt, batchFilter.options[1]);
        }
        batchFilter.value = res.batchId;
      }
      if (getEl('filter-qr-status')) getEl('filter-qr-status').value = 'all';

      await loadQRStats();
      renderQRInventory();
    } else {
      showToast('❌ Failed to generate batch — check console (F12)', 'error');
    }
  };

  // ── Assign Modal ──────────────────────────────────────────
  window.openAssignQRModal = async function() {
    const selected = document.querySelectorAll('.qr-select-cb:checked');
    if (!selected.length) {
      return showToast('Select at least one unassigned QR code first', 'error');
    }

    const cntEl = getEl('qr-assign-count');
    if (cntEl) cntEl.textContent = selected.length;

    await ensureSMs();

    // Reset preview
    const preview = getEl('qr-assign-sm-preview');
    if (preview) preview.style.display = 'none';

    // Attach SM preview listener
    const smSel = getEl('qr-assign-sm-select');
    if (smSel) {
      smSel.value = '';
      smSel.onchange = function() {
        const sm = _smMap[this.value];
        if (sm && preview) {
          preview.style.display = 'block';
          preview.innerHTML = `
            <div style="display:flex;align-items:center;gap:10px;">
              <div style="width:36px;height:36px;border-radius:50%;background:var(--grad-primary);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:0.9rem;">${sm.name[0]?.toUpperCase()}</div>
              <div>
                <div style="font-weight:700;color:var(--ink);">${sm.name}</div>
                <div style="font-size:0.75rem;color:var(--muted);font-family:monospace;">${sm.id} · 📞 ${sm.phone || '—'}</div>
              </div>
            </div>`;
        } else if (preview) {
          preview.style.display = 'none';
        }
      };
    }

    getEl('qr-assign-modal').classList.remove('hidden');
  };

  window.closeAssignQRModal = function() {
    getEl('qr-assign-modal').classList.add('hidden');
  };

  window.assignSelectedQRCodes = async function() {
    const smId = getEl('qr-assign-sm-select')?.value;
    if (!smId) return showToast('Please select a serviceman', 'error');

    const selected = Array.from(document.querySelectorAll('.qr-select-cb:checked')).map(cb => cb.value);
    if (!selected.length) return showToast('No QR codes selected', 'error');

    const btn = getEl('gqr-btn-assign-modal');
    if (btn) { btn.textContent = '⏳ Assigning…'; btn.disabled = true; }

    closeAssignQRModal();
    showToast(`Assigning ${selected.length} codes to ${_smMap[smId]?.name || smId}…`, 'info');

    const ok = await NSStore.assignGuaranteeQRToSM(selected, smId);

    if (btn) {
      btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg> Assign to Serviceman`;
      btn.disabled = false;
    }

    if (ok) {
      showToast(`✅ ${selected.length} code(s) assigned to ${_smMap[smId]?.name || smId}`, 'success');
      clearQRSelection();
      await loadQRStats();
      renderQRInventory();
    } else {
      showToast('❌ Failed to assign codes — check console', 'error');
    }
  };

  // ── Void QR Code ──────────────────────────────────────────
  window.voidQRCode = async function(id) {
    if (!confirm('Void this QR code? It cannot be used again.')) return;
    const ok = await NSStore.voidGuaranteeQRCode(id);
    if (ok) {
      showToast('QR code voided', 'success');
      await loadQRStats();
      renderQRInventory();
    } else {
      showToast('Failed to void QR code', 'error');
    }
  };

  // ── QR Code Preview Modal ─────────────────────────────────
  window.previewQRCode = function(codeValue) {
    // Build a small popup for QR visual
    const existing = getEl('gqr-preview-modal');
    if (existing) existing.remove();

    const scanUrl = `https://neon-serve.vercel.app/guarantee-scan.html?code=${encodeURIComponent(codeValue)}`;

    const backdrop = document.createElement('div');
    backdrop.id = 'gqr-preview-modal';
    backdrop.className = 'adm-modal-backdrop';
    backdrop.style.cssText = 'z-index:1100;';
    backdrop.innerHTML = `
      <div class="adm-modal" style="max-width:360px;border-radius:var(--r-xl);text-align:center;">
        <div class="adm-modal-header" style="justify-content:space-between;">
          <h3 class="adm-modal-title">🏷️ QR Code Preview</h3>
          <button class="adm-modal-close" onclick="document.getElementById('gqr-preview-modal').remove()">×</button>
        </div>
        <div class="adm-modal-body">
          <div style="background:#ffffff;border-radius:var(--r-lg);padding:20px;margin-bottom:16px;border:2px dashed rgba(255,107,53,0.3);">
            <div id="gqr-preview-canvas" style="width:160px;height:160px;margin:0 auto 12px;"></div>
            <div style="font-family:'Space Grotesk',monospace;font-weight:800;font-size:0.9rem;color:#C04416;letter-spacing:0.05em;">${codeValue}</div>
            <div style="font-size:0.75rem;color:#888;margin-top:4px;">NeonServe Service Guarantee</div>
          </div>
          <div style="display:flex;gap:8px;">
            <a href="${scanUrl}" target="_blank" class="gqr-btn-secondary" style="flex:1;text-decoration:none;justify-content:center;text-align:center;padding:8px 12px;border-radius:var(--r-md);">
              🔗 Open Link
            </a>
            <button class="gqr-btn-primary" onclick="copyToClipboard('${scanUrl}')" style="flex:1;justify-content:center;border-radius:var(--r-md);padding:8px 12px;">
              📋 Copy URL
            </button>
          </div>
        </div>
      </div>`;

    backdrop.addEventListener('click', e => { if (e.target === backdrop) backdrop.remove(); });
    document.body.appendChild(backdrop);

    // Generate QR inside the popup
    setTimeout(() => {
      const canvas = document.getElementById('gqr-preview-canvas');
      if (canvas && window.QRCode) {
        new QRCode(canvas, {
          text: scanUrl,
          width: 160, height: 160,
          colorDark: '#000000', colorLight: '#ffffff',
          correctLevel: QRCode.CorrectLevel.M
        });
      }
    }, 80);
  };

  // ── Print Batch ───────────────────────────────────────────
  window.printSelectedBatch = function() {
    const batchId = getEl('filter-qr-batch')?.value;
    if (!batchId || batchId === 'all') {
      return showToast('Select a specific batch in the filter first', 'error');
    }
    window.open('guarantee-print.html?batch=' + encodeURIComponent(batchId), '_blank');
  };

  // ── Hook into panel switching ──────────────────────────────
  const _prevSwitch = window.switchPanel;
  window.switchPanel = function(name) {
    if (_prevSwitch) _prevSwitch(name);
    if (name === 'guarantee-qr') {
      loadQRStats();
      renderQRInventory();
    }
  };

})();





/* ============================================================
   MARKETING INTELLIGENCE MODULE
   All reads go through /api/marketing-stats — no service key
   in browser, no direct Supabase marketing view queries.
   Additive only — does not modify any existing admin function.
   ============================================================ */

(function() {
  'use strict';

  // ── Module state ──────────────────────────────────────────
  let _mktData        = null;   // last API response
  let _mktPeriod      = '30d';  // selected period
  let _mktCampaignQ   = '';     // campaign search query
  let _mktCharts      = {};     // Chart.js instances keyed by canvas id
  let _mktLoading     = false;

  // ── Platform icon map ────────────────────────────────────
  const PLATFORM_ICONS = {
    Instagram: '📸', Facebook: '👤', YouTube: '▶️',
    Google: '🔍', X: '✖️', WhatsApp: '💬',
    Referral: '🔗', Direct: '🏠', Other: '📡',
  };

  // ── Helpers ───────────────────────────────────────────────
  function el(id)  { return document.getElementById(id); }
  function fmt(n)  { return (n == null || n === '') ? '—' : Number(n).toLocaleString('en-IN'); }
  function fmtPct(n) { return (n == null || n === '') ? '—' : Number(n).toFixed(2) + '%'; }
  function fmtRs(n)  { return (n == null || n === '') ? '—' : '₹' + Number(n).toLocaleString('en-IN', {minimumFractionDigits:2, maximumFractionDigits:2}); }
  // XSS protection — escape HTML entities in all free-text API/DB values
  function esc(s) {
    if (s == null || s === '') return '—';
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fmtDate(iso) {
    if (!iso) return '—';
    try { return new Date(iso).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' }); }
    catch { return iso.slice(0,10); }
  }

  function destroyChart(id) {
    if (_mktCharts[id]) { try { _mktCharts[id].destroy(); } catch(_){} _mktCharts[id] = null; }
  }

  function showError(msg) {
    const b = el('mkt-error-banner');
    if (!b) return;
    b.style.display = 'flex';
    b.innerHTML = '<svg viewBox="0 0 20 20" fill="currentColor" width="16" style="flex-shrink:0"><path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/></svg>' + msg;
  }

  function hideError() {
    const b = el('mkt-error-banner');
    if (b) { b.style.display = 'none'; b.innerHTML = ''; }
  }

  // ── Period tabs setup ─────────────────────────────────────
  function setupPeriodTabs() {
    const container = el('mkt-period-tabs');
    if (!container) return;
    container.addEventListener('click', function(e) {
      const btn = e.target.closest('.mkt-ptab');
      if (!btn) return;
      const period = btn.dataset.period;
      if (period === _mktPeriod) return;
      _mktPeriod = period;
      container.querySelectorAll('.mkt-ptab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      loadMarketingStats();
    });
  }

  // ── Show skeletons ────────────────────────────────────────
  function showSkeletons() {
    const grid = el('mkt-kpi-grid');
    if (grid) {
      grid.innerHTML = '';
      for (let i = 0; i < 6; i++) {
        const d = document.createElement('div');
        d.className = 'mkt-kpi-card mkt-skeleton';
        grid.appendChild(d);
      }
    }
    ['mkt-platform-tbody','mkt-campaign-tbody','mkt-leads-tbody'].forEach(id => {
      const t = el(id);
      if (t) t.innerHTML = '<tr><td colspan="9" class="mkt-loading-cell">Loading...</td></tr>';
    });
    ['mkt-service-list','mkt-active-campaigns'].forEach(id => {
      const d = el(id);
      if (d) d.innerHTML = '<div class="mkt-loading-cell">Loading...</div>';
    });
  }

  // ── Main load function (exposed globally) ─────────────────
  window.loadMarketingStats = async function() {
    if (_mktLoading) return;
    _mktLoading = true;
    hideError();
    showSkeletons();

    try {
      const url = '/api/marketing-stats?period=' + encodeURIComponent(_mktPeriod);
      const res = await fetch(url);
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || 'API error ' + res.status);
      }
      _mktData = await res.json();
      renderAll(_mktData);
    } catch (e) {
      showError('Failed to load marketing data: ' + e.message + ' — check that /api/marketing-stats is deployed and SUPABASE_SERVICE_KEY is set in Vercel.');
      showEmptyAll();
    } finally {
      _mktLoading = false;
    }
  };

  // ── Render all sections ───────────────────────────────────
  function renderAll(data) {
    renderKPIs(data.kpis);
    renderPlatformTable(data.platform_summary);
    renderPlatformChart(data.platform_summary);
    renderTrends(data.daily_trends, data.period);
    renderCampaigns(data.campaign_perf);
    renderServicePerf(data.service_perf, data.period);
    renderFunnelChart(data.platform_summary);
    renderActiveCampaigns(data.active_campaigns);
    renderRecentLeads(data.recent_leads);
  }

  function showEmptyAll() {
    renderKPIs(null);
    ['mkt-platform-tbody'].forEach(id => { const t = el(id); if (t) t.innerHTML = '<tr><td colspan="6" class="mkt-loading-cell">No data available.</td></tr>'; });
    ['mkt-campaign-tbody'].forEach(id => { const t = el(id); if (t) t.innerHTML = '<tr><td colspan="9" class="mkt-loading-cell">No data available.</td></tr>'; });
    ['mkt-leads-tbody'].forEach(id => { const t = el(id); if (t) t.innerHTML = '<tr><td colspan="6" class="mkt-loading-cell">No data available.</td></tr>'; });
    ['mkt-service-list','mkt-active-campaigns'].forEach(id => { const d = el(id); if (d) d.innerHTML = '<div class="mkt-loading-cell">No data available.</div>'; });
    ['mkt-platform-chart','mkt-trends-chart','mkt-funnel-chart'].forEach(id => { destroyChart(id); const c = el(id); if (c) c.style.display = 'none'; const e2 = el(id.replace('-chart','-empty')); if (e2) e2.style.display = 'block'; });
  }

  // ── KPI Cards ─────────────────────────────────────────────
  function renderKPIs(kpis) {
    const grid = el('mkt-kpi-grid');
    if (!grid) return;
    const defs = [
      { key:'total_leads',        label:'Total Leads',           fmt: fmt,   accent: false },
      { key:'total_conversions',  label:'Total Conversions',     fmt: fmt,   accent: false },
      { key:'conversion_rate',    label:'Conversion Rate',       fmt: v => v != null ? Number(v).toFixed(2)+'%' : '—', accent: true },
      { key:'total_spend',        label:'Total Spend',           fmt: fmtRs, accent: false },
      { key:'cpl',                label:'Cost per Lead',         fmt: fmtRs, accent: false },
      { key:'cost_per_conversion',label:'Cost per Conversion',   fmt: fmtRs, accent: false },
    ];
    grid.innerHTML = defs.map(d => {
      const raw = kpis ? kpis[d.key] : null;
      const hasData = kpis != null && raw != null;
      const display = hasData ? d.fmt(raw) : null;
      return `<div class="mkt-kpi-card">
        <div class="mkt-kpi-label">${d.label}</div>
        ${hasData
          ? `<div class="mkt-kpi-value${d.accent ? ' mkt-accent' : ''}">${display}</div>`
          : `<div class="mkt-kpi-value mkt-kpi-empty">—</div><div style="font-size:0.72rem;color:var(--text-m);margin-top:4px">No data yet</div>`
        }
      </div>`;
    }).join('');
  }

  // ── Platform Table ────────────────────────────────────────
  function renderPlatformTable(rows) {
    const tbody = el('mkt-platform-tbody');
    if (!tbody) return;
    if (!rows || !rows.length) {
      tbody.innerHTML = '<tr><td colspan="6" class="mkt-loading-cell">No platform data yet</td></tr>';
      return;
    }
    tbody.innerHTML = rows.map(r => `<tr>
      <td><span class="mkt-platform-badge">${PLATFORM_ICONS[r.platform] || '📡'} ${esc(r.platform)}</span></td>
      <td>${fmt(r.total_leads)}</td>
      <td>${fmt(r.conversions)}</td>
      <td>${fmtPct(r.conversion_rate_pct)}</td>
      <td>${r.total_spend > 0 ? fmtRs(r.total_spend) : '—'}</td>
      <td>${r.cost_per_lead > 0 ? fmtRs(r.cost_per_lead) : '—'}</td>
    </tr>`).join('');
  }

  // ── Platform Chart ────────────────────────────────────────
  function renderPlatformChart(rows) {
    destroyChart('mkt-platform-chart');
    const canvas = el('mkt-platform-chart');
    const empty  = el('mkt-platform-empty');
    if (!canvas) return;
    if (!rows || !rows.length) {
      canvas.style.display = 'none';
      if (empty) empty.style.display = 'block';
      return;
    }
    canvas.style.display = '';
    if (empty) empty.style.display = 'none';
    const labels = rows.map(r => r.platform);
    const leads  = rows.map(r => Number(r.total_leads) || 0);
    const convs  = rows.map(r => Number(r.conversions) || 0);
    const isDark = document.documentElement.dataset.theme !== 'light';
    const textColor = isDark ? '#8b97a9' : '#6B6B6B';
    const gridColor = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)';
    _mktCharts['mkt-platform-chart'] = new Chart(canvas, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          { label:'Leads', data:leads, backgroundColor:'rgba(255,107,53,0.7)', borderRadius:4 },
          { label:'Conversions', data:convs, backgroundColor:'rgba(34,197,94,0.6)', borderRadius:4 },
        ],
      },
      options: {
        responsive: true, maintainAspectRatio: true,
        plugins: { legend:{ labels:{ color:textColor, font:{size:11} } }, tooltip:{ mode:'index', intersect:false } },
        scales: {
          x: { ticks:{ color:textColor }, grid:{ color:gridColor } },
          y: { ticks:{ color:textColor }, grid:{ color:gridColor }, beginAtZero:true },
        },
      },
    });
  }

  // ── Daily Trends Chart ────────────────────────────────────
  function renderTrends(rows, period) {
    destroyChart('mkt-trends-chart');
    const canvas = el('mkt-trends-chart');
    const empty  = el('mkt-trends-empty');
    const lbl    = el('mkt-trends-period-label');
    if (lbl && period) lbl.textContent = period.from + ' → ' + period.to;
    if (!canvas) return;
    if (!rows || !rows.length) {
      canvas.style.display = 'none';
      if (empty) empty.style.display = 'block';
      return;
    }
    canvas.style.display = '';
    if (empty) empty.style.display = 'none';
    // Aggregate by date across platforms
    const dateMap = {};
    rows.forEach(r => {
      const d = r.date;
      if (!dateMap[d]) dateMap[d] = { leads:0, conversions:0, spend:0 };
      dateMap[d].leads       += Number(r.leads)       || 0;
      dateMap[d].conversions += Number(r.conversions) || 0;
      dateMap[d].spend       += Number(r.spend)       || 0;
    });
    const dates  = Object.keys(dateMap).sort();
    const leads  = dates.map(d => dateMap[d].leads);
    const convs  = dates.map(d => dateMap[d].conversions);
    const isDark = document.documentElement.dataset.theme !== 'light';
    const textColor = isDark ? '#8b97a9' : '#6B6B6B';
    const gridColor = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)';
    _mktCharts['mkt-trends-chart'] = new Chart(canvas, {
      type: 'line',
      data: {
        labels: dates.map(d => { try { return new Date(d).toLocaleDateString('en-IN',{day:'numeric',month:'short'}); } catch { return d; } }),
        datasets: [
          { label:'Leads', data:leads, borderColor:'rgba(255,107,53,0.9)', backgroundColor:'rgba(255,107,53,0.08)', tension:0.3, fill:true, pointRadius:3 },
          { label:'Conversions', data:convs, borderColor:'rgba(34,197,94,0.9)', backgroundColor:'rgba(34,197,94,0.06)', tension:0.3, fill:true, pointRadius:3 },
        ],
      },
      options: {
        responsive:true, maintainAspectRatio:true,
        plugins:{ legend:{ labels:{ color:textColor, font:{size:11} } }, tooltip:{ mode:'index', intersect:false } },
        scales:{
          x:{ ticks:{ color:textColor, maxRotation:45, maxTicksLimit:14 }, grid:{ color:gridColor } },
          y:{ ticks:{ color:textColor }, grid:{ color:gridColor }, beginAtZero:true },
        },
      },
    });
  }

  // ── Campaign Table ────────────────────────────────────────
  let _allCampaignRows = [];
  function renderCampaigns(rows) {
    _allCampaignRows = rows || [];
    filterMarketingCampaigns();
  }

  window.filterMarketingCampaigns = function() {
    const q     = (el('mkt-campaign-search')?.value || '').toLowerCase().trim();
    _mktCampaignQ = q;
    const tbody = el('mkt-campaign-tbody');
    if (!tbody) return;
    const filtered = q
      ? _allCampaignRows.filter(r => (r.campaign_name||'').toLowerCase().includes(q) || (r.platform||'').toLowerCase().includes(q) || (r.service||'').toLowerCase().includes(q))
      : _allCampaignRows;
    if (!filtered.length) {
      tbody.innerHTML = '<tr><td colspan="9" class="mkt-loading-cell">' + (q ? 'No campaigns match your search.' : 'No campaign data yet.') + '</td></tr>';
      return;
    }
    tbody.innerHTML = filtered.map(r => `<tr>
      <td style="font-weight:600;color:var(--text-p)">${esc(r.campaign_name) || '—'}</td>
      <td><span class="mkt-platform-badge">${PLATFORM_ICONS[r.platform]||'📡'} ${esc(r.platform)||'—'}</span></td>
      <td>${esc(r.service) || '—'}</td>
      <td><span class="mkt-camp-status mkt-camp-status-${r.status||'active'}">${r.status||'active'}</span></td>
      <td>${fmt(r.total_leads)}</td>
      <td>${fmt(r.conversions)}</td>
      <td>${fmtPct(r.conversion_rate_pct)}</td>
      <td>${r.total_spend > 0 ? fmtRs(r.total_spend) : '—'}</td>
      <td>${r.cost_per_lead > 0 ? fmtRs(r.cost_per_lead) : '—'}</td>
    </tr>`).join('');
  };

  // ── Service Performance ───────────────────────────────────
  function renderServicePerf(rows, period) {
    const container = el('mkt-service-list');
    const lbl = el('mkt-service-period-label');
    if (lbl && period) lbl.textContent = period.from + ' → ' + period.to;
    if (!container) return;
    if (!rows || !rows.length) {
      container.innerHTML = '<div class="mkt-loading-cell">No service data for this period.</div>';
      return;
    }
    const max = Math.max(...rows.map(r => r.leads)) || 1;
    container.innerHTML = rows.map(r => `
      <div class="mkt-service-row">
        <div class="mkt-service-name" title="${esc(r.service)}">${esc(r.service)}</div>
        <div class="mkt-service-bar-wrap">
          <div class="mkt-service-bar" style="width:${Math.round((r.leads/max)*100)}%"></div>
        </div>
        <div class="mkt-service-meta">${fmt(r.leads)} leads · ${fmtPct(r.conversion_rate_pct)} conv</div>
      </div>`).join('');
  }

  // ── Funnel Chart ──────────────────────────────────────────
  function renderFunnelChart(platformRows) {
    destroyChart('mkt-funnel-chart');
    const canvas = el('mkt-funnel-chart');
    const empty  = el('mkt-funnel-empty');
    if (!canvas) return;
    const totalLeads = platformRows ? platformRows.reduce((s,r) => s + (Number(r.total_leads)||0), 0) : 0;
    const totalConvs = platformRows ? platformRows.reduce((s,r) => s + (Number(r.conversions)||0), 0) : 0;
    if (!totalLeads) {
      canvas.style.display = 'none';
      if (empty) empty.style.display = 'block';
      return;
    }
    canvas.style.display = '';
    if (empty) empty.style.display = 'none';
    const isDark = document.documentElement.dataset.theme !== 'light';
    const textColor = isDark ? '#8b97a9' : '#6B6B6B';
    _mktCharts['mkt-funnel-chart'] = new Chart(canvas, {
      type: 'doughnut',
      data: {
        labels: ['Converted', 'Not Converted'],
        datasets:[{ data:[totalConvs, totalLeads - totalConvs], backgroundColor:['rgba(34,197,94,0.75)','rgba(255,107,53,0.35)'], borderWidth:0 }],
      },
      options:{
        responsive:true, maintainAspectRatio:true, cutout:'65%',
        plugins:{
          legend:{ position:'bottom', labels:{ color:textColor, font:{size:11}, padding:16 } },
          tooltip:{ callbacks:{ label: ctx => ` ${ctx.label}: ${ctx.parsed} leads` } },
        },
      },
    });
  }

  // ── Active Campaigns list ─────────────────────────────────
  function renderActiveCampaigns(rows) {
    const container = el('mkt-active-campaigns');
    if (!container) return;
    if (!rows || !rows.length) {
      container.innerHTML = '<div class="mkt-loading-cell">No active campaigns.</div>';
      return;
    }
    container.innerHTML = rows.map(r => `
      <div class="mkt-campaign-card">
        <div class="mkt-campaign-dot"></div>
        <div class="mkt-campaign-info">
          <div class="mkt-campaign-name">${esc(r.campaign_name)}</div>
          <div class="mkt-campaign-meta">${PLATFORM_ICONS[r.platform]||'📡'} ${esc(r.platform)}${r.service ? ' · ' + esc(r.service) : ''}${r.start_date ? ' · From ' + esc(r.start_date) : ''}</div>
        </div>
      </div>`).join('');
  }

  // ── Recent Leads Table ────────────────────────────────────
  function renderRecentLeads(rows) {
    const tbody = el('mkt-leads-tbody');
    if (!tbody) return;
    if (!rows || !rows.length) {
      tbody.innerHTML = '<tr><td colspan="6" class="mkt-loading-cell">No recent leads.</td></tr>';
      return;
    }
    tbody.innerHTML = rows.map(r => `<tr>
      <td style="font-size:0.78rem;color:var(--text-s)">${fmtDate(r.created_at)}</td>
      <td><span class="mkt-platform-badge">${PLATFORM_ICONS[r.platform]||'📡'} ${esc(r.platform)||'—'}</span></td>
      <td>${esc(r.service) || '—'}</td>
      <td><span class="mkt-status mkt-status-${r.lead_status||'new'}">${r.lead_status||'new'}</span></td>
      <td style="font-size:0.78rem">${esc(r.utm_source)||'—'} / ${esc(r.utm_medium)||'—'}</td>
      <td style="font-size:0.78rem;color:var(--text-s)">${esc(r.utm_campaign)||'—'}</td>
    </tr>`).join('');
  }

  // ── Init: attach period tabs when DOM is ready ────────────
  // Called after the panel first becomes visible
  const _origSwitchPanel = window.switchPanel;
  let _mktTabsSetup = false;
  window.switchPanel = function(name) {
    _origSwitchPanel(name);
    if (name === 'marketing' && !_mktTabsSetup) {
      setupPeriodTabs();
      _mktTabsSetup = true;
    }
  };

})();
