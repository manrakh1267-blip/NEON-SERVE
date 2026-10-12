const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf-8');
const lines = content.split('\n');
lines.forEach((line, idx) => {
    if (line.includes('service-card')) {
        console.log(`Line ${idx + 1}: ${line}`);
        console.log(lines.slice(idx, idx + 15).join('\n'));
        console.log('---');
    }
});
