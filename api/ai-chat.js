/* ============================================================
   NeonServe — AI Admin Chat Assistant (Vercel Serverless Function)

   - Rule-based chat assistant for the admin panel
   - Loaded with full NeonServe business context
   - Matches intent and generates deterministic responses (No API Key Required)
   ============================================================ */

'use strict';

const SUPABASE_URL = 'https://scabvygsdaibzpoeonsm.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNjYWJ2eWdzZGFpYnpwb2VvbnNtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY1NzQ0NzcsImV4cCI6MjA5MjE1MDQ3N30.SdPSAA--6aq_mDc0s1e-PFUzezhinEoI_8hZqvJUfzE';

function json(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.end(JSON.stringify(body));
}

async function sbFetch(table, select, extraParams = {}) {
  try {
    const url = new URL(`${SUPABASE_URL}/rest/v1/${encodeURIComponent(table)}`);
    url.searchParams.set('select', select);
    for (const [k, v] of Object.entries(extraParams)) url.searchParams.set(k, v);
    const r = await fetch(url.toString(), {
      headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` },
    });
    const text = await r.text();
    if (!r.ok) return [];
    return JSON.parse(text) || [];
  } catch { return []; }
}

function processLocalChat(userMsg, data) {
  const msg = userMsg.toLowerCase();
  let reply = "";

  if (msg.includes('summary') || msg.includes('today')) {
    reply = `### 📊 Business Summary\n\n`;
    reply += `- **Total Recent Orders:** ${data.totalOrders}\n`;
    reply += `- **Pending Orders:** ${data.pendingOrders}\n`;
    reply += `- **Completed Orders:** ${data.completedOrders}\n`;
    reply += `- **Total Commission Revenue:** ₹${data.totalRevenue.toFixed(2)}\n`;
    reply += `- **Active Servicemen:** ${data.activeServicemen} / ${data.servicemen.length}\n`;
  } 
  else if (msg.includes('risk') || msg.includes('underperforming') || msg.includes('violation')) {
    reply = `### ⚠️ Risk Monitoring\n\n`;
    const riskSm = data.servicemen.filter(s => {
      const violations = data.chatViolations.filter(v => (v.sender_id || v.senderId) === s.id).length;
      const rejections = data.orders.filter(o => o.smId === s.id && Array.isArray(o.rejectionLog) && o.rejectionLog.length > 0).length;
      return violations > 0 || rejections > 1;
    });

    if (riskSm.length === 0) {
      reply += `✅ **Good News!** No high-risk servicemen detected currently based on chat violations or frequent rejections.`;
    } else {
      reply += `The following servicemen have flagged chat violations or frequent job rejections:\n`;
      riskSm.forEach(s => {
        reply += `- **${s.name}** (ID: ${s.id})\n`;
      });
      reply += `\n**Recommendation:** Monitor their activity in the Chat Safety Panel and consider temporarily suspending their account if violations continue.`;
    }
  }
  else if (msg.includes('top performance') || msg.includes('top performing') || msg.includes('growth')) {
    reply = `### 📈 Top Performance Insights\n\n`;
    reply += `**🔥 Most Popular Services:**\n`;
    const svcs = data.topServices.split(', ');
    svcs.forEach(s => reply += `- ${s}\n`);
    
    reply += `\n**📍 Best Performing Cities:**\n`;
    const cities = data.topCities.split(', ');
    cities.forEach(c => reply += `- ${c}\n`);

    reply += `\n**Growth Tip:** Consider running targeted marketing campaigns in your best-performing cities or offering bundle deals on your top services.`;
  }
  else if (msg.includes('pending') || msg.includes('waiting')) {
    reply = `### ⏰ Pending Orders\n\n`;
    const pending = data.orders.filter(o => ['pending', 'assigned'].includes((o.status || '').toLowerCase()));
    
    if (pending.length === 0) {
      reply += `✅ **All caught up!** There are no pending or unaccepted orders right now.`;
    } else {
      reply += `You currently have **${pending.length}** pending orders.\n\n`;
      pending.slice(0, 5).forEach(o => {
        reply += `- **Order ${o.id}**: ${o.service} in ${o.area || o.pincode} (Status: ${o.status})\n`;
      });
      if (pending.length > 5) reply += `\n*(Showing 5 oldest pending orders. View the Orders tab for the full list).*`;
      
      reply += `\n\n**Action:** Use the Assignment Tracker to see why servicemen are skipping these orders.`;
    }
  }
  else if (msg.includes('workload') || msg.includes('automation') || msg.includes('reduce')) {
    reply = `### 🤖 Reducing Admin Workload\n\nHere are the top ways to automate NeonServe operations:\n\n`;
    reply += `1. **Rely on Auto-Assignment:** Ensure your servicemen have accurate PIN codes and slots defined so the system routes jobs automatically without manual admin intervention.\n`;
    reply += `2. **Monitor the 'Chat Safety' Panel:** Rather than reading all chats, only look at the flags generated by the safety monitor.\n`;
    reply += `3. **B2B Job Automation:** Direct Hostels and PGs to use their dedicated portals so you don't have to manually log their bulk requests.\n`;
  }
  else if (msg.includes('warning message') || msg.includes('draft')) {
    reply = `### ✉️ Warning Message Draft\n\n`;
    reply += `*You can copy and paste this directly to the serviceman:*\n\n`;
    reply += `> "Hello, we noticed that you have recently rejected or failed to accept multiple job assignments. Please note that frequent rejections negatively impact customer experience and your profile rating on NeonServe. If this continues, your account may face temporary suspension. Please update your availability slots if you are currently busy."`;
  }
  else {
    // Fallback logic
    reply = `I am your **Smart Rule-Based Assistant**. I am currently running offline without external APIs.\n\nI can instantly analyze your data. Try asking me for:\n- 📊 Today's Summary\n- ⚠️ Risky Servicemen\n- 📈 Top Performance\n- ⏰ Pending Orders\n- 🤖 Reduce My Workload\n- ✉️ Draft Warning Message`;
  }

  return reply;
}

module.exports = async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.statusCode = 200;
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    return json(res, 405, { error: 'Method not allowed' });
  }

  try {
    let body = {};
    try {
      if (typeof req.body === 'object') {
        body = req.body;
      } else {
        const chunks = [];
        for await (const chunk of req) chunks.push(chunk);
        body = JSON.parse(Buffer.concat(chunks).toString());
      }
    } catch { body = {}; }

    const messages = Array.isArray(body.messages) ? body.messages : [];
    const userMessage = messages[messages.length - 1]?.content || '';

    if (!userMessage) {
      return json(res, 400, { error: 'No message provided.' });
    }

    // --- Fetch live data snapshot from Supabase ---
    const [orders, customers, servicemen, chatViolations] = await Promise.all([
      sbFetch('orders', 'id,service,type,status,createdAt,date,area,pincode,smId,smName,customerId,customerName,rejectionLog,price,commission', { order: 'createdAt.desc', limit: '200' }),
      sbFetch('customers', 'id,name,email,phone,area,createdAt', { order: 'createdAt.desc', limit: '100' }),
      sbFetch('servicemen', 'id,name,spec,status,area,phone,rating,completedJobs,createdAt', {}),
      sbFetch('chat_violations', 'id,created_at,type,sender_role,sender_id,senderId,order_id,keyword,message,blocked_message', { order: 'created_at.desc', limit: '50' }),
    ]);

    // Compute quick summary stats
    const totalOrders = orders.length;
    const completedOrders = orders.filter(o => (o.status || '').toLowerCase() === 'completed').length;
    const pendingOrders = orders.filter(o => ['pending', 'assigned', 'accepted'].includes((o.status || '').toLowerCase())).length;
    const totalRevenue = orders.reduce((s, o) => s + (parseFloat(o.commission) || 0), 0);
    const activeServicemen = servicemen.filter(s => (s.status || '').toLowerCase() === 'active').length;

    // Top services
    const svcCount = {};
    for (const o of orders) {
      const k = o.service || 'Unknown';
      svcCount[k] = (svcCount[k] || 0) + 1;
    }
    const topServices = Object.entries(svcCount).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([k, v]) => `${k}: ${v}`).join(', ');

    // City breakdown
    const cityCount = {};
    for (const o of orders) {
      const c = o.area || 'Unknown';
      cityCount[c] = (cityCount[c] || 0) + 1;
    }
    const topCities = Object.entries(cityCount).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([k, v]) => `${k}: ${v}`).join(', ');

    // Process intent deterministically
    const reply = processLocalChat(userMessage, {
      orders, customers, servicemen, chatViolations,
      totalOrders, completedOrders, pendingOrders, totalRevenue, activeServicemen,
      topServices, topCities
    });

    return json(res, 200, { reply });

  } catch (e) {
    return json(res, 500, { error: e?.message || String(e) });
  }
};
