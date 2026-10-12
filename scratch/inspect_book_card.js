const fs = require('fs');
const content = fs.readFileSync('styles.css', 'utf-8');
const lines = content.split('\n');

lines.forEach((line, idx) => {
    if (line.includes('.book-card')) {
        console.log(`Line ${idx + 1}: ${line.trim()}`);
        console.log(lines.slice(idx - 1, idx + 10).join('\n'));
        console.log('---');
    }
});
