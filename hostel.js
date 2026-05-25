
function hostelIconHTML(s, size) {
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

   NeonServe — hostel.js

   Hostel Partner Panel Logic

   ============================================================ */



/* ── 1. SESSION GUARD ── */

const HOSTEL = (() => {

  const raw = localStorage.getItem('ns_hostel_user');

  if (!raw) { window.location.href = '/hostel-login'; return null; }

  try { return JSON.parse(raw); } catch { window.location.href = '/hostel-login'; return null; }

})();

if (!HOSTEL) throw new Error('No session');



// Refresh session data from DB to prevent stale statuses (e.g., admin approvals)

window.addEventListener('DOMContentLoaded', async () => {

  if (HOSTEL) {

    const liveData = await NSStore.getHostelById(HOSTEL.id);

    if (liveData) {

      Object.assign(HOSTEL, liveData);

      localStorage.setItem('ns_hostel_user', JSON.stringify(HOSTEL));

      updatePlanChip();

      if(typeof updatePlanBanners === 'function') updatePlanBanners();

      // If student account, restrict UI

      if (HOSTEL.owner_name === 'STUDENT') {

        restrictStudentUI();

      }

    }

  }

});



function restrictStudentUI() {

  // Hide Profile, Plan, Rooms, and Portal nav items (sidebar + bottom nav)

  ['hnav-plan','hnav-profile','hnav-rooms','hnav-portal','hbn-plan','hbn-profile','hbn-rooms','hbn-portal'].forEach(id => {

    const el = document.getElementById(id);

    if (el) el.style.display = 'none';

  });

  // Also hide the topbar plan chip

  const chip = document.getElementById('topbar-plan-chip');

  if(chip) chip.style.display = 'none';

  // Replace welcome sub text

  const sub = document.getElementById('welcome-sub');

  if(sub) sub.textContent = 'Book services for your room directly.';

}



/* ── 2. STATE ── */

let PRICING = { monthly_per_room: 299, yearly_per_room: 249 };

let BOOKINGS = [];

let selectedPlan = 'monthly';

let isPG = HOSTEL && HOSTEL.id && HOSTEL.id.startsWith('PG-');

let roomCount = isPG ? 1 : Math.max(HOSTEL.rooms || 20, 20);

let selectedSvc = null;



/* ── 3. HELPERS ── */

function showToast(msg, type = 'success') {

  const t = document.getElementById('h-toast');

  t.textContent = (type === 'success' ? '✅ ' : '❌ ') + msg;

  t.className = `h-toast show ${type}`;

  setTimeout(() => { t.className = 'h-toast'; }, 3500);

}



function showPanel(name) {

  // Deactivate all panels

  document.querySelectorAll('.h-panel').forEach(p => p.classList.remove('active'));

  // Deactivate sidebar nav items

  document.querySelectorAll('.h-nav-item').forEach(b => b.classList.remove('active'));

  // Deactivate bottom nav items

  document.querySelectorAll('.h-bn-item').forEach(b => b.classList.remove('active'));



  const panel  = document.getElementById(`panel-${name}`);

  const navBtn = document.getElementById(`hnav-${name}`);

  const bnBtn  = document.getElementById(`hbn-${name}`);



  if (panel)  panel.classList.add('active');

  if (navBtn) navBtn.classList.add('active');

  if (bnBtn)  bnBtn.classList.add('active');



  const titles = { dashboard:'Dashboard', plan:'My Plan', book:'Book Service', requests:'My Requests', profile:'Profile', rooms:'Manage Rooms', portal:'Student Portal' };

  document.getElementById('topbar-title').textContent = titles[name] || name;



  // Scroll main content to top on panel switch (important on mobile)

  const mainEl = document.querySelector('.h-main');

  if (mainEl) mainEl.scrollTop = 0;

  window.scrollTo({ top: 0, behavior: 'smooth' });



  if (name === 'requests') loadRequests();

  if (name === 'plan')      renderPlanCards();

  if (name === 'dashboard') refreshDashboard();

  if (name === 'rooms')     loadRooms();

  if (name === 'portal')    loadPortalBranding();

}



/* ── STUDENT PORTAL BRANDING & FLYER GENERATION (NEW) ── */

let portalBrandingLoaded = false;

async function loadPortalBranding() {
  const portalUrlInput = document.getElementById('portal-url-text');
  const copyBtn = document.getElementById('portal-url-copy-btn');
  const logoFileInput = document.getElementById('portal-logo-file');
  const logoUrlInput = document.getElementById('portal-logo-url');
  const colorPicker = document.getElementById('portal-brand-color');
  const colorText = document.getElementById('portal-brand-color-text');
  const welcomeMsgInput = document.getElementById('portal-welcome-message');
  const saveBtn = document.getElementById('portal-save-branding-btn');
  const printBtn = document.getElementById('portal-print-flyer-btn');

  // Compute portal URL
  const portalUrl = `${window.location.origin}/h/${HOSTEL.id}`;
  if (portalUrlInput) portalUrlInput.value = portalUrl;

  // Setup copy action
  if (copyBtn) {
    copyBtn.onclick = () => {
      navigator.clipboard.writeText(portalUrl).then(() => {
        showToast('Portal link copied to clipboard!');
      }).catch(err => {
        showToast('Failed to copy. Please copy manually.', 'error');
      });
    };
  }

  // Fetch current branding configurations
  try {
    const branding = await NSStore.getHostelBranding(HOSTEL.id);
    
    if (logoUrlInput) logoUrlInput.value = branding.logo_url || '';
    if (colorPicker) colorPicker.value = branding.brand_color || '#ffb300';
    if (colorText) colorText.value = branding.brand_color || '#ffb300';
    if (welcomeMsgInput) welcomeMsgInput.value = branding.welcome_message || '';
    
    updatePortalPreview({
      logo_url: branding.logo_url || '',
      brand_color: branding.brand_color || '#ffb300',
      welcome_message: branding.welcome_message || ''
    });

  } catch (e) {
    console.error('Error loading portal branding:', e);
  }

  // Bind change listeners once
  if (!portalBrandingLoaded) {
    portalBrandingLoaded = true;

    // File input change with client-side compression to avoid hitting DB limits
    logoFileInput?.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        if (logoUrlInput) logoUrlInput.value = 'Compressing image...';
        const reader = new FileReader();
        reader.onload = (event) => {
          const img = new Image();
          img.onload = () => {
            try {
              const canvas = document.createElement('canvas');
              const maxDim = 200; // 200px is perfect for a 42px header logo
              let width = img.width;
              let height = img.height;
              
              if (width > height) {
                if (width > maxDim) {
                  height = Math.round((height * maxDim) / width);
                  width = maxDim;
                }
              } else {
                if (height > maxDim) {
                  width = Math.round((width * maxDim) / height);
                  height = maxDim;
                }
              }
              
              canvas.width = width;
              canvas.height = height;
              const ctx = canvas.getContext('2d');
              ctx.drawImage(img, 0, 0, width, height);
              
              // Compress as 75% quality JPEG
              const compressedBase64 = canvas.toDataURL('image/jpeg', 0.75);
              if (logoUrlInput) {
                logoUrlInput.value = compressedBase64;
                logoUrlInput.dispatchEvent(new Event('input'));
              }
            } catch (err) {
              console.error('Image compression failed:', err);
              if (logoUrlInput) {
                logoUrlInput.value = event.target.result;
                logoUrlInput.dispatchEvent(new Event('input'));
              }
            }
          };
          img.onerror = () => {
            if (logoUrlInput) {
              logoUrlInput.value = event.target.result;
              logoUrlInput.dispatchEvent(new Event('input'));
            }
          };
          img.src = event.target.result;
        };
        reader.readAsDataURL(file);
      }
    });

    // Logo URL input change
    logoUrlInput?.addEventListener('input', () => triggerPreviewUpdate());

    // Color picker change
    colorPicker?.addEventListener('input', (e) => {
      if (colorText) colorText.value = e.target.value;
      triggerPreviewUpdate();
    });

    // Color text input change
    colorText?.addEventListener('input', (e) => {
      let val = e.target.value.trim();
      if (val.startsWith('#') && val.length === 7) {
        if (colorPicker) colorPicker.value = val;
        triggerPreviewUpdate();
      }
    });

    // Welcome message change
    welcomeMsgInput?.addEventListener('input', () => triggerPreviewUpdate());

    // Save branding button click
    saveBtn?.addEventListener('click', async () => {
      saveBtn.disabled = true;
      saveBtn.textContent = 'Saving Portal Branding...';

      const brandingData = {
        logo_url: logoUrlInput ? logoUrlInput.value.trim() : '',
        brand_color: colorPicker ? colorPicker.value : '#ffb300',
        welcome_message: welcomeMsgInput ? welcomeMsgInput.value.trim() : ''
      };

      try {
        const success = await NSStore.updateHostelBranding(HOSTEL.id, brandingData);
        if (success) {
          showToast('Portal branding saved successfully!', 'success');
          updatePortalPreview(brandingData);
          
          // Sync local storage state with the updated address
          try {
            const updatedHostel = await NSStore.getHostelById(HOSTEL.id);
            if (updatedHostel) {
              Object.assign(HOSTEL, updatedHostel);
              localStorage.setItem('ns_hostel_user', JSON.stringify(HOSTEL));
            }
          } catch (syncErr) {
            console.error('Failed to sync local session:', syncErr);
          }
        } else {
          showToast('Could not save portal branding. Try again.', 'error');
        }
      } catch (err) {
        showToast('Error saving branding: ' + err.message, 'error');
      }
      saveBtn.disabled = false;
      saveBtn.innerHTML = `<svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg> Save Portal Branding`;
    });

    // Poster Print button click
    printBtn?.addEventListener('click', () => {
      const activeWelcome = welcomeMsgInput ? welcomeMsgInput.value.trim() : '';
      const activeLogo = logoUrlInput ? logoUrlInput.value.trim() : '';
      const activeColor = colorPicker ? colorPicker.value : '#ffb300';
      
      const printName = document.getElementById('print-hostel-name');
      const printId = document.getElementById('print-hostel-id');
      const printWelcome = document.getElementById('print-welcome-message');
      const printUrl = document.getElementById('print-portal-url');
      const printQr = document.getElementById('print-qr-code-img');

      if (printName) printName.textContent = HOSTEL.name || 'Hostel Portal';
      if (printId) printId.textContent = `Hostel ID: ${HOSTEL.id}`;
      if (printWelcome) {
        printWelcome.textContent = activeWelcome || `Report electrical, plumbing, carpentry, or AC issues directly to our maintenance team. Scan the QR code below to access your portal instantly.`;
      }
      if (printUrl) printUrl.textContent = portalUrl;

      if (printQr) {
        printQr.src = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(portalUrl)}`;
        printQr.onload = () => {
          window.print();
        };
      } else {
        window.print();
      }
    });
  }
}

function triggerPreviewUpdate() {
  const logoUrlInput = document.getElementById('portal-logo-url');
  const colorPicker = document.getElementById('portal-brand-color');
  const welcomeMsgInput = document.getElementById('portal-welcome-message');

  updatePortalPreview({
    logo_url: logoUrlInput ? logoUrlInput.value.trim() : '',
    brand_color: colorPicker ? colorPicker.value : '#ffb300',
    welcome_message: welcomeMsgInput ? welcomeMsgInput.value.trim() : ''
  });
}

function updatePortalPreview(branding) {
  const welcomeEl = document.getElementById('portal-preview-welcome');
  const previewImg = document.getElementById('portal-preview-img');
  const monogramEl = document.getElementById('portal-preview-monogram');
  const previewName = document.getElementById('portal-preview-name');
  const previewButton = document.getElementById('portal-preview-button');
  const accentBar = document.getElementById('portal-preview-accent-bar');

  // Update welcome message
  if (welcomeEl) {
    welcomeEl.textContent = branding.welcome_message || 'Facing a room issue? Report it instantly.';
  }

  // Update hostel name
  if (previewName) {
    previewName.textContent = HOSTEL.name || 'Star Hostel';
  }

  // Update accent theme elements in preview
  const primaryColor = branding.brand_color || '#ffb300';
  if (accentBar) accentBar.style.backgroundColor = primaryColor;
  if (previewButton) previewButton.style.backgroundColor = primaryColor;

  if (monogramEl) {
    monogramEl.style.color = primaryColor;
    monogramEl.style.borderColor = primaryColor.includes('rgba') ? primaryColor : `${primaryColor}4D`;
    monogramEl.style.backgroundColor = primaryColor.includes('rgba') ? primaryColor : `${primaryColor}1A`;
    monogramEl.textContent = (HOSTEL.name || 'H').charAt(0).toUpperCase();
  }

  // Update logo image preview
  if (branding.logo_url) {
    if (previewImg) {
      previewImg.src = branding.logo_url;
      previewImg.style.display = 'block';
    }
    if (monogramEl) monogramEl.style.display = 'none';
  } else {
    if (previewImg) {
      previewImg.src = '';
      previewImg.style.display = 'none';
    }
    if (monogramEl) monogramEl.style.display = 'flex';
  }
}



function fmtDate(iso) {

  if (!iso) return '—';

  return new Date(iso).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' });

}



function statusBadge(s) {

  const map = { pending:'badge-pending', assigned:'badge-assigned', completed:'badge-completed' };

  return `<span class="badge ${map[s]||'badge-none'}">${s||'—'}</span>`;

}



/* ── 4. INIT SIDEBAR ── */

document.getElementById('sidebar-hostel-name').textContent = HOSTEL.name || 'Hostel';

document.getElementById('sidebar-hostel-id').textContent = HOSTEL.id || '—';



const hour = new Date().getHours();

const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

document.getElementById('welcome-greeting').textContent = `${greeting}, ${HOSTEL.name}! 👋`;

document.getElementById('welcome-sub').textContent = `Hostel ID: ${HOSTEL.id} · ${HOSTEL.city || 'NeonServe Partner'}`;



/* ── 5. PLAN CHIP & PG UI MODS ── */

if (isPG) {

  const roomsRow = document.querySelector('.rooms-row');

  if (roomsRow) roomsRow.style.display = 'none';

}

function updatePlanChip() {

  const chip = document.getElementById('topbar-plan-chip');

  if (!HOSTEL.plan || HOSTEL.plan === 'none') {

    chip.textContent = 'No Plan'; chip.className = 'h-plan-chip none';

  } else {

    chip.textContent = HOSTEL.plan === 'monthly' ? '🟡 Monthly' : '🏆 Yearly';

    chip.className = 'h-plan-chip';

  }

}

updatePlanChip();



/* ── 6. LOAD PRICING ── */

async function loadPricing() {

  try {

    if (typeof NSStore !== 'undefined' && NSStore.getHostelPricing) {

      PRICING = await NSStore.getHostelPricing();

    }

  } catch(e) {}

  renderPlanCards();

  updateTotal();

}



/* ── 7. PLAN CARDS ── */

function renderPlanCards() {

  const mo = PRICING.monthly_per_room || 299;

  const yr = PRICING.yearly_per_room  || 249;

  const saving = Math.round(((mo - yr) / mo) * 100);



  document.getElementById('pricing-cards-grid').innerHTML = `

    <div class="plan-card ${selectedPlan==='monthly'?'selected':''}" data-plan="monthly" id="card-monthly">

      <div class="plan-card-tag monthly">📅 Monthly</div>

      <div class="plan-price">₹${(mo * roomCount).toLocaleString('en-IN')}<span>/month</span></div>

      <div class="plan-per-room">₹${mo}/room · ${roomCount} room${roomCount>1?'s':''}</div>

      <ul class="plan-features">

        <li>All 4 service types</li>

        <li>Flexible cancellation</li>

        <li>Priority support</li>

      </ul>

      <div class="plan-radio"></div>

    </div>

    <div class="plan-card ${selectedPlan==='yearly'?'selected':''}" data-plan="yearly" id="card-yearly">

      <div class="plan-save-badge">Save ${saving}%</div>

      <div class="plan-card-tag yearly">🏆 Yearly</div>

      <div class="plan-price">₹${(yr * roomCount * 12).toLocaleString('en-IN')}<span>/year</span></div>

      <div class="plan-per-room">₹${yr}/room/month · ${roomCount} room${roomCount>1?'s':''}</div>

      <ul class="plan-features">

        <li>All 4 service types</li>

        <li>Best value — save ${saving}%</li>

        <li>Dedicated account manager</li>

        <li>Priority scheduling</li>

      </ul>

      <div class="plan-radio"></div>

    </div>

  `;



  document.querySelectorAll('.plan-card').forEach(card => {

    card.addEventListener('click', () => {

      selectedPlan = card.dataset.plan;

      renderPlanCards();

      updateTotal();

    });

  });

  updateTotal();

}



function updateTotal() {

  const mo = PRICING.monthly_per_room || 299;

  const yr = PRICING.yearly_per_room  || 249;

  let amt = selectedPlan === 'monthly' ? mo * roomCount : yr * roomCount * 12;

  document.getElementById('plan-total-amt').textContent = `₹${amt.toLocaleString('en-IN')}`;

  const suffix = selectedPlan === 'monthly' ? '/month' : '/year';

  document.getElementById('plan-total-row').querySelector('.label').textContent = `Total (${suffix})`;

}



/* ── 8. ROOMS COUNTER ── */

document.getElementById('rooms-inc').addEventListener('click', () => {

  if (isPG) return;

  roomCount = Math.min(roomCount + 1, 500);

  document.getElementById('rooms-val').textContent = roomCount;

  renderPlanCards();

  updateTotal();

});

document.getElementById('rooms-dec').addEventListener('click', () => {

  if (isPG) return;

  roomCount = Math.max(roomCount - 1, 20);

  document.getElementById('rooms-val').textContent = roomCount;

  renderPlanCards();

  updateTotal();

});

document.getElementById('rooms-val').textContent = roomCount;



/* ── 9. SUBSCRIBE & PAYMENT WORKFLOW ── */

document.getElementById('subscribe-btn').addEventListener('click', async () => {

  const btn = document.getElementById('subscribe-btn');

  btn.disabled = true; btn.textContent = 'Submitting…';

  try {

    if (HOSTEL.plan_end) {

      const currentEnd = new Date(HOSTEL.plan_end);

      if (currentEnd > new Date()) {

        alert("Don't worry! Your new subscription will start after your existing subscription completes.");

      }

    }



    // Stage 1: Request Plan

    const ok = await NSStore.updateHostel(HOSTEL.id, {

      plan: selectedPlan,

      rooms: roomCount,

      status: 'plan_requested'

    });

    if (ok) {

      HOSTEL.plan = selectedPlan;

      HOSTEL.rooms = roomCount;

      HOSTEL.status = 'plan_requested';

      localStorage.setItem('ns_hostel_user', JSON.stringify(HOSTEL));

      updatePlanChip();

      updatePlanBanners();

      showToast('Plan subscription request sent! Admin will review shortly.');

    } else { showToast('Could not update plan. Try again.', 'error'); }

  } catch(e) { showToast('Error: ' + e.message, 'error'); }

  btn.disabled = false;

  btn.innerHTML = `<svg viewBox="0 0 20 20" fill="currentColor" width="16"><path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg> Request Plan Subscription`;

});



window.selectPaymentMode = async function(mode) {

  if(mode === 'offline') {

    const ok = await NSStore.updateHostel(HOSTEL.id, { status: 'offline_verification' });

    if(ok) {

      HOSTEL.status = 'offline_verification';

      localStorage.setItem('ns_hostel_user', JSON.stringify(HOSTEL));

      updatePlanBanners();

      showToast('Offline payment selected. Waiting for Admin approval.');

    }

  } else {

    // Razorpay Online Integration

    if (typeof Razorpay === 'undefined') {

      // Dynamically load script if not present

      const script = document.createElement('script');

      script.src = 'https://checkout.razorpay.com/v1/checkout.js';

      script.onload = () => launchRazorpay();

      document.body.appendChild(script);

    } else {

      launchRazorpay();

    }

  }

};



function launchRazorpay() {

  const rate = HOSTEL.plan === 'monthly' ? (PRICING.monthly_per_room || 299) : (PRICING.yearly_per_room || 249);

  const totalAmount = HOSTEL.rooms * rate;

  

  const options = {

    key: "rzp_test_neon_serve_dummy", // Use your actual Razorpay Key ID

    amount: totalAmount * 100, // amount in paisa

    currency: "INR",

    name: "NeonServe B2B",

    description: `Subscription for ${HOSTEL.plan} plan (${HOSTEL.rooms} rooms)`,

    image: "/assets/ns-logo.jpeg",

    handler: async function (response) {

      // On Success

      showToast('Payment successful! Activating your plan...');

      // Mark as active directly upon online payment

      const ok = await NSStore.updateHostel(HOSTEL.id, { status: 'active' });

      if (ok) {

        HOSTEL.status = 'active';

        localStorage.setItem('ns_hostel_user', JSON.stringify(HOSTEL));

        updatePlanBanners();

        showToast('✅ Plan activated successfully!', 'success');

        setTimeout(() => location.reload(), 1500);

      } else {

        showToast('Payment received but failed to update status. Contact support.', 'error');

      }

    },

    prefill: {

      name: HOSTEL.name || "Hostel Partner",

      email: HOSTEL.owner_name + "@example.com",

      contact: HOSTEL.id.replace(/\D/g, '') || "9999999999"

    },

    theme: {

      color: "#00f5ff"

    }

  };

  const rzp1 = new Razorpay(options);

  rzp1.on('payment.failed', function (response){

    showToast('Payment Failed: ' + response.error.description, 'error');

  });

  rzp1.open();

}



/* ── 10. PLAN BANNERS ── */

function updatePlanBanners() {

  const plan = HOSTEL.plan;

  const status = HOSTEL.status;

  const isPlanActive = plan && plan !== 'none' && status === 'active';

  

  const bannerEl = document.getElementById('dash-plan-banner');

  const ppEl = document.getElementById('plan-panel-status');

  

  // Also handle the subscription button UI

  const subBtnContainer = document.getElementById('plan-total-row');



  if (isPlanActive) {

    const label = plan === 'monthly' ? 'Monthly Plan' : 'Yearly Plan';

    bannerEl.className = 'plan-status-banner active-plan';

    document.getElementById('dash-plan-title').textContent = `✅ ${label} Active`;

    document.getElementById('dash-plan-sub').textContent = `${HOSTEL.rooms || 20} rooms · Valid until ${fmtDate(HOSTEL.plan_end)}`;

    document.getElementById('dash-plan-badge').innerHTML = `<span class="badge badge-assigned">${label}</span>`;

    

    ppEl.className = 'plan-status-banner active-plan';

    document.getElementById('plan-panel-title').textContent = `✅ ${label} Active`;

    document.getElementById('plan-panel-sub').textContent = `${HOSTEL.rooms || 20} rooms · Valid until ${fmtDate(HOSTEL.plan_end)}`;

    

    // Show download invoice instead of subscribe

    if(subBtnContainer) subBtnContainer.innerHTML = `

      <div style="flex:1;">

        <div style="font-weight:700;font-size:1.1rem;color:#00ff88;">Plan Activated!</div>

        <div style="font-size:0.75rem;color:var(--text-m);">Your subscription is unlocked.</div>

      </div>

      <button class="h-btn h-btn-primary" onclick="downloadInvoice()">📥 Download Invoice</button>

    `;

  } 

  else if (status === 'plan_requested') {

    bannerEl.className = 'plan-status-banner pending-plan';

    document.getElementById('dash-plan-title').textContent = '⏳ Plan Requested';

    document.getElementById('dash-plan-sub').textContent = 'Waiting for Admin to accept your request.';

    document.getElementById('dash-plan-badge').innerHTML = '';

    

    ppEl.className = 'plan-status-banner pending-plan';

    document.getElementById('plan-panel-title').textContent = '⏳ Request Pending';

    document.getElementById('plan-panel-sub').textContent = 'We have received your subscription request. Admin will review it shortly.';

    

    if(subBtnContainer) subBtnContainer.innerHTML = `<div style="width:100%;text-align:center;color:var(--amber);font-weight:600;padding:10px;">Waiting for admin to accept your request...</div>`;

  }

  else if (status === 'payment_pending') {

    bannerEl.className = 'plan-status-banner pending-plan';

    document.getElementById('dash-plan-title').textContent = '💳 Payment Pending';

    document.getElementById('dash-plan-sub').textContent = 'Admin accepted your request. Please complete payment.';

    document.getElementById('dash-plan-badge').innerHTML = '';

    

    ppEl.className = 'plan-status-banner pending-plan';

    document.getElementById('plan-panel-title').textContent = '💳 Complete Payment';

    document.getElementById('plan-panel-sub').textContent = 'Choose a payment mode below to activate your plan.';

    

    if(subBtnContainer) subBtnContainer.innerHTML = `

      <div style="flex:1;">

        <div style="font-weight:700;font-size:1rem;color:var(--text-p);">Select Payment Mode</div>

      </div>

      <div style="display:flex;gap:12px;">

        <button onclick="selectPaymentMode('online')" style="padding:10px 20px;border-radius:10px;background:linear-gradient(135deg,rgba(0,245,255,0.1),rgba(0,255,136,0.1));border:1px solid rgba(0,245,255,0.3);color:var(--cyan);font-weight:600;font-size:0.9rem;cursor:pointer;transition:all 0.2s;">💳 Pay Online</button>

        <button onclick="selectPaymentMode('offline')" style="padding:10px 20px;border-radius:10px;background:rgba(255,255,255,0.05);border:1px solid var(--border);color:var(--text-pri);font-weight:600;font-size:0.9rem;cursor:pointer;transition:all 0.2s;">💵 Pay Offline</button>

      </div>

    `;

  }

  else if (status === 'offline_verification') {

    bannerEl.className = 'plan-status-banner pending-plan';

    document.getElementById('dash-plan-title').textContent = '🕒 Offline Payment Verification';

    document.getElementById('dash-plan-sub').textContent = 'Waiting for Admin to verify your offline payment.';

    document.getElementById('dash-plan-badge').innerHTML = '';

    

    ppEl.className = 'plan-status-banner pending-plan';

    document.getElementById('plan-panel-title').textContent = '🕒 Verifying Offline Payment';

    document.getElementById('plan-panel-sub').textContent = 'Admin is verifying your payment. Your plan will activate once approved.';

    

    if(subBtnContainer) subBtnContainer.innerHTML = `<div style="width:100%;text-align:center;color:var(--cyan);font-weight:600;padding:10px;">Offline payment submitted. Awaiting Admin approval...</div>`;

  }

  else {

    bannerEl.className = 'plan-status-banner no-plan';

    document.getElementById('dash-plan-title').textContent = 'No Active Plan';

    document.getElementById('dash-plan-sub').textContent = 'Subscribe to a plan to access all 4 services.';

    document.getElementById('dash-plan-badge').innerHTML = '';

    

    ppEl.className = 'plan-status-banner no-plan';

    document.getElementById('plan-panel-title').textContent = 'No Active Plan';

    document.getElementById('plan-panel-sub').textContent = 'Select a plan below to get started.';

    

    // Reset to default Subscribe button if elements exist

    // It's handled by the initial HTML, but if user switches states we'd need to re-render it.

    // Assuming page refresh for now.

  }

}

updatePlanBanners();



/* ── 11. MANAGE ROOMS ── */

async function loadRooms() {

  const tbody = document.getElementById('rooms-tbody');

  const countText = document.getElementById('rm-count-text');

  const totalRooms = parseInt(HOSTEL.rooms) || 0;

  if(countText) countText.textContent = totalRooms;



  if (!tbody) return;

  tbody.innerHTML = '<tr><td colspan="5" class="h-table-empty">Loading rooms...</td></tr>';

  

  try {

    const existingRooms = await NSStore.getHostelRooms(HOSTEL.id);

    

    if (totalRooms === 0) {

      tbody.innerHTML = '<tr><td colspan="5" class="h-table-empty">No rooms in your current plan. Please subscribe to a plan.</td></tr>';

      return;

    }



    let html = '';

    for (let i = 1; i <= totalRooms; i++) {

      const roomId = `${HOSTEL.id}-R${i}`;

      const existing = existingRooms.find(r => r.id === roomId);

      

      if (existing) {

        let displayName = existing.name || `Room ${i}`;

        if (displayName.startsWith(HOSTEL.name + ' - ')) {

          displayName = displayName.replace(HOSTEL.name + ' - ', '');

        }

        

        html += `

          <tr id="row-${roomId}">

            <td style="font-weight:600;">

              <span id="name-disp-${roomId}">${displayName}</span>

              <input type="text" id="name-input-${roomId}" class="h-input" value="${displayName}" style="display:none;width:120px;padding:4px 8px;font-size:12px;">

            </td>

            <td style="font-family:monospace;color:var(--cyan);">${existing.id}</td>

            <td style="font-family:monospace;letter-spacing:1px;">

              <span id="pass-disp-${roomId}">${existing.password}</span>

              <input type="text" id="pass-input-${roomId}" class="h-input" value="${existing.password}" style="display:none;width:100px;padding:4px 8px;font-size:12px;">

            </td>

            <td><span class="badge ${existing.status === 'active' ? 'badge-assigned' : 'badge-none'}">${existing.status || 'Active'}</span></td>

            <td>

              <button onclick="editRoom('${roomId}')" id="edit-btn-${roomId}" class="h-btn-ghost" style="padding:4px 10px;font-size:12px;">Edit</button>

              <button onclick="saveRoom('${roomId}', true)" id="save-btn-${roomId}" class="h-btn-primary" style="display:none;padding:4px 10px;font-size:12px;">Save</button>

            </td>

          </tr>

        `;

      } else {

        const hasActivePlan = HOSTEL.plan && HOSTEL.plan !== 'none' && HOSTEL.status === 'active';

        

        if (HOSTEL.id.startsWith('PG-')) {

          html += `

            <tr id="row-${roomId}" style="background:rgba(255,179,71,0.05);">

              <td colspan="5" style="text-align:center;color:var(--text-muted);font-size:0.8rem;padding:16px;">

                ⏳ Your PG student login will be automatically generated here once your subscription plan is activated.

              </td>

            </tr>

          `;

        } else if (!hasActivePlan) {

          html += `

            <tr id="row-${roomId}" style="background:rgba(255,179,71,0.05);">

              <td colspan="5" style="text-align:center;color:var(--text-muted);font-size:0.8rem;padding:16px;">

                ⏳ Please select and activate a subscription plan to start creating student logins.

              </td>

            </tr>

          `;

        } else {

          html += `

            <tr id="row-${roomId}" style="background:rgba(255,179,71,0.05);">

              <td style="font-weight:600;">

                <input type="text" id="name-input-${roomId}" class="h-input" placeholder="e.g. Room ${i}" style="width:120px;padding:4px 8px;font-size:12px;">

              </td>

              <td style="font-family:monospace;color:var(--text-muted);">${roomId}</td>

              <td>

                <input type="text" id="pass-input-${roomId}" class="h-input" placeholder="Password" style="width:100px;padding:4px 8px;font-size:12px;">

              </td>

              <td><span class="badge badge-none" style="background:transparent;border:1px dashed var(--border);color:var(--text-muted);">Unassigned</span></td>

              <td>

                <button onclick="saveRoom('${roomId}', false)" id="save-btn-${roomId}" class="h-btn-primary" style="padding:4px 10px;font-size:12px;background:rgba(255,179,71,0.1);color:var(--amber);border-color:rgba(255,179,71,0.3);">Create</button>

              </td>

            </tr>

          `;

        }

      }

    }

    

    tbody.innerHTML = html;

  } catch(e) {

    tbody.innerHTML = '<tr><td colspan="5" class="h-table-empty" style="color:red;">Error loading rooms.</td></tr>';

  }

  

  // Hide generate button for PGs or inactive plans

  const genBtn = document.getElementById('generate-rooms-btn');

  if (genBtn) {

    const hasActivePlan = HOSTEL.plan && HOSTEL.plan !== 'none' && HOSTEL.status === 'active';

    if (HOSTEL.id.startsWith('PG-') || !hasActivePlan) {

      genBtn.style.display = 'none';

    } else {

      genBtn.style.display = 'inline-block';

    }

  }

}



window.editRoom = function(roomId) {

  document.getElementById(`name-disp-${roomId}`).style.display = 'none';

  document.getElementById(`pass-disp-${roomId}`).style.display = 'none';

  document.getElementById(`edit-btn-${roomId}`).style.display = 'none';

  

  document.getElementById(`name-input-${roomId}`).style.display = 'inline-block';

  document.getElementById(`pass-input-${roomId}`).style.display = 'inline-block';

  document.getElementById(`save-btn-${roomId}`).style.display = 'inline-block';

};



window.saveRoom = async function(roomId, isUpdate) {

  const nameInput = document.getElementById(`name-input-${roomId}`).value.trim();

  const passInput = document.getElementById(`pass-input-${roomId}`).value.trim();

  const btn = document.getElementById(`save-btn-${roomId}`);

  

  if (!nameInput) return showToast('Please enter a Room Name/Number.', 'error');

  if (!passInput || passInput.length < 4) return showToast('Password must be at least 4 characters.', 'error');

  

  btn.disabled = true;

  btn.textContent = 'Saving...';

  

  try {

    const fullName = `${HOSTEL.name} - ${nameInput}`;

    

    if (isUpdate) {

      if (typeof NSStore !== 'undefined' && NSStore.updateCustomer) {

        await NSStore.updateCustomer(roomId, { name: fullName, password: passInput });

      }

      showToast('Room updated successfully!', 'success');

    } else {

      await NSStore.createHostel({

        id: roomId,

        name: fullName,

        password: passInput,

        owner_name: 'STUDENT', 

        phone: HOSTEL.phone,

        email: HOSTEL.email,

        city: HOSTEL.city,

        address: HOSTEL.address,

        pincode: HOSTEL.pincode,

        rooms: 1

      });

      showToast('Room created successfully!', 'success');

    }

    loadRooms();

  } catch(e) {

    showToast('Failed to save room: ' + e.message, 'error');

    btn.disabled = false;

    btn.textContent = isUpdate ? 'Save' : 'Create';

  }

};



window.generateRoomLogins = async function() {

  // This button can now serve as an "Auto-Generate Remaining" button

  const totalRooms = parseInt(HOSTEL.rooms) || 0;

  if(!confirm(`This will auto-generate login credentials for any unassigned rooms out of your ${totalRooms} slots. Continue?`)) return;

  

  const btn = document.getElementById('generate-rooms-btn');

  btn.disabled = true;

  btn.textContent = 'Generating...';

  

  try {

    const existingRooms = await NSStore.getHostelRooms(HOSTEL.id);

    let createdCount = 0;

    

    for(let i = 1; i <= totalRooms; i++) {

      const roomId = `${HOSTEL.id}-R${i}`;

      if(existingRooms.find(r => r.id === roomId)) continue;

      

      const pass = Math.floor(1000 + Math.random() * 9000).toString();

      await NSStore.createHostel({

        id: roomId,

        name: `${HOSTEL.name} - Room ${i}`,

        password: pass,

        owner_name: 'STUDENT',

        phone: HOSTEL.phone,

        email: HOSTEL.email,

        city: HOSTEL.city,

        address: HOSTEL.address,

        pincode: HOSTEL.pincode,

        rooms: 1

      });

      createdCount++;

    }

    

    if(createdCount > 0) {

      showToast(`Successfully auto-generated ${createdCount} room logins!`, 'success');

    } else {

      showToast('All room slots are already assigned.', 'info');

    }

    loadRooms();

  } catch(e) {

    showToast('Error generating logins: ' + e.message, 'error');

  }

  

  btn.disabled = false;

  btn.textContent = 'Auto-Generate All';

};



/* ── 12. SERVICE BOOKING ── */

const commonIssues = {

  'Electrical': ['Fan not working', 'Switchboard issue', 'Plug/Socket burnt', 'Light bulb/Tube issue', 'MCB Tripping'],

  'Carpentry': ['Door lock broken', 'Hinges loose', 'Bed/Furniture damage', 'Window stuck'],

  'Plumbing': ['Tap leaking', 'Flush not working', 'Pipe blockage', 'Shower broken'],

  'AC Servicing': ['Not cooling', 'Water leaking', 'Making noise', 'Remote not working', 'Gas refill needed']

};



document.querySelectorAll('.svc-card').forEach(card => {

  card.addEventListener('click', () => {

    document.querySelectorAll('.svc-card').forEach(c => c.classList.remove('selected'));

    card.classList.add('selected');

    selectedSvc = card.dataset.svc;

    document.getElementById('selected-svc-label').textContent = card.querySelector('.svc-card-name').textContent;

    

    // Populate issue chips

    const chipsContainer = document.getElementById('booking-issue-chips');

    const issues = commonIssues[selectedSvc] || [];

    chipsContainer.innerHTML = issues.map(iss => `<div class="h-issue-chip">${iss}</div>`).join('');

    

    // Add chip click listeners

    chipsContainer.querySelectorAll('.h-issue-chip').forEach(chip => {

      chip.addEventListener('click', () => {

        chip.classList.toggle('selected');

        const selectedChips = Array.from(chipsContainer.querySelectorAll('.h-issue-chip.selected')).map(c => c.textContent);

        document.getElementById('booking-desc').value = selectedChips.join(', ');

      });

    });



    document.getElementById('booking-desc').value = '';

    document.getElementById('booking-form-box').classList.add('show');

    document.getElementById('booking-form-box').scrollIntoView({ behavior:'smooth', block:'nearest' });

  });

});



document.getElementById('cancel-booking-btn').addEventListener('click', () => {

  document.querySelectorAll('.svc-card').forEach(c => c.classList.remove('selected'));

  document.getElementById('booking-form-box').classList.remove('show');

  selectedSvc = null;

  document.getElementById('booking-desc').value = '';

  document.getElementById('booking-time').value = '';

  document.getElementById('booking-issue-chips').innerHTML = '';

});



document.getElementById('submit-booking-btn').addEventListener('click', async () => {

  if (!selectedSvc) return showToast('Please select a service type.', 'error');

  const desc = document.getElementById('booking-desc').value.trim();

  const time = document.getElementById('booking-time').value;

  if (!desc) return showToast('Please describe the issue.', 'error');

  const btn = document.getElementById('submit-booking-btn');

  btn.disabled = true; btn.textContent = 'Submitting…';

  try {

    await NSStore.createHostelBooking({

      hostel_id:      HOSTEL.id,

      hostel_name:    HOSTEL.name,

      hostel_pincode: HOSTEL.pincode || '',

      service_type:   selectedSvc,

      description:    desc,

      preferred_time: time,

    });

    showToast('Service request submitted successfully!');

    document.getElementById('booking-desc').value = '';

    document.getElementById('booking-time').value = '';

    document.getElementById('booking-form-box').classList.remove('show');

    document.querySelectorAll('.svc-card').forEach(c => c.classList.remove('selected'));

    selectedSvc = null;

    loadRequests();

  } catch(e) { showToast('Failed to submit request: ' + e.message, 'error'); }

  btn.disabled = false;

  btn.innerHTML = `<svg viewBox="0 0 20 20" fill="currentColor" width="16"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z" clip-rule="evenodd"/></svg> Submit Request`;

});



/* ── 12. REQUESTS TABLE ── */

async function loadRequests() {

  const tbody = document.getElementById('requests-tbody');

  tbody.innerHTML = '<tr><td colspan="7" class="h-table-empty">Loading…</td></tr>';

  try {

    BOOKINGS = await NSStore.getHostelBookings(HOSTEL.id);

    if (!BOOKINGS.length) {

      tbody.innerHTML = '<tr><td colspan="7" class="h-table-empty" style="padding:48px;color:var(--text-muted);">No requests yet. Use "Book Service" to get started.</td></tr>';

      return;

    }

    tbody.innerHTML = BOOKINGS.map((b, i) => {

      const otp = b.completion_pin || String((parseInt(b.id) * 73 + 1234) % 10000).padStart(4, '0');

      const otpBadge = ['assigned','pending','upcoming','ongoing'].includes(b.status)

        ? `<div style="font-size:11px;color:var(--cyan);margin-top:4px;font-family:monospace;font-weight:700;letter-spacing:0.1em;">🔐 PIN: ${otp}</div>`

        : '';

      return `

      <tr style="cursor:pointer" onclick="openBookingDetail('${b.id}')">

        <td style="color:var(--text-muted);font-size:12px;">#${b.id}</td>

        <td style="vertical-align: middle;"><div style="display:flex;align-items:center;gap:8px;">${hostelIconHTML(b.service_type || '', '24px')} <strong>${b.service_type}</strong></div></td>

        <td style="max-width:200px;color:var(--text-secondary);">${b.description || '—'}</td>

        <td style="color:var(--text-secondary);">${b.preferred_time || 'Any'}</td>

        <td>${statusBadge(b.status)}</td>

        <td style="color:var(--text-secondary);">${b.assigned_sm_name || '—'} ${otpBadge}</td>

        <td style="color:var(--text-muted);font-size:12px;">${fmtDate(b.created_at)}</td>

      </tr>

      `;

    }).join('');

    const pending = BOOKINGS.filter(b => b.status === 'pending').length;

    // Sync badge on both sidebar and bottom nav

    ['req-nav-badge', 'req-bn-badge'].forEach(id => {

      const badge = document.getElementById(id);

      if (badge) { badge.textContent = pending; badge.style.display = pending ? '' : 'none'; }

    });

  } catch(e) { tbody.innerHTML = '<tr><td colspan="7" class="h-table-empty">Failed to load.</td></tr>'; }

}



/* ── BOOKING DETAIL MODAL ── */

const bdBackdrop = document.getElementById('bd-backdrop');



function openBookingDetail(id) {

  const b = BOOKINGS.find(x => String(x.id) === String(id));

  if (!b) return;



  const smRevealed = ['assigned', 'upcoming','ongoing','completed'].includes(b.status);

  const techDisplay = smRevealed ? (b.assigned_sm_name || 'Assigned') : '🔍 Finding a professional…';



  const _bdIconEl = document.getElementById('bd-icon');
  if (_bdIconEl) {
    const _imgHtml = hostelIconHTML(b.service_type || '', '40px');
    if (_imgHtml && _imgHtml.startsWith('<img')) {
      _bdIconEl.innerHTML = _imgHtml;
      _bdIconEl.style.background = 'transparent';
      _bdIconEl.style.border = 'none';
      _bdIconEl.style.padding = '0';
    } else {
      _bdIconEl.textContent = _imgHtml;
    }
  }

  document.getElementById('bd-title').textContent   = b.service_type;

  document.getElementById('bd-booking-id').textContent = `Booking ID: #${b.id}`;

  document.getElementById('bd-date').textContent    = fmtDate(b.created_at) + (b.preferred_time ? ` (${b.preferred_time})` : '');

  document.getElementById('bd-tech').textContent    = techDisplay;

  document.getElementById('bd-tech').style.color    = smRevealed ? '' : 'var(--amber)';

  document.getElementById('bd-type').textContent    = 'Hostel Subscription Request';

  document.getElementById('bd-amount').textContent  = '₹0 (Prepaid)';



  // Status bar

  const statusMap = {

    pending:           { label:'Pending',          msg:'Looking for an available serviceman…',       color:'var(--amber)'  },

    assigned:          { label:'Assigned',         msg:'Serviceman assigned — waiting for acceptance.',color:'var(--cyan)'   },

    upcoming:          { label:'Upcoming',         msg:'Job accepted and scheduled.',                color:'var(--purple)' },

    ongoing:           { label:'Ongoing',          msg:'Work is currently in progress.',             color:'var(--green)'  },

    completed:         { label:'Completed',        msg:'Service completed successfully.',            color:'var(--green)'  },

    cancelled:         { label:'Cancelled',        msg:'This request has been cancelled.',           color:'#ff6b6b'       },

  };

  const st = statusMap[b.status] || { label: capitalise(b.status), msg:'—', color:'var(--text-muted)' };

  const pill = document.getElementById('bd-status-pill');

  pill.textContent = st.label;

  pill.style.background   = st.color + '22';

  pill.style.color        = st.color;

  pill.style.borderColor  = st.color + '55';

  document.getElementById('bd-status-msg').textContent = st.msg;



  // Timeline

  const allSteps = [

    { key:'booked',    label:'Booking Created'     },

    { key:'assigned',  label:'Serviceman Assigned' },

    { key:'ongoing',   label:'Work In Progress'    },

    { key:'completed', label:'Service Completed'   },

  ];

  const doneKeys = {

    pending:            ['booked'],

    assigned:           ['booked','assigned'],

    upcoming:           ['booked','assigned'],

    ongoing:            ['booked','assigned','ongoing'],

    completed:          ['booked','assigned','ongoing','completed'],

    cancelled:          ['booked'],

  }[b.status] || ['booked'];



  document.getElementById('bd-timeline').innerHTML = allSteps.map((step, i) => {

    const done   = doneKeys.includes(step.key);

    const active = doneKeys[doneKeys.length - 1] === step.key;

    return `

      <div class="bd-tl-item ${done ? 'done' : ''} ${active ? 'active' : ''}">

        <div class="bd-tl-dot">${done ? '&#10003;' : (i+1)}</div>

        <div class="bd-tl-line"></div>

        <div class="bd-tl-label">${step.label}</div>

      </div>`;

  }).join('');



  const extraActions = document.getElementById('bd-extra-actions');

  extraActions.style.display = 'none';

  extraActions.innerHTML  = '';



  if (['assigned', 'pending', 'upcoming', 'ongoing'].includes(b.status)) {

    const num = parseInt(b.id) || 0;

    const otp = b.completion_pin || String((num * 73 + 1234) % 10000).padStart(4, '0');

    extraActions.style.display = 'block';

    extraActions.innerHTML = `

      <div style="margin:12px 0;padding:18px 16px;border-radius:14px;background:linear-gradient(135deg,rgba(0,245,255,.08),rgba(123,97,255,.05));border:1px solid rgba(0,245,255,.3);text-align:center;width:100%;box-sizing:border-box;">

        <div style="font-size:.7rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:.1em;margin-bottom:8px">🔐 Service Completion PIN</div>

        <div style="font-family:'Space Grotesk',sans-serif;font-size:2.6rem;font-weight:900;letter-spacing:0.25em;color:var(--cyan);text-shadow:0 0 24px rgba(0,245,255,0.5)">${otp}</div>

        <div style="font-size:.8rem;color:var(--text-secondary);margin-top:8px;line-height:1.5">Give this PIN to the serviceman when they arrive.<br>They must enter it to mark the job as complete.</div>

      </div>

    `;

  } else if (b.status === 'completed') {

    extraActions.style.display = 'block';

    extraActions.innerHTML = `

      <div style="margin:12px 0;padding:14px 16px;border-radius:12px;background:rgba(0,255,136,.05);border:1px solid rgba(0,255,136,.2);text-align:center;">

        <div style="color:var(--green);font-weight:600;font-size:.85rem;margin-bottom:8px;">✅ Service Completed</div>

        <div style="font-size:.8rem;color:var(--text-muted);">Covered under your Hostel/PG Subscription Plan.</div>

      </div>

    `;

  }



  // Cancel section

  const cancellable = ['pending', 'assigned'].includes(b.status);

  document.getElementById('bd-cancel-section').style.display = cancellable ? 'block' : 'none';



  let selectedReason = null;

  const confirmBtn = document.getElementById('bd-confirm-cancel');

  confirmBtn.disabled = true;

  confirmBtn.textContent = 'Confirm Cancellation';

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

    confirmBtn.textContent = 'Cancelling…';

    confirmBtn.disabled = true;

    try {

      if (typeof NSStore !== 'undefined' && NSStore.updateHostelBookingStatus) {

        await NSStore.updateHostelBookingStatus(b.id, 'cancelled');

      }

      b.status = 'cancelled';

      closeBookingDetail();

      loadRequests();

      showToast('Request cancelled successfully.', 'success');

    } catch(e) {

      alert('Cancel failed: ' + e.message);

      confirmBtn.disabled = false;

      confirmBtn.textContent = 'Confirm Cancellation';

    }

  };



  bdBackdrop.hidden = false;

  document.body.style.overflow = 'hidden';

}



function closeBookingDetail() {

  if(bdBackdrop) bdBackdrop.hidden = true;

  document.body.style.overflow = '';

}



document.getElementById('bd-close')?.addEventListener('click', closeBookingDetail);

document.getElementById('bd-close-btn')?.addEventListener('click', closeBookingDetail);

bdBackdrop?.addEventListener('click', e => { if (e.target === bdBackdrop) closeBookingDetail(); });

document.addEventListener('keydown', e => { if (e.key === 'Escape' && bdBackdrop && !bdBackdrop.hidden) closeBookingDetail(); });



/* ── 13. DASHBOARD STATS ── */

async function refreshDashboard() {

  try {

    BOOKINGS = await NSStore.getHostelBookings(HOSTEL.id);

    document.getElementById('stat-rooms').textContent = HOSTEL.rooms || 1;

    document.getElementById('stat-requests').textContent = BOOKINGS.length;

    document.getElementById('stat-completed').textContent = BOOKINGS.filter(b=>b.status==='completed').length;

    document.getElementById('stat-pending').textContent = BOOKINGS.filter(b=>b.status==='pending').length;

    const recent = BOOKINGS.slice(0,3);

    const el = document.getElementById('dash-recent-list');

    if (!recent.length) { el.innerHTML = '<p style="color:var(--text-muted);font-size:13px;text-align:center;padding:20px;">No requests yet.</p>'; return; }

    el.innerHTML = recent.map(b => `

      <div style="display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--border);">

        <span style="display:inline-block;vertical-align:middle;margin-right:6px;">${hostelIconHTML(b.service_type || '', '28px')}</span>

        <div style="flex:1;">

          <div style="font-size:13px;font-weight:600;">${b.service_type}</div>

          <div style="font-size:12px;color:var(--text-secondary);">${b.description?.slice(0,60)||'—'}</div>

        </div>

        ${statusBadge(b.status)}

      </div>

    `).join('');

  } catch(e) {}

}



/* ── 14. PROFILE ── */

document.getElementById('pf-name').value    = HOSTEL.name       || '';

document.getElementById('pf-owner').value   = HOSTEL.owner_name || '';

document.getElementById('pf-phone').value   = HOSTEL.phone      || '';

document.getElementById('pf-email').value   = HOSTEL.email      || '';

document.getElementById('pf-city').value    = HOSTEL.city       || '';

document.getElementById('pf-pincode').value = HOSTEL.pincode    || '';

document.getElementById('pf-address').value = HOSTEL.address    || '';



document.getElementById('hostel-profile-form').addEventListener('submit', async (e) => {

  e.preventDefault();

  const btn = e.submitter; btn.disabled = true; btn.textContent = 'Saving…';

  const updates = {

    name:       document.getElementById('pf-name').value.trim(),

    owner_name: document.getElementById('pf-owner').value.trim(),

    phone:      document.getElementById('pf-phone').value.trim(),

    email:      document.getElementById('pf-email').value.trim(),

    city:       document.getElementById('pf-city').value.trim(),

    pincode:    document.getElementById('pf-pincode').value.trim(),

    address:    document.getElementById('pf-address').value.trim(),

  };

  try {

    const ok = await NSStore.updateHostel(HOSTEL.id, updates);

    if (ok) {

      Object.assign(HOSTEL, updates);

      localStorage.setItem('ns_hostel_user', JSON.stringify(HOSTEL));

      document.getElementById('sidebar-hostel-name').textContent = HOSTEL.name;

      document.getElementById('welcome-greeting').textContent = `${greeting}, ${HOSTEL.name}! 👋`;

      showToast('Profile updated successfully!');

    } else { showToast('Failed to save. Try again.', 'error'); }

  } catch(e) { showToast('Error: ' + e.message, 'error'); }

  btn.disabled = false;

  btn.innerHTML = `<svg viewBox="0 0 20 20" fill="currentColor" width="16"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg> Save Changes`;

});



/* ── 15. NAV ── */

// Mobile Sidebar Toggle
const hHamburger = document.getElementById('h-hamburger');
const hSidebar = document.querySelector('.h-sidebar');
const hOverlay = document.getElementById('h-sidebar-overlay');

function toggleSidebar() {
  if(hSidebar) hSidebar.classList.toggle('mobile-open');
  if(hOverlay) hOverlay.classList.toggle('active');
}

if (hHamburger) hHamburger.addEventListener('click', toggleSidebar);
if (hOverlay) hOverlay.addEventListener('click', toggleSidebar);

// Close mobile sidebar on nav click
document.querySelectorAll('.h-nav-item').forEach(btn => {
  btn.addEventListener('click', () => {
    if (window.innerWidth <= 768 && hSidebar && hSidebar.classList.contains('mobile-open')) {
      toggleSidebar();
    }
  });
});

// Sidebar nav

document.querySelectorAll('.h-nav-item').forEach(btn => {

  btn.addEventListener('click', () => showPanel(btn.dataset.panel));

});



// Bottom nav (mobile)

document.querySelectorAll('.h-bn-item[data-panel]').forEach(btn => {

  btn.addEventListener('click', () => showPanel(btn.dataset.panel));

});



/* ── 16. LOGOUT ── */

function doLogout() {

  localStorage.removeItem('ns_hostel_user');

  window.location.href = '/hostel-login';

}

document.getElementById('hostel-logout-btn').addEventListener('click', doLogout);

// Mobile bottom-nav logout button

const mobileLogoutBtn = document.getElementById('hbn-logout-btn');

if (mobileLogoutBtn) mobileLogoutBtn.addEventListener('click', doLogout);



/* ── 17. BOOT ── */

loadPricing();

refreshDashboard();



window.downloadInvoice = function() {

  const planName = HOSTEL.plan === 'monthly' ? 'Monthly' : 'Yearly';

  const rooms = HOSTEL.rooms || 20;

  const rate = HOSTEL.plan === 'monthly' ? PRICING.monthly_per_room : PRICING.yearly_per_room;

  const duration = HOSTEL.plan === 'monthly' ? 1 : 12;

  const total = rate * rooms * duration;



  const invoiceHTML = `

    <html>

      <head>

        <title>Invoice - ${HOSTEL.name}</title>

        <style>

          body { font-family: sans-serif; color: #333; padding: 40px; }

          .header { display: flex; justify-content: space-between; border-bottom: 2px solid #eee; padding-bottom: 20px; }

          h1 { color: #000; margin: 0; }

          .invoice-details { margin-top: 40px; }

          table { width: 100%; border-collapse: collapse; margin-top: 20px; }

          th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }

          th { background: #f9f9f9; }

          .total { font-weight: bold; font-size: 1.2em; text-align: right; margin-top: 20px; }

        </style>

      </head>

      <body>

        <div class="header">

          <div>

            <h1>NeonServe</h1>

            <p>Invoice for Plan Subscription</p>

          </div>

          <div style="text-align: right;">

            <strong>Date:</strong> ${new Date().toLocaleDateString()}<br>

            <strong>Invoice #:</strong> INV-${Date.now().toString().slice(-6)}

          </div>

        </div>

        <div class="invoice-details">

          <h3>Billed To:</h3>

          <p><strong>${HOSTEL.name}</strong> (${HOSTEL.id})<br>

          ${HOSTEL.owner_name ? HOSTEL.owner_name + '<br>' : ''}

          ${HOSTEL.address || 'Address not provided'}<br>

          ${HOSTEL.city || ''} ${HOSTEL.pincode || ''}</p>

        </div>

        <table>

          <thead>

            <tr>

              <th>Description</th>

              <th>Rooms</th>

              <th>Rate/Room</th>

              <th>Amount</th>

            </tr>

          </thead>

          <tbody>

            <tr>

              <td>NeonServe ${planName} Plan<br><small>Valid: ${fmtDate(HOSTEL.plan_start)} to ${fmtDate(HOSTEL.plan_end)}</small></td>

              <td>${rooms}</td>

              <td>Rs. ${rate}/${HOSTEL.plan === 'monthly' ? 'mo' : 'mo (x12)'}</td>

              <td>Rs. ${total.toLocaleString('en-IN')}</td>

            </tr>

          </tbody>

        </table>

        <div class="total">Total Paid: Rs. ${total.toLocaleString('en-IN')}</div>

        <div style="margin-top: 50px; font-size: 0.9em; color: #666; text-align: center;">

          Thank you for choosing NeonServe!

        </div>

        <script>window.print();</script>

      </body>

    </html>

  `;

  

  // Create a blob and download it to bypass popup blockers

  const blob = new Blob([invoiceHTML], { type: 'text/html' });

  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');

  a.href = url;

  a.download = `NeonServe_Invoice_${HOSTEL.id}.html`;

  document.body.appendChild(a);

  a.click();

  document.body.removeChild(a);

  URL.revokeObjectURL(url);

};

