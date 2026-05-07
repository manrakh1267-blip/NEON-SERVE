import re

# 1. Update serviceman.js
try:
    with open('serviceman.js', 'r', encoding='utf-8') as f:
        js_content = f.read()

    js_replace_1 = """  const catEl = document.getElementById('pf-cat');
  if (catEl && SM.spec) {
    let optionExists = Array.from(catEl.options).some(opt => opt.value === SM.spec);
    if (!optionExists) {
      const newOption = new Option(SM.spec, SM.spec);
      catEl.add(newOption);
    }
    catEl.value = SM.spec;
    catEl.disabled = true;
  }"""
    
    js_content = re.sub(r"  const catEl = document\.getElementById\('pf-cat'\);\s+if \(catEl && SM\.spec\) catEl\.value = SM\.spec;", js_replace_1, js_content)

    js_replace_2 = """/* Populate avatar/name/role */
['sm-avatar-sidebar','sm-topbar-avatar','prof-avatar'].forEach(id => setEl(id, SM.initials));
['sm-name-sidebar','ov-name','prof-name-disp','sp-name'].forEach(id => setEl(id, SM.name));
setEl('sm-role-sidebar', (SM.spec || SM.role || 'Service Professional') + '  Elite');"""

    js_content = re.sub(r"/\* Populate avatar/name \*/\s+\['sm-avatar-sidebar','sm-topbar-avatar','prof-avatar'\]\.forEach\(id => setEl\(id, SM\.initials\)\);\s+\['sm-name-sidebar','ov-name','prof-name-disp','sp-name'\]\.forEach\(id => setEl\(id, SM\.name\)\);", js_replace_2, js_content)

    with open('serviceman.js', 'w', encoding='utf-8') as f:
        f.write(js_content)
    print("serviceman.js patched.")
except Exception as e:
    print(f"Error patching serviceman.js: {e}")

# 2. Update serviceman.html
try:
    with open('serviceman.html', 'r', encoding='utf-8') as f:
        html_content = f.read()

    # Remove per-hour rate field
    # We will look for <div class="form-group">\s*<label for="pf-rate">.*?</label>\s*<input type="number" id="pf-rate".*?/>\s*</div>
    html_content = re.sub(r'<div class="form-group">\s*<label for="pf-rate">.*?</label>\s*<input type="number" id="pf-rate".*?/>\s*</div>', '', html_content, flags=re.DOTALL)

    # Remove rate card pricing glass-card
    # We will look for <div class="glass-card" style="margin-top:20px">\s*<h3 class="card-section-title">Rate Card Pricing</h3>.*?</form>\s*</div>
    html_content = re.sub(r'<div class="glass-card" style="margin-top:20px">\s*<h3 class="card-section-title">Rate Card Pricing</h3>.*?</form>\s*</div>', '', html_content, flags=re.DOTALL)

    with open('serviceman.html', 'w', encoding='utf-8') as f:
        f.write(html_content)
    print("serviceman.html patched.")
except Exception as e:
    print(f"Error patching serviceman.html: {e}")
