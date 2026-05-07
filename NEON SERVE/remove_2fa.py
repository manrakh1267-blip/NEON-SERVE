import re

html_path = r"c:\NEON SERVE\dashboard.html"
with open(html_path, "r", encoding="utf-8") as f:
    html = f.read()

# 1. Remove 2FA setting row
html = re.sub(r'<div class="setting-row">\s*<div class="setting-info">\s*<span>Two-Factor Authentication</span>\s*<small>Add extra security to your account</small>\s*</div>\s*<label class="toggle-switch">\s*<input type="checkbox" id="setting-2fa" />\s*<span class="toggle-slider"></span>\s*</label>\s*</div>', "", html)

# 2. Remove 2FA modal
html = re.sub(r'<!-- ============================================================\s*2FA VERIFICATION MODAL\s*============================================================ -->.*?<!-- END 2FA MODAL -->', "", html, flags=re.DOTALL)

with open(html_path, "w", encoding="utf-8") as f:
    f.write(html)
print("Removed 2FA UI from dashboard.html")

# 3. Remove 2FA from dashboard.js
js_path = r"c:\NEON SERVE\dashboard.js"
with open(js_path, "r", encoding="utf-8") as f:
    js = f.read()

js = re.sub(r'/\* ── 2FA TOGGLE HANDLER ── \*/.*?\}\)\(\);', '', js, flags=re.DOTALL)

with open(js_path, "w", encoding="utf-8") as f:
    f.write(js)
print("Removed 2FA from dashboard.js")

# 4. Remove 2FA from customer-login.html
login_path = r"c:\NEON SERVE\customer-login.html"
with open(login_path, "r", encoding="utf-8") as f:
    login_html = f.read()

patch_login = """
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
"""
login_html = login_html.replace(patch_login, "")

with open(login_path, "w", encoding="utf-8") as f:
    f.write(login_html)
print("Removed 2FA from customer-login.html")

