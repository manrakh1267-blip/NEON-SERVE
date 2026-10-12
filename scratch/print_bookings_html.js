const fs = require('fs');
const content = fs.readFileSync('dashboard.html', 'utf-8');
const lines = content.split('\n');
console.log(lines.slice(1820, 1860).join('\n'));
