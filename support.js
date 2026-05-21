let currentEmployee = null;
let allOrders = [];
let allMessages = [];
let allServicemen = [];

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
  const pending = allOrders.filter(o => o.status === 'completed' && !o.support_feedback_done);
  
  if (pending.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding: 24px; color: var(--text-s);">No pending feedback calls</td></tr>';
    return;
  }
  
  tbody.innerHTML = pending.map(o => `<tr>
    <td style="color:var(--cyan);font-family:monospace;font-weight:600;">${o.id}</td>
    <td style="font-weight:600;color:#fff;">${o.customerName || 'Unknown'}</td>
    <td>${o.service || '—'}</td>
    <td style="font-size:0.8rem;color:var(--text-s);">${o.date || '—'}</td>
    <td><button class="adm-btn adm-btn-primary" style="padding:6px 12px;font-size:0.75rem;" onclick="markFeedbackDone('${o.id}')">✓ Mark Done</button></td>
  </tr>`).join('');
}

async function markFeedbackDone(orderId) {
  const success = await NSStore.markOrderFeedbackDone(orderId);
  if (success) {
    showToast('Feedback call marked as complete!', 'success');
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
    return `<tr>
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
    if (m.senderType !== 'customer') return false;
    const txt = (m.content || '').toLowerCase();
    return badWords.some(bw => txt.includes(bw));
  });
  
  if (violations.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; padding: 24px; color: var(--text-s);">No chat violations detected</td></tr>';
    return;
  }
  
  tbody.innerHTML = violations.map(m => {
    const order = allOrders.find(o => o.id === m.orderId) || {};
    return `<tr>
      <td style="color:var(--cyan);font-family:monospace;font-weight:600;">${m.orderId}</td>
      <td style="font-weight:600;color:#fff;">${order.customerName || 'Unknown'}</td>
      <td style="color:var(--red);max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${m.content}">${m.content}</td>
      <td style="font-size:0.8rem;color:var(--text-s);">${new Date(m.created_at || Date.now()).toLocaleDateString()}</td>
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
    if (m.senderType !== 'serviceman') return false;
    const txt = (m.content || '').toLowerCase();
    return badWords.some(bw => txt.includes(bw));
  });
  
  if (offdeals.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; padding: 24px; color: var(--text-s);">No off-deal attempts detected</td></tr>';
    return;
  }
  
  tbody.innerHTML = offdeals.map(m => {
    const order = allOrders.find(o => o.id === m.orderId) || {};
    return `<tr>
      <td style="font-weight:600;color:#fff;">${order.smName || m.senderId}</td>
      <td style="color:var(--cyan);font-family:monospace;font-weight:600;">${m.orderId}</td>
      <td style="color:var(--amber);max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${m.content}">${m.content}</td>
      <td style="font-size:0.8rem;color:var(--text-s);">${new Date(m.created_at || Date.now()).toLocaleDateString()}</td>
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
      html += `<tr>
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
