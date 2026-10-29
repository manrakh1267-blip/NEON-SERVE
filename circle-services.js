/**
 * NEON-SERVE: Circular Services Interactive Component
 * - Displays all services as circular icons placed near each other in a circle
 * - On clicking one icon, rest disappear
 * - Minor details & View Details button appear on same homepage
 * - "Add Other Services" button downside allows user to deselect and return to the circle
 */

(function () {
  'use strict';

  // Services Catalog
  const SERVICES_LIST = [
    {
      id: 'deep-cleaning',
      title: 'Deep Cleaning',
      icon: 'assets/icons/deep-cleaning.png',
      desc: 'Complete home deep cleaning, bathroom sanitization, kitchen degreasing, and sofa dry cleaning services.',
      tags: ['Cleaning', 'Home Sanitization', 'Sofa & Floor'],
      url: 'service.html?type=cleaning',
      badge: 'Verified Cleaners',
      perks: ['Hospital-grade Disinfectants', 'Same-day Booking', 'Zero-Mess Guarantee']
    },
    {
      id: 'refrigerator',
      title: 'Refrigerator Repair',
      icon: 'assets/icons/refrigerator.png',
      desc: 'Cooling issues, refrigerant gas refilling, inverter compressor diagnosis, and thermostat replacements.',
      tags: ['Repair', 'Cooling Fix', 'Compressor'],
      url: 'refrigerator.html',
      badge: 'Certified Technicians',
      perks: ['Genuine OEM Parts Only', '90-Day Repair Warranty', 'Gas Leak Detection']
    },
    {
      id: 'geyser',
      title: 'Geyser Repair',
      icon: 'assets/icons/geyser.png',
      desc: 'Heating element replacements, thermostat calibration, pressure valve fixes, and tank leakage solutions.',
      tags: ['Repair', 'Water Heating', 'Instant / Storage'],
      url: 'geyser.html',
      badge: 'Quick Heating Fix',
      perks: ['Shock-proof Safety Check', 'Element Replacement', 'Tank Descaling']
    },
    {
      id: 'water-purifier',
      title: 'Water Purifier Repair',
      icon: 'assets/icons/water-purifier.png',
      desc: 'Filter replacements, RO membrane servicing, booster pump repairs, and TDS balance adjustments.',
      tags: ['Filter', 'RO Servicing', 'Pure Drinking Water'],
      url: 'water-purifier.html',
      badge: 'Pure Drinking Water',
      perks: ['Free Digital TDS Check', 'Genuine RO Membrane', 'Leakage Fix Included']
    },
    {
      id: 'washing-machine',
      title: 'Washing Machine Repair',
      icon: 'assets/icons/washing-machine.png',
      desc: 'Spin cycle failures, motor repairs, drum vibration calibration, and digital PCB board troubleshooting.',
      tags: ['Repair', 'Motor & Drum', 'Front / Top Load'],
      url: 'washing-machine.html',
      badge: 'All Brands Handled',
      perks: ['PCB Board Repairs', 'Drum Vibration Fix', '30-Day Guarantee']
    },
    {
      id: 'plumbing',
      title: 'Plumbing Service',
      icon: 'assets/icons/plumbing.png',
      desc: 'Concealed leak detection, pipeline repairs, drain unclogging, and premium sanitary fixture installations.',
      tags: ['Repair', 'Emergency Leak', 'Fixtures'],
      url: 'service.html?type=plumbing',
      badge: '60-Min Arrival',
      perks: ['Underground Leak Detection', 'Modern Fixture Install', 'No Hidden Fees']
    },
    {
      id: 'electrical',
      title: 'Electrical Service',
      icon: 'assets/icons/electrical.png',
      desc: 'Safe domestic wiring, circuit breaker fixes, switchboard upgrades, and smart home automation installs.',
      tags: ['Wiring', 'Smart Home', 'Power Safety'],
      url: 'service.html?type=electrical',
      badge: 'Licensed Electricians',
      perks: ['Safety Certified Engineers', 'Short Circuit Fix', 'Standard Fixed Rates']
    },
    {
      id: 'painting',
      title: 'Painting Service',
      icon: 'assets/icons/painting.png',
      desc: 'Interior and exterior painting with premium finishes. Clean masking, zero mess, and flawless color payoff.',
      tags: ['Interior', 'Exterior', 'Luxury Finishes'],
      url: 'service.html?type=painting',
      badge: 'Flawless Finish',
      perks: ['Laser Wall Measurement', 'Dust-free Sanding', '1-Year Warranty']
    },
    {
      id: 'carpentry',
      title: 'Carpentry Service',
      icon: 'assets/icons/carpentry.png',
      desc: 'Custom wooden furniture, door & window repairs, kitchen cabinet installation, and precision woodwork.',
      tags: ['Custom', 'Repair', 'Cabinetry & Doors'],
      url: 'service.html?type=carpentry',
      badge: 'Master Woodcrafters',
      perks: ['Door & Lock Alignment', 'Modular Furniture', 'On-site Precision Fix']
    },
    {
      id: 'ac',
      title: 'AC Service & Repair',
      icon: 'assets/icons/ac-service.png',
      desc: 'Deep power jet cleaning, refrigerant gas top-up, filter replacements, and complete HVAC diagnostics.',
      tags: ['Servicing', 'Cooling Tune-up', 'HVAC'],
      url: 'service.html?type=ac',
      badge: 'Super Fast Cooling',
      perks: ['Foam Jet Power Wash', 'Gas Pressure Check', 'Energy Saving Tune-up']
    },
    {
      id: 'relocation',
      title: 'Residential Relocation',
      icon: 'assets/icons/relocation.png',
      desc: 'Seamless home shifting, dedicated transport trucks, and skilled labor for careful packing and shifting.',
      tags: ['Transport', 'Shifting', 'Packers & Movers'],
      url: 'relocation.html',
      badge: 'Zero Damage Guarantee',
      perks: ['Multi-layer Packing', 'Dedicated Vehicle', 'Transit Insurance Included']
    },
    {
      id: 'solar',
      title: 'Solar Installation',
      icon: 'assets/icons/solar.png',
      desc: 'Rooftop solar panel design & installation, grid inverters, wiring, and government subsidy assistance.',
      tags: ['Green Energy', 'Installation', 'MNRE Subsidy'],
      url: 'solar.html',
      badge: 'MNRE Certified',
      perks: ['Government Subsidy Help', '25-Year Panel Warranty', 'Net Metering Setup']
    }
  ];

  let selectedServiceId = null;

  function getCircleRadius() {
    const width = window.innerWidth;
    if (width <= 340) return 105;
    if (width <= 768) return 120;
    if (width <= 1024) return 150;
    if (width <= 1280) return 165;
    return 180;
  }

  function layoutCircle() {
    const arena = document.getElementById('circle-arena');
    if (!arena) return;

    const radius = getCircleRadius();
    arena.style.setProperty('--circle-radius', `${radius}px`);

    const items = arena.querySelectorAll('.circle-service-btn');
    const total = items.length;
    if (total === 0) return;

    items.forEach((btn, index) => {
      // Calculate angle starting from top (12 o'clock = -PI/2)
      const angle = (index * (2 * Math.PI / total)) - (Math.PI / 2);
      const x = Math.round(Math.cos(angle) * radius);
      const y = Math.round(Math.sin(angle) * radius);

      btn.style.setProperty('--x', `${x}px`);
      btn.style.setProperty('--y', `${y}px`);
    });
  }

  function populateDetailPanel(service) {
    const iconImg = document.getElementById('detail-icon-img');
    const titleEl = document.getElementById('detail-title');
    const badgeEl = document.getElementById('detail-badge');
    const descEl = document.getElementById('detail-desc');
    const tagsContainer = document.getElementById('detail-tags-row');
    const perksContainer = document.getElementById('detail-perks-list');
    const viewBtn = document.getElementById('detail-view-btn');

    if (iconImg) {
      iconImg.src = service.icon;
      iconImg.alt = service.title;
    }
    if (titleEl) titleEl.textContent = service.title;
    if (badgeEl) badgeEl.textContent = service.badge || 'Verified Service';
    if (descEl) descEl.textContent = service.desc;

    if (tagsContainer) {
      tagsContainer.innerHTML = '';
      (service.tags || []).forEach(tag => {
        const span = document.createElement('span');
        span.className = 'detail-tag-pill';
        span.textContent = tag;
        tagsContainer.appendChild(span);
      });
    }

    if (perksContainer) {
      perksContainer.innerHTML = '';
      (service.perks || []).forEach(perk => {
        const div = document.createElement('div');
        div.className = 'detail-perk-item';
        div.innerHTML = `
          <svg viewBox="0 0 20 20" fill="currentColor" width="14" height="14">
            <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
          </svg>
          <span>${perk}</span>
        `;
        perksContainer.appendChild(div);
      });
    }

    if (viewBtn) {
      viewBtn.href = service.url;
    }
  }

  function selectService(serviceId) {
    const service = SERVICES_LIST.find(s => s.id === serviceId);
    if (!service) return;

    selectedServiceId = serviceId;

    const wrapper = document.getElementById('circle-services-wrapper');
    const arena = document.getElementById('circle-arena');
    const detailPanel = document.getElementById('service-detail-panel');
    const items = arena ? arena.querySelectorAll('.circle-service-btn') : [];

    // Mark states
    if (wrapper) wrapper.classList.add('has-selection');
    if (arena) arena.classList.add('has-selection');

    // Hide rest of the icons
    items.forEach(btn => {
      if (btn.dataset.id === serviceId) {
        btn.classList.add('is-selected');
        btn.classList.remove('is-hidden');
      } else {
        btn.classList.add('is-hidden');
        btn.classList.remove('is-selected');
      }
    });

    // Populate data
    populateDetailPanel(service);

    // Show detail panel smoothly
    if (detailPanel) {
      detailPanel.hidden = false;
      requestAnimationFrame(() => {
        detailPanel.classList.add('is-visible');
      });
    }
  }

  function deselectService() {
    selectedServiceId = null;

    const wrapper = document.getElementById('circle-services-wrapper');
    const arena = document.getElementById('circle-arena');
    const detailPanel = document.getElementById('service-detail-panel');
    const items = arena ? arena.querySelectorAll('.circle-service-btn') : [];

    if (detailPanel) {
      detailPanel.classList.remove('is-visible');
      setTimeout(() => {
        if (!selectedServiceId) {
          detailPanel.hidden = true;
        }
      }, 300);
    }

    if (wrapper) wrapper.classList.remove('has-selection');
    if (arena) arena.classList.remove('has-selection');

    // Restore all icons back to circle
    items.forEach(btn => {
      btn.classList.remove('is-selected', 'is-hidden');
    });
  }

  function initCircleServices() {
    const arena = document.getElementById('circle-arena');
    const deselectBtn = document.getElementById('detail-deselect-btn');
    const closeBtn = document.getElementById('detail-close-btn');

    if (!arena) return;

    // Attach click handlers to all icons
    const items = arena.querySelectorAll('.circle-service-btn');
    items.forEach(btn => {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        const id = this.dataset.id;
        if (selectedServiceId === id) {
          deselectService();
        } else {
          selectService(id);
        }
      });
    });

    // "Add Other Services" button downside -> deselects
    if (deselectBtn) {
      deselectBtn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        deselectService();
      });
    }

    // Top close button -> deselects
    if (closeBtn) {
      closeBtn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        deselectService();
      });
    }

    // Escape key -> deselects
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && selectedServiceId) {
        deselectService();
      }
    });

    // Initial layout
    layoutCircle();

    // Debounced resize listener
    let resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(layoutCircle, 100);
    });
  }

  // Initialize once DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCircleServices);
  } else {
    initCircleServices();
  }
})();


/* ==========================================================================
   HOW IT WORKS v2 — Scroll-Reveal & Progress Bar
   ========================================================================== */
(function () {
  'use strict';

  function initHIW2() {
    const cards = document.querySelectorAll('.hiw2-card');
    const progressFill = document.getElementById('hiw2-progress-fill');
    if (!cards.length) return;

    const total = cards.length;
    let revealed = 0;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !entry.target.classList.contains('hiw2-visible')) {
            entry.target.classList.add('hiw2-visible');
            revealed++;
            if (progressFill) {
              const pct = Math.round((revealed / total) * 100);
              progressFill.style.width = pct + '%';
            }
          }
        });
      },
      { threshold: 0.18 }
    );

    cards.forEach((card) => io.observe(card));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHIW2);
  } else {
    initHIW2();
  }
})();
