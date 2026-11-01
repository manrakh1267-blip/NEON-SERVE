/**
 * NEON-SERVE: Circular Services Interactive Component
 * - Displays all services as circular icons placed near each other in a circle
 * - On clicking one icon, rest disappear
 * - Minor details & View Details button appear on same homepage
 * - "Add Other Services" button downside allows user to deselect and return to the circle
 */

(function () {
  'use strict';

  // Services Catalog with NeonServe Dashboard verified attributes
  const SERVICES_LIST = [
    {
      id: 'deep-cleaning',
      title: 'Deep Cleaning',
      code: 'NS-CLN-412',
      icon: 'assets/icons/deep-cleaning.png',
      desc: 'Complete home deep cleaning, bathroom sanitization, kitchen degreasing, and sofa dry cleaning services.',
      tags: ['Cleaning', 'Home Sanitization', 'Sofa & Floor'],
      url: 'service.html?type=cleaning',
      badge: 'Finding Pro',
      speed: '60-Min Arrival',
      tech: 'Sanitization Pros',
      pricing: 'Fixed Standard',
      warranty: '100% Satisfaction',
      perks: ['Hospital-grade Disinfectants', 'Same-day Booking', 'Zero-Mess Guarantee']
    },
    {
      id: 'refrigerator',
      title: 'Refrigerator Repair',
      code: 'NS-REF-108',
      icon: 'assets/icons/refrigerator.png',
      desc: 'Cooling issues, refrigerant gas refilling, inverter compressor diagnosis, and thermostat replacements.',
      tags: ['Repair', 'Cooling Fix', 'Compressor'],
      url: 'refrigerator.html',
      badge: 'Finding Pro',
      speed: '45-Min Arrival',
      tech: 'Cooling Specialist',
      pricing: 'Upfront Quote',
      warranty: '90-Day Warranty',
      perks: ['Genuine OEM Parts Only', '90-Day Repair Warranty', 'Gas Leak Detection']
    },
    {
      id: 'geyser',
      title: 'Geyser Repair',
      code: 'NS-GEY-882',
      icon: 'assets/icons/geyser.png',
      desc: 'Heating element replacements, thermostat calibration, pressure valve fixes, and tank leakage solutions.',
      tags: ['Repair', 'Water Heating', 'Instant / Storage'],
      url: 'geyser.html',
      badge: 'Finding Pro',
      speed: '60-Min Arrival',
      tech: 'Heating Technician',
      pricing: 'Standard Fixed',
      warranty: '60-Day Warranty',
      perks: ['Shock-proof Safety Check', 'Element Replacement', 'Tank Descaling']
    },
    {
      id: 'water-purifier',
      title: 'Water Purifier Repair',
      code: 'NS-RO-540',
      icon: 'assets/icons/water-purifier.png',
      desc: 'Filter replacements, RO membrane servicing, booster pump repairs, and TDS balance adjustments.',
      tags: ['Filter', 'RO Servicing', 'Pure Drinking Water'],
      url: 'water-purifier.html',
      badge: 'Finding Pro',
      speed: 'Same-Day Fast',
      tech: 'Certified RO Expert',
      pricing: 'Transparent Fixed',
      warranty: '30-Day Guarantee',
      perks: ['Free Digital TDS Check', 'Genuine RO Membrane', 'Leakage Fix Included']
    },
    {
      id: 'washing-machine',
      title: 'Washing Machine Repair',
      code: 'NS-WASH-301',
      icon: 'assets/icons/washing-machine.png',
      desc: 'Spin cycle failures, motor repairs, drum vibration calibration, and digital PCB board troubleshooting.',
      tags: ['Repair', 'Motor & Drum', 'Front / Top Load'],
      url: 'washing-machine.html',
      badge: 'Finding Pro',
      speed: '45-Min Arrival',
      tech: 'Appliance Engineer',
      pricing: 'Upfront Estimate',
      warranty: '90-Day Warranty',
      perks: ['PCB Board Repairs', 'Drum Vibration Fix', 'Genuine Spares Only']
    },
    {
      id: 'plumbing',
      title: 'Plumbing Service',
      code: 'NS-PLM-771',
      icon: 'assets/icons/plumbing.png',
      desc: 'Concealed leak detection, pipeline repairs, drain unclogging, and premium sanitary fixture installations.',
      tags: ['Repair', 'Emergency Leak', 'Fixtures'],
      url: 'service.html?type=plumbing',
      badge: 'Finding Pro',
      speed: '30-Min Emergency',
      tech: 'Master Plumber',
      pricing: 'Fixed Standard',
      warranty: '30-Day Guarantee',
      perks: ['Underground Leak Detection', 'Modern Fixture Install', 'No Hidden Charges']
    },
    {
      id: 'electrical',
      title: 'Electrical Service',
      code: 'NS-GF64-443',
      icon: 'assets/icons/electrical.png',
      desc: 'Safe domestic wiring, circuit breaker fixes, switchboard upgrades, and smart home automation installs.',
      tags: ['Wiring', 'Smart Home', 'Power Safety'],
      url: 'service.html?type=electrical',
      badge: 'Finding Pro',
      speed: '45-Min Arrival',
      tech: 'Licensed Electrician',
      pricing: 'Fixed Rate Card',
      warranty: '60-Day Warranty',
      perks: ['Safety Certified Engineers', 'Short Circuit Fix', 'Standard Fixed Rates']
    },
    {
      id: 'painting',
      title: 'Painting Service',
      code: 'NS-PNT-902',
      icon: 'assets/icons/painting.png',
      desc: 'Interior and exterior painting with premium finishes. Clean masking, zero mess, and flawless color payoff.',
      tags: ['Interior', 'Exterior', 'Luxury Finishes'],
      url: 'service.html?type=painting',
      badge: 'Finding Pro',
      speed: 'Free Inspection',
      tech: 'Master Painter',
      pricing: 'Per Sq. Ft. Estimate',
      warranty: '1-Year Warranty',
      perks: ['Laser Wall Measurement', 'Dust-free Sanding', 'Flawless Finish Guarantee']
    },
    {
      id: 'carpentry',
      title: 'Carpentry Service',
      code: 'NS-CRP-619',
      icon: 'assets/icons/carpentry.png',
      desc: 'Custom wooden furniture, door & window repairs, kitchen cabinet installation, and precision woodwork.',
      tags: ['Custom', 'Repair', 'Cabinetry & Doors'],
      url: 'service.html?type=carpentry',
      badge: 'Finding Pro',
      speed: '60-Min Arrival',
      tech: 'Master Woodcrafter',
      pricing: 'Transparent Fixed',
      warranty: '45-Day Warranty',
      perks: ['Door & Lock Alignment', 'Modular Furniture', 'On-site Precision Fix']
    },
    {
      id: 'ac',
      title: 'AC Service & Repair',
      code: 'NS-AC-215',
      icon: 'assets/icons/ac-service.png',
      desc: 'Deep power jet cleaning, refrigerant gas top-up, filter replacements, and complete HVAC diagnostics.',
      tags: ['Servicing', 'Cooling Tune-up', 'HVAC'],
      url: 'service.html?type=ac',
      badge: 'Finding Pro',
      speed: '45-Min Arrival',
      tech: 'HVAC Specialist',
      pricing: 'Fixed Standard',
      warranty: '90-Day Cooling',
      perks: ['Foam Jet Power Wash', 'Gas Pressure Check', 'Energy Saving Tune-up']
    },
    {
      id: 'relocation',
      title: 'Residential Relocation',
      code: 'NS-REL-804',
      icon: 'assets/icons/relocation.png',
      desc: 'Seamless home shifting, dedicated transport trucks, and skilled labor for careful packing and shifting.',
      tags: ['Transport', 'Shifting', 'Packers & Movers'],
      url: 'relocation.html',
      badge: 'Finding Pro',
      speed: 'Scheduled Slot',
      tech: 'Certified Movers',
      pricing: 'Transparent Quote',
      warranty: 'Transit Insurance',
      perks: ['Multi-layer Packing', 'Dedicated Vehicle', 'Zero Damage Guarantee']
    },
    {
      id: 'solar',
      title: 'Solar Installation',
      code: 'NS-SOL-119',
      icon: 'assets/icons/solar.png',
      desc: 'Rooftop solar panel design & installation, grid inverters, wiring, and government subsidy assistance.',
      tags: ['Green Energy', 'Installation', 'MNRE Subsidy'],
      url: 'solar.html',
      badge: 'Finding Pro',
      speed: 'Free Site Audit',
      tech: 'MNRE Engineers',
      pricing: 'Direct Subsidy Plan',
      warranty: '25-Year Warranty',
      perks: ['Government Subsidy Help', '25-Year Panel Warranty', 'Net Metering Setup']
    }
  ];

  let selectedServiceId = null;

  function getCircleRadius() {
    const width = window.innerWidth;
    if (width <= 340) return 110;
    if (width <= 480) return 125;
    if (width <= 768) return 165;
    if (width <= 1200) return 215;
    return 275;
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
    const bookingIdEl = document.getElementById('detail-booking-id');
    const badgeEl = document.getElementById('detail-badge');
    const descEl = document.getElementById('detail-desc');
    const tagsContainer = document.getElementById('detail-tags-row');
    const perksContainer = document.getElementById('detail-perks-list');
    const viewBtn = document.getElementById('detail-view-btn');

    // Metrics
    const speedEl = document.getElementById('detail-metric-speed');
    const techEl = document.getElementById('detail-metric-tech');
    const pricingEl = document.getElementById('detail-metric-pricing');
    const warrantyEl = document.getElementById('detail-metric-warranty');

    if (iconImg) {
      iconImg.src = service.icon;
      iconImg.alt = service.title;
    }
    if (titleEl) titleEl.textContent = service.title;
    if (bookingIdEl) bookingIdEl.textContent = `Booking ID: ${service.code || 'NS-GF64-443'}`;
    if (badgeEl) badgeEl.textContent = service.badge || 'Finding Pro';
    if (descEl) descEl.textContent = service.desc;

    if (speedEl) speedEl.textContent = service.speed || '60-Min Arrival';
    if (techEl) techEl.textContent = service.tech || 'Verified Pro';
    if (pricingEl) pricingEl.textContent = service.pricing || 'Standard Fixed';
    if (warrantyEl) warrantyEl.textContent = service.warranty || '30–90 Days';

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
