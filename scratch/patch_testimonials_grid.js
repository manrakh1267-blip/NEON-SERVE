const fs = require('fs');

// 1. Update app.js: Replace buggy 3D calculation with clean grid initialization
let appJs = fs.readFileSync('app.js', 'utf8');

const oldAppJsBlock = `/* ── 12. TESTIMONIALS 3D ROTATION CAROUSEL ────────────────── */
function initTestimonialsCarousel() {
  const container = document.querySelector('.testimonials-carousel-container');
  if (!container) return;

  const track = container.querySelector('.testimonials-carousel-track');
  const cards = Array.from(container.querySelectorAll('.testimonial-card'));
  if (!cards.length) return;

  let currentIndex = 0;
  let autoRotateInterval;

  function updateCarousel() {
    const isMobile = window.innerWidth < 700;
    const radius = isMobile ? 90 : 360;
    const numCards = cards.length;

    cards.forEach((card, index) => {
      // Calculate angle offset relative to current active index
      const angle = ((index - currentIndex) * (2 * Math.PI)) / numCards;

      // X: horizontal shift along circle circumference
      // Z: depth scale (negative pushes it back into screen)
      const x = Math.sin(angle) * radius;
      const z = (Math.cos(angle) - 1) * radius;

      // Scale and opacity relative to Z-depth (front cards are larger/fully visible)
      const cosVal = Math.cos(angle);
      const scale = 0.75 + 0.25 * (cosVal + 1) / 2;
      const opacity = 0.4 + 0.6 * (cosVal + 1) / 2;

      // Transform translation and scaling
      card.style.transform = \`translate(-50%, -50%) translate3d(\${x}px, 0, \${z}px) scale(\${scale})\`;
      card.style.opacity = opacity;
      
      // Keep pointer events enabled so hover highlights work on all cards
      card.style.pointerEvents = 'auto';

      if (index === currentIndex) {
        card.classList.add('active-card');
      } else {
        card.classList.remove('active-card');
      }
    });
  }

  function nextCard() {
    currentIndex = (currentIndex + 1) % cards.length;
    updateCarousel();
  }

  // Auto-rotation every 4 seconds
  function startAutoRotate() {
    stopAutoRotate();
    autoRotateInterval = setInterval(nextCard, 4000);
  }

  function stopAutoRotate() {
    if (autoRotateInterval) clearInterval(autoRotateInterval);
  }

  // Click handler to bring clicked card to front
  cards.forEach((card, index) => {
    card.addEventListener('click', () => {
      currentIndex = index;
      updateCarousel();
      startAutoRotate();
    });
  });

  // Event bindings
  container.addEventListener('mouseenter', stopAutoRotate);
  container.addEventListener('mouseleave', startAutoRotate);
  window.addEventListener('resize', updateCarousel);

  // Initialize
  updateCarousel();
  startAutoRotate();
}`;

const newAppJsBlock = `/* ── 12. TESTIMONIALS CLEAN GRID ────────────────── */
function initTestimonialsCarousel() {
  const container = document.querySelector('.testimonials-carousel-container');
  if (!container) return;

  const cards = Array.from(container.querySelectorAll('.testimonial-card'));
  if (!cards.length) return;

  // Clear any inline styles so clean CSS grid takes full control
  cards.forEach(card => {
    card.style.transform = '';
    card.style.opacity = '';
    card.style.pointerEvents = 'auto';
  });
}`;

const normalize = s => s.replace(/\r\n/g, '\n');
const isAppCRLF = appJs.includes('\r\n');

let normApp = normalize(appJs);
let normOldApp = normalize(oldAppJsBlock);
let normNewApp = normalize(newAppJsBlock);

if (normApp.includes(normOldApp)) {
  normApp = normApp.replace(normOldApp, normNewApp);
  appJs = isAppCRLF ? normApp.replace(/\n/g, '\r\n') : normApp;
  fs.writeFileSync('app.js', appJs, 'utf8');
  console.log('app.js successfully updated!');
} else {
  console.log('app.js old block not matched directly, checking regex...');
  normApp = normApp.replace(/\/\* ── 12\. TESTIMONIALS 3D ROTATION CAROUSEL[\s\S]*?startAutoRotate\(\);\s*\}/, normNewApp);
  appJs = isAppCRLF ? normApp.replace(/\n/g, '\r\n') : normApp;
  fs.writeFileSync('app.js', appJs, 'utf8');
  console.log('app.js successfully updated via regex!');
}

// 2. Update styles.css: Convert testimonials to modern 3-column responsive grid
let css = fs.readFileSync('styles.css', 'utf8');
const isCssCRLF = css.includes('\r\n');
let normCss = normalize(css);

const oldCarouselCss = `/* ============================================================
   TESTIMONIALS
   ============================================================ */
.testimonials { background: transparent; overflow-x: clip; padding: 90px 0 110px; }

[data-theme="light"] .testimonials { background: var(--bg-base); }

.testimonials-carousel-container {
  position: relative;
  width: 100%;
  max-width: 900px;
  height: 380px;
  margin: 40px auto 0;
  perspective: 1000px;
  overflow: visible;
}

.testimonials-carousel-track {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
}

.testimonial-card {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 380px;
  max-width: 85vw;
  padding: 28px;
  border-radius: var(--r-lg);
  background: var(--bg-card);
  border: 1px solid var(--border);
  transition: transform 0.8s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.8s, border-color var(--t-base), box-shadow var(--t-base);
  cursor: pointer;
  user-select: none;
  box-shadow: 0 10px 30px rgba(0,0,0,0.15);
  backface-visibility: hidden;
}

.testimonial-card.active-card {
  border-color: var(--border-accent);
  box-shadow: 0 15px 40px rgba(0,245,255,0.15), 0 0 0 1px rgba(0,245,255,0.2);
  z-index: 10;
}

.testimonial-card:not(.active-card):hover {
  opacity: 0.95 !important;
  border-color: rgba(0, 245, 255, 0.4);
  box-shadow: 0 12px 30px rgba(0, 245, 255, 0.08);
}

/* ── Mobile: compact testimonial card ── */
@media (max-width: 700px) {
  .testimonials-carousel-container {
    height: 250px;
    margin: 20px auto 0;
    /* overflow: clip clips visually but does NOT create a scroll container,
       so touch-scroll events pass through to the page — no scroll blocking */
    overflow: clip;
  }
  .testimonial-card {
    width: 240px;
    max-width: 68vw;
    padding: 16px;
    border-radius: 12px;
  }
  .testimonial-card .stars {
    font-size: 0.8rem;
    margin-bottom: 10px;
  }
  .testimonial-card .test-text {
    font-size: 0.8rem;
    margin-bottom: 14px;
    line-height: 1.5;
  }
  .testimonial-card .test-author {
    gap: 8px;
  }
  .testimonial-card .test-avatar {
    width: 32px;
    height: 32px;
    font-size: 0.8rem;
  }
  .testimonial-card .test-author strong {
    font-size: 0.82rem;
  }
  .testimonial-card .test-author span {
    font-size: 0.72rem;
  }
}`;

const newCarouselCss = `/* ============================================================
   TESTIMONIALS — Modern Responsive Grid
   ============================================================ */
.testimonials { background: transparent; padding: 80px 0 100px; position: relative; }
[data-theme="light"] .testimonials { background: var(--bg-base); }

.testimonials-carousel-container {
  width: 100%;
  max-width: 1200px;
  margin: 40px auto 0;
  height: auto !important;
  position: static !important;
  overflow: visible !important;
}

.testimonials-carousel-track {
  display: grid !important;
  grid-template-columns: repeat(3, 1fr) !important;
  gap: 24px !important;
  width: 100% !important;
  height: auto !important;
  transform: none !important;
}

.testimonial-card {
  position: relative !important;
  top: auto !important;
  left: auto !important;
  transform: none !important;
  opacity: 1 !important;
  width: 100% !important;
  max-width: 100% !important;
  padding: 32px 28px !important;
  border-radius: 20px !important;
  background: var(--bg-card);
  border: 1px solid var(--border);
  box-shadow: 0 4px 20px -2px rgba(45, 25, 15, 0.05), 0 1px 3px rgba(0, 0, 0, 0.02) !important;
  display: flex !important;
  flex-direction: column !important;
  justify-content: space-between !important;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease !important;
  overflow: hidden !important;
  cursor: default !important;
}

.testimonial-card:hover {
  transform: translateY(-5px) !important;
  border-color: rgba(255, 107, 53, 0.45) !important;
  box-shadow: 0 16px 36px -6px rgba(255, 107, 53, 0.16) !important;
}

[data-theme="light"] .testimonial-card {
  background: #FFFFFF !important;
  border: 1px solid rgba(230, 222, 212, 0.85) !important;
}

/* ── Tablet & Mobile: Smooth Horizontal Swipe Track ── */
@media (max-width: 960px) {
  .testimonials-carousel-track {
    display: flex !important;
    overflow-x: auto !important;
    scroll-snap-type: x mandatory !important;
    gap: 16px !important;
    padding: 10px 4px 20px !important;
    -webkit-overflow-scrolling: touch !important;
    scrollbar-width: none !important;
  }
  .testimonials-carousel-track::-webkit-scrollbar {
    display: none !important;
  }
  .testimonial-card {
    flex: 0 0 85% !important;
    max-width: 340px !important;
    scroll-snap-align: center !important;
  }
}

@media (max-width: 600px) {
  .testimonial-card {
    flex: 0 0 92% !important;
    padding: 24px 20px !important;
  }
}`;

let normOldCss = normalize(oldCarouselCss);
let normNewCss = normalize(newCarouselCss);

if (normCss.includes(normOldCss)) {
  normCss = normCss.replace(normOldCss, normNewCss);
} else {
  // Regex replacement for the older block
  normCss = normCss.replace(
    /\/\* ============================================================\s*TESTIMONIALS[\s\S]*?\.test-author span\s*\{[^}]+\}\s*\}/,
    normNewCss
  );
}

// Clean up duplicate block at lines 4320-4363 if present
normCss = normCss.replace(
  /\/\* ──+[\s\r\n]*TESTIMONIALS ──+[\s\S]*?\.testimonial-card:not\(\.active-card\):hover\s*\{[^}]+\}\s*\}/g,
  ''
);

css = isCssCRLF ? normCss.replace(/\n/g, '\r\n') : normCss;
fs.writeFileSync('styles.css', css, 'utf8');
console.log('styles.css successfully updated to 3-column responsive grid!');
