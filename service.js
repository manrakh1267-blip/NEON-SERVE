const serviceData = {
  'cleaning': {
    title: 'Deep Cleaning Services',
    subtitle: 'Professional, eco-friendly home sanitization by vetted experts.',
    icon: 'deep-cleaning.png',
    bookingId: 'clean',
    issues: [
      { icon: '✨', title: 'Stubborn Stains' },
      { icon: '🛋️', title: 'Sofa & Carpet Cleaning' },
      { icon: '🚿', title: 'Bathroom Descaling' },
      { icon: '🍳', title: 'Kitchen Chimney Oil' },
      { icon: '🧹', title: 'Dust & Allergen Removal' },
      { icon: '🪟', title: 'Window Track Cleaning' }
    ],
    features: [
      { title: 'Spotless Guarantee', desc: 'If you find a missed spot within 24 hours, we will reclean it for free.', icon: '🏆' },
      { title: 'Eco-Friendly Products', desc: 'Safe for children and pets. No harsh chemicals left behind.', icon: '🌿' },
      { title: 'Trained Professionals', desc: 'Our cleaners are background-checked and thoroughly trained.', icon: '👷' },
      { title: 'Transparent Pricing', desc: 'You get a full cost estimate before work begins. No hidden fees.', icon: '💰' }
    ]
  },
  'plumbing': {
    title: 'Expert Plumbing Solutions',
    subtitle: 'Fast, reliable, and leak-free plumbing repairs at transparent prices.',
    icon: 'plumbing.png',
    bookingId: 'plum',
    issues: [
      { icon: '💧', title: 'Leaking Taps' },
      { icon: '🚽', title: 'Toilet Flush Repair' },
      { icon: '🚰', title: 'Pipe Blockage' },
      { icon: '🔧', title: 'Motor Installation' },
      { icon: '🚿', title: 'Shower Replacement' },
      { icon: '🌊', title: 'Water Tank Cleaning' }
    ],
    features: [
      { title: 'Certified Plumbers', desc: 'Licensed professionals who do the job right the first time.', icon: '🏆' },
      { title: 'Transparent Pricing', desc: 'No hidden fees. You get the estimate before work begins.', icon: '💰' },
      { title: 'Emergency Response', desc: 'Available 24/7 for burst pipes and overflowing drains.', icon: '⚡' },
      { title: 'Real-Time Job Tracking', desc: 'Track your technician\'s location and get live status updates.', icon: '📱' }
    ]
  },
  'electrical': {
    title: 'Safe Electrical Services',
    subtitle: 'Certified electricians for wiring, installations, and repairs.',
    icon: 'electrical.png',
    bookingId: 'elec',
    issues: [
      { icon: '🔌', title: 'Switchboard Repair' },
      { icon: '💡', title: 'Light Installation' },
      { icon: '⚡', title: 'MCB Tripping' },
      { icon: '🔋', title: 'Inverter Setup' },
      { icon: '🪭', title: 'Fan Repair' },
      { icon: '🏠', title: 'Full House Wiring' }
    ],
    features: [
      { title: 'Strict Safety Standards', desc: 'All work complies with national safety codes to protect your home.', icon: '🛡️' },
      { title: 'Smart Home Ready', desc: 'Experts in modern IoT installations and upgrades.', icon: '📱' },
      { title: 'Transparent Pricing', desc: 'No hidden fees, no surprise charges. You approve, we proceed.', icon: '💰' },
      { title: 'Same-Day Service', desc: 'Electrical emergencies can\'t wait. We provide fast response.', icon: '⚡' }
    ]
  },
  'painting': {
    title: 'Premium Painting Services',
    subtitle: 'Flawless finishes for your interior and exterior spaces.',
    icon: 'painting.png',
    bookingId: 'paint',
    issues: [
      { icon: '🖌️', title: 'Touch-up & Patch' },
      { icon: '🏠', title: 'Full House Painting' },
      { icon: '🧱', title: 'Exterior Walls' },
      { icon: '🚪', title: 'Door Enamel Paint' },
      { icon: '💧', title: 'Waterproofing' },
      { icon: '✨', title: 'Texture Painting' }
    ],
    features: [
      { title: 'Zero Mess Promise', desc: 'We mask everything carefully and leave your home spotless.', icon: '✨' },
      { title: 'High-Quality Paint', desc: 'We use only premium, long-lasting, and low-VOC paints.', icon: '🎨' },
      { title: 'Color Consultation', desc: 'Free expert advice to help you choose the perfect palette.', icon: '💡' },
      { title: 'Dedicated Supervisors', desc: 'A dedicated site supervisor ensures the job is done perfectly.', icon: '👷' }
    ]
  },
  'carpentry': {
    title: 'Custom Carpentry & Repairs',
    subtitle: 'Precision woodwork, furniture assembly, and fixture repairs.',
    icon: 'carpentry.png',
    bookingId: 'carp',
    issues: [
      { icon: '🚪', title: 'Door Repair & Locks' },
      { icon: '🪑', title: 'Furniture Assembly' },
      { icon: '🗄️', title: 'Cabinet Fixes' },
      { icon: '🛏️', title: 'Custom Woodwork' },
      { icon: '🖼️', title: 'Drilling & Hanging' },
      { icon: '🛋️', title: 'Sofa Repairs' }
    ],
    features: [
      { title: 'Bespoke Designs', desc: 'Custom furniture built perfectly to your space and specifications.', icon: '📏' },
      { title: 'Durable Materials', desc: 'We source high-quality wood and hardware for longevity.', icon: '🪵' },
      { title: 'Quick Fixes', desc: 'Same-day service available for urgent door and cabinet repairs.', icon: '⚡' },
      { title: 'Clean Workspaces', desc: 'We clean up the sawdust and debris before we leave.', icon: '✨' }
    ]
  },
  'ac': {
    title: 'AC Servicing & Repair',
    subtitle: 'Keep your home cool with thorough cleaning and expert diagnostics.',
    icon: 'ac-service.png',
    bookingId: 'ac',
    issues: [
      { icon: '❄️', title: 'Not Cooling' },
      { icon: '🌬️', title: 'Gas Refilling' },
      { icon: '💦', title: 'Water Leakage' },
      { icon: '🔊', title: 'Loud Noise' },
      { icon: '🌬️', title: 'Deep Cleaning' },
      { icon: '⚙️', title: 'Compressor Repair' }
    ],
    features: [
      { title: 'Brand-Certified Technicians', desc: 'Our technicians are trained across all major AC brands.', icon: '🏆' },
      { title: 'Transparent Pricing', desc: 'Full cost estimate before work begins. No hidden fees.', icon: '💰' },
      { title: 'Energy Optimization', desc: 'We tune your AC to reduce electricity bills and increase lifespan.', icon: '⚡' },
      { title: 'Genuine Spare Parts', desc: 'We use only genuine OEM-grade spare parts and pure refrigerant gas.', icon: '🔧' }
    ]
  }
};

document.addEventListener('DOMContentLoaded', async () => {
  const params = new URLSearchParams(window.location.search);
  const type = params.get('type') || 'cleaning';
  
  const data = serviceData[type];
  if (!data) {
    document.getElementById('dynamic-content').innerHTML = `<h2 style="text-align:center; padding:100px;">Service not found.</h2>`;
    return;
  }

  // Fetch dynamic warranty days
  let warrantyDays = 90;
  if (typeof NSStore !== 'undefined' && NSStore.getWarrantyDays) {
    warrantyDays = await NSStore.getWarrantyDays();
  }

  const html = `
    <section class="service-hero">
      <div class="container">
        <div style="margin-bottom:16px; display: flex; justify-content: center; align-items: center;">
          <img src="assets/icons/${data.icon}" alt="${data.title}" style="width: 80px; height: 80px; object-fit: contain; filter: drop-shadow(0 0 10px rgba(0, 255, 136, 0.4)); margin: 0 auto;">
        </div>
        <h1 class="service-title"><span class="gradient-text">${data.title}</span></h1>
        <p class="service-subtitle">${data.subtitle}</p>
        <div style="display:flex; justify-content:center; gap:24px; margin-top:24px; flex-wrap:wrap;">
           <span style="display:flex; align-items:center; gap:8px;"><svg viewBox="0 0 20 20" fill="#00ff88" width="18" height="18"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg> Certified Technicians</span>
           <span style="display:flex; align-items:center; gap:8px;" class="warranty-badge"><svg viewBox="0 0 20 20" fill="#00ff88" width="18" height="18"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg> <span class="warranty-text">${warrantyDays}-Day</span> Repair Warranty</span>
           <span style="display:flex; align-items:center; gap:8px;"><svg viewBox="0 0 20 20" fill="#00ff88" width="18" height="18"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg> Transparent Pricing</span>
        </div>
      </div>
    </section>

    <section class="issues-section">
      <h2 style="text-align:center; font-size: 1.8rem;">Common Issues We Fix</h2>
      <div class="issues-grid">
        ${data.issues.map(i => `
          <div class="issue-chip"><span>${i.icon}</span><p>${i.title}</p></div>
        `).join('')}
      </div>
    </section>

    <section class="trust-section">
      <h2 style="text-align:center; font-size: 1.8rem;">Why Trust NeonServe for ${data.title}?</h2>
      <div class="trust-grid">
        ${data.features.map(f => `
          <div class="trust-card">
            <div class="tc-icon">${f.icon}</div>
            <h3>${f.title}</h3>
            <p>${f.desc}</p>
          </div>
        `).join('')}
      </div>
      <div class="guarantee-bar">
        <div class="guarantee-item">✅ Background Verified</div>
        <div class="guarantee-item">✅ Insured Technicians</div>
        <div class="guarantee-item">✅ Post-Service Support</div>
        <div class="guarantee-item">✅ Zero Upfront Payment</div>
      </div>
    </section>

    <section class="booking-cta-section">
      <h2 style="font-size: 2rem; margin-bottom: 16px;">Ready to Book ${data.title}?</h2>
      <p style="color: var(--text-secondary); margin-bottom: 32px;">Get a certified professional at your door — same day, transparent pricing.</p>
      <button class="btn btn-primary cta-book-btn" onclick="window.location.href='booking.html?service=${data.bookingId}'">
        <img src="assets/icons/${data.icon}" style="width:20px;height:20px;filter:brightness(0) invert(1); margin-right:8px;"> Book Service Now
        <svg viewBox="0 0 20 20" fill="currentColor" width="20" height="20"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"/></svg>
      </button>
      <p style="margin-top: 16px; color: var(--text-secondary); font-size: 0.9rem;">No upfront payment. Pay only after the job is done to your satisfaction.</p>
    </section>
  `;

  document.getElementById('dynamic-content').innerHTML = html;
});
