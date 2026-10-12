const fs = require('fs');

let css = fs.readFileSync('styles.css', 'utf8');

// 1. Fix line 156-158 peach background on light theme service-card
css = css.replace(
  /\[data-theme="light"\] \.service-card\s*\{\s*background:\s*#FCE8D8\s*!important;\s*\}/g,
  `[data-theme="light"] .service-card {
  background: #FFFFFF !important;
  border: 1px solid rgba(230, 222, 212, 0.85) !important;
  box-shadow: 0 4px 20px -2px rgba(45, 25, 15, 0.05), 0 1px 3px rgba(0, 0, 0, 0.02) !important;
  border-radius: 18px !important;
}`
);

// 2. Fix lines 148-155 card radius and border
css = css.replace(
  /\[data-theme="light"\] \.service-card,\s*\[data-theme="light"\] \.testimonial-card,\s*\[data-theme="light"\] \.trust-card\s*\{\s*border:\s*1px solid #F0E4DA\s*!important;\s*box-shadow:\s*0 1px 6px rgba\(255,107,53,0\.06\)\s*!important;\s*background:\s*#FFFBF8\s*!important;\s*border-radius:\s*12px\s*!important;\s*\}/g,
  `[data-theme="light"] .service-card,
[data-theme="light"] .testimonial-card,
[data-theme="light"] .trust-card {
  border: 1px solid rgba(230, 222, 212, 0.85) !important;
  box-shadow: 0 4px 20px -2px rgba(45, 25, 15, 0.05), 0 1px 3px rgba(0, 0, 0, 0.02) !important;
  background: #FFFFFF !important;
  border-radius: 18px !important;
}`
);

// 3. Fix hover state on light theme cards
css = css.replace(
  /\[data-theme="light"\] \.service-card:hover,\s*\[data-theme="light"\] \.trust-card:hover\s*\{\s*border-color:\s*#E8D4C4\s*!important;\s*box-shadow:\s*0 4px 14px rgba\(255,107,53,0\.12\)\s*!important;\s*transform:\s*translateY\(-4px\)\s*!important;\s*\}/g,
  `[data-theme="light"] .service-card:hover,
[data-theme="light"] .trust-card:hover {
  border-color: rgba(255, 107, 53, 0.45) !important;
  box-shadow: 0 16px 36px -6px rgba(255, 107, 53, 0.16), 0 4px 12px rgba(0,0,0,0.04) !important;
  transform: translateY(-6px) !important;
  background: #FFFFFF !important;
}`
);

// 4. Fix light theme navbar scrolled shadow smudge (lines 3876-3883)
css = css.replace(
  /\[data-theme="light"\] \.navbar\.scrolled\s*\{\s*background:\s*rgba\(255,252,249,0\.94\)\s*!important;\s*backdrop-filter:\s*blur\(24px\)\s*saturate\(180%\)\s*!important;\s*box-shadow:\s*0 1px 0 #F0E4DA,\s*0 4px 24px rgba\(180,120,80,0\.1\)\s*!important;\s*\}/g,
  `[data-theme="light"] .navbar.scrolled {
  background: rgba(255, 255, 255, 0.94) !important;
  backdrop-filter: blur(20px) saturate(180%) !important;
  -webkit-backdrop-filter: blur(20px) saturate(180%) !important;
  border-bottom: 1px solid rgba(230, 220, 210, 0.75) !important;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04) !important;
}`
);

// 5. Fix card-cta grey color in light theme (line 4224)
css = css.replace(
  /\[data-theme="light"\] \.card-cta\s*\{\s*color:\s*#999\s*!important;\s*\}/g,
  `[data-theme="light"] .card-cta {
  color: #FF6B35 !important;
  border-top-color: rgba(230, 220, 210, 0.7) !important;
}`
);

// 6. Fix card-icon-wrap in light mode to look high-end and soft (lines 4099-4108)
css = css.replace(
  /\[data-theme="light"\] \.card-icon-wrap,\s*\[data-theme="light"\] \.card-icon-wrap\.icon-blue,\s*\[data-theme="light"\] \.card-icon-wrap\.icon-cyan,\s*\[data-theme="light"\] \.card-icon-wrap\.icon-amber,\s*\[data-theme="light"\] \.card-icon-wrap\.icon-purple,\s*\[data-theme="light"\] \.card-icon-wrap\.icon-green\s*\{\s*background:\s*#ffffff\s*!important;\s*border:\s*1\.5px solid rgba\(200,\s*180,\s*165,\s*0\.5\)\s*!important;\s*box-shadow:\s*0 4px 16px rgba\(0,0,0,0\.07\),\s*0 1px 4px rgba\(0,0,0,0\.04\)\s*!important;\s*\}/g,
  `[data-theme="light"] .card-icon-wrap,
[data-theme="light"] .card-icon-wrap.icon-blue,
[data-theme="light"] .card-icon-wrap.icon-cyan,
[data-theme="light"] .card-icon-wrap.icon-amber,
[data-theme="light"] .card-icon-wrap.icon-purple,
[data-theme="light"] .card-icon-wrap.icon-green {
  background: linear-gradient(135deg, #FFF9F5, #FFF2E8) !important;
  border: 1px solid rgba(255, 107, 53, 0.18) !important;
  box-shadow: 0 4px 14px rgba(255, 107, 53, 0.08), 0 1px 3px rgba(0,0,0,0.02) !important;
}`
);

// 7. Fix card-icon-wrap hover in light mode
css = css.replace(
  /\[data-theme="light"\] \.service-card:hover \.card-icon-wrap\s*\{\s*border-color:\s*rgba\(255,107,53,0\.3\)\s*!important;\s*box-shadow:\s*0 8px 24px rgba\(255,107,53,0\.14\),\s*0 2px 6px rgba\(0,0,0,0\.05\)\s*!important;\s*\}/g,
  `[data-theme="light"] .service-card:hover .card-icon-wrap {
  background: #FFF2E8 !important;
  border-color: rgba(255, 107, 53, 0.45) !important;
  box-shadow: 0 8px 22px rgba(255, 107, 53, 0.2) !important;
  transform: translateY(-3px) scale(1.04) !important;
}`
);

// 8. Fix tag colors in light mode
css = css.replace(
  /\[data-theme="light"\] \.tag\s*\{\s*background:\s*#FFF5F0\s*!important;\s*border-color:\s*rgba\(255,107,53,0\.18\)\s*!important;\s*color:\s*#9A7060\s*!important;\s*\}/g,
  `[data-theme="light"] .tag {
  background: #FFF5EE !important;
  border: 1px solid rgba(255, 107, 53, 0.16) !important;
  color: #B2461D !important;
  font-weight: 600 !important;
}`
);

// 9. Add global scroll-margin-top and smooth scroll for anchors
if (!css.includes('scroll-margin-top: calc(var(--nav-h')) {
  css += `\n
/* Smooth scroll & anchor offset to prevent fixed navbar from hiding section titles */
html {
  scroll-behavior: smooth;
}
section[id], [id] {
  scroll-margin-top: calc(var(--nav-h, 72px) + 24px) !important;
}
`;
}

fs.writeFileSync('styles.css', css, 'utf8');
console.log('styles.css successfully upgraded!');
