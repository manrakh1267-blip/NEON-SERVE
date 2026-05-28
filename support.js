
function supportIconHTML(s, size) {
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

let currentEmployee = null;
let allOrders = [];
let allViolations = [];
let allServicemen = [];
let allCustomers = [];
let allCustomerReviews = [];
let ordersChannel = null;
let violationsChannel = null;
let messagesChannel = null;
let internalChannel = null;
let recentlyUpdatedIds = new Set();

window.onload = initSupport;

function initSupport() {
  const empStr = localStorage.getItem('neon_employee');
  if (empStr) {
    try {
      currentEmployee = JSON.parse(empStr);
      document.getElementById('login-view').style.display = 'none';
      document.getElementById('dashboard-view').style.display = 'flex';
      setupDashboard();
    } catch (e) {
      localStorage.removeItem('neon_employee');
      showLogin();
    }
  } else {
    showLogin();
  }
}

function showLogin() {
  document.getElementById('login-view').style.display = 'flex';
  document.getElementById('dashboard-view').style.display = 'none';
}

function showToast(message, type = 'info') {
  let toastEl = document.getElementById('support-toast');
  if (!toastEl) {
    toastEl = document.createElement('div');
    toastEl.id = 'support-toast';
    toastEl.className = 'adm-toast';
    document.body.appendChild(toastEl);
  }
  toastEl.textContent = message;
  toastEl.className = `adm-toast show ${type}`;
  setTimeout(() => {
    toastEl.classList.remove('show');
  }, 3000);
}

async function loginEmployee() {
  const usr = document.getElementById('login-username').value.trim();
  const pwd = document.getElementById('login-password').value.trim();
  
  if (!usr || !pwd) {
    showToast('Please enter username and password', 'error');
    return;
  }
  
  const emp = await NSStore.authenticateEmployee(usr, pwd);
  if (emp) {
    localStorage.setItem('neon_employee', JSON.stringify(emp));
    showToast('Logged in successfully!', 'success');
    initSupport();
  } else {
    showToast('Invalid credentials. Please try again.', 'error');
  }
}

function logoutEmployee() {
  cleanupRealtimeListeners();
  if (window.csEscalationInterval) {
    clearInterval(window.csEscalationInterval);
    window.csEscalationInterval = null;
  }
  localStorage.removeItem('neon_employee');
  currentEmployee = null;
  showToast('Logged out successfully', 'info');
  initSupport();
}

function setupDashboard() {
  const isCS = currentEmployee.role === 'customer_support';
  const isSS = currentEmployee.role === 'serviceman_support';
  
  document.getElementById('emp-info').textContent = currentEmployee.username + ' (ID: ' + (currentEmployee.employee_code || '—') + ') • ' + (isCS ? 'Customer Support' : 'Serviceman Support');
  
  document.getElementById('nav-cs').style.display = isCS ? 'block' : 'none';
  document.getElementById('nav-ss').style.display = isSS ? 'block' : 'none';
  
  // Default tab
  if (isCS) {
    switchSupportTab('cs-feedback', document.querySelector('[data-tab="cs-feedback"]'));
    if (window.csEscalationInterval) clearInterval(window.csEscalationInterval);
    window.csEscalationInterval = setInterval(() => {
      if (currentEmployee && currentEmployee.role === 'customer_support') {
        renderCSEscalations();
      }
    }, 30000);
  } else {
    switchSupportTab('ss-offdeal', document.querySelector('[data-tab="ss-offdeal"]'));
  }
  
  // Set up Supabase Realtime WebSockets
  setupRealtimeListeners();
  
  loadDashboardData(true);
}

function switchSupportTab(tabId, el) {
  document.querySelectorAll('.support-tab').forEach(t => t.style.display = 'none');
  document.getElementById(tabId).style.display = 'block';
  
  document.querySelectorAll('.adm-nav-item').forEach(li => li.classList.remove('active'));
  if (el) el.classList.add('active');
  
  document.getElementById('page-title').textContent = el ? el.textContent.replace(/[^\x00-\x7F]/g, '').trim() : 'Dashboard';
}

async function loadDashboardData(silent = false) {
  // Fetch required data from Supabase
  allOrders = await NSStore.getOrders() || [];
  allServicemen = await NSStore.getServicemen() || [];
  allCustomers = await NSStore.getCustomers() || [];
  allCustomerReviews = (typeof NSStore.getCustomerReviews === 'function')
    ? (await NSStore.getCustomerReviews() || [])
    : [];
  
  // Fetch chat violations for safety panel
  try {
    if (typeof NSStore !== 'undefined' && NSStore.supabase) {
      const { data, error } = await NSStore.supabase
        .from('chat_violations')
        .select('*')
        .order('violated_at', { ascending: false })
        .limit(200);
      if (error) {
        console.error('chat_violations fetch error:', error);
        allViolations = [];
      } else {
        allViolations = data || [];
      }
    }
  } catch (e) {
    console.error('Failed to fetch chat violations', e);
    allViolations = [];
  }

  if (currentEmployee.role === 'customer_support') {
    renderCSFeedback();
    renderCSCustomerReviews();
    renderCSCancellations();
    renderCSViolations();
    renderCSEscalations();
    renderCSSupportRequests();
  } else {
    renderCSCustomerReviews();
    renderSSOffdeal();
    renderSSRejections();
    renderSSIssues();
  }
  
  renderMyCases();

  populateLookupDropdown();

  if (!silent) {
    showToast('Data refreshed successfully', 'success');
  }
}

function renderCSCustomerReviews() {
  const tbodies = [
    document.getElementById('tbody-cs-customer-reviews'),
    document.getElementById('tbody-cs-customer-reviews-tab'),
    document.getElementById('tbody-ss-customer-reviews')
  ].filter(Boolean);
  if (!tbodies.length) return;

  let rows = allCustomerReviews || [];

  // Fallback: legacy feedback stored only on orders table
  if (!rows.length) {
    rows = (allOrders || [])
      .filter(o => o.feedback && (o.feedback.safetyScore !== undefined || (o.feedback.q1 && o.feedback.q2 && o.feedback.q3 && o.feedback.q4)))
      .map(o => {
        const fb = o.feedback || {};
        const score = fb.safetyScore !== undefined ? Number(fb.safetyScore) : 0;
        return {
          order_id: o.id,
          sm_name: o.smName || o.sm || '—',
          customer_name: o.customerName || '—',
          safety_score: score,
          submitted_at: fb.submittedAt || null
        };
      });
  }

  if (!rows.length) {
    const empty = '<tr><td colspan="6" style="text-align:center; padding: 24px; color: var(--text-s);">No booking feedback scores found</td></tr>';
    tbodies.forEach(tbody => { tbody.innerHTML = empty; });
    return;
  }

  const html = rows.slice(0, 200).map(r => {
    const score = Number(r.safety_score || 0);
    const low = score < 5;
    const statusChip = low
      ? '<span class="adm-badge" style="background:rgba(255,77,77,0.18);color:#ff6b6b;border:1px solid rgba(255,77,77,0.35);">Below Safe</span>'
      : '<span class="adm-badge adm-badge-green">Safe</span>';
    const submitted = r.submitted_at ? new Date(r.submitted_at).toLocaleString() : '—';
    return `<tr style="${low ? 'background:rgba(255,77,77,0.06);' : ''}">
      <td style="color:var(--cyan);font-family:monospace;font-weight:600;">${r.order_id || '—'}</td>
      <td>${r.sm_name || r.sm_id || '—'}</td>
      <td>${r.customer_name || r.customer_id || '—'}</td>
      <td style="${low ? 'color:#ff6b6b' : 'color:var(--green)'};font-weight:800;">${score.toFixed(2)}</td>
      <td>${statusChip}</td>
      <td style="font-size:.8rem;color:var(--text-s);">${submitted}</td>
    </tr>`;
  }).join('');
  tbodies.forEach(tbody => { tbody.innerHTML = html; });
}

// -----------------------------------------
// CUSTOMER SUPPORT RENDERING
// -----------------------------------------
function renderCSFeedback() {
  const tbody = document.getElementById('tbody-cs-feedback');
  const tbodyAwaiting = document.getElementById('tbody-cs-awaiting');
  
  // Pending: Completed orders that have no support feedback status at all
  const pending = allOrders.filter(o => o.status === 'completed' && (!o.feedback || !o.feedback.support_feedback_status));
  
  // Awaiting: Completed orders that are marked 'pending_approval'
  const awaiting = allOrders.filter(o => o.status === 'completed' && o.feedback && o.feedback.support_feedback_status === 'pending_approval');
  
  // Render Pending calls
  if (pending.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding: 24px; color: var(--text-s);">No pending feedback calls</td></tr>';
  } else {
    tbody.innerHTML = pending.map(o => `<tr style="cursor:pointer;" onclick="openOrderModal('${o.id}')">
      <td style="color:var(--cyan);font-family:monospace;font-weight:600;">${o.id}</td>
      <td style="font-weight:600;color:#fff;">${o.customerName || 'Unknown'}</td>
      <td>${o.service || '—'}</td>
      <td style="font-size:0.8rem;color:var(--text-s);">${o.date || '—'}</td>
      <td><button class="adm-btn adm-btn-primary" style="padding:6px 12px;font-size:0.75rem;" onclick="event.stopPropagation(); markFeedbackDone('${o.id}')">✓ Mark Done</button></td>
    </tr>`).join('');
  }

  // Render Awaiting approvals
  if (awaiting.length === 0) {
    tbodyAwaiting.innerHTML = '<tr><td colspan="5" style="text-align:center; padding: 24px; color: var(--text-s);">No feedback calls awaiting approval</td></tr>';
  } else {
    tbodyAwaiting.innerHTML = awaiting.map(o => `<tr style="cursor:pointer;" onclick="openOrderModal('${o.id}')">
      <td style="color:var(--cyan);font-family:monospace;font-weight:600;">${o.id}</td>
      <td style="font-weight:600;color:#fff;">${o.customerName || 'Unknown'}</td>
      <td>${o.service || '—'}</td>
      <td style="font-size:0.8rem;color:var(--text-s);">${o.date || '—'}</td>
      <td><span class="adm-badge adm-badge-amber" style="padding:4px 10px; border-radius:99px; font-size:0.72rem; font-weight:600;">⏳ Pending Approval</span></td>
    </tr>`).join('');
  }
}

async function markFeedbackDone(orderId) {
  const success = await NSStore.markOrderFeedbackDone(orderId, currentEmployee.username);
  if (success) {
    showToast('Feedback call marked as complete. Awaiting admin approval.', 'success');
  } else {
    showToast('Failed to update feedback status', 'error');
  }
  loadDashboardData(true); // refresh UI silently
}

async function renderCSSupportRequests() {
  const tbody = document.getElementById('tbody-cs-support-requests');
  const badge = document.getElementById('badge-cs-support-requests');
  if (!tbody) return;

  try {
    if (!NSStore.supabase) {
      tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding: 24px; color: var(--text-s);">Supabase not initialized</td></tr>';
      return;
    }

    // Fetch messages containing "@support"
    const { data: msgs, error } = await NSStore.supabase
      .from('messages')
      .select('*')
      .ilike('text', '%@support%')
      .order('createdat', { ascending: false });

    if (error) throw error;

    // Filter to active bookings only (status is not completed and not cancelled)
    const activeOrdersMap = new Map();
    allOrders.forEach(o => {
      if (o.status !== 'completed' && o.status !== 'cancelled') {
        activeOrdersMap.set(o.id, o);
      }
    });

    // Group / de-duplicate by orderId to show the latest summon for each active order
    const activeRequests = [];
    const seenOrders = new Set();

    (msgs || []).forEach(m => {
      if (activeOrdersMap.has(m.orderid) && !seenOrders.has(m.orderid)) {
        seenOrders.add(m.orderid);
        const order = activeOrdersMap.get(m.orderid);
        activeRequests.push({
          msg: m,
          order: order
        });
      }
    });

    // Update the sidebar badge count
    if (badge) {
      if (activeRequests.length > 0) {
        badge.textContent = activeRequests.length;
        badge.style.display = 'inline-block';
      } else {
        badge.style.display = 'none';
      }
    }

    if (activeRequests.length === 0) {
      tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding: 24px; color: var(--text-s);">No active support requests</td></tr>';
      return;
    }

    tbody.innerHTML = activeRequests.map(req => {
      const o = req.order;
      const m = req.msg;
      const time = m.createdat ? new Date(m.createdat).toLocaleString('en-IN') : '—';
      const orderStatus = o.status || 'Active';
      const custName = o.customerName || 'Unknown Customer';
      const smName = o.smName || 'Not Assigned';
      const msgText = m.text || '';

      return `<tr>
        <td style="font-size:0.8rem;color:var(--text-s);">${time}</td>
        <td style="color:var(--cyan);font-family:monospace;font-weight:600;">${o.id}</td>
        <td style="font-weight:600;color:#fff;">${custName}</td>
        <td style="color:var(--cyan);">${smName}</td>
        <td style="font-family:monospace;max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${msgText.replace(/"/g, '&quot;')}">${msgText}</td>
        <td><span class="adm-badge adm-badge-cyan" style="padding:4px 10px; border-radius:99px; font-size:0.72rem; font-weight:600; text-transform:uppercase;">${orderStatus}</span></td>
        <td>
          <button class="adm-btn adm-btn-primary" style="padding:6px 12px;font-size:0.75rem;background:linear-gradient(135deg,#ff3366,#ff0055) !important;box-shadow: 0 2px 12px rgba(255, 51, 102, 0.25) !important;" onclick="supportViewViolationChat('${o.id}')">🛡️ Enter Chat</button>
        </td>
      </tr>`;
    }).join('');

  } catch(e) {
    console.error('Failed to render support requests:', e);
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding: 24px; color: var(--red);">Error: ${e.message}</td></tr>`;
  }
}

function renderCSCancellations() {
  const tbody = document.getElementById('tbody-cs-cancellations');
  const cancelled = allOrders.filter(o => o.status === 'cancelled');
  
  if (cancelled.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; padding: 24px; color: var(--text-s);">No cancellations</td></tr>';
    return;
  }
  
  tbody.innerHTML = cancelled.map(o => {
    let reason = 'User cancelled';
    if (o.rejectionLog && o.rejectionLog.length > 0) reason = 'Servicemen rejected';
    return `<tr style="cursor:pointer;" onclick="openOrderModal('${o.id}')">
      <td style="color:var(--cyan);font-family:monospace;font-weight:600;">${o.id}</td>
      <td style="font-weight:600;color:#fff;">${o.customerName || 'Unknown'}</td>
      <td style="color:var(--red);">${reason}</td>
      <td style="font-size:0.8rem;color:var(--text-s);">${o.date || '—'}</td>
    </tr>`;
  }).join('');
}

function renderCSViolations() {
  const tbody = document.getElementById('tbody-cs-violations');
  
  const violations = allViolations.filter(v => v.sender_role === 'customer');
  
  if (violations.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center; padding: 32px; color: var(--text-s);">✅ No chat violations detected</td></tr>';
    return;
  }
  
  const roleLabel = { serviceman: '👷 Serviceman', customer: '👤 Customer' };
  
  tbody.innerHTML = violations.map(v => {
    const sender = `<strong style="color:var(--amber)">${v.customer_name || '—'}</strong><br><span style="font-size:.68rem;color:var(--text-s);font-family:monospace">${v.customer_id || ''}</span>`;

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
        <div style="font-size:.77rem;color:var(--text-s);background:rgba(255,255,255,.03);border-radius:6px;padding:4px 8px;border:1px solid rgba(255,255,255,.06);font-family:monospace;word-break:break-all;" title="${(v.message_text||'').replace(/"/g,"'")}">${msgSnippet}</div>
      </td>
      <td style="font-family:monospace;font-size:.8rem;color:var(--cyan);">${v.order_id || '—'}</td>
      <td>${reviewedTag}</td>
      <td style="white-space:nowrap;" onclick="event.stopPropagation()">
        <button onclick="supportViewViolationChat('${v.order_id}','${v.id}')" style="padding:4px 10px;border-radius:6px;border:1px solid rgba(0,245,255,.25);background:rgba(0,245,255,.07);color:var(--cyan);cursor:pointer;font-size:.72rem;font-weight:600;margin-right:4px;">💬 View Chat</button>
        ${!v.reviewed ? `<button onclick="supportMarkViolationReviewed('${v.id}')" style="padding:4px 10px;border-radius:6px;border:1px solid rgba(0,255,136,.25);background:rgba(0,255,136,.07);color:var(--green);cursor:pointer;font-size:.72rem;font-weight:600;">✅ Mark Done</button>` : ''}
      </td>
    </tr>`;
  }).join('');
}

// -----------------------------------------
// ABANDONED BOOKING ESCALATION (SLA)
// -----------------------------------------
function renderCSEscalations() {
  const tbody = document.getElementById('tbody-cs-escalations');
  const badge = document.getElementById('badge-cs-escalations');
  if (!tbody) return;

  const now = Date.now();
  const fifteenMins = 15 * 60 * 1000;
  
  // Filter orders stuck in pending for more than 15 minutes
  const escalated = allOrders.filter(o => {
    if (o.status !== 'pending') return false;
    const rawCreated = o.createdAt || o.created_at;
    if (!rawCreated) return false;
    const elapsed = now - new Date(rawCreated).getTime();
    return elapsed > fifteenMins;
  });

  // Update Badge
  if (badge) {
    if (escalated.length > 0) {
      badge.textContent = escalated.length;
      badge.style.display = 'inline-block';
    } else {
      badge.style.display = 'none';
    }
  }

  if (escalated.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center; padding: 32px; color: var(--text-s);">✅ No bookings breaching 15-minute SLA</td></tr>';
    return;
  }

  // Active servicemen for the dropdown
  const activeSMs = allServicemen.filter(s => s.status === 'active');
  // Sort alphabetically by name
  activeSMs.sort((a, b) => (a.name || '').localeCompare(b.name || ''));

  tbody.innerHTML = escalated.map(o => {
    const rawCreated = o.createdAt || o.created_at;
    const elapsedMs = now - new Date(rawCreated).getTime();
    const elapsedMins = Math.floor(elapsedMs / 60000);
    const createdTimeStr = new Date(rawCreated).toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });

    // Generate dropdown options
    const optionsHtml = activeSMs.map(sm => {
      const coversPincode = sm.pincs && sm.pincs.includes(o.pincode);
      const coverageLabel = coversPincode ? '✓ Covers pincode' : '❌ Out of pincode';
      return `<option value="${sm.id}">${sm.name} (${sm.id}) — ${coverageLabel}</option>`;
    }).join('');

    const dropdown = `
      <div style="display:flex; align-items:center; gap:6px;">
        <select id="override-sm-${o.id}" style="padding: 6px 10px; background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.15); color: #fff; border-radius: 6px; font-family: inherit; font-size: 0.8rem; outline: none; max-width: 180px;">
          <option value="">-- Select Serviceman --</option>
          ${optionsHtml}
        </select>
        <button class="adm-btn adm-btn-primary" style="padding:6px 12px; font-size:0.75rem; margin-top:0;" onclick="overrideAssignment('${o.id}')">Assign</button>
      </div>
    `;

    const isRecent = recentlyUpdatedIds.has(o.id);
    const animClass = isRecent ? 'class="animate-row"' : '';

    return `
      <tr ${animClass} style="border-bottom:1px solid rgba(255,255,255,.04);">
        <td style="color:var(--cyan);font-family:monospace;font-weight:600; cursor:pointer;" onclick="openOrderModal('${o.id}')">${o.id}</td>
        <td style="font-weight:600;color:#fff;">${o.customerName || 'Unknown'}</td>
        <td>${o.service || '—'}</td>
        <td><span style="font-family:monospace;color:var(--text-m);">${o.pincode || '—'}</span></td>
        <td style="font-size:0.8rem;color:var(--text-s);">${createdTimeStr}</td>
        <td style="color:var(--red); font-weight:700;" class="sla-pulse-text">${elapsedMins} mins ago</td>
        <td>${dropdown}</td>
        <td>
          <button class="adm-btn" style="padding:6px 12px; font-size:0.75rem; background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.1); color:#fff;" onclick="openOrderModal('${o.id}')">Details</button>
        </td>
      </tr>
    `;
  }).join('');
}

window.overrideAssignment = async function(orderId) {
  const selectEl = document.getElementById(`override-sm-${orderId}`);
  if (!selectEl) return;
  const smId = selectEl.value;
  if (!smId) {
    showToast('Please select a serviceman to assign', 'warning');
    return;
  }
  
  const sm = allServicemen.find(s => s.id === smId);
  if (!sm) return;
  
  if (confirm(`Are you sure you want to manually assign ${sm.name} (${sm.id}) to Order ${orderId}?`)) {
    try {
      const nowIso = new Date().toISOString();
      const success = await NSStore.updateOrderStatus(orderId, {
        smId: sm.id,
        smName: sm.name,
        status: 'assigned',
        assignedAt: nowIso
      });
      if (success) {
        showToast(`Manually assigned ${sm.name} to order ${orderId}`, 'success');
        await loadDashboardData(true);
      } else {
        showToast('Failed to assign serviceman', 'error');
      }
    } catch (e) {
      showToast('Error: ' + e.message, 'error');
    }
  }
};

// -----------------------------------------
// SERVICEMAN SUPPORT RENDERING
// -----------------------------------------
function renderSSOffdeal() {
  const tbody = document.getElementById('tbody-ss-offdeal');
  
  const offdeals = allViolations.filter(v => v.sender_role === 'serviceman');
  
  if (offdeals.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center; padding: 32px; color: var(--text-s);">🕵️ No off-deal attempts detected</td></tr>';
    return;
  }
  
  const roleLabel = { serviceman: '👷 Serviceman', customer: '👤 Customer' };
  
  tbody.innerHTML = offdeals.map(v => {
    const sender = `<strong style="color:var(--cyan)">${v.sm_name || v.sm_id || '—'}</strong><br><span style="font-size:.68rem;color:var(--text-s);font-family:monospace">${v.sm_id || ''}</span>`;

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
        <div style="font-size:.77rem;color:var(--text-s);background:rgba(255,255,255,.03);border-radius:6px;padding:4px 8px;border:1px solid rgba(255,255,255,.06);font-family:monospace;word-break:break-all;" title="${(v.message_text||'').replace(/"/g,"'")}">${msgSnippet}</div>
      </td>
      <td style="font-family:monospace;font-size:.8rem;color:var(--cyan);">${v.order_id || '—'}</td>
      <td>${reviewedTag}</td>
      <td style="white-space:nowrap;" onclick="event.stopPropagation()">
        <button onclick="supportViewViolationChat('${v.order_id}','${v.id}')" style="padding:4px 10px;border-radius:6px;border:1px solid rgba(0,245,255,.25);background:rgba(0,245,255,.07);color:var(--cyan);cursor:pointer;font-size:.72rem;font-weight:600;margin-right:4px;">💬 View Chat</button>
        ${!v.reviewed ? `<button onclick="supportMarkViolationReviewed('${v.id}')" style="padding:4px 10px;border-radius:6px;border:1px solid rgba(0,255,136,.25);background:rgba(0,255,136,.07);color:var(--green);cursor:pointer;font-size:.72rem;font-weight:600;">✅ Mark Done</button>` : ''}
      </td>
    </tr>`;
  }).join('');
}

function renderSSRejections() {
  const tbody = document.getElementById('tbody-ss-rejections');
  const rejectedOrders = allOrders.filter(o => o.rejectionLog && o.rejectionLog.length > 0);
  
  if (rejectedOrders.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding: 24px; color: var(--text-s);">No rejections logged</td></tr>';
    return;
  }
  
  // Sort orders descending by the timestamp of their latest rejection log
  rejectedOrders.sort((a, b) => {
    const timeA = new Date(a.rejectionLog[a.rejectionLog.length - 1].timestamp || 0).getTime();
    const timeB = new Date(b.rejectionLog[b.rejectionLog.length - 1].timestamp || 0).getTime();
    return timeB - timeA;
  });
  
  let html = '';
  rejectedOrders.forEach(o => {
    const latestRejection = o.rejectionLog[o.rejectionLog.length - 1];
    const latestSm = allServicemen.find(s => s.id === latestRejection.smId);
    const latestName = latestSm ? latestSm.name : latestRejection.smId;
    
    // Build transfer chain names
    const chainNames = o.rejectionLog.map(r => {
      const sm = allServicemen.find(s => s.id === r.smId);
      return sm ? sm.name.split(' ')[0] : r.smId;
    });
    
    let chainStr = chainNames.join(' ➔ ');
    if (chainNames.length > 4) {
      chainStr = `${chainNames[0]} ➔ ${chainNames[1]} ➔ ... ➔ ${chainNames[chainNames.length - 1]}`;
    }
    
    let smDisplay = `<div style="font-weight:600;color:#fff;">${latestName}</div>`;
    if (chainNames.length > 1) {
      smDisplay += `<div style="font-size:0.72rem;color:var(--text-s);margin-top:2px;" title="${chainNames.join(' ➔ ')}">Chain: ${chainStr}</div>`;
    }
    
    // Latest reason and total attempts badge
    const attemptsCount = o.rejectionLog.length;
    const badgeMarkup = attemptsCount > 1 
      ? `<span class="adm-badge" style="padding: 2px 7px; border-radius: 99px; background: rgba(255,77,77,0.12); border: 1px solid rgba(255,77,77,0.25); color: #ff4d4d; font-size: 0.65rem; margin-left: 6px; font-weight: bold;">${attemptsCount} Attempts</span>`
      : '';
      
    // Current Status Badge
    const statusColors = {
      pending:            { color:'var(--amber)',  bg:'rgba(255,179,71,.12)', border:'rgba(255,179,71,.25)' },
      assigned:           { color:'var(--cyan)',   bg:'rgba(0,245,255,.12)', border:'rgba(0,245,255,.25)' },
      accepted_by_sm:     { color:'var(--green)',  bg:'rgba(0,255,136,.12)', border:'rgba(0,255,136,.25)' },
      estimated:          { color:'var(--cyan)',   bg:'rgba(0,245,255,.12)', border:'rgba(0,245,255,.25)' },
      bargaining:         { color:'var(--amber)',  bg:'rgba(255,179,71,.12)', border:'rgba(255,179,71,.25)' },
      counter_bargaining: { color:'var(--purple)', bg:'rgba(123,97,255,.12)', border:'rgba(123,97,255,.25)' },
      ongoing:            { color:'var(--purple)', bg:'rgba(123,97,255,.12)', border:'rgba(123,97,255,.25)' },
      completed:          { color:'var(--green)',  bg:'rgba(0,255,136,.12)', border:'rgba(0,255,136,.25)' },
      cancelled:          { color:'#ff6b6b',       bg:'rgba(255,77,77,.12)', border:'rgba(255,77,77,.25)' },
    };
    const sc = statusColors[o.status] || { color:'var(--text-m)', bg:'rgba(255,255,255,.05)', border:'rgba(255,255,255,.15)' };
    const displayStatus = o.status ? o.status.replace(/_/g, ' ').toUpperCase() : 'UNKNOWN';
    const statusBadge = `<span class="adm-badge" style="padding: 3px 10px; border-radius: 99px; font-size: 0.68rem; font-weight: 700; background: ${sc.bg}; color: ${sc.color}; border: 1px solid ${sc.border};">${displayStatus}</span>`;

    html += `<tr style="cursor:pointer;border-bottom:1px solid rgba(255,255,255,.04);" onclick="openOrderModal('${o.id}')" onmouseenter="this.style.background='rgba(0,245,255,0.04)'" onmouseleave="this.style.background=''">
      <td>${smDisplay}</td>
      <td style="color:var(--cyan);font-family:monospace;font-weight:600;">${o.id}</td>
      <td style="color:var(--red);font-weight:500;display:flex;align-items:center;gap:4px;">
        <span>${formatRejectionReason(latestRejection.reason)}</span>
        ${badgeMarkup}
      </td>
      <td style="font-size:0.8rem;color:var(--text-s);">${new Date(latestRejection.timestamp || Date.now()).toLocaleDateString()}</td>
      <td>${statusBadge}</td>
    </tr>`;
  });
  
  tbody.innerHTML = html;
}

function renderSSIssues() {
  const tbody = document.getElementById('tbody-ss-issues');
  
  // Find servicemen with issues: low rating or pending pg_unlock
  const problemSM = allServicemen.filter(s => {
    return s.pg_unlock_status === 'pending' || (s.rating > 0 && s.rating < 3.5);
  });
  
  if (problemSM.length === 0) {
    tbody.innerHTML = '<tr><td colspan="3" style="text-align:center; padding: 24px; color: var(--text-s);">No serviceman issues</td></tr>';
    return;
  }
  
  tbody.innerHTML = problemSM.map(s => {
    let issue = s.pg_unlock_status === 'pending' ? 'Pending PG verification' : `Low Rating (${s.rating}⭐)`;
    return `<tr>
      <td style="font-weight:600;color:#fff;">${s.name} <span style="font-size:0.8rem;color:var(--text-s)">(${s.phone})</span></td>
      <td style="color:var(--amber);">${issue}</td>
      <td><button class="adm-btn adm-btn-primary" style="padding:6px 12px;font-size:0.75rem;" onclick="alert('Calling ${s.name} at ${s.phone}...')">📞 Call Team Member</button></td>
    </tr>`;
  }).join('');
}

// -----------------------------------------
// BOOKING DETAILS MODAL RENDERER
// -----------------------------------------
window.openOrderModal = async function(id) {
  if (window.activeModalTimerInterval) {
    clearInterval(window.activeModalTimerInterval);
    window.activeModalTimerInterval = null;
  }
  
  const o = allOrders.find(x => x.id === id);
  if (!o) return;
  const sm = allServicemen.find(s => s.id === o.smId);
  const cust = allCustomers.find(c => c.id === o.customerId || c.name === (o.customerName || o.customer));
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
  
  function cap(str) {
    if (!str) return '';
    return str.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  }

  document.getElementById('order-modal-title').textContent = 'Booking Details — ' + o.id;
  document.getElementById('order-modal-body').innerHTML = `
    <!-- Service Header -->
    <div style="display:flex;align-items:center;gap:16px;padding:18px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,0.06);border-radius:14px;margin-bottom:20px;">
      <div style="width:58px;height:58px;border-radius:14px;background:transparent;border:none;display:flex;align-items:center;justify-content:center;flex-shrink:0">${supportIconHTML(o.service || '', '52px')}</div>
      <div style="flex:1">
        <div style="font-family:'Space Grotesk',sans-serif;font-size:1.1rem;font-weight:700;margin-bottom:4px;color:#fff;">${o.service}${o.issue ? ' — ' + o.issue : ''}</div>
        <div style="font-size:.75rem;color:var(--text-m);font-family:monospace;letter-spacing:.04em;margin-bottom:6px">${o.id}</div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <span style="padding:3px 11px;border-radius:99px;font-size:.7rem;font-weight:700;background:${sc.bg};color:${sc.color};border:1px solid ${sc.color}44">${cap(o.status)}</span>
          ${(o.status === 'assigned' && o.assignedAt) ? `
          <span id="modal-timer-badge" style="padding:3px 11px;border-radius:99px;font-size:.7rem;font-weight:700;background:rgba(0,245,255,0.1);color:var(--cyan);border:1px solid rgba(0,245,255,0.25);display:inline-flex;align-items:center;gap:5px;transition:all 0.3s ease;">
            <span style="width:6px;height:6px;border-radius:50%;background:currentColor;display:inline-block;"></span>
            ⏳ <span id="modal-timer-text">10:00</span>
          </span>` : ''}
          <span style="padding:3px 11px;border-radius:99px;font-size:.7rem;font-weight:600;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,0.06);color:var(--text-m)">${o.type || '📋 Standard'}</span>
        </div>
      </div>
    </div>
    <!-- Cancellation Banner -->
    ${isCancelled ? `
    <div style="padding:14px 16px;border-radius:12px;background:rgba(255,77,77,.08);border:1.5px dashed rgba(255,77,77,.35);margin-bottom:20px;display:flex;gap:12px;align-items:flex-start">
      <div style="font-size:1.4rem;flex-shrink:0">🚫</div>
      <div>
        <div style="font-weight:700;color:#ff6b6b;font-size:.88rem;margin-bottom:4px">Booking Cancelled</div>
        <div style="font-size:.82rem;color:var(--text-s)">
          <strong>Reason:</strong> ${o.cancelReason || 'No reason provided by customer'}
        </div>
      </div>
    </div>` : ''}
    <!-- Info Grid -->
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:20px">
      <div style="padding:14px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.05);border-radius:12px;">
        <div style="font-size:.68rem;text-transform:uppercase;letter-spacing:.06em;color:var(--text-m);margin-bottom:4px">👤 Customer</div>
        <div style="font-weight:600;font-size:.9rem;color:#fff;">${o.customerName || o.customer || '—'}</div>
        ${cust ? `<div style="font-size:.72rem;color:var(--text-s);margin-top:4px">${cust.email} · ${cust.phone || '—'}</div>` : ''}
      </div>
      <div style="padding:14px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.05);border-radius:12px;">
        <div style="font-size:.68rem;text-transform:uppercase;letter-spacing:.06em;color:var(--text-m);margin-bottom:4px">👷 Assigned To</div>
        <div style="font-weight:600;font-size:.9rem;color:${o.smName && o.smName !== 'Pending' ? 'var(--cyan)' : 'var(--amber)'}">${o.smName || 'Pending Assignment'}</div>
        ${sm ? `<div style="font-size:.72rem;color:var(--text-s);margin-top:4px">${sm.id} · ${sm.phone}</div>` : ''}
      </div>
      <div style="padding:14px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.05);border-radius:12px;">
        <div style="font-size:.68rem;text-transform:uppercase;letter-spacing:.06em;color:var(--text-m);margin-bottom:4px">📅 Date & Time</div>
        <div style="font-weight:600;font-size:.9rem;color:#fff;">${o.date}${o.time && o.time !== '—' ? ' · ' + o.time : ''}</div>
      </div>
      <div style="padding:14px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.05);border-radius:12px;">
        <div style="font-size:.68rem;text-transform:uppercase;letter-spacing:.06em;color:var(--text-m);margin-bottom:4px">📍 Location</div>
        <div style="font-weight:600;font-size:.9rem;color:#fff;">${o.pincode || '—'}${o.area ? ' · ' + o.area : ''}</div>
        ${o.address ? `<div style="font-size:.72rem;color:var(--text-s);margin-top:4px">${o.address}</div>` : ''}
      </div>
      <div style="padding:14px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.05);border-radius:12px;">
        <div style="font-size:.68rem;text-transform:uppercase;letter-spacing:.06em;color:var(--text-m);margin-bottom:4px">💰 Amount</div>
        <div style="font-weight:700;font-size:1.1rem;color:${['pending','assigned','accepted_by_sm'].includes(o.status) ? 'var(--text-m)' : 'var(--cyan)'}">${['pending','assigned','accepted_by_sm'].includes(o.status) ? 'TBD — Awaiting Estimate' : `₹${o.amount}`}</div>
      </div>
      <div style="padding:14px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.05);border-radius:12px;">
        <div style="font-size:.68rem;text-transform:uppercase;letter-spacing:.06em;color:var(--text-m);margin-bottom:4px">💳 Payment</div>
        <div style="font-weight:600;font-size:.9rem;color:${o.payment === 'Paid' ? 'var(--green)' : 'var(--amber)'}">${o.payment === 'Paid' ? '✅ Paid' : '⏳ ' + (o.payment || 'Pending')}</div>
      </div>
    </div>
    <!-- Feedback info -->
    ${o.feedback ? `
    <div style="padding:14px;background:rgba(0,245,255,0.03);border:1px solid rgba(0,245,255,0.15);border-radius:12px;">
      <div style="font-size:.68rem;text-transform:uppercase;letter-spacing:.06em;color:var(--cyan);margin-bottom:4px">📝 Support / User Feedback</div>
      <div style="font-size:.85rem;color:var(--text-p);">
        ${o.feedback.support_feedback_status ? `<strong>Support Status:</strong> <span style="color:var(--amber);">${cap(o.feedback.support_feedback_status)}</span><br>` : ''}
        ${o.feedback.support_feedback_by ? `<strong>Submitted By:</strong> ${o.feedback.support_feedback_by}<br>` : ''}
        ${o.feedback.rating ? `<strong>Customer Rating:</strong> ${o.feedback.rating}⭐<br>` : ''}
        ${o.feedback.comment ? `<strong>Customer Comment:</strong> "${o.feedback.comment}"` : ''}
      </div>
    </div>` : ''}
    
    <!-- Reassignment Rejection Timeline -->
    ${(o.rejectionLog && o.rejectionLog.length > 0) ? (() => {
      const timelineItems = o.rejectionLog.map((r, idx) => {
        const sm = allServicemen.find(s => s.id === r.smId);
        const smName = sm ? sm.name : r.smId;
        const formattedDate = r.timestamp 
          ? new Date(r.timestamp).toLocaleString('en-IN', {day:'numeric', month:'short', hour:'2-digit', minute:'2-digit', hour12:true})
          : '—';
        
        return `
          <div style="display:flex;gap:12px;position:relative;padding-bottom:12px;">
            <!-- Timeline Line -->
            ${idx < o.rejectionLog.length - 1 ? `<div style="position:absolute;left:9px;top:20px;bottom:0;width:2px;background:rgba(255,255,255,0.06);"></div>` : ''}
            <!-- Timeline Dot -->
            <div style="width:20px;height:20px;border-radius:50%;background:rgba(255,77,77,0.12);border:2px solid #ff4d4d;display:flex;align-items:center;justify-content:center;font-size:0.6rem;font-weight:bold;color:#ff4d4d;flex-shrink:0;z-index:2">${idx + 1}</div>
            <!-- Timeline Content -->
            <div style="flex:1">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:2px;">
                <span style="font-size:0.82rem;font-weight:600;color:#fff;">${smName}</span>
                <span style="font-size:0.7rem;color:var(--text-s);margin-left:auto">${formattedDate}</span>
              </div>
              <div style="font-size:0.77rem;color:var(--text-m);">${formatRejectionReason(r.reason)}</div>
            </div>
          </div>
        `;
      }).join('');
      
      return `
        <div style="margin-top:20px;padding:16px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.05);border-radius:14px;">
          <div style="font-size:.68rem;text-transform:uppercase;letter-spacing:.06em;color:var(--red);margin-bottom:12px;font-weight:bold;display:flex;align-items:center;gap:6px;">
            <span>🚫 Reassignment & Rejection Timeline</span>
            <span style="padding:2px 8px;border-radius:99px;font-size:.65rem;background:rgba(255,77,77,0.12);border:1px solid rgba(255,77,77,0.25);color:#ff4d4d;font-weight:bold;margin-left:auto;">${o.rejectionLog.length} Attempts</span>
          </div>
          <div style="max-height:220px;overflow-y:auto;padding-right:4px;">
            ${timelineItems}
          </div>
        </div>
      `;
    })() : ''}
  `;
  document.getElementById('order-modal').classList.remove('hidden');
  
  // Start countdown timer if status is 'assigned' and assignedAt exists
  if (o.status === 'assigned' && o.assignedAt) {
    const updateCountdown = () => {
      const now = Date.now();
      const target = new Date(o.assignedAt).getTime() + 10 * 60 * 1000;
      const diff = target - now;
      
      const timerTextEl = document.getElementById('modal-timer-text');
      const timerBadgeEl = document.getElementById('modal-timer-badge');
      
      if (diff <= 0) {
        if (timerTextEl) timerTextEl.textContent = '00:00 (Auto-Transferring...)';
        if (timerBadgeEl) {
          timerBadgeEl.style.background = 'rgba(255,77,77,0.12)';
          timerBadgeEl.style.color = '#ff4d4d';
          timerBadgeEl.style.borderColor = 'rgba(255,77,77,0.3)';
        }
        if (window.activeModalTimerInterval) {
          clearInterval(window.activeModalTimerInterval);
        }
        return;
      }
      
      const minutes = Math.floor(diff / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);
      const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
      
      if (timerTextEl) timerTextEl.textContent = formattedTime;
      
      // Dynamic coloring based on remaining time
      if (timerBadgeEl) {
        if (minutes < 3) {
          timerBadgeEl.style.color = '#ff4d4d';
          timerBadgeEl.style.background = 'rgba(255,77,77,0.1)';
          timerBadgeEl.style.borderColor = 'rgba(255,77,77,0.25)';
          timerBadgeEl.style.boxShadow = '0 0 8px rgba(255,77,77,0.15)';
        } else if (minutes < 6) {
          timerBadgeEl.style.color = 'var(--amber)';
          timerBadgeEl.style.background = 'rgba(255,179,71,0.1)';
          timerBadgeEl.style.borderColor = 'rgba(255,179,71,0.25)';
          timerBadgeEl.style.boxShadow = '0 0 8px rgba(255,179,71,0.15)';
        } else {
          timerBadgeEl.style.color = 'var(--cyan)';
          timerBadgeEl.style.background = 'rgba(0,245,255,0.1)';
          timerBadgeEl.style.borderColor = 'rgba(0,245,255,0.25)';
          timerBadgeEl.style.boxShadow = '0 0 8px rgba(0,245,255,0.1)';
        }
      }
    };
    
    // Call once immediately to avoid flicker
    updateCountdown();
    window.activeModalTimerInterval = setInterval(updateCountdown, 1000);
  }
};

window.closeOrderModal = function() {
  if (window.activeModalTimerInterval) {
    clearInterval(window.activeModalTimerInterval);
    window.activeModalTimerInterval = null;
  }
  document.getElementById('order-modal').classList.add('hidden');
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
    <div style="font-size:.62rem;color:var(--text-s);">${dateStr} · ${time}</div>
  </div>`;
}

window.supportViewViolationChat = async function(orderId, violationId) {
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
  msgsEl.innerHTML    = '<div style="text-align:center;color:var(--text-s);padding:32px;">Loading messages...</div>';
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
      msgsEl.innerHTML = '<div style="text-align:center;color:var(--text-s);padding:32px;">No messages found for this order.</div>';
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
            window.sendSupportChatMessage();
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
      loadDashboardData(true); // refresh the table silently in background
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
      sendBtn.onclick = window.sendSupportChatMessage;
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
  
  if (currentEmployee && ownerCode !== currentEmployee.employee_code) {
    const { data: emp } = await NSStore.supabase
      .from('employees')
      .select('username')
      .eq('employee_code', ownerCode)
      .maybeSingle();
    return { code: ownerCode, name: emp ? emp.username : 'Support Agent' };
  }
  
  const { data: otherMsgs } = await NSStore.supabase
    .from('internal_coordination_messages')
    .select('sender_code, sender_name')
    .eq('order_id', orderId)
    .neq('sender_code', currentEmployee ? currentEmployee.employee_code : '')
    .neq('sender_code', 'system')
    .limit(1);
  if (otherMsgs && otherMsgs.length > 0) {
    return { code: otherMsgs[0].sender_code, name: otherMsgs[0].sender_name };
  }
  
  const { data: initMsg } = await NSStore.supabase
    .from('internal_coordination_messages')
    .select('sender_code, sender_name, recipient_code')
    .eq('order_id', orderId)
    .order('created_at', { ascending: true })
    .limit(1);
  if (initMsg && initMsg.length > 0) {
    if (currentEmployee && initMsg[0].recipient_code === currentEmployee.employee_code && initMsg[0].sender_code !== 'system') {
      return { code: initMsg[0].sender_code, name: initMsg[0].sender_name };
    }
    if (currentEmployee && initMsg[0].sender_code === currentEmployee.employee_code && initMsg[0].recipient_code !== 'system') {
      const { data: emp } = await NSStore.supabase
        .from('employees')
        .select('username')
        .eq('employee_code', initMsg[0].recipient_code)
        .maybeSingle();
      return { code: initMsg[0].recipient_code, name: emp ? emp.username : 'Support Agent' };
    }
  }
  
  return { code: ownerCode, name: 'Support Agent' };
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
  const isMe = currentEmployee ? (m.sender_code === currentEmployee.employee_code) : (m.sender_code === '00000000');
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
  
  if (currentEmployee && targetId === currentEmployee.employee_code) {
    showToast('You cannot initiate coordination with yourself.', 'error');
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
    const initiatorName = currentEmployee ? currentEmployee.username : 'Admin';
    const initiatorCode = currentEmployee ? currentEmployee.employee_code : '00000000';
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
      sender_id: currentEmployee ? currentEmployee.id : null,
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
    
    if (window.renderMyCases) {
      window.renderMyCases();
    }
    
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
    const resolverName = currentEmployee ? currentEmployee.username : 'Admin';
    const resolverCode = currentEmployee ? currentEmployee.employee_code : '00000000';
    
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
      sender_id: currentEmployee ? currentEmployee.id : null,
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
    
    if (window.renderMyCases) {
      window.renderMyCases();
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
  if (currentEmployee && ownerCode === currentEmployee.employee_code) {
    const partner = await resolvePartnerInfo(orderId, ownerCode);
    recipientCode = partner.code || '00000000';
  }
  
  const sendBtn = document.getElementById('chat-review-send');
  if (sendBtn) sendBtn.disabled = true;
  
  try {
    const senderName = currentEmployee ? currentEmployee.username : 'Admin';
    const senderCode = currentEmployee ? currentEmployee.employee_code : '00000000';
    
    await NSStore.supabase.from('internal_coordination_messages').insert({
      order_id: orderId,
      sender_id: currentEmployee ? currentEmployee.id : null,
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


window.sendSupportChatMessage = async function() {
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
    // Send standard support team message
    const sent = await NSStore.sendMessage({
      orderId: orderId,
      senderId: 'support',
      senderRole: 'support',
      text: text,
      photos: []
    });

    if (sent) {
      input.value = '';
      // Locally append is already handled by supabase channel callback subscription!
    }
  } catch(e) {
    showToast('Failed to send message: ' + e.message, 'error');
  } finally {
    if (sendBtn) sendBtn.disabled = false;
    input.focus();
  }
};

window.supportMarkViolationReviewed = async function(violationId) {
  try {
    await NSStore.supabase.from('chat_violations').update({ reviewed: true }).eq('id', violationId);
    showToast('✅ Violation marked as reviewed.', 'success');
    loadDashboardData(true);
  } catch(e) {
    showToast('Failed to update: ' + e.message, 'error');
  }
};

window.supportMarkReviewedFromModal = async function() {
  const vid = window._chatReviewViolationId;
  if (!vid) return;
  try {
    await NSStore.supabase.from('chat_violations').update({ reviewed: true }).eq('id', vid);
    document.getElementById('chat-review-subtitle').textContent = '✅ Marked as reviewed';
    document.getElementById('chat-review-mark-done').style.display = 'none';
    showToast('✅ Violation marked as reviewed.', 'success');
    loadDashboardData(true);
  } catch(e) {
    showToast('Failed: ' + e.message, 'error');
  }
};

// -----------------------------------------
// SERVICEMAN LOOKUP & DETAILED ANALYTICS
// -----------------------------------------
window.populateLookupDropdown = function() {
  const select = document.getElementById('lookup-sm-select');
  if (!select) return;
  
  const currentVal = select.value;
  select.innerHTML = '<option value="">-- Choose Serviceman --</option>';
  
  // Sort servicemen alphabetically by name
  const sortedSM = [...allServicemen].sort((a, b) => (a.name || '').localeCompare(b.name || ''));
  
  sortedSM.forEach(sm => {
    const opt = document.createElement('option');
    opt.value = sm.id;
    opt.textContent = `${sm.name || 'Unknown'} (${sm.id}) — ${sm.spec || 'General'}`;
    select.appendChild(opt);
  });
  
  // Restore previous selection if valid
  if (currentVal && allServicemen.some(s => s.id === currentVal)) {
    select.value = currentVal;
  }
};

window.onLookupSMChange = function(smId) {
  const idInput = document.getElementById('lookup-sm-id-input');
  if (idInput) {
    idInput.value = smId;
  }
  
  if (!smId) {
    document.getElementById('lookup-placeholder').style.display = 'block';
    document.getElementById('lookup-results').style.display = 'none';
    document.getElementById('lookup-loader').style.display = 'none';
    return;
  }
  
  window.renderLookupDetails(smId);
};

window.lookupSMById = function() {
  const idInput = document.getElementById('lookup-sm-id-input');
  if (!idInput) return;
  
  const rawId = idInput.value.trim().toUpperCase();
  if (!rawId) {
    showToast('Please enter a Serviceman ID', 'warning');
    return;
  }
  
  const sm = allServicemen.find(s => s.id.toUpperCase() === rawId);
  if (!sm) {
    showToast(`Serviceman ID "${rawId}" not found in directory.`, 'error');
    return;
  }
  
  const select = document.getElementById('lookup-sm-select');
  if (select) {
    select.value = sm.id;
  }
  
  window.renderLookupDetails(sm.id);
};

window.renderLookupDetails = async function(smId) {
  const loader = document.getElementById('lookup-loader');
  const placeholder = document.getElementById('lookup-placeholder');
  const results = document.getElementById('lookup-results');
  
  if (loader) loader.style.display = 'block';
  if (placeholder) placeholder.style.display = 'none';
  if (results) results.style.display = 'none';
  
  try {
    const sm = allServicemen.find(s => s.id === smId);
    if (!sm) {
      showToast('Serviceman details not found', 'error');
      if (loader) loader.style.display = 'none';
      if (placeholder) placeholder.style.display = 'block';
      return;
    }
    
    // Fetch bookings from Supabase
    const allB2BBookings = await NSStore.getAllHostelBookings() || [];
    
    // Filter completed Standard bookings
    const completedStandard = allOrders.filter(o => o.smId === smId && o.status === 'completed');
    
    // Filter completed Hostel and PG bookings
    const completedHostelBookings = allB2BBookings.filter(b => b.assigned_sm_id === smId && b.status === 'completed' && !(b.hostel_id && b.hostel_id.startsWith('PG-')));
    const completedPgBookings = allB2BBookings.filter(b => b.assigned_sm_id === smId && b.status === 'completed' && b.hostel_id && b.hostel_id.startsWith('PG-'));
    
    // Filter rejections
    let rejections = [];
    allOrders.forEach(o => {
      if (o.rejectionLog && o.rejectionLog.length > 0) {
        o.rejectionLog.forEach(r => {
          if (r.smId === smId) {
            rejections.push({
              orderId: o.id,
              reason: r.reason || 'No reason provided',
              date: r.timestamp ? new Date(r.timestamp).toLocaleDateString('en-IN') : new Date().toLocaleDateString('en-IN')
            });
          }
        });
      }
    });
    
    // Populate stats
    document.getElementById('lookup-stat-std').textContent = completedStandard.length;
    document.getElementById('lookup-stat-hostel').textContent = completedHostelBookings.length;
    document.getElementById('lookup-stat-pg').textContent = completedPgBookings.length;
    document.getElementById('lookup-stat-rejects').textContent = rejections.length;
    
    // Populate basic info
    document.getElementById('lookup-sm-avatar').textContent = sm.avatar || (sm.name ? sm.name[0] : 'S').toUpperCase();
    document.getElementById('lookup-sm-name').textContent = sm.name || '—';
    document.getElementById('lookup-sm-id').textContent = sm.id || '—';
    
    // Set status pill color and text
    const statusPill = document.getElementById('lookup-sm-status');
    if (statusPill) {
      statusPill.textContent = (sm.status || 'ACTIVE').toUpperCase();
      if ((sm.status || '').toLowerCase() === 'active') {
        statusPill.style.background = 'rgba(0,255,136,0.12)';
        statusPill.style.color = 'var(--green)';
        statusPill.style.border = '1px solid rgba(0,255,136,0.25)';
      } else {
        statusPill.style.background = 'rgba(255,77,77,0.12)';
        statusPill.style.color = '#ff4d4d';
        statusPill.style.border = '1px solid rgba(255,77,77,0.25)';
      }
    }
    
    // Specialization, Rating, Contact
    document.getElementById('lookup-sm-spec').textContent = sm.spec || 'General Services';
    document.getElementById('lookup-sm-rating').textContent = sm.rating ? sm.rating.toFixed(1) + ' ⭐' : 'N/A';
    document.getElementById('lookup-sm-phone').textContent = sm.phone || '—';
    document.getElementById('lookup-sm-email').textContent = sm.email || '—';
    
    // Render pincodes coverage area
    const pincsContainer = document.getElementById('lookup-sm-pincodes');
    if (pincsContainer) {
      if (sm.pincs && sm.pincs.length > 0) {
        pincsContainer.innerHTML = sm.pincs.map(pin => 
          `<span style="padding: 3px 10px; border-radius: 99px; font-size: .72rem; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.06); color: var(--text-m);">${pin}</span>`
        ).join('');
      } else {
        pincsContainer.innerHTML = '<span style="color:var(--text-s);font-size:0.82rem;">No coverage areas assigned</span>';
      }
    }
    
    // Render slots working hours
    const slotsContainer = document.getElementById('lookup-sm-slots');
    if (slotsContainer) {
      if (sm.slots && sm.slots.length > 0) {
        slotsContainer.innerHTML = sm.slots.map(slot => 
          `<span style="padding: 3px 10px; border-radius: 99px; font-size: .72rem; background: rgba(0,245,255,0.08); border: 1px solid rgba(0,245,255,0.15); color: var(--cyan);">${slot}</span>`
        ).join('');
      } else {
        slotsContainer.innerHTML = '<span style="color:var(--text-s);font-size:0.82rem;">No active shifts/slots</span>';
      }
    }
    
    // Render rejections log table
    const rejectionsTbody = document.getElementById('tbody-lookup-rejects');
    if (rejectionsTbody) {
      if (rejections.length === 0) {
        rejectionsTbody.innerHTML = '<tr><td colspan="3" style="text-align: center; color: var(--text-s);">No rejections logged for this serviceman.</td></tr>';
      } else {
        rejectionsTbody.innerHTML = rejections.map(r => 
          `<tr style="cursor:pointer;" onclick="openOrderModal('${r.orderId}')">
            <td style="font-size:0.8rem;color:var(--text-s);">${r.date}</td>
            <td style="color:var(--cyan);font-family:monospace;font-weight:600;">${r.orderId}</td>
            <td style="color:#ff4d4d;font-weight:500;">${formatRejectionReason(r.reason)}</td>
          </tr>`
        ).join('');
      }
    }
    
    // Render combined fulfilled bookings history
    const combinedBookings = [];
    
    completedStandard.forEach(o => {
      combinedBookings.push({
        id: o.id,
        type: 'Standard',
        service: o.service || '—',
        client: o.customerName || '—',
        location: o.pincode || '—',
        amount: o.amount ? `₹${o.amount}` : '—',
        dateStr: o.date || '—',
        timestamp: o.createdAt ? new Date(o.createdAt).getTime() : 0,
        isStandard: true
      });
    });
    
    completedHostelBookings.forEach(b => {
      combinedBookings.push({
        id: b.id,
        type: 'B2B Hostel',
        service: b.service_type || '—',
        client: b.hostel_name || '—',
        location: b.hostel_pincode || '—',
        amount: 'B2B Plan',
        dateStr: b.created_at ? new Date(b.created_at).toLocaleDateString('en-IN', {day: 'numeric', month: 'short', year: 'numeric'}) : '—',
        timestamp: b.created_at ? new Date(b.created_at).getTime() : 0,
        isStandard: false
      });
    });
    
    completedPgBookings.forEach(b => {
      combinedBookings.push({
        id: b.id,
        type: 'B2B PG',
        service: b.service_type || '—',
        client: b.hostel_name || '—',
        location: b.hostel_pincode || '—',
        amount: 'B2B Plan',
        dateStr: b.created_at ? new Date(b.created_at).toLocaleDateString('en-IN', {day: 'numeric', month: 'short', year: 'numeric'}) : '—',
        timestamp: b.created_at ? new Date(b.created_at).getTime() : 0,
        isStandard: false
      });
    });
    
    // Sort descending by timestamp
    combinedBookings.sort((a, b) => b.timestamp - a.timestamp);
    
    const bookingsTbody = document.getElementById('tbody-lookup-bookings');
    if (bookingsTbody) {
      if (combinedBookings.length === 0) {
        bookingsTbody.innerHTML = '<tr><td colspan="6" style="text-align: center; color: var(--text-s);">No completed bookings on file.</td></tr>';
      } else {
        bookingsTbody.innerHTML = combinedBookings.map(b => {
          const typeBadge = b.type === 'Standard' 
            ? `<span class="adm-badge adm-badge-cyan" style="padding: 3px 8px; border-radius: 99px; font-size: 0.65rem; font-weight: 700; background: rgba(0, 245, 255, 0.1); color: var(--cyan); border: 1px solid rgba(0, 245, 255, 0.2);">Standard</span>`
            : b.type === 'B2B PG'
              ? `<span class="adm-badge adm-badge-green" style="padding: 3px 8px; border-radius: 99px; font-size: 0.65rem; font-weight: 700; background: rgba(0, 255, 136, 0.1); color: var(--green); border: 1px solid rgba(0, 255, 136, 0.2);">B2B PG</span>`
              : `<span class="adm-badge adm-badge-purple" style="padding: 3px 8px; border-radius: 99px; font-size: 0.65rem; font-weight: 700; background: rgba(123, 97, 255, 0.1); color: #a78bfa; border: 1px solid rgba(123, 97, 255, 0.2);">B2B Hostel</span>`;
          
          const clickAttr = b.isStandard ? `style="cursor:pointer;" onclick="openOrderModal('${b.id}')"` : '';
          
          return `<tr ${clickAttr}>
            <td style="font-size:0.8rem;color:var(--text-s);">${b.dateStr}</td>
            <td>${typeBadge}</td>
            <td style="font-weight:600;color:#fff;">${b.service}</td>
            <td>${b.client}</td>
            <td>${b.location}</td>
            <td style="font-weight:700;color:${b.isStandard ? 'var(--cyan)' : 'var(--green)'};">${b.amount}</td>
          </tr>`;
        }).join('');
      }
    }
    
    // Show results
    if (loader) loader.style.display = 'none';
    if (results) results.style.display = 'block';
    
  } catch (error) {
    console.error('Error rendering lookup details:', error);
    showToast('Failed to load serviceman details: ' + error.message, 'error');
    if (loader) loader.style.display = 'none';
    if (placeholder) placeholder.style.display = 'block';
  }
};

function formatRejectionReason(reason) {
  if (!reason) return 'No reason provided';
  
  // Normalize string
  const cleanReason = reason.trim();
  
  // Check if it's a 10-min timeout
  if (cleanReason.includes('10-min acceptance timeout') || cleanReason.includes('acceptance window expired')) {
    let positionStr = '';
    // Match e.g. "Position 1/2" or "position 1/2"
    const posMatch = cleanReason.match(/Position\s+(\d+)\/(\d+)/i) || cleanReason.match(/position\s+(\d+)\/(\d+)/i);
    const roundMatch = cleanReason.match(/Round\s+(\d+)/i) || cleanReason.match(/Cycle\s+(\d+)/i);
    
    let label = '🕒 10-Min Auto-Timeout';
    if (posMatch) {
      label += ` (Queue Pos: ${posMatch[1]}/${posMatch[2]})`;
    }
    if (roundMatch) {
      label += ` [Cycle ${roundMatch[1]}]`;
    }
    
    // Add gear icon if it specifies server-side or backup cron
    if (cleanReason.includes('server-side') || cleanReason.includes('backup cron')) {
      label += ' ⚙️';
    }
    return label;
  }
  
  if (cleanReason.includes('all') && cleanReason.includes('timed out') && (cleanReason.includes('Restarting') || cleanReason.includes('restarting') || cleanReason.includes('complete'))) {
    const roundMatch = cleanReason.match(/Round\s+(\d+)/i) || cleanReason.match(/Cycle\s+(\d+)/i);
    let label = '🔄 Queue Rollover: All servicemen timed out';
    if (roundMatch) {
      label += ` [Restarting Cycle ${roundMatch[1]}]`;
    }
    return label;
  }
  
  return cleanReason;
}

// -----------------------------------------
// SUPABASE REALTIME WEB-SOCKET LISTENERS
// -----------------------------------------
function setupRealtimeListeners() {
  if (typeof NSStore === 'undefined' || !NSStore.supabase) return;
  
  // Unsubscribe first to avoid duplicate listeners
  cleanupRealtimeListeners();
  
  ordersChannel = NSStore.supabase
    .channel('support-orders-channel')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, payload => {
      handleRealtimeOrderChange(payload);
    })
    .subscribe();
    
  violationsChannel = NSStore.supabase
    .channel('support-violations-channel')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'chat_violations' }, payload => {
      handleRealtimeViolationChange(payload);
    })
    .subscribe();

  messagesChannel = NSStore.supabase
    .channel('support-messages-channel')
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, payload => {
      handleRealtimeMessageChange(payload);
    })
    .subscribe();

  internalChannel = NSStore.supabase
    .channel('support-internal-messages-channel')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'internal_coordination_messages' }, payload => {
      if (window.renderMyCases) window.renderMyCases();
    })
    .subscribe();
}

function cleanupRealtimeListeners() {
  if (typeof NSStore !== 'undefined' && NSStore.supabase) {
    if (ordersChannel) {
      NSStore.supabase.removeChannel(ordersChannel);
      ordersChannel = null;
    }
    if (violationsChannel) {
      NSStore.supabase.removeChannel(violationsChannel);
      violationsChannel = null;
    }
    if (messagesChannel) {
      NSStore.supabase.removeChannel(messagesChannel);
      messagesChannel = null;
    }
    if (internalChannel) {
      NSStore.supabase.removeChannel(internalChannel);
      internalChannel = null;
    }
  }
}

async function handleRealtimeOrderChange(payload) {
  const { eventType, new: newRow, old: oldRow } = payload;
  
  if (eventType === 'INSERT') {
    const idx = allOrders.findIndex(o => o.id === newRow.id);
    if (idx === -1) {
      allOrders.unshift(newRow);
      recentlyUpdatedIds.add(newRow.id);
      setTimeout(() => { recentlyUpdatedIds.delete(newRow.id); }, 3000);
    }
  } else if (eventType === 'UPDATE') {
    const idx = allOrders.findIndex(o => o.id === newRow.id);
    if (idx !== -1) {
      allOrders[idx] = newRow;
    } else {
      allOrders.unshift(newRow);
    }
    recentlyUpdatedIds.add(newRow.id);
    setTimeout(() => { recentlyUpdatedIds.delete(newRow.id); }, 3000);
    
    // Auto-update order details modal if currently open for this order
    const modal = document.getElementById('order-modal');
    if (modal && !modal.classList.contains('hidden')) {
      const modalTitle = document.getElementById('order-modal-title').textContent;
      if (modalTitle.includes(newRow.id)) {
        openOrderModal(newRow.id);
      }
    }
  } else if (eventType === 'DELETE') {
    allOrders = allOrders.filter(o => o.id !== oldRow.id);
  }
  
  // Re-render UI
  if (currentEmployee) {
    if (currentEmployee.role === 'customer_support') {
      renderCSFeedback();
      renderCSCustomerReviews();
      renderCSCancellations();
      renderCSViolations();
      renderCSEscalations();
    } else if (currentEmployee.role === 'serviceman_support') {
      renderCSCustomerReviews();
      renderSSOffdeal();
      renderSSRejections();
      renderSSIssues();
    }
    renderMyCases();
    populateLookupDropdown();
    // Re-render lookup details if currently viewing an SM
    const select = document.getElementById('lookup-sm-select');
    if (select && select.value) {
      window.renderLookupDetails(select.value);
    }
  }
}

function handleRealtimeViolationChange(payload) {
  const { eventType, new: newRow, old: oldRow } = payload;
  
  if (eventType === 'INSERT') {
    const idx = allViolations.findIndex(v => v.id === newRow.id);
    if (idx === -1) {
      allViolations.unshift(newRow);
      recentlyUpdatedIds.add(newRow.id);
      setTimeout(() => { recentlyUpdatedIds.delete(newRow.id); }, 3000);
    }
  } else if (eventType === 'UPDATE') {
    const idx = allViolations.findIndex(v => v.id === newRow.id);
    if (idx !== -1) {
      allViolations[idx] = newRow;
    } else {
      allViolations.unshift(newRow);
    }
    recentlyUpdatedIds.add(newRow.id);
    setTimeout(() => { recentlyUpdatedIds.delete(newRow.id); }, 3000);
  } else if (eventType === 'DELETE') {
    allViolations = allViolations.filter(v => v.id !== oldRow.id);
  }
  
  // Re-render safety components
  if (currentEmployee) {
    if (currentEmployee.role === 'customer_support') {
      renderCSViolations();
    } else if (currentEmployee.role === 'serviceman_support') {
      renderSSOffdeal();
    }
  }
}

async function handleRealtimeMessageChange(payload) {
  const { new: newRow } = payload;
  if (newRow && newRow.text && newRow.text.toLowerCase().includes('@support')) {
    loadDashboardData(true);
  }
}

window.renderMyCases = async function() {
  if (!currentEmployee || !currentEmployee.employee_code) return;
  
  const isCS = currentEmployee.role === 'customer_support';
  const tbodyId = isCS ? 'tbody-cs-my-cases' : 'tbody-ss-my-cases';
  const tbody = document.getElementById(tbodyId);
  if (!tbody) return;
  
  try {
    // 1. Fetch all unresolved coordination messages
    const { data: msgs, error } = await NSStore.supabase
      .from('internal_coordination_messages')
      .select('*')
      .eq('is_resolved', false)
      .order('created_at', { ascending: true });
      
    if (error) throw error;
    
    // 2. Fetch all employees to map their names
    const { data: emps } = await NSStore.supabase
      .from('employees')
      .select('username, employee_code, role');
    const empMap = {};
    if (emps) {
      emps.forEach(e => {
        empMap[e.employee_code] = e.username;
      });
    }
    
    // 3. Group messages by order_id
    const groups = {};
    (msgs || []).forEach(m => {
      if (!groups[m.order_id]) groups[m.order_id] = [];
      groups[m.order_id].push(m);
    });
    
    // 4. Identify orders that are actively coordinating
    const activeOrders = [];
    
    // We also include orders where we are the support_owner_code
    const myAssignedOrders = allOrders.filter(o => o.support_owner_code === currentEmployee.employee_code);
    myAssignedOrders.forEach(o => {
      if (!groups[o.id]) {
        groups[o.id] = []; // Empty group if no messages yet
      }
    });
    
    for (const orderId in groups) {
      const orderMsgs = groups[orderId];
      const orderObj = allOrders.find(o => o.id === orderId);
      
      // We are involved if:
      // - We are the support owner of the order, OR
      // - We sent a message, OR
      // - We are the recipient of any message
      const isOwner = orderObj && orderObj.support_owner_code === currentEmployee.employee_code;
      const isSender = orderMsgs.some(m => m.sender_code === currentEmployee.employee_code);
      const isRecipient = orderMsgs.some(m => m.recipient_code === currentEmployee.employee_code);
      
      if (isOwner || isSender || isRecipient) {
        let partnerCode = null;
        let partnerName = 'Unknown Partner';
        
        // Find coordination partner
        if (orderObj && orderObj.support_owner_code && orderObj.support_owner_code !== currentEmployee.employee_code) {
          partnerCode = orderObj.support_owner_code;
          partnerName = empMap[partnerCode] || `Support (ID: ${partnerCode})`;
        }
        
        // Check messages for partner details
        const partnerMsg = orderMsgs.find(m => m.sender_code !== currentEmployee.employee_code && m.sender_code !== 'system');
        if (partnerMsg) {
          partnerCode = partnerMsg.sender_code;
          partnerName = partnerMsg.sender_name;
        } else {
          const initMsg = orderMsgs.find(m => m.sender_code === 'system' || m.sender_code === currentEmployee.employee_code);
          if (initMsg) {
            if (initMsg.recipient_code !== currentEmployee.employee_code && initMsg.recipient_code !== 'system') {
              partnerCode = initMsg.recipient_code;
              partnerName = empMap[partnerCode] || `Support (ID: ${partnerCode})`;
            } else if (initMsg.sender_code !== currentEmployee.employee_code && initMsg.sender_code !== 'system') {
              partnerCode = initMsg.sender_code;
              partnerName = initMsg.sender_name;
            }
          }
        }
        
        if (!partnerCode && orderObj && orderObj.support_owner_code) {
          partnerCode = orderObj.support_owner_code;
          partnerName = empMap[partnerCode] || `Support (ID: ${partnerCode})`;
        }
        
        const lastMsg = orderMsgs.length > 0 ? orderMsgs[orderMsgs.length - 1].message_text : 'Channel established.';
        const status = orderObj ? orderObj.status : 'active';
        
        activeOrders.push({
          orderId: orderId,
          order: orderObj,
          partnerCode: partnerCode || 'None',
          partnerName: partnerName,
          lastMsg: lastMsg,
          status: status
        });
      }
    }
    
    // 5. Render Badge in Sidebar
    const badgeId = isCS ? 'badge-cs-my-cases' : 'badge-ss-my-cases';
    const badgeEl = document.getElementById(badgeId);
    if (badgeEl) {
      if (activeOrders.length > 0) {
        badgeEl.textContent = activeOrders.length;
        badgeEl.style.display = 'inline-block';
      } else {
        badgeEl.style.display = 'none';
      }
    }
    
    if (activeOrders.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;padding:32px;color:var(--text-s);">No active staff coordination chats.</td></tr>`;
      return;
    }
    
    tbody.innerHTML = activeOrders.map(x => {
      let statusBadgeColor = 'var(--text-s)';
      if (x.status === 'pending') statusBadgeColor = 'var(--amber)';
      else if (x.status === 'accepted' || x.status === 'in_progress') statusBadgeColor = 'var(--cyan)';
      else if (x.status === 'completed') statusBadgeColor = 'var(--green)';
      else if (x.status === 'cancelled') statusBadgeColor = 'var(--red)';
      
      return `<tr style="cursor:pointer;" onclick="openOrderModal('${x.orderId}')">
        <td style="color:var(--cyan);font-family:monospace;font-weight:600;">${x.orderId}</td>
        <td style="font-weight:600;color:#fff;">${x.partnerName} <span style="font-family:monospace;font-size:0.7rem;color:var(--text-s);">(${x.partnerCode})</span></td>
        <td style="font-style:italic;color:var(--text-m);max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${x.lastMsg}</td>
        <td><span class="adm-badge" style="background:rgba(255,255,255,0.05);color:${statusBadgeColor};border:1px solid rgba(255,255,255,0.08);">${x.status.toUpperCase()}</span></td>
        <td>
          <button class="adm-btn adm-btn-primary" style="padding:6px 12px;font-size:0.75rem;background:linear-gradient(135deg,#00f5ff,#00b2fe) !important;color:#050810 !important;box-shadow:none !important;" 
            onclick="event.stopPropagation(); supportViewViolationChat('${x.orderId}'); setTimeout(() => switchReviewTab('internal'), 200);">
            💬 Enter Chat
          </button>
        </td>
      </tr>`;
    }).join('');
    
  } catch (e) {
    console.error('[RenderMyCasesError]', e);
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;padding:32px;color:var(--red);">Error loading staff chats: ${e.message}</td></tr>`;
  }
};

