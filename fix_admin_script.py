import codecs

new_content = r'''      // Refresh SM grid & badge counts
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

  setTxt('pv-avatar', fname ? fname[0].toUpperCase() : '?');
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
  document.getElementById('cust-modal-close').addEventListener('click',  () => document.getElementById('cust-modal').classList.add('hidden'));
  document.getElementById('sm-modal-close').addEventListener('click',    () => document.getElementById('sm-modal').classList.add('hidden'));
  document.getElementById('order-modal-close').addEventListener('click', () => document.getElementById('order-modal').classList.add('hidden'));
  document.getElementById('hostel-modal-close').addEventListener('click',() => document.getElementById('hostel-modal').classList.add('hidden'));

  // Click outside to close
  ['cust-modal','sm-modal','order-modal','hostel-modal'].forEach(id => {
    document.getElementById(id).addEventListener('click', e => {
      if (e.target.id === id) e.target.classList.add('hidden');
    });
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      ['cust-modal','sm-modal','order-modal','hostel-modal'].forEach(id => document.getElementById(id).classList.add('hidden'));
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
      el.textContent = '⏳ Expired (Auto-Reassigning...)';
    } else {
      const m = Math.floor(diff / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      el.textContent = `⏳ Accepts in ${m}:${s.toString().padStart(2, '0')}`;
    }
  });
}, 1000);

/* ================================================================
   COMMISSION REVENUE PANEL
================================================================ */
async function renderRevenue() {
  if (typeof NSStore === 'undefined' || !NSStore.getCommissions) return;

  const [commissions, orders, sms] = await Promise.all([
    NSStore.getCommissions(),
    getAllOrders(),
    getAllServicemen()
  ]);

  const totalEarned    = commissions.reduce((s,c) => s + (c.commissionamount||0), 0);
  const totalPending   = commissions.filter(c=>c.status==='pending').reduce((s,c)=>s+(c.commissionamount||0),0);
  const totalCollected = commissions.filter(c=>c.status==='paid').reduce((s,c)=>s+(c.commissionamount||0),0);

  // Group by serviceman
  const bySmId = {};
  commissions.forEach(c => {
    if (!bySmId[c.smid]) bySmId[c.smid] = { name: c.smname, records: [] };
    bySmId[c.smid].records.push(c);
  });
  const smWithDues = Object.values(bySmId).filter(s => s.records.some(r => r.status === 'pending')).length;

  // Update summary cards
  const setText = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setText('rev-total-earned',    totalEarned.toFixed(2));
  setText('rev-total-pending',   totalPending.toFixed(2));
  setText('rev-total-collected', totalCollected.toFixed(2));
  setText('rev-sm-with-dues',    smWithDues);

  // Per-SM table
  const smTbody = document.getElementById('rev-sm-tbody');
  if (smTbody) {
    if (Object.keys(bySmId).length === 0) {
      smTbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:24px;color:var(--adm-text-muted);">No commission records yet.</td></tr>`;
    } else {
      smTbody.innerHTML = Object.entries(bySmId).map(([smId, { name, records }]) => {
        const smOrders   = orders.filter(o => o.smid === smId && o.status === 'completed');
        const svcValue   = smOrders.reduce((s,o) => s+(o.amount||0), 0);
        const totalComm  = records.reduce((s,c) => s+(c.commissionamount||0), 0);
        const paid       = records.filter(r=>r.status==='paid').reduce((s,c)=>s+(c.commissionamount||0),0);
        const pending    = records.filter(r=>r.status==='pending').reduce((s,c)=>s+(c.commissionamount||0),0);
        return `<tr>
          <td style="font-weight:600;">${name || smId}</td>
          <td>${smOrders.length}</td>
          <td>Rs${svcValue.toFixed(2)}</td>
          <td style="font-weight:700;">Rs${totalComm.toFixed(2)}</td>
          <td style="color:#00ff88;">Rs${paid.toFixed(2)}</td>
          <td style="color:${pending>0?'#ff6b6b':'var(--adm-text-muted)'};">Rs${pending.toFixed(2)}</td>
          <td><span style="padding:3px 10px;border-radius:99px;font-size:.7rem;font-weight:700;background:${pending>0?'rgba(255,77,77,.12)':'rgba(0,255,136,.1)'};color:${pending>0?'#ff6b6b':'#00ff88'}">${pending>0?'DUES PENDING':'CLEAR'}</span></td>
        </tr>`;
      }).join('');
    }
  }

  // All records table
  const allTbody = document.getElementById('rev-all-tbody');
  if (allTbody) {
    if (commissions.length === 0) {
      allTbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:24px;color:var(--adm-text-muted);">No commission records yet.</td></tr>`;
    } else {
      allTbody.innerHTML = commissions.map(c => `
        <tr>
          <td>Batch #${c.batchnumber||1}</td>
          <td style="font-weight:600;">${c.smname||c.smid}</td>
          <td>Rs${(c.totalserviceamount||0).toFixed(2)}</td>
          <td style="font-weight:700;">Rs${(c.commissionamount||0).toFixed(2)}</td>
          <td><span style="padding:3px 10px;border-radius:99px;font-size:.7rem;font-weight:700;background:${c.status==='pending'?'rgba(255,77,77,.12)':'rgba(0,255,136,.1)'};color:${c.status==='pending'?'#ff6b6b':'#00ff88'}">${c.status==='pending'?'UNPAID':'PAID'}</span></td>
          <td style="color:var(--adm-text-muted);">${c.createdat ? new Date(c.createdat).toLocaleDateString('en-IN') : '—'}</td>
          <td style="color:var(--adm-text-muted);">${c.paidat ? new Date(c.paidat).toLocaleDateString('en-IN') : '—'}</td>
        </tr>
      `).join('');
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
          <td>${o.icon || '🛠️'} ${o.service}<br>${typeBadge}</td>
          <td style='font-weight:600;color:${isPending?'var(--amber)':'var(--cyan)'}'>${isPending ? '⏳ Unassigned' : o.smName}</td>
          <td><span class='adm-status adm-status-${o.status}'>${cap(o.status)}</span></td>
          <td style='font-size:.82rem;color:var(--text-m)'>${o.date}${o.time && o.time !== '—' ? ' · ' + o.time : ''}</td>
          <td><button class="adm-btn-ghost" style="padding:4px 8px;font-size:0.75rem;" onclick="event.stopPropagation(); alert('Audit Logic Details:\\n\\nThis booking type is: ' + (o.type || 'Standard') + '\\n\\nThe intelligent model evaluates specialization, pincode, current standard job load, and ranks matching servicemen to pick the most optimal one.\\n\\nDetailed step-by-step audit logs will be available here soon.')">View Log</button></td>
        </tr>`;
      }).join('');
    }
  }
}
'''

with codecs.open('c:/NEON SERVE/admin.js', 'r', 'utf-8') as f:
    lines = f.readlines()

start_idx = -1
end_idx = -1
for i, l in enumerate(lines):
    if '          <span class="adm-status adm-status-active">Active</span>' in l:
        start_idx = i + 2  # Start just after the `      });` ending
    if '// Auto-load revenue when panel is navigated to' in l:
        end_idx = i - 1

if start_idx != -1 and end_idx != -1 and start_idx < end_idx:
    new_lines = lines[:start_idx] + [new_content + '\n'] + lines[end_idx:]
    with codecs.open('c:/NEON SERVE/admin.js', 'w', 'utf-8') as f:
        f.writelines(new_lines)
    print(f"Fixed from {start_idx} to {end_idx}")
else:
    print(f"Failed to find boundary: {start_idx} {end_idx}")
