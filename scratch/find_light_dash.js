const fs = require('fs');
const content = fs.readFileSync('dashboard.css', 'utf-8');
const lines = content.split('\n');

lines.forEach((line, idx) => {
    if (line.includes('[data-theme="light"]')) {
        console.log(`Line ${idx+1}: ${line.trim()}`);
        console.log(lines.slice(idx - 1, idx + 15).join('\n'));
        console.log('---');
    }
});
