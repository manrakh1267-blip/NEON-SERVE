const fs = require('fs');
const content = fs.readFileSync('dashboard.html', 'utf-8');
const lines = content.split('\n');

lines.forEach((line, idx) => {
    if (line.includes('table-wrap')) {
        console.log(`Line ${idx+1}: ${line.trim()}`);
        console.log(lines.slice(idx - 6, idx + 8).join('\n'));
        console.log('---');
    }
});
