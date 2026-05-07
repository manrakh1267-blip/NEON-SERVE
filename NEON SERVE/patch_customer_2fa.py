import re

# 1. Patch dashboard.js to use email-specific 2FA key
js_path = r"c:\NEON SERVE\dashboard.js"
with open(js_path, "r", encoding="utf-8") as f:
    js = f.read()

patch_load_2fa = """
  // Load saved 2FA state per user
  const saved2fa = localStorage.getItem('ns_2fa_enabled_' + (user.email || '')) === 'true';
  toggle2fa.checked = saved2fa;
"""
js = re.sub(r"// Load saved 2FA state\s*const saved2fa = localStorage\.getItem\('ns_2fa_enabled'\) === 'true';\s*toggle2fa\.checked = saved2fa;", patch_load_2fa, js)

patch_save_2fa = """
    // ✅ Success
    const nowEnabled = toggle2fa.checked;
    localStorage.setItem('ns_2fa_enabled_' + (user.email || ''), nowEnabled ? 'true' : 'false');
"""
js = re.sub(r"// ✅ Success\s*const nowEnabled = toggle2fa\.checked;\s*localStorage\.setItem\('ns_2fa_enabled', nowEnabled \? 'true' : 'false'\);", patch_save_2fa, js)

with open(js_path, "w", encoding="utf-8") as f:
    f.write(js)
print("Patched dashboard.js for 2FA")

# 2. Patch customer-login.html to enforce 2FA
html_path = r"c:\NEON SERVE\customer-login.html"
with open(html_path, "r", encoding="utf-8") as f:
    html = f.read()

patch_login = """
          const customer = await NSStore.authenticateCustomer(email, pass);
          if (!customer) {
            btn.innerHTML = `<svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18"><path fill-rule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clip-rule="evenodd"/></svg> Sign In`;
            btn.disabled = false;
            btn.style.animation = '';
            showError('Invalid email or password. Please try again.');
            return;
          }

          // Check if 2FA is enabled for this user
          const is2FA = localStorage.getItem('ns_2fa_enabled_' + customer.email) === 'true';
          if (is2FA) {
            const otp = prompt('🔒 Two-Factor Authentication is ENABLED.\\n\\nAn OTP has been sent to your email.\\nPlease enter the 6-digit OTP:\\n(Mock bypass: enter 123456)');
            if (otp !== '123456') {
              btn.innerHTML = `<svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18"><path fill-rule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clip-rule="evenodd"/></svg> Sign In`;
              btn.disabled = false;
              btn.style.animation = '';
              showError('❌ Invalid OTP. Login failed.');
              return;
            }
          }

          NSStore.setCustomerSession(customer);
          window.location.href = 'dashboard.html';
"""

# Be careful, replace only inside the try block
js_to_replace = """          const customer = await NSStore.authenticateCustomer(email, pass);
          if (!customer) {
            btn.innerHTML = `<svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18"><path fill-rule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clip-rule="evenodd"/></svg> Sign In`;
            btn.disabled = false;
            btn.style.animation = '';
            showError('Invalid email or password. Please try again.');
            return;
          }
          NSStore.setCustomerSession(customer);
          window.location.href = 'dashboard.html';"""

html = html.replace(js_to_replace, patch_login)

with open(html_path, "w", encoding="utf-8") as f:
    f.write(html)
print("Patched customer-login.html for 2FA")
