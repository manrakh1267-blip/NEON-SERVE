const fs = require('fs');
let text = fs.readFileSync('c:\\NEON SERVE\\admin.js', 'utf8');

const targetStr = `return \`<tr class='adm-order-row' style='cursor:pointer' onclick='openOrderModal("${o.id}")'>
          <td style='font-family:monospace;font-size:.8rem;color:var(--cyan)'>${o.id}</td>
          <td style='font-weight:600;color:var(--text-p)'>${o.customerName || o.customer || '�'}</td>
          <td>${o.icon || '??'} ${o.service}</td>
          <td style='font-weight:600;color:${isPending?'var(--amber)':'var(--cyan)'}'>${isPending ? '? Unassigned' : o.smName}</td>
          <td><span class='adm-status adm-status-${o.status}'>${cap(o.status)}</span></td>
          <td style='font-size:.82rem;color:var(--text-m)'>${o.date}${o.time && o.time !== '�' ? ' � ' + o.time : ''}</td>
        </tr>\`;`;

const replacementStr = `return \`
        <tr class='adm-order-row' style='cursor:pointer' onclick='openOrderModal("${o.id}")'>
          <td style='font-family:monospace;font-size:.8rem;color:var(--cyan)'>${o.id}</td>
          <td style='font-weight:600;color:var(--text-p)'>${o.customerName || o.customer || '�'}</td>
          <td>${o.icon || '??'} ${o.service}</td>
          <td style='font-weight:600;color:${isPending?'var(--amber)':'var(--cyan)'}'>${isPending ? '? Unassigned' : o.smName}</td>
          <td><span class='adm-status adm-status-${o.status}'>${cap(o.status)}</span></td>
          <td style='font-size:.82rem;color:var(--text-m)'>${o.date}${o.time && o.time !== '�' ? ' � ' + o.time : ''}</td>
          <td><button class="adm-action-btn" style="padding:4px 8px;font-size:11px;" onclick="event.stopPropagation(); window.toggleAudit('${o.id}')">Audit Trail</button></td>
        </tr>
        <tr id="audit-row-${o.id}" style="display:none;background:rgba(255,255,255,0.02);border-bottom:1px solid var(--border);">
          <td colspan="7" style="padding:16px;">
            <div id="audit-content-${o.id}" style="font-size:13px;line-height:1.5;">Computing...</div>
          </td>
        </tr>\`;`;

let newText = text;
if (text.includes(targetStr)) {
  newText = text.replace(targetStr, replacementStr);
  console.log("Replacement successful.");
} else {
  // try without exact match
  const regex = /return `<tr class='adm-order-row'[\s\S]*?<\/tr>`;/;
  const match = text.match(regex);
  if (match) {
    newText = text.replace(regex, replacementStr);
    console.log("Regex replacement successful.");
  } else {
    console.log("Could not find target block.");
  }
}

// Now inject the window.toggleAudit function at the end
const toggleLogic = `
window.toggleAudit = async function(orderId) {
  const row = document.getElementById('audit-row-' + orderId);
  const content = document.getElementById('audit-content-' + orderId);
  if (!row || !content) return;
  
  if (row.style.display === 'none') {
    row.style.display = 'table-row';
    content.innerHTML = '<span style="color:var(--adm-text-muted);">Loading audit logic...</span>';
    
    // Compute logic
    const orders = await getAllOrders();
    const o = orders.find(x => x.id === orderId);
    if (!o) { content.innerHTML = 'Order not found.'; return; }
    
    const servicemen = await getAllServicemen();
    
    const svcName  = (o.service || '').replace(/^[^\w]+/, '').trim();
    const orderType = (o.type || '').toLowerCase();
    const isInstant  = orderType.includes('instant') || orderType.includes('?');
    const isStandard = !isInstant;

    const allSMs = servicemen.filter(s => s.status === 'active');
    const step1 = allSMs.filter(s =>
      s.spec && svcName.toLowerCase().includes(s.spec.toLowerCase()) ||
      s.spec && s.spec.toLowerCase().includes(svcName.toLowerCase().split(' ')[0])
    );
    const step2 = step1.filter(s => s.pincs && o.pincode && s.pincs.includes(o.pincode));
    const pool = isInstant ? step2 : step2.filter(s => s.slots && o.time && s.slots.includes(o.time));

    if (!pool.length) {
      content.innerHTML = \`<div style="padding:14px 16px;border-radius:12px;background:rgba(255,77,77,.06);border:1px solid rgba(255,77,77,.2);color:#ff6b6b;">
        ?? No serviceman matched Spec + Pincode\${isStandard ? ' + Time Slot' : ''} for this order.
      </div>\`;
      return;
    }

    const smStats = {};
    pool.forEach(s => {
      const smOrds = orders.filter(ord => ord.smId === s.id);
      smStats[s.id] = {
        completed:   smOrds.filter(ord => ord.status === 'completed').length,
        stdActive:   smOrds.filter(ord => (ord.type||'').includes('Standard') && ['pending','assigned','accepted_by_sm'].includes(ord.status)).length,
        ipActive:    smOrds.filter(ord => ((ord.type||'').includes('Instant') || (ord.type||'').includes('Priority') || (ord.type||'').includes('?') || (ord.type||'').includes('??')) && ['pending','assigned','accepted_by_sm'].includes(ord.status)).length,
      };
    });

    const eligible = isStandard ? pool.filter(s => (smStats[s.id]?.stdActive || 0) < 2) : pool;

    const sorted = [...eligible].sort((a, b) => {
      const ca = smStats[a.id]?.completed || 0, cb = smStats[b.id]?.completed || 0;
      if (ca !== cb) return ca - cb;
      const ia = smStats[a.id]?.ipActive || 0, ib = smStats[b.id]?.ipActive || 0;
      if (ia !== ib) return ia - ib;
      return (b.rating || 0) - (a.rating || 0);
    });

    let html = \`<div style="margin-bottom:12px;font-weight:600;color:var(--text-p);">Total Active Servicemen: \${allSMs.length}</div>\`;
    
    html += '<div style="display:flex;flex-direction:column;gap:8px;">';
    
    allSMs.forEach(s => {
      const stat = smStats[s.id] || {completed:0, stdActive:0, ipActive:0};
      let rBadge = '<span style="color:#ff6b6b;font-weight:600;">Skipped</span>';
      let rReason = '';
      
      if (!step1.includes(s)) rReason = 'Spec mismatch (Needs ' + svcName + ')';
      else if (!step2.includes(s)) rReason = 'Pincode mismatch (' + o.pincode + ')';
      else if (!pool.includes(s)) rReason = 'Time Slot mismatch (' + o.time + ')';
      else if (!eligible.includes(s)) rReason = 'Standard Queue Full (2 active)';
      else if (sorted[0] && sorted[0].id === s.id) {
        rBadge = '<span style="color:#00ff88;font-weight:700;">Assigned</span>';
        rReason = 'Matched best criteria';
      } else {
        rBadge = '<span style="color:var(--amber);font-weight:600;">Eligible</span>';
        rReason = 'Outranked by ' + (sorted[0]?.name || 'another');
      }

      html += \`<div style="display:flex;justify-content:space-between;align-items:center;background:rgba(255,255,255,0.03);padding:10px 14px;border-radius:8px;">
        <div style="flex:1;">
          <div style="font-weight:600;color:var(--cyan);">\${s.name} <span style="font-size:11px;color:var(--adm-text-muted);">(\${s.spec || 'None'})</span></div>
          <div style="font-size:11px;color:var(--text-m);margin-top:4px;">?O \${stat.completed} ?' \${stat.stdActive} " \${stat.ipActive}</div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:12px;">\${rBadge}</div>
          <div style="font-size:11px;color:var(--adm-text-muted);margin-top:4px;">\${rReason}</div>
        </div>
      </div>\`;
    });
    html += '</div>';
    
    content.innerHTML = html;
  } else {
    row.style.display = 'none';
  }
};
`;

if (!newText.includes('window.toggleAudit')) {
  newText += "\n" + toggleLogic;
}

fs.writeFileSync('c:\\NEON SERVE\\admin.js', newText, 'utf8');
