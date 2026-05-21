let currentEmployee = null;
let allOrders = [];
let allMessages = [];
let allServicemen = [];
let allCustomers = [];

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
  localStorage.removeItem('neon_employee');
  currentEmployee = null;
  showToast('Logged out successfully', 'info');
  initSupport();
}

function setupDashboard() {
  const isCS = currentEmployee.role === 'customer_support';
  const isSS = currentEmployee.role === 'serviceman_support';
  
  document.getElementById('emp-info').textContent = currentEmployee.username + ' • ' + (isCS ? 'Customer Support' : 'Serviceman Support');
  
  document.getElementById('nav-cs').style.display = isCS ? 'block' : 'none';
  document.getElementById('nav-ss').style.display = isSS ? 'block' : 'none';
  
  // Default tab
  if (isCS) {
    switchSupportTab('cs-feedback', document.querySelector('[data-tab="cs-feedback"]'));
  } else {
    switchSupportTab('ss-offdeal', document.querySelector('[data-tab="ss-offdeal"]'));
  }
  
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
  
  // Try fetching messages for chat analysis
  try {
    const { data } = await NSStore.supabase.from('messages').select('*').limit(500);
    allMessages = data || [];
  } catch (e) {
    console.error('Failed to fetch messages', e);
  }

  if (currentEmployee.role === 'customer_support') {
    renderCSFeedback();
    renderCSCancellations();
    renderCSViolations();
  } else {
    renderSSOffdeal();
    renderSSRejections();
    renderSSIssues();
  }

  if (!silent) {
    showToast('Data refreshed successfully', 'success');
  }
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
  const badWords = ['abuse', 'scam', 'fake', 'police', 'complain'];
  
  const violations = allMessages.filter(m => {
    if (m.senderrole !== 'customer') return false;
    const txt = (m.text || '').toLowerCase();
    return badWords.some(bw => txt.includes(bw));
  });
  
  if (violations.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; padding: 24px; color: var(--text-s);">No chat violations detected</td></tr>';
    return;
  }
  
  tbody.innerHTML = violations.map(m => {
    const order = allOrders.find(o => o.id === m.orderid) || {};
    return `<tr style="cursor:pointer;" onclick="openOrderModal('${m.orderid}')">
      <td style="color:var(--cyan);font-family:monospace;font-weight:600;">${m.orderid}</td>
      <td style="font-weight:600;color:#fff;">${order.customerName || 'Unknown'}</td>
      <td style="color:var(--red);max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${m.text}">${m.text}</td>
      <td style="font-size:0.8rem;color:var(--text-s);">${new Date(m.createdat || Date.now()).toLocaleDateString()}</td>
    </tr>`;
  }).join('');
}

// -----------------------------------------
// SERVICEMAN SUPPORT RENDERING
// -----------------------------------------
function renderSSOffdeal() {
  const tbody = document.getElementById('tbody-ss-offdeal');
  const badWords = ['gpay', 'phonepe', 'whatsapp', 'paytm', 'cash', 'number'];
  
  const offdeals = allMessages.filter(m => {
    if (m.senderrole !== 'serviceman') return false;
    const txt = (m.text || '').toLowerCase();
    return badWords.some(bw => txt.includes(bw));
  });
  
  if (offdeals.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; padding: 24px; color: var(--text-s);">No off-deal attempts detected</td></tr>';
    return;
  }
  
  tbody.innerHTML = offdeals.map(m => {
    const order = allOrders.find(o => o.id === m.orderid) || {};
    return `<tr style="cursor:pointer;" onclick="openOrderModal('${m.orderid}')">
      <td style="font-weight:600;color:#fff;">${order.smName || m.senderid}</td>
      <td style="color:var(--cyan);font-family:monospace;font-weight:600;">${m.orderid}</td>
      <td style="color:var(--amber);max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${m.text}">${m.text}</td>
      <td style="font-size:0.8rem;color:var(--text-s);">${new Date(m.createdat || Date.now()).toLocaleDateString()}</td>
    </tr>`;
  }).join('');
}

function renderSSRejections() {
  const tbody = document.getElementById('tbody-ss-rejections');
  const rejectedOrders = allOrders.filter(o => o.rejectionLog && o.rejectionLog.length > 0);
  
  if (rejectedOrders.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; padding: 24px; color: var(--text-s);">No rejections logged</td></tr>';
    return;
  }
  
  let html = '';
  rejectedOrders.forEach(o => {
    o.rejectionLog.forEach(r => {
      const sm = allServicemen.find(s => s.id === r.smId);
      html += `<tr style="cursor:pointer;" onclick="openOrderModal('${o.id}')">
        <td style="font-weight:600;color:#fff;">${sm ? sm.name : r.smId}</td>
        <td style="color:var(--cyan);font-family:monospace;font-weight:600;">${o.id}</td>
        <td style="color:var(--red);">${r.reason || 'No reason provided'}</td>
        <td style="font-size:0.8rem;color:var(--text-s);">${new Date(r.timestamp || Date.now()).toLocaleDateString()}</td>
      </tr>`;
    });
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
      <div style="width:58px;height:58px;border-radius:14px;background:rgba(0,245,255,.1);border:1px solid rgba(0,245,255,.2);display:flex;align-items:center;justify-content:center;font-size:1.8rem;flex-shrink:0">${o.icon || '🏠'}</div>
      <div style="flex:1">
        <div style="font-family:'Space Grotesk',sans-serif;font-size:1.1rem;font-weight:700;margin-bottom:4px;color:#fff;">${o.service}${o.issue ? ' — ' + o.issue : ''}</div>
        <div style="font-size:.75rem;color:var(--text-m);font-family:monospace;letter-spacing:.04em;margin-bottom:6px">${o.id}</div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <span style="padding:3px 11px;border-radius:99px;font-size:.7rem;font-weight:700;background:${sc.bg};color:${sc.color};border:1px solid ${sc.color}44">${cap(o.status)}</span>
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
        <div style="font-weight:700;font-size:1.1rem;color:var(--cyan)">₹${o.amount}</div>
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
  `;
  document.getElementById('order-modal').classList.remove('hidden');
};

window.closeOrderModal = function() {
  document.getElementById('order-modal').classList.add('hidden');
};
