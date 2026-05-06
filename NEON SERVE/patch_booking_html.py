#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Patch booking.html to add issue-selection step and fix navigation."""

with open('booking.html', 'r', encoding='utf-8') as f:
    content = f.read()

changes = 0

# 1. Change step-2 Next button text: "Add Location" → "Select Issue"
OLD1 = 'Next: Add Location '
NEW1 = 'Next: Select Issue '
if OLD1 in content:
    content = content.replace(OLD1, NEW1, 1)
    changes += 1
    print('1. Next button text: OK')
else:
    print('1. ERROR: Next button text not found')

# 2. Insert step-2b section right after closing </section> of step-2
# The step-2 section ends just before the step-3 comment
STEP2B_MARKER = '    <!-- --- STEP 3: LOCATION --- -->'
STEP2B_INSERT = """    <!-- --- STEP 2B: ISSUE SELECTION --- -->
    <section class="bk-step" id="step-2b">
      <div class="bk-step-header">
        <h1 class="bk-step-title" id="issue-step-title">What&#39;s the issue?</h1>
        <p class="bk-step-sub" id="issue-step-sub">Select the specific problem you need help with.</p>
      </div>
      <div class="bk-form-card issue-selection-card" style="max-width:720px;">
        <div class="issue-selected-category" id="issue-selected-category"></div>
        <div class="issue-list" id="issue-list"></div>
        <div class="other-issue-wrap" id="other-issue-wrap" style="display:none;">
          <label class="other-issue-label" for="other-issue-text">&#9999;&#65039; Describe your issue</label>
          <textarea id="other-issue-text" rows="3" placeholder="Please describe the issue in detail&#8230;"></textarea>
        </div>
      </div>
      <div class="bk-step-footer">
        <button class="btn-back" id="issue-back-btn">&#8592; Back</button>
        <button class="btn-next" id="s1b-next" disabled>Next: Add Location <svg viewBox="0 0 20 20" fill="currentColor" width="16"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"/></svg></button>
      </div>
    </section>

"""

if STEP2B_MARKER in content:
    content = content.replace(STEP2B_MARKER, STEP2B_INSERT + STEP2B_MARKER, 1)
    changes += 1
    print('2. step-2b section inserted: OK')
else:
    print('2. ERROR: step-3 location comment not found')

# 3. Fix step-3 back button: data-target="2" → id="loc-back-btn"
# The back button in the location section goes back to step-2b
OLD3 = '<button class="btn-back" data-target="2">&#8592; Back</button>'
NEW3 = '<button class="btn-back" id="loc-back-btn">&#8592; Back</button>'
if OLD3 in content:
    content = content.replace(OLD3, NEW3, 1)
    changes += 1
    print('3. Location back button: OK')
else:
    print('3. WARN: Location back button (encoded arrows) not found, trying plain...')
    OLD3b = '<button class="btn-back" data-target="2">\u2190 Back</button>'
    NEW3b = '<button class="btn-back" id="loc-back-btn">\u2190 Back</button>'
    if OLD3b in content:
        content = content.replace(OLD3b, NEW3b, 1)
        changes += 1
        print('3. Location back button (plain): OK')
    else:
        print('3. ERROR: Location back button not found at all')

# 4. Add map drag hint in map-container (add p tag before the map div)
OLD4 = '<div id="interactive-map" style="width:100%; height:250px; border-radius:10px; z-index:1;"></div>'
NEW4 = '<p style="font-size:.75rem;color:var(--cyan);margin-bottom:8px;">&#128204; Drag the pin to set your exact location &#8212; address &amp; pincode will update automatically.</p>\n          <div id="interactive-map" style="width:100%; height:260px; border-radius:10px; z-index:1;"></div>'
if OLD4 in content:
    content = content.replace(OLD4, NEW4, 1)
    changes += 1
    print('4. Map hint + height: OK')
else:
    print('4. ERROR: interactive-map div not found')

# 5. Fix step-6 confirm back: data-target="4" → data-target="5"
OLD5 = 'data-target="4">&#8592; Edit Details</button>'
NEW5 = 'data-target="5">&#8592; Edit Details</button>'
if OLD5 in content:
    content = content.replace(OLD5, NEW5, 1)
    changes += 1
    print('5. Confirm back button (encoded): OK')
else:
    OLD5b = 'data-target="4">\u2190 Edit Details</button>'
    NEW5b = 'data-target="5">\u2190 Edit Details</button>'
    if OLD5b in content:
        content = content.replace(OLD5b, NEW5b, 1)
        changes += 1
        print('5. Confirm back button (plain): OK')
    else:
        print('5. ERROR: Confirm back button not found')

with open('booking.html', 'w', encoding='utf-8') as f:
    f.write(content)

print(f'\nDone. {changes} changes applied.')
