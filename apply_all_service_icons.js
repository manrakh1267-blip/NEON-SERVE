const fs = require('fs');
const path = require('path');

// Read the original index_recovered.html
let html = fs.readFileSync('index_recovered.html', 'utf8');

const imgStyle = 'width:100%;height:100%;object-fit:contain;border-radius:12px;';

const replacements = [
  { id: 'service-deep-cleaning', file: 'deep-cleaning.png', alt: 'Deep Cleaning' },
  { id: 'service-refrigerator',  file: 'refrigerator.png',  alt: 'Refrigerator Repair' },
  { id: 'service-ac',            file: 'ac-service.png',    alt: 'AC Service' },
  { id: 'service-relocation',    file: 'relocation.png',    alt: 'Relocation' },
  { id: 'service-plumbing',      file: 'plumbing.png',      alt: 'Plumbing Service' },
  { id: 'service-geyser',        file: 'geyser.png',        alt: 'Geyser Repair' },
  { id: 'service-ro',            file: 'water-purifier.png',alt: 'Water Purifier Repair' },
  { id: 'service-washing',       file: 'washing-machine.png',alt: 'Washing Machine Repair' },
  { id: 'service-electrical',    file: 'electrical.png',    alt: 'Electrical Service' },
  { id: 'service-painting',      file: 'painting.png',      alt: 'Painting Service' },
  { id: 'service-carpentry',     file: 'carpentry.png',     alt: 'Carpentry Service' },
];

for (const { id, file, alt } of replacements) {
  // Find the article with this id, then replace the card-icon-wrap inner span with img
  const articlePattern = new RegExp(
    `(id="${id}"[\\s\\S]*?<div class="card-icon-wrap [^"]+">)\\s*<span[^>]*>[\\s\\S]*?<\\/span>\\s*(<\\/div>)`,
    'g'
  );
  const before = html;
  html = html.replace(articlePattern, (match, p1, p2) => {
    return `${p1}\n              <img src="assets/icons/${file}" alt="${alt}" style="${imgStyle}" />\n            ${p2}`;
  });
  
  if (html !== before) {
    console.log(`✓ Replaced icon for: ${id}`);
  } else {
    console.log(`✗ WARNING: No match for: ${id}`);
  }
}

// Add Solar card if not already present
if (!html.includes('service-solar')) {
  const solarCard = `
        <article class="service-card tilt-card" id="service-solar" tabindex="0" aria-label="Solar Installation" onclick="window.location.href='booking.html'" style="cursor: pointer;">
          <div class="card-glow"></div>
          <div class="card-inner">
            <div class="card-icon-wrap icon-amber" style="background:transparent;border:none;padding:0;overflow:hidden;">
              <img src="assets/icons/solar.png" alt="Solar Installation" style="${imgStyle}" />
            </div>
            <h3 class="card-title">Solar Installation</h3>
            <p class="card-desc">Rooftop solar panel installation, wiring, inverter setup, and government subsidy assistance.</p>
            <div class="card-tags">
              <span class="tag">Green Energy</span>
              <span class="tag">Installation</span>
            </div>
            <a href="booking.html" class="card-cta">Book Now →</a>
          </div>
        </article>
`;
  // Insert before the closing </div> of services-grid
  html = html.replace(
    /(<\/div>\s*<\/div>\s*<\/section>\s*<!-- =+ HOW IT WORKS)/,
    solarCard + '$1'
  );
  console.log('✓ Added Solar card');
}

// Clean up heart icon and three.js script
html = html.replace('Made with ♥ in India', 'Made with ❤️ in India');
html = html.replace('<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>', '');

fs.writeFileSync('index.html', html, 'utf8');
console.log('\nDone! index.html fully reconstructed and updated.');
