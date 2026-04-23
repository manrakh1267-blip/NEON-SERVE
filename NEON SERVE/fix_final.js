const fs = require('fs');
let t = fs.readFileSync('dashboard.js', 'utf8');

// Map of corrupted sequences -> correct emoji
// These are UTF-8 bytes interpreted as Latin-1
const replacements = [
  ['ðŸ\u0080 ', '🏠'],       // 🏠 house
  ["ðŸ\u0080'", '🏠'],       // 🏠 house variant
  ['ðŸ"‹', '📋'],            // 📋 clipboard
  ["ðŸ'\u00b7", '👷'],       // 👷 construction worker
  ['ðŸ"§', '🔧'],            // 🔧 wrench
  ['ðŸš—', '🚗'],            // 🚗 car
  ['ðŸ"©', '🔩'],            // 🔩 bolt
  ['ðŸ›\u00a0', '🛠'],       // 🛠 tools
  ['ðŸ¤', '🤝'],             // 🤝 handshake
  ["ðŸ'·", '👷'],            // 👷 alt encoding
  ['ðŸŽ', '🎁'],             // 🎁 gift
  ['ðŸ"§', '🔧'],            // 🔧 wrench alt
];

for (const [bad, good] of replacements) {
  t = t.replace(new RegExp(bad.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), good);
}

// Catch-all: any remaining ð sequences near known words
t = t.replace(/ðŸ[^\s'",`<>]+/g, (match) => {
  console.log('Replacing unknown sequence:', JSON.stringify(match));
  return '🏠'; // fallback
});

fs.writeFileSync('dashboard.js', t, { encoding: 'utf8', flag: 'w' });

// Verify
const check = t.split('\n').filter(l => /ðŸ/.test(l));
console.log('Remaining bad lines after fix:', check.length);
if (check.length > 0) check.forEach(l => console.log(' -', l.trim().slice(0, 100)));
else console.log('All clean!');
