const fs = require('fs');

const content = fs.readFileSync('dashboard.css', 'utf-8');
const lines = content.split('\n');

lines.forEach((line, idx) => {
    if (line.includes('.table-wrap') || line.includes('.bookings-table')) {
        console.log(`Line ${idx+1}: ${line.trim()}`);
        console.log(lines.slice(idx - 2, idx + 10).join('\n'));
        console.log('---');
    }
});
