const fs = require('fs');
let text = fs.readFileSync('dashboard.js', 'utf8');

text = text.replace(/â ³/g, '⏳');
text = text.replace(/âš¡/g, '⚡');
text = text.replace(/ðŸ”Ž/g, '🔍');
text = text.replace(/âœ…/g, '✅');
text = text.replace(/ðŸ”’/g, '🔒');
text = text.replace(/â‚¹/g, '₹');
text = text.replace(/â€”/g, '—');
text = text.replace(/â€¦/g, '…');
text = text.replace(/ðŸŽ‰/g, '🎉');
text = text.replace(/ðŸ’°/g, '💰');

text = text.replace(/const map = \{[\s\S]*?\};/, `const map = {
    'Deep Cleaning':'🧹','Plumbing':'🔧','Electrical':'⚡',
    'Painting':'🎨','Carpentry':'🪚','AC Service':'❄️',
  };`);
text = text.replace(/return map\[s\] \|\| '[^']*';/, "return map[s] || '🏠';");

// Handle secondary corruptions caused by PowerShell's ? fallback
text = text.replace(/TBD[^a-zA-Z]+awaiting estimate/g, 'TBD — awaiting estimate');
text = text.replace(/\?\? Closed/g, '🔒 Closed');
text = text.replace(/\? Active/g, '✅ Active');
text = text.replace(/\s\?\?\s/g, ' — ');
text = text.replace(/\?"/g, '—');
text = text.replace(/dY\?/g, '🏠');

// Fix contact list (since we overwrote it with the vercel download)
text = text.replace(/<div style="font-size:.72rem;color:#8b97a9;">\$\{b\.service \|\| 'Service'\}  \$\{isCompleted \? '\?\? Closed' : '\? Active'\}<\/div>/g, '<div style="font-size:.72rem;color:#8b97a9;">${b.id} · ${b.service || \'Service\'} · ${isCompleted ? \'🔒 Closed\' : \'✅ Active\'}</div>');

fs.writeFileSync('dashboard.js', text, 'utf8');
console.log('Fixed encoding in dashboard.js');