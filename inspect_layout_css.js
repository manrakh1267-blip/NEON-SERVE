const fs = require('fs');
const content = fs.readFileSync('dashboard.css', 'utf-8');
const lines = content.split('\n');

const searchTerms = ['.main-wrap', '.dashboard-container', 'body', 'html', '.content-area', '.main-pane'];
searchTerms.forEach(term => {
    console.log(`--- Searching for "${term}" in dashboard.css ---`);
    lines.forEach((line, idx) => {
        if (line.includes(term)) {
            console.log(`Line ${idx+1}: ${line.trim()}`);
            console.log(lines.slice(Math.max(0, idx - 2), idx + 6).join('\n'));
            console.log('...');
        }
    });
});
