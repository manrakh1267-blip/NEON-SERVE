const fs = require('fs');
const content = fs.readFileSync('dashboard.html', 'utf-8');
const lines = content.split('\n');

console.log("Last 20 lines of dashboard.html:");
console.log(lines.slice(-20).join('\n'));
