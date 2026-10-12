const fs = require('fs');
const content = fs.readFileSync('styles.css', 'utf-8');
const lines = content.split('\n');

function findClassRules(className) {
    console.log(`--- Rules containing ${className} ---`);
    lines.forEach((line, idx) => {
        if (line.includes(className)) {
            console.log(`Line ${idx + 1}: ${line}`);
            // Print surrounding context
            console.log(lines.slice(Math.max(0, idx - 2), idx + 8).join('\n'));
            console.log('...');
        }
    });
}

findClassRules('.service-card');
findClassRules('.card-inner');
