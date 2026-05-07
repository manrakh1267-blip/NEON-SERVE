import re

html_path = r"c:\NEON SERVE\serviceman.html"
with open(html_path, "r", encoding="utf-8") as f:
    html = f.read()

# Add vehicle type right after pf-cat (Service Category)
vehicle_html = """
            <div class="form-group" id="pf-vehicle-group" style="display:none; margin-top:12px;">
              <label for="pf-vehicle">Vehicle Type (For Relocation)</label>
              <select id="pf-vehicle">
                <option value="None">None</option>
                <option value="Bike/Scooter">Bike/Scooter</option>
                <option value="Three Wheeler (Ape)">Three Wheeler (Ape)</option>
                <option value="Tata Ace (Chota Hathi)">Tata Ace (Chota Hathi)</option>
                <option value="Pickup Truck">Pickup Truck</option>
                <option value="Large Truck">Large Truck</option>
              </select>
            </div>
"""

if "id=\"pf-vehicle\"" not in html:
    html = re.sub(r'(<select id="pf-cat">.*?</select>\s*</div>)', r'\1' + vehicle_html, html, flags=re.DOTALL)
    with open(html_path, "w", encoding="utf-8") as f:
        f.write(html)
    print("Patched serviceman.html to add Vehicle Type")
else:
    print("Vehicle type already exists in serviceman.html")

js_path = r"c:\NEON SERVE\serviceman.js"
with open(js_path, "r", encoding="utf-8") as f:
    js = f.read()

# Show the vehicle group if spec is Relocation
js_patch1 = """
  const catEl = document.getElementById('pf-cat');
  if (catEl && SM.spec) {
    let optionExists = Array.from(catEl.options).some(opt => opt.value === SM.spec);
    if (!optionExists) {
      const newOpt = new Option(SM.spec, SM.spec, true, true);
      catEl.add(newOpt);
    } else {
      catEl.value = SM.spec;
    }
    catEl.disabled = true; // Auto-filled and disabled
  }
  
  const vehGroup = document.getElementById('pf-vehicle-group');
  const vehSelect = document.getElementById('pf-vehicle');
  if (vehGroup && vehSelect) {
    if (SM.spec === 'Relocation') {
      vehGroup.style.display = 'block';
      vehSelect.value = SM.vehicle || 'None';
    } else {
      vehGroup.style.display = 'none';
    }
  }
"""
js = re.sub(r"const catEl = document\.getElementById\('pf-cat'\);\s*if \(catEl && SM\.spec\) \{.*?catEl\.disabled = true; // Auto-filled and disabled\s*\}", js_patch1, js, flags=re.DOTALL)

# Save the vehicle type in profile update
js_patch2 = """
  const spec  = document.getElementById('pf-cat').value;
  const vehicle = document.getElementById('pf-vehicle')?.value || '';
  const slots = [...document.querySelectorAll('#pf-slots-grid input[type="checkbox"]:checked')].map(cb => cb.value);
"""
js = re.sub(r"const spec  = document\.getElementById\('pf-cat'\)\.value;\s*const slots = \[\.\.\.document\.querySelectorAll\('#pf-slots-grid input\[type=\"checkbox\"\]:checked'\)\]\.map\(cb => cb\.value\);", js_patch2, js)

# Add vehicle to NSStore.updateServiceman payload
js_patch3 = """
  const updates = { 
    name, 
    phone, 
    slots, 
    pincs, 
    skills
  };
  if (SM.spec === 'Relocation') {
    updates.vehicle = vehicle;
  }
  const ok = await NSStore.updateServiceman(SM.id, updates);
"""
js = re.sub(r"const updates = \{ name, phone, slots, pincs, skills, rates \};\s*const ok = await NSStore\.updateServiceman\(SM\.id, updates\);", js_patch3, js)
js = re.sub(r"const updates = \{ name, phone, slots, pincs, skills \};\s*const ok = await NSStore\.updateServiceman\(SM\.id, updates\);", js_patch3, js)

# Update local SM object
js_patch4 = """
    SM.name = name;
    SM.phone = phone;
    SM.slots = slots;
    SM.pincs = pincs;
    SM.skills = skills;
    if (SM.spec === 'Relocation') SM.vehicle = vehicle;
"""
js = re.sub(r"SM\.name = name;\s*SM\.phone = phone;\s*SM\.slots = slots;\s*SM\.pincs = pincs;\s*SM\.skills = skills;\s*SM\.rates = rates;", js_patch4, js)
js = re.sub(r"SM\.name = name;\s*SM\.phone = phone;\s*SM\.slots = slots;\s*SM\.pincs = pincs;\s*SM\.skills = skills;\s*(?!if \(SM\.spec === 'Relocation'\))", js_patch4, js)


with open(js_path, "w", encoding="utf-8") as f:
    f.write(js)
print("Patched serviceman.js")
