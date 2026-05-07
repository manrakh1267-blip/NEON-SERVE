#!/usr/bin/env python3
"""
Fix the doubled booking.js by:
1. Reading booking_utf8.js as a clean base (it's the backup copy)
2. Applying only the needed login/signup fixes to it
3. Writing the result back to booking.js
"""
import re

SRC  = r'c:\NEON SERVE\booking_utf8.js'   # clean backup
DEST = r'c:\NEON SERVE\booking.js'

with open(SRC, 'r', encoding='utf-8', errors='replace') as f:
    content = f.read()

print(f"Source lines: {content.count(chr(10))}")

# ── FIX 1: Replace login handler ─────────────────────────────────────────────
OLD_LOGIN = """document.getElementById('ag-login-btn')?.addEventListener('click', async e => {

  const btn = e.target;

  const email = document.getElementById('ag-l-email').value.trim();

  if (!email) { document.getElementById('ag-l-error').textContent = 'Please enter your email.'; return; }

  document.getElementById('ag-l-error').textContent = '';

  btn.textContent = 'Authenticating\u2026'; btn.disabled = true;

  await delay(900);

  const nameParts = email.split('@')[0].replace(/[._-]/g,' ').split(' ');

  localStorage.setItem('ns_user', JSON.stringify({

    firstName: cap(nameParts[0] || CS.user.fname || 'User'),

    lastName:  cap(nameParts[1] || CS.user.lname || ''),

    email, role: 'customer'

  }));

  CS.isAuth = true;

  startAssignment();

});"""

NEW_LOGIN = """document.getElementById('ag-login-btn')?.addEventListener('click', async e => {

  const btn   = e.target;
  const email = document.getElementById('ag-l-email').value.trim();
  const pass  = document.getElementById('ag-l-pass').value;
  const errEl = document.getElementById('ag-l-error');

  if (!email) { errEl.textContent = 'Please enter your email.'; return; }
  if (!pass)  { errEl.textContent = 'Please enter your password.'; return; }

  errEl.textContent = '';
  btn.textContent = 'Authenticating\u2026'; btn.disabled = true;

  try {
    let customer = null;
    if (typeof NSStore !== 'undefined') {
      customer = await NSStore.authenticateCustomer(email, pass);
    }
    if (!customer) {
      errEl.textContent = 'Invalid email or password. Please try again.';
      btn.textContent = 'Login & Confirm Booking'; btn.disabled = false;
      return;
    }
    NSStore.setCustomerSession(customer);
    CS.isAuth = true;
    startAssignment();
  } catch (err) {
    errEl.textContent = 'Login failed: ' + err.message;
    btn.textContent = 'Login & Confirm Booking'; btn.disabled = false;
  }

});"""

if OLD_LOGIN in content:
    content = content.replace(OLD_LOGIN, NEW_LOGIN, 1)
    print("✓ Login handler replaced")
else:
    print("⚠ Login handler NOT found – checking partial match…")
    # Try a shorter unique substring
    probe = "await delay(900);\n\n  const nameParts"
    if probe in content:
        print("  Found via probe – using regex fallback")
        content = re.sub(
            r"document\.getElementById\('ag-login-btn'\)\?\.addEventListener\('click', async e => \{.*?startAssignment\(\);\n\n\}\);",
            NEW_LOGIN,
            content,
            count=1,
            flags=re.DOTALL
        )
        print("✓ Login handler replaced via regex")
    else:
        print("  SKIP: login handler not found, file may differ")

# ── FIX 2: Replace signup handler ────────────────────────────────────────────
OLD_SIGNUP_START = "document.getElementById('ag-signup-btn')?.addEventListener('click', async e => {"
NEW_SIGNUP = """document.getElementById('ag-signup-btn')?.addEventListener('click', async e => {

  const btn   = e.target;
  const fn    = document.getElementById('ag-s-fn').value.trim();
  const ln    = document.getElementById('ag-s-ln').value.trim();
  const em    = document.getElementById('ag-s-email').value.trim();
  const ph    = document.getElementById('ag-s-phone').value.replace(/\\D/g, '');
  const pass  = document.getElementById('ag-s-pass').value;
  const terms = document.getElementById('ag-s-terms').checked;
  const errEl = document.getElementById('ag-s-error');

  if (!fn || !em || !ph)        { errEl.textContent = 'Please fill in all required fields.'; return; }
  if (!pass || pass.length < 8) { errEl.textContent = 'Password must be at least 8 characters.'; return; }
  if (!terms)                   { errEl.textContent = 'Please accept the Terms of Service.'; return; }

  errEl.textContent = '';
  btn.textContent = 'Creating Account\u2026'; btn.disabled = true;

  try {
    let customer = null;
    if (typeof NSStore !== 'undefined') {
      customer = await NSStore.createCustomer({
        name:     fn + ' ' + ln,
        email:    em,
        phone:    ph,
        password: pass,
      });
    }
    if (!customer) throw new Error('Account creation failed.');
    NSStore.setCustomerSession(customer);
    CS.isAuth = true;
    startAssignment();
  } catch (err) {
    errEl.textContent = err.message || 'Signup failed. Please try again.';
    btn.textContent = 'Create Account & Book'; btn.disabled = false;
  }

});"""

signup_pattern = re.compile(
    r"document\.getElementById\('ag-signup-btn'\)\?\.addEventListener\('click', async e => \{.*?startAssignment\(\);\n\n\}\);",
    re.DOTALL
)

if signup_pattern.search(content):
    content = signup_pattern.sub(NEW_SIGNUP, content, count=1)
    print("✓ Signup handler replaced")
else:
    print("⚠ Signup handler NOT found via regex")

# ── WRITE ─────────────────────────────────────────────────────────────────────
with open(DEST, 'w', encoding='utf-8', newline='\r\n') as f:
    f.write(content)

print(f"\nFinal booking.js lines: {content.count(chr(10))}")
print("Done!")
