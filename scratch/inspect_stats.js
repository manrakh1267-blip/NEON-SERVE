const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf-8');
const lines = content.split('\n');

lines.forEach((line, idx) => {
    if (line.includes('hero-stats') || line.includes('stat-divider') || line.includes('50K+')) {
        console.log(`Line ${idx + 1}: ${line.trim()}`);
        console.log(lines.slice(idx - 1, idx + 10).join('\n'));
        console.log('---');
    }
});
