const fs = require('fs');
const files = fs.readdirSync('.');
const htmlFiles = files.filter(f => f.endsWith('.html'));

htmlFiles.forEach(html => {
    try {
        const content = fs.readFileSync(html, 'utf-8');
        if (content.includes('book-card')) {
            console.log(`Found 'book-card' in: ${html}`);
        }
    } catch (e) {
        console.log(`Error reading ${html}: ${e.message}`);
    }
});
