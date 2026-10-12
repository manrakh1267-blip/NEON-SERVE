const fs = require('fs');
const files = fs.readdirSync('.');
const htmlFiles = files.filter(f => f.endsWith('.html'));

const classes = ['auth-booking-banner', 'faq-item', 'promo-banner-section', 'login-menu-item'];

classes.forEach(cls => {
    htmlFiles.forEach(html => {
        try {
            const content = fs.readFileSync(html, 'utf-8');
            if (content.includes(cls)) {
                console.log(`Found '${cls}' in: ${html}`);
            }
        } catch (e) {
            console.log(`Error reading ${html}: ${e.message}`);
        }
    });
});
