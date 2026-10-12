const fs = require('fs');
const path = require('path');

const files = fs.readdirSync('.');
const htmlFiles = files.filter(f => f.endsWith('.html'));
const cssFiles = files.filter(f => f.endsWith('.css'));

console.log("HTML FILES:");
htmlFiles.forEach(html => {
    try {
        const content = fs.readFileSync(html, 'utf-8');
        const floatings = content.match(/class="[^"]*(floating|fog|canvas)[^"]*"/g) || [];
        const cards = content.match(/class="[^"]*(card|glass|chip)[^"]*"/g) || [];
        if (floatings.length > 0 || cards.length > 0) {
            console.log(`  ${html}:`);
            if (floatings.length > 0) {
                console.log(`    Floatings found:`, [...new Set(floatings)]);
            }
            if (cards.length > 0) {
                console.log(`    Cards found:`, [...new Set(cards)].slice(0, 5));
            }
        }
    } catch (e) {
        console.log(`  Error reading ${html}: ${e.message}`);
    }
});

console.log("\nCSS FILES:");
cssFiles.forEach(css => {
    try {
        const content = fs.readFileSync(css, 'utf-8');
        const hasLight = content.includes('[data-theme="light"]');
        console.log(`  ${css}: has [data-theme="light"]: ${hasLight}`);
    } catch (e) {
        console.log(`  Error reading ${css}: ${e.message}`);
    }
});
