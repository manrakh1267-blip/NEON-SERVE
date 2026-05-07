#!/usr/bin/env python3
"""Fix the signup handler in booking.js - replace lines 1507-1535 with correct NSStore version."""

import sys

FILE = r'c:\NEON SERVE\booking.js'

# Read raw bytes to preserve encoding
with open(FILE, 'rb') as f:
    raw = f.read()

# Decode as utf-8 with errors='replace' to handle mojibake
content = raw.decode('utf-8', errors='replace')
lines = content.splitlines(keepends=True)

print(f"Total lines: {len(lines)}")
print(f"Line 1507 (idx 1506): {repr(lines[1506][:80])}")
print(f"Line 1535 (idx 1534): {repr(lines[1534][:80])}")

# The correct signup handler (lines 1507-1535 = indices 1506-1534 inclusive)
NEW_HANDLER = """document.getElementById('ag-signup-btn')?.addEventListener('click', async e => {\r
\r
  const btn   = e.target;\r
\r
  const fn    = document.getElementById('ag-s-fn').value.trim();\r
\r
  const ln    = document.getElementById('ag-s-ln').value.trim();\r
\r
  const em    = document.getElementById('ag-s-email').value.trim();\r
\r
  const ph    = document.getElementById('ag-s-phone').value.replace(/\\D/g, '');\r
\r
  const pass  = document.getElementById('ag-s-pass').value;\r
\r
  const terms = document.getElementById('ag-s-terms').checked;\r
\r
  const errEl = document.getElementById('ag-s-error');\r
\r
\r
\r
  if (!fn || !em || !ph)        { errEl.textContent = 'Please fill in all required fields.'; return; }\r
\r
  if (!pass || pass.length < 8) { errEl.textContent = 'Password must be at least 8 characters.'; return; }\r
\r
  if (!terms)                   { errEl.textContent = 'Please accept the Terms of Service.'; return; }\r
\r
\r
\r
  errEl.textContent = '';\r
\r
  btn.textContent = 'Creating Account\u2026'; btn.disabled = true;\r
\r
\r
\r
  try {\r
\r
    let customer = null;\r
\r
    if (typeof NSStore !== 'undefined') {\r
\r
      customer = await NSStore.createCustomer({\r
\r
        name:     fn + ' ' + ln,\r
\r
        email:    em,\r
\r
        phone:    ph,\r
\r
        password: pass,\r
\r
      });\r
\r
    }\r
\r
    if (!customer) throw new Error('Account creation failed.');\r
\r
    NSStore.setCustomerSession(customer);\r
\r
    CS.isAuth = true;\r
\r
    startAssignment();\r
\r
  } catch (err) {\r
\r
    errEl.textContent = err.message || 'Signup failed. Please try again.';\r
\r
    btn.textContent = 'Create Account & Book'; btn.disabled = false;\r
\r
  }\r
\r
});\r
"""

# Replace lines 1507-1535 (0-indexed: 1506 to 1534)
before = lines[:1506]
after  = lines[1535:]  # line 1536 onwards (index 1535)

new_lines = before + [NEW_HANDLER] + after
new_content = ''.join(new_lines)

# Write back as utf-8
with open(FILE, 'w', encoding='utf-8', errors='replace') as f:
    f.write(new_content)

# Verify
with open(FILE, 'rb') as f:
    verify = f.read().decode('utf-8', errors='replace')
vlines = verify.splitlines()
print(f"\nAfter fix - total lines: {len(vlines)}")
print(f"Line 1507: {vlines[1506][:100]}")
print(f"Line 1510: {vlines[1509][:100]}")
print("\nDone! Signup handler replaced successfully.")
