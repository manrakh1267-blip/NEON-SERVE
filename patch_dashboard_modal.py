import re

js_path = r"c:\NEON SERVE\dashboard.js"
with open(js_path, "r", encoding="utf-8") as f:
    js = f.read()

patch_toggle = """
  /* -- Intercept the toggle -- */
  toggle2fa.addEventListener('change', function() {
    const nowEnabled = this.checked;
    localStorage.setItem('ns_2fa_enabled_' + (user.email || ''), nowEnabled ? 'true' : 'false');
    showToast(
      nowEnabled
        ? '🔐 Two-Factor Authentication enabled successfully!'
        : '🔓 Two-Factor Authentication has been disabled.',
      nowEnabled ? 'success' : 'error'
    );
  });
"""

# Replace the change listener
js = re.sub(r"/\* -- Intercept the toggle -- \*/\s*toggle2fa\.addEventListener\('change', function\(\) \{\s*openModal\(this\.checked\);\s*\}\);", patch_toggle, js)

with open(js_path, "w", encoding="utf-8") as f:
    f.write(js)
print("Patched dashboard.js to skip 2FA verification modal")
