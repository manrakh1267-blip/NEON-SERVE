/**
 * NeonServe — Mitr Dashboard JavaScript
 * Integrates Supabase with the partner franchisee portal,
 * tracking completed bookings, lifetime earnings, payout thresholds (10-booking cycles),
 * and local village support logs (customer & technician details).
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  // Global state
  let currentMitr = null;
  let allBookings = [];
  let servicemenMap = {};

  // DOM Elements
  const loginSection = document.getElementById('login-section');
  const dashboardSection = document.getElementById('dashboard-section');
  const loginForm = document.getElementById('mitr-login-form');
  const partnerIdInput = document.getElementById('mitr-partner-id');
  const phoneInput = document.getElementById('mitr-phone');
  const submitBtn = document.getElementById('mitr-submit-btn');
  const errorBox = document.getElementById('login-error-box');
  const errorMsg = document.getElementById('login-error-msg');

  // Welcome banner elements
  const welcomeName = document.getElementById('welcome-name');
  const welcomeId = document.getElementById('welcome-id');
  const welcomeVillage = document.getElementById('welcome-village');
  const welcomeUpiVal = document.getElementById('welcome-upi-val');
  const alertUpiId = document.getElementById('alert-upi-id');

  // Stats elements
  const statTotalBookings = document.getElementById('stat-total-bookings');
  const statLifetimeEarnings = document.getElementById('stat-lifetime-earnings');
  const statCycleEarnings = document.getElementById('stat-cycle-earnings');

  // Payout tracker elements
  const payoutMeterRatio = document.getElementById('payout-meter-ratio');
  const payoutMeterFill = document.getElementById('payout-meter-fill');
  const payoutStatusBadge = document.getElementById('payout-status-badge');

  // Logs & Search
  const searchInput = document.getElementById('booking-search');
  const tableBody = document.getElementById('bookings-table-body');
  const mobileCardsContainer = document.getElementById('bookings-mobile-cards');
  const noBookingsState = document.getElementById('no-bookings-state');
  const logoutBtn = document.getElementById('mitr-logout-btn');

  // 1. Initial Authentication Check
  initApp();

  async function initApp() {
    try {
      // Pre-load servicemen for fast lookups
      await loadServicemenMap();
      
      const cachedUser = localStorage.getItem('ns_mitr_user');
      if (cachedUser) {
        currentMitr = JSON.parse(cachedUser);
        // Refresh profile data from DB to ensure fresh metrics
        const freshProfile = await NSStore.getNeonMitrById(currentMitr.id);
        if (freshProfile) {
          currentMitr = freshProfile;
          localStorage.setItem('ns_mitr_user', JSON.stringify(freshProfile));
        }
        showDashboard();
      } else {
        showLogin();
      }
    } catch (e) {
      console.error("Initialization error:", e);
      showLogin();
    }
  }

  // Load servicemen mapping
  async function loadServicemenMap() {
    try {
      const list = await NSStore.getServicemen();
      servicemenMap = {};
      if (Array.isArray(list)) {
        list.forEach(sm => {
          if (sm && sm.id) {
            servicemenMap[sm.id.toLowerCase()] = sm;
          }
        });
      }
    } catch (e) {
      console.error("Failed to load servicemen mapping:", e);
    }
  }

  // 2. Navigation Actions
  function showLogin() {
    loginSection.style.display = 'flex';
    dashboardSection.style.display = 'none';
  }

  function showDashboard() {
    loginSection.style.display = 'none';
    dashboardSection.style.display = 'flex';
    renderProfileHeader();
    refreshDashboardData();
  }

  // Render profile metadata
  function renderProfileHeader() {
    if (!currentMitr) return;
    welcomeName.textContent = `Namaste, ${currentMitr.name}!`;
    welcomeId.textContent = currentMitr.id;
    welcomeVillage.textContent = currentMitr.village || 'Dharampur';
    welcomeUpiVal.textContent = currentMitr.upi_id || 'Not Defined';
    alertUpiId.textContent = currentMitr.upi_id || 'Not Defined';
  }

  // Logout action
  logoutBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to sign out from the Mitr Portal?')) {
      localStorage.removeItem('ns_mitr_user');
      currentMitr = null;
      allBookings = [];
      showLogin();
      // Clear inputs
      partnerIdInput.value = '';
      phoneInput.value = '';
      errorBox.style.display = 'none';
    }
  });

  // 3. Login submission handler
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const partnerId = partnerIdInput.value.trim().toUpperCase();
    const phone = phoneInput.value.trim();

    if (!partnerId || !phone) {
      showError("Please enter both Partner ID and Phone Number!");
      return;
    }

    // Visual feedback
    submitBtn.disabled = true;
    submitBtn.querySelector('span').textContent = "Verifying Credentials...";

    try {
      const mitr = await NSStore.authenticateNeonMitr(partnerId, phone);
      if (mitr) {
        currentMitr = mitr;
        localStorage.setItem('ns_mitr_user', JSON.stringify(mitr));
        errorBox.style.display = 'none';
        showDashboard();
      } else {
        showError("Invalid Mitr Partner ID or Phone Number! Please check credentials or contact NeonServe admin.");
      }
    } catch (err) {
      console.error(err);
      showError("Connection failed! Please check your network and try again.");
    } finally {
      submitBtn.disabled = false;
      submitBtn.querySelector('span').textContent = "Secure Access Portal";
    }
  });

  function showError(msg) {
    errorMsg.textContent = msg;
    errorBox.style.display = 'flex';
    errorBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  // 4. Data Fetching and UI Sync
  async function refreshDashboardData() {
    if (!currentMitr) return;
    
    try {
      // Reload profile to get freshest payout metrics
      const freshProfile = await NSStore.getNeonMitrById(currentMitr.id);
      if (freshProfile) {
        currentMitr = freshProfile;
        localStorage.setItem('ns_mitr_user', JSON.stringify(freshProfile));
        renderProfileHeader();
      }

      // Fetch partner bookings
      allBookings = await NSStore.getBookingsForNeonMitr(currentMitr.id);
      
      // Calculate Stats
      const completed = allBookings.filter(b => b.status === 'completed');
      
      // Lifetime Earnings (Sum of all completed commissions)
      const lifetimeEarnings = completed.reduce((sum, b) => sum + parseFloat(b.mitr_commission_earned || 0), 0);

      // Sort completed by date descending to find current cycle items
      const sortedCompleted = [...completed].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      
      // Dynamic current cycle completed count
      const cycleCompletedCount = currentMitr.current_cycle_bookings || 0;
      
      // Extract specific completed bookings in current cycle
      const currentCycleBookings = sortedCompleted.slice(0, cycleCompletedCount);
      const cycleEarnings = currentCycleBookings.reduce((sum, b) => sum + parseFloat(b.mitr_commission_earned || 0), 0);

      // Render stats
      // Standardize total completed count
      const displayCompletedCount = Math.max(currentMitr.completed_bookings || 0, completed.length);
      statTotalBookings.textContent = displayCompletedCount;
      statLifetimeEarnings.textContent = `₹${lifetimeEarnings.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      statCycleEarnings.textContent = `₹${cycleEarnings.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

      // Render Payout Progress Tracker (10-Booking Meter)
      renderPayoutTracker(cycleCompletedCount);

      // Render bookings log list
      renderBookingsLog(allBookings);

    } catch (e) {
      console.error("Failed to load dashboard statistics:", e);
    }
  }

  // Render payout meter progress
  function renderPayoutTracker(currentCount) {
    const totalCount = 10;
    const progressPercent = Math.min(100, Math.max(0, (currentCount / totalCount) * 100));

    // Update text ratio
    payoutMeterRatio.textContent = `${currentCount} / ${totalCount} Bookings Completed`;

    // Fill transition animation
    payoutMeterFill.style.width = `${progressPercent}%`;

    // Visual helper status
    if (currentCount >= totalCount) {
      payoutStatusBadge.textContent = "Milestone Met! Settlement Pending";
      payoutStatusBadge.style.color = "var(--emerald)";
      payoutStatusBadge.style.background = "rgba(0, 255, 135, 0.12)";
      payoutStatusBadge.style.borderColor = "rgba(0, 255, 135, 0.3)";
    } else {
      payoutStatusBadge.textContent = "Cycle Active";
      payoutStatusBadge.style.color = "var(--orange)";
      payoutStatusBadge.style.background = "rgba(255, 159, 67, 0.12)";
      payoutStatusBadge.style.borderColor = "rgba(255, 159, 67, 0.3)";
    }
  }

  // Date formatter
  function formatDate(isoString) {
    if (!isoString) return '';
    try {
      const d = new Date(isoString);
      if (isNaN(d.getTime())) return isoString;
      return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    } catch (e) {
      return isoString;
    }
  }

  // Render Bookings Log
  function renderBookingsLog(bookings) {
    tableBody.innerHTML = '';
    mobileCardsContainer.innerHTML = '';

    if (!bookings || bookings.length === 0) {
      noBookingsState.style.display = 'block';
      return;
    }

    noBookingsState.style.display = 'none';

    bookings.forEach(b => {
      // Match technician phone from servicemenMap
      let techPhone = '';
      if (b.smId) {
        const smObj = servicemenMap[b.smId.toLowerCase()];
        techPhone = smObj ? smObj.phone : '';
      }

      const formattedDate = formatDate(b.createdAt);
      const icon = b.icon || '🏠';
      const mitrSharePercent = (b.base_commission_percent ? parseFloat(b.base_commission_percent) / 2 : 7.50).toFixed(2);
      const mitrShareAmount = parseFloat(b.mitr_commission_earned || 0).toFixed(2);

      // Status class mapping
      let statusClass = 'status-pending';
      const statusLower = (b.status || '').toLowerCase();
      if (statusLower === 'assigned' || statusLower === 'ongoing') {
        statusClass = 'status-assigned';
      } else if (statusLower === 'completed') {
        statusClass = 'status-completed';
      } else if (statusLower === 'cancelled') {
        statusClass = 'status-cancelled';
      }

      // Tech info HTML block
      let techInfoHTML = '<span style="color:var(--text-muted);font-style:italic;">Not Assigned Yet</span>';
      if (b.smId) {
        techInfoHTML = `
          <div class="detail-cell">
            <span class="primary">${b.smName}</span>
            ${techPhone ? `<a href="tel:${techPhone}" class="tech-phone-link">📞 ${techPhone}</a>` : `<span class="secondary">ID: ${b.smId}</span>`}
          </div>
        `;
      }

      // 1. Desktop Row
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>
          <div class="detail-cell">
            <span class="primary" style="display:flex;align-items:center;gap:6px;">
              <span>${icon}</span> <span>${b.service}</span>
            </span>
            <span class="cell-id secondary">${b.id}</span>
            <span class="cell-date secondary">${formattedDate}</span>
          </div>
        </td>
        <td>
          <div class="detail-cell">
            <span class="primary">${b.customerName || 'Anonymous User'}</span>
            <span class="secondary" style="font-size:12px; max-width:200px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${b.address || ''}">
              ${b.address || 'Address Not Provided'}
            </span>
          </div>
        </td>
        <td>
          <div class="detail-cell">
            <span class="primary">${b.area || 'Dharampur'}</span>
            <span class="secondary" style="font-family:monospace;">${b.pincode || ''}</span>
          </div>
        </td>
        <td>${techInfoHTML}</td>
        <td>
          <span class="status-pill ${statusClass}">${b.status}</span>
        </td>
        <td style="text-align: right;">
          <div class="comm-split-cell">
            <span class="amt">₹${mitrShareAmount}</span>
            <span class="percent">(${mitrSharePercent}% Share)</span>
          </div>
        </td>
      `;
      tableBody.appendChild(tr);

      // 2. Mobile Card UI
      const card = document.createElement('div');
      card.className = 'mobile-card';
      
      let mobTechHTML = '<span style="color:var(--text-muted);font-style:italic;">Not Assigned</span>';
      if (b.smId) {
        mobTechHTML = `${b.smName} ${techPhone ? `(<a href="tel:${techPhone}" style="color:var(--cyan);text-decoration:none;">📞 ${techPhone}</a>)` : `(ID: ${b.smId})`}`;
      }

      card.innerHTML = `
        <div class="m-card-header">
          <div class="detail-cell">
            <span class="primary" style="display:flex;align-items:center;gap:6px;">
              <span>${icon}</span> <span>${b.service}</span>
            </span>
            <span class="cell-id secondary">${b.id}</span>
          </div>
          <span class="status-pill ${statusClass}">${b.status}</span>
        </div>
        <div class="m-card-row">
          <span class="label">Date:</span>
          <span class="val">${formattedDate}</span>
        </div>
        <div class="m-card-row">
          <span class="label">Customer:</span>
          <span class="val">${b.customerName || 'Anonymous'}</span>
        </div>
        <div class="m-card-row">
          <span class="label">Village / Pincode:</span>
          <span class="val">${b.area || 'Dharampur'} (${b.pincode || ''})</span>
        </div>
        <div class="m-card-row">
          <span class="label">Technician:</span>
          <span class="val">${mobTechHTML}</span>
        </div>
        <div class="m-card-footer">
          <span style="font-size:12px;color:var(--text-muted);">Mitr Share (${mitrSharePercent}%)</span>
          <span style="font-family:var(--font-display);font-weight:700;color:var(--emerald);font-size:16px;">₹${mitrShareAmount}</span>
        </div>
      `;
      mobileCardsContainer.appendChild(card);
    });
  }

  // 5. Real-time Search Filtering
  searchInput.addEventListener('input', () => {
    const q = searchInput.value.toLowerCase().trim();
    if (!q) {
      renderBookingsLog(allBookings);
      return;
    }

    const filtered = allBookings.filter(b => {
      const service = (b.service || '').toLowerCase();
      const id = (b.id || '').toLowerCase();
      const custName = (b.customerName || '').toLowerCase();
      const address = (b.address || '').toLowerCase();
      const area = (b.area || '').toLowerCase();
      const pincode = (b.pincode || '').toLowerCase();
      const smName = (b.smName || '').toLowerCase();
      const status = (b.status || '').toLowerCase();

      return service.includes(q) ||
             id.includes(q) ||
             custName.includes(q) ||
             address.includes(q) ||
             area.includes(q) ||
             pincode.includes(q) ||
             smName.includes(q) ||
             status.includes(q);
    });

    renderBookingsLog(filtered);
  });
});
