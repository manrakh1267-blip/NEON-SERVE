const fs = require('fs');
let content = fs.readFileSync('C:/NEON-SERVE/index.html', 'utf8');

// Find the index of '<a href="hostel-login.html"'
const startIdx = content.indexOf('<a href="hostel-login.html"');
if (startIdx !== -1) {
  // Find the next '</a>' closing tag
  const endIdx = content.indexOf('</a>', startIdx);
  if (endIdx !== -1) {
    const endPos = endIdx + 4; // position right after '</a>'
    const mitrLink = `\n            <div style="height:1px;background:rgba(255,255,255,0.07);margin:4px 0;"></div>
            <a href="mitr-dashboard.html" class="login-menu-item" id="mitr-portal-btn" role="menuitem">
              <span class="login-item-icon" style="background:linear-gradient(135deg,rgba(0,240,255,0.2),rgba(0,255,135,0.15));border-color:rgba(0,240,255,0.3);color:#00f0ff;"><svg viewBox="0 0 24 24" fill="none" width="18" height="18"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="9" cy="7" r="4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M23 21v-2a4 4 0 00-3-3.87" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M16 3.13a4 4 0 010 7.75" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span>
              <span class="login-item-text"><strong>Neon Mitr Portal</strong><small>Rural partner commissions</small></span>
              <svg class="login-arrow" viewBox="0 0 20 20" fill="currentColor" width="14" height="14"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"/></svg>
            </a>`;
            
    content = content.substring(0, endPos) + mitrLink + content.substring(endPos);
    fs.writeFileSync('C:/NEON-SERVE/index.html', content, 'utf8');
    console.log('Successfully inserted Neon Mitr Portal link in index.html!');
  } else {
    console.error('Closing </a> tag not found after hostel-login.html link!');
  }
} else {
  console.error('Hostel Portal link not found in index.html!');
}
