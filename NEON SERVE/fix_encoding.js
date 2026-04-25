const fs = require('fs');
let t = fs.readFileSync('dashboard.js', 'utf8');

// Fix corrupted emojis - these are the exact broken sequences found in the file
const fixes = [
  // Hourglass / timer emojis
  [/\u00e2\u008f\u00b3/g, '⏳'],
  [/â\?3/g, '⏳'],
  [/â\x2f3/g, '⏳'],
  [/\ufffd\?3/g, '⏳'],
  [/dY"?/g, '🔍'],
  // Lightning bolt
  [/\u00e2\u009a\u00a1/g, '⚡'],
  // Magnifying glass
  [/\u00f0\u009f\u0094\u008e/g, '🔍'],
  // Checkmark
  [/\u00e2\u009c\u0085/g, '✅'],
  // Lock
  [/\u00f0\u009f\u0094\u0092/g, '🔒'],
  // Rupee
  [/\u00e2\u0082\u00b9/g, '₹'],
  // Em dash
  [/\u00e2\u0080\u0093/g, '—'],
  // Ellipsis
  [/\u00e2\u0080\u00a6/g, '…'],
];

for (const [pattern, replacement] of fixes) {
  t = t.replace(pattern, replacement);
}

// Fix specific known corrupted strings directly
t = t.replace(/dY"\? Finding a pro\./g, '🔍 Finding a pro…');
t = t.replace(/dY"\?Finding a pro\./g, '🔍 Finding a pro…');
t = t.replace(/\ufffd\?3 Awaiting acceptance/g, '⏳ Awaiting acceptance');
t = t.replace(/\ufffd\?3 Waiting for Pro/g, '⏳ Waiting for Pro');
t = t.replace(/[\uFFFD][^a-zA-Z\s]*3 Awaiting acceptance/g, '⏳ Awaiting acceptance');
t = t.replace(/[\uFFFD][^a-zA-Z\s]*3 Waiting for Pro/g, '⏳ Waiting for Pro');

// Brute-force replace all remaining suspicious ? patterns near known text
t = t.replace(/[^\x00-\x7F]+ Finding a pro/g, '🔍 Finding a pro');
t = t.replace(/[^\x00-\x7F]+ Awaiting acceptance/g, '⏳ Awaiting acceptance');
t = t.replace(/[^\x00-\x7F]+ Waiting for Pro/g, '⏳ Waiting for Pro');
t = t.replace(/[^\x00-\x7F]+ Broadcasting/g, '⚡ Broadcasting');

// Fix Â· (corrupted middle dot)
t = t.replace(/Â·/g, '·');
// Fix Â· in date display
t = t.replace(/, 2026 Â·/g, ', 2026 ·');

fs.writeFileSync('dashboard.js', t, 'utf8');
console.log('Done. Verifying...');

// Verify
const check = fs.readFileSync('dashboard.js', 'utf8');
const hasBroken = check.includes('dY') || check.includes('\ufffd') || check.includes('Â·');
console.log(hasBroken ? 'WARNING: Some broken chars remain' : 'SUCCESS: File looks clean!');
