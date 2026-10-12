const fs = require('fs');
const files = fs.readdirSync('.');
const jsFiles = files.filter(f => f.endsWith('.js'));

console.log("Searching for theme toggling logic in JS files:");
jsFiles.forEach(js => {
    try {
        const content = fs.readFileSync(js, 'utf-8');
        if (content.includes('theme') || content.includes('data-theme')) {
            console.log(`  File: ${js}`);
            const lines = content.split('\n');
            lines.forEach((line, idx) => {
                if (line.includes('data-theme') || line.includes('theme') || line.includes('toggle')) {
                    if (line.length < 150) { // keep it readable
                        console.log(`    Line ${idx + 1}: ${line.trim()}`);
                    }
                }
            });
        }
    } catch (e) {
        console.log(`  Error reading ${js}: ${e.message}`);
    }
});
