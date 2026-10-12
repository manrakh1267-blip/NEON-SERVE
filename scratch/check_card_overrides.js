const fs = require('fs');

const cssContent = fs.readFileSync('styles.css', 'utf-8');

// Find all css classes/rules in styles.css that look like cards
// We can find all class selectors
const selectorRegex = /\.([a-zA-Z0-9_-]*(?:card|glass|chip|mockup|grid|form|banner|stat|item)[a-zA-Z0-9_-]*)\s*\{([^}]*)\}/gi;

let match;
const cardsWithStyles = [];
while ((match = selectorRegex.exec(cssContent)) !== null) {
    const className = match[1];
    const rules = match[2];
    if (rules.includes('background') || rules.includes('border') || rules.includes('box-shadow')) {
        cardsWithStyles.push({ className, rules: rules.trim() });
    }
}

console.log("Found classes with background/border/shadow in styles.css:");
// Let's filter to unique classes
const uniqueClasses = [...new Set(cardsWithStyles.map(c => c.className))];
console.log(uniqueClasses);

// Let's check which of these unique classes have a specific [data-theme="light"] override in styles.css
console.log("\nChecking light-theme overrides:");
uniqueClasses.forEach(className => {
    const hasOverride = cssContent.includes(`[data-theme="light"] .${className}`) || 
                        cssContent.includes(`[data-theme="light"]  .${className}`) ||
                        cssContent.includes(`.${className}`) && cssContent.includes(`[data-theme="light"]`);
    
    // Specifically search if there's a [data-theme="light"] block targeting this class
    const specificRegex = new RegExp(`\\[data-theme="light"\\][^}]*\\.${className}\\b`, 'i');
    const hasSpecific = specificRegex.test(cssContent) || cssContent.includes(`[data-theme="light"] .${className}`);
    console.log(`  .${className}: has specific override: ${hasSpecific}`);
});
