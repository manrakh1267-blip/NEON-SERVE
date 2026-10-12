const fs = require('fs');
const content = fs.readFileSync('styles.css', 'utf-8');
const lines = content.split('\n');

const searchTerms = ['section', '.services', '.reviews', '.testimonial', '.how-it-works', 'bg-base', 'bg-surface', 'bg-card'];
searchTerms.forEach(term => {
    console.log(`--- Searching for "${term}" in styles.css ---`);
    lines.forEach((line, idx) => {
        if (line.toLowerCase().includes(term.toLowerCase())) {
            console.log(`Line ${idx + 1}: ${line.trim()}`);
            // Print a small window around it
            console.log(lines.slice(Math.max(0, idx - 2), idx + 6).join('\n'));
            console.log('...');
        }
    });
});
