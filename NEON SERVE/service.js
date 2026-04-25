const serviceData = {
  'cleaning': {
    title: 'Deep Cleaning Services',
    subtitle: 'Professional, eco-friendly home sanitization by vetted experts.',
    features: [
      { title: 'Spotless Guarantee', desc: 'If you find a missed spot within 24 hours, we will reclean it for free.' },
      { title: 'Eco-Friendly Products', desc: 'Safe for children and pets. No harsh chemicals left behind.' },
      { title: 'Trained Professionals', desc: 'Our cleaners are background-checked and thoroughly trained.' }
    ],
    bookingId: 'clean'
  },
  'plumbing': {
    title: 'Expert Plumbing Solutions',
    subtitle: 'Fast, reliable, and leak-free plumbing repairs at transparent prices.',
    features: [
      { title: 'Emergency Response', desc: 'Available 24/7 for burst pipes and overflowing drains.' },
      { title: 'Transparent Pricing', desc: 'No hidden fees. You get the estimate before work begins.' },
      { title: 'Certified Plumbers', desc: 'Licensed professionals who do the job right the first time.' }
    ],
    bookingId: 'plum'
  },
  'electrical': {
    title: 'Safe Electrical Services',
    subtitle: 'Certified electricians for wiring, installations, and repairs.',
    features: [
      { title: 'Strict Safety Standards', desc: 'All work complies with national safety codes to protect your home.' },
      { title: 'Smart Home Ready', desc: 'Experts in modern IoT installations and upgrades.' },
      { title: 'Warranty on Parts', desc: 'We provide a 6-month warranty on all supplied electrical parts.' }
    ],
    bookingId: 'elec'
  },
  'painting': {
    title: 'Premium Painting Services',
    subtitle: 'Flawless finishes for your interior and exterior spaces.',
    features: [
      { title: 'Zero Mess Promise', desc: 'We mask everything carefully and leave your home spotless.' },
      { title: 'High-Quality Paint', desc: 'We use only premium, long-lasting, and low-VOC paints.' },
      { title: 'Color Consultation', desc: 'Free expert advice to help you choose the perfect palette.' }
    ],
    bookingId: 'paint'
  },
  'carpentry': {
    title: 'Custom Carpentry & Repairs',
    subtitle: 'Precision woodwork, furniture assembly, and fixture repairs.',
    features: [
      { title: 'Bespoke Designs', desc: 'Custom furniture built perfectly to your space and specifications.' },
      { title: 'Durable Materials', desc: 'We source high-quality wood and hardware for longevity.' },
      { title: 'Quick Fixes', desc: 'Same-day service available for urgent door and cabinet repairs.' }
    ],
    bookingId: 'carp'
  },
  'ac': {
    title: 'AC Servicing & Repair',
    subtitle: 'Keep your home cool with thorough cleaning and expert diagnostics.',
    features: [
      { title: 'Deep Cleaning', desc: 'Jet-spray cleaning to remove dust and improve cooling efficiency.' },
      { title: 'Gas Refilling', desc: 'Accurate pressure checks and high-quality refrigerant refills.' },
      { title: 'Energy Optimization', desc: 'We tune your AC to reduce electricity bills and increase lifespan.' }
    ],
    bookingId: 'ac'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const type = params.get('type') || 'cleaning'; // default to cleaning if none specified
  
  const data = serviceData[type];
  if (!data) {
    document.getElementById('dynamic-content').innerHTML = `<h2 style="text-align:center; padding:100px;">Service not found.</h2>`;
    return;
  }

  const html = `
    <section class="service-hero">
      <div class="container">
        <h1 class="service-title"><span class="gradient-text">${data.title}</span></h1>
        <p class="service-subtitle">${data.subtitle}</p>
        <div style="display:flex; justify-content:center; gap:24px; margin-top:24px; flex-wrap:wrap;">
           <span style="display:flex; align-items:center; gap:8px;"><svg viewBox="0 0 20 20" fill="#00ff88" width="18" height="18"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg> Vetted Professionals</span>
           <span style="display:flex; align-items:center; gap:8px;"><svg viewBox="0 0 20 20" fill="#00ff88" width="18" height="18"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg> Transparent Pricing</span>
           <span style="display:flex; align-items:center; gap:8px;"><svg viewBox="0 0 20 20" fill="#00ff88" width="18" height="18"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg> On-Time Guarantee</span>
        </div>
      </div>
    </section>

    <section class="trust-section">
      <h2 style="text-align:center; font-size: 2rem;">Why Trust NeonServe?</h2>
      <div class="trust-grid">
        ${data.features.map(f => `
          <div class="trust-card">
            <h3>${f.title}</h3>
            <p>${f.desc}</p>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="booking-cta-section">
      <h2 style="font-size: 2rem; margin-bottom: 24px;">Ready to Book?</h2>
      <button class="btn btn-primary cta-book-btn" onclick="window.location.href='booking.html?service=${data.bookingId}'">
        Book Now
        <svg viewBox="0 0 20 20" fill="currentColor" width="20" height="20"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"/></svg>
      </button>
      <p style="margin-top: 16px; color: var(--text-secondary); font-size: 0.9rem;">No credit card required. Pay after service.</p>
    </section>
  `;

  document.getElementById('dynamic-content').innerHTML = html;
});

