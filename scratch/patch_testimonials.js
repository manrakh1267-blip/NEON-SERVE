const fs = require('fs');

let css = fs.readFileSync('styles.css', 'utf8');

const oldTestimonialBlock = `/* ──────────────────────────────────────────────────────────────
   TESTIMONIALS — Premium card look
   ────────────────────────────────────────────────────────────── */
.testimonial-card {
  border-radius: 20px;
  padding: 28px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  box-shadow: var(--card-shadow-rest);
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1),
              box-shadow 0.3s ease,
              border-color 0.25s ease;
  position: relative;
  overflow: hidden;
}
.testimonial-card::before {
  content: '"';
  position: absolute;
  top: -10px; right: 16px;
  font-size: 8rem;
  font-family: Georgia, serif;
  line-height: 1;
  color: rgba(255,107,53,0.06);
  pointer-events: none;
}
[data-theme="light"] .testimonial-card {
  background: #FFFBF8 !important;
  border-color: rgba(232, 215, 200, 0.85) !important;
}
.testimonial-card:hover {
  transform: translateY(-6px) !important;
  border-color: rgba(255,107,53,0.2) !important;
  box-shadow: var(--card-shadow-hover) !important;
}`;

const newTestimonialBlock = `/* ──────────────────────────────────────────────────────────────
   TESTIMONIALS — 3D Carousel Card Refinement
   ────────────────────────────────────────────────────────────── */
.testimonial-card {
  position: absolute !important;
  top: 50% !important;
  left: 50% !important;
  width: 380px;
  max-width: 85vw;
  padding: 28px;
  border-radius: 20px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  box-shadow: 0 10px 30px rgba(0,0,0,0.15);
  cursor: pointer;
  user-select: none;
  overflow: hidden;
  transition: transform 0.8s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.8s, border-color var(--t-base), box-shadow var(--t-base);
  backface-visibility: hidden;
}
.testimonial-card::before {
  content: '"';
  position: absolute;
  top: -10px; right: 16px;
  font-size: 8rem;
  font-family: Georgia, serif;
  line-height: 1;
  color: rgba(255,107,53,0.06);
  pointer-events: none;
}
[data-theme="light"] .testimonial-card {
  background: #FFFFFF !important;
  border-color: rgba(230, 222, 212, 0.85) !important;
  box-shadow: 0 10px 30px rgba(45, 25, 15, 0.08) !important;
}
[data-theme="light"] .testimonial-card.active-card {
  border-color: #FF6B35 !important;
  box-shadow: 0 16px 40px rgba(255, 107, 53, 0.18), 0 0 0 1px rgba(255, 107, 53, 0.25) !important;
}
.testimonial-card:not(.active-card):hover {
  opacity: 0.95 !important;
  border-color: rgba(255, 107, 53, 0.4) !important;
  box-shadow: 0 12px 30px rgba(255, 107, 53, 0.1) !important;
}`;

// Normalize line endings for replacement
const normalize = s => s.replace(/\r\n/g, '\n');
const isCRLF = css.includes('\r\n');

let normCSS = normalize(css);
let normOld = normalize(oldTestimonialBlock);
let normNew = normalize(newTestimonialBlock);

if (normCSS.includes(normOld)) {
  normCSS = normCSS.replace(normOld, normNew);
  css = isCRLF ? normCSS.replace(/\n/g, '\r\n') : normCSS;
  fs.writeFileSync('styles.css', css, 'utf8');
  console.log('Successfully fixed testimonials-card position in styles.css!');
} else {
  console.log('Target block not found, check matching.');
}
