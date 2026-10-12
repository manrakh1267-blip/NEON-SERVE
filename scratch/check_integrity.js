const fs = require('fs');

const files = ['index.html', 'dashboard.html', 'dashboard.js', 'app.js', 'styles.css', 'dashboard.css', 'mobile.css'];

files.forEach(f => {
  if (!fs.existsSync(f)) return;
  const content = fs.readFileSync(f, 'utf8');
  const mojibake = content.match(/ðŸ|â†|â€”|â‚|âœ/g);
  console.log(`${f}: ${mojibake ? mojibake.length : 0} mojibake sequences found`);
});
