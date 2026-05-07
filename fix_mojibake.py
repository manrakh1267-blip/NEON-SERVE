import re
import os

path = r'c:\NEON SERVE\booking.js'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

print(f"Original length: {len(content)} chars")

# 1. Section headers inside comments
content = re.sub(r'(/\* )([\x80-\xFF\u0080-\uFFFD]{3,})', r'\1═══════════════════════════════════════════════════', content)
content = re.sub(r'([\x80-\xFF\u0080-\uFFFD]{3,})( \*/)', r'═══════════════════════════════════════════════════\2', content)
content = re.sub(r'(?m)^([ \t]*)([\x80-\xFF\u0080-\uFFFD]{5,})([ \t]*)$', r'\1═══════════════════════════════════════════════════\3', content)

# 2. Em dash in comments
content = re.sub(r'STEP 1 [\x80-\xFF\u0080-\uFFFD]+ BOOKING TYPE', 'STEP 1 — BOOKING TYPE', content)
content = re.sub(r'STEP 4 [\x80-\xFF\u0080-\uFFFD]+ DATE', 'STEP 4 — DATE', content)
content = re.sub(r'STEP 5 [\x80-\xFF\u0080-\uFFFD]+ YOUR DETAILS', 'STEP 5 — YOUR DETAILS', content)
content = re.sub(r'STEP 6 [\x80-\xFF\u0080-\uFFFD]+ SUMMARY', 'STEP 6 — SUMMARY', content)
content = re.sub(r'NEONSERVE [\x80-\xFF\u0080-\uFFFD]+ BOOKING PAGE', 'NEONSERVE — BOOKING PAGE', content)
content = re.sub(r'SERVICEMEN DB [\x80-\xFF\u0080-\u00FF\uFFFD]+ live from NSStore', 'SERVICEMEN DB — live from NSStore', content)
content = re.sub(r'No serviceman/pincode selected yet [\x80-\xFF\u0080-\u00FF\uFFFD]+ show all', 'No serviceman/pincode selected yet — show all', content)
content = re.sub(r'No matching serviceman right now [\x80-\xFF\u0080-\u00FF\uFFFD]+ still bookable', 'No matching serviceman right now — still bookable', content)

# 3. BTYPE_META object
content = re.sub(r"icon:'[\x80-\xFF\u0080-\uFFFD?]+',\s*label:'Standard Service'", r"icon:'🔹', label:'Standard Service'", content)
content = re.sub(r"icon:'[\x80-\xFF\u0080-\uFFFD?]+',\s*label:'Preferred Serviceman'", r"icon:'⭐', label:'Preferred Serviceman'", content)
content = re.sub(r"icon:'[\x80-\xFF\u0080-\uFFFD?]+',\s*label:'Instant Service", r"icon:'⚡', label:'Instant Service", content)

# 4. msg strings with em dash
content = re.sub(r"Smart auto-assignment [\x80-\xFF\u0080-\uFFFD?]+ best matching pro will be allocated", r"Smart auto-assignment — best matching pro will be allocated", content)
content = re.sub(r"Request broadcast to ALL matching servicemen [\x80-\xFF\u0080-\uFFFD?]+ first available wins", r"Request broadcast to ALL matching servicemen — first available wins", content)

# 5. Broadcasting text in startAssignment
content = re.sub(r"'[\x80-\xFF\u0080-\uFFFD?]+\s*Broadcasting to all matching pros[\x80-\xFF\u0080-\uFFFD?]+'", r"'⚡ Broadcasting to all matching pros…'", content)
content = re.sub(r"'Finding your best match[\x80-\xFF\u0080-\uFFFD?]+'", r"'Finding your best match…'", content)
content = re.sub(r"'Connecting you with your preferred pro[\x80-\xFF\u0080-\uFFFD?]+'", r"'Connecting you with your preferred pro…'", content)
content = re.sub(r"'First Available Responding[\x80-\xFF\u0080-\uFFFD?]+'", r"'First Available Responding…'", content)

# 6. assign-service-icon default
content = re.sub(r"icon \|\| '[\x80-\xFF\u0080-\uFFFD?]+'", r"icon || '🔧'", content)

# 7. typeLabel strings
content = re.sub(r"'[\x80-\xFF\u0080-\uFFFD?]+ Instant'", r"'⚡ Instant'", content)
content = re.sub(r"'[\x80-\xFF\u0080-\uFFFD?]+ Preferred'", r"'⭐ Preferred'", content)
content = re.sub(r"'[\x80-\xFF\u0080-\uFFFD?]+ Standard'", r"'🔹 Standard'", content)

# 8. pref-sm-result
content = re.sub(r"'[\x80-\xFF\u0080-\uFFFD?]+\s*<strong>`\$\{match\.name\}", r"'✔ <strong>`${match.name}", content)
content = re.sub(r"'[\x80-\xFF\u0080-\uFFFD?]+ No serviceman found", r"'✘ No serviceman found", content)

# 9. ⭐ in preferred pro badge
content = re.sub(r"`[\x80-\xFF\u0080-\uFFFD?]+ Preferred Pro`", r"`⭐ Preferred Pro`", content)
content = re.sub(r"`[\x80-\xFF\u0080-\uFFFD?]+ Transferred Pro`", r"`🔄 Transferred Pro`", content)

# 10. icon field in createBooking
content = re.sub(r"icon:\s*svc\?\.icon\s*\|\|\s*'[\x80-\xFF\u0080-\uFFFD?]+'", r"icon:          svc?.icon   || '🏠'", content)

# 11. ⭐ in preferred pro summary row
content = re.sub(r"`[\x80-\xFF\u0080-\uFFFD?]+ \$\{CS\.prefSmObj\.name\}", r"`⭐ ${CS.prefSmObj.name}", content)

# 12. Losing Customers notification
content = re.sub(r"`[\x80-\xFF\u0080-\uFFFD?]+ Losing Customers!", r"`😨 Losing Customers!", content)

# 13. ⚡ Instant broadcast text
content = re.sub(r"`[\x80-\xFF\u0080-\uFFFD?]+ Your service has been broadcast", r"`⚡ Your service has been broadcast", content)

# 14. ⚠️ rating notification
content = re.sub(r"`[\x80-\xFF\u0080-\uFFFD?]+ A new \$\{svc", r"`⚠️🔔 A new ${svc", content)

# 15. Authenticating... and Creating Account...
content = re.sub(r"'Authenticating[\x80-\xFF\u0080-\uFFFD?]+'", r"'Authenticating…'", content)
content = re.sub(r"'Creating Account[\x80-\xFF\u0080-\uFFFD?]+'", r"'Creating Account…'", content)

# 16. Allocating... in jobs array
content = re.sub(r"'Allocating[\x80-\xFF\u0080-\uFFFD?]+'", r"'Allocating…'", content)

# 17. Popup summary address
content = re.sub(r"\$\{CS\.state\} [\x80-\xFF\u0080-\uFFFD?]+ \$\{CS\.pincode\}", r"${CS.state} — ${CS.pincode}", content)

# 18. MODE-SPECIFIC MATCHING LOGIC comment
content = re.sub(r"/\* [\x80-\xFF\u0080-\uFFFD?]+ MODE-SPECIFIC MATCHING LOGIC [\x80-\xFF\u0080-\uFFFD?]+ \*/", r"/* ══ MODE-SPECIFIC MATCHING LOGIC ══ */", content)

# 19. Build set of slots comment
content = re.sub(r"// [\x80-\xFF\u0080-\uFFFD?]+ Build set of slots covered by matching servicemen [\x80-\xFF\u0080-\uFFFD?]+", r"// ── Build set of slots covered by matching servicemen ──", content)

# 20. SMART STANDARD ASSIGNMENT ENGINE comment
content = re.sub(r"// [\x80-\xFF\u0080-\uFFFD?]+ SMART STANDARD ASSIGNMENT ENGINE \(5-tier\) [\x80-\xFF\u0080-\uFFFD?]+", r"// ── SMART STANDARD ASSIGNMENT ENGINE (5-tier) ──", content)

# 21. Various inline comments
content = re.sub(r" [\x80-\xFF\u0080-\uFFFD?]+ cannot assign'", r" — cannot assign'", content)
content = re.sub(r"Panel full [\x80-\xFF\u0080-\uFFFD?]+ already has", r"Panel full — already has", content)
content = re.sub(r"// Log silently [\x80-\xFF\u0080-\uFFFD?]+ booking UI", r"// Log silently — booking UI", content)
content = re.sub(r"/\* Populate confirmation card [\x80-\xFF\u0080-\uFFFD?]+ hide SM identity until they accept \*/", r"/* Populate confirmation card — hide SM identity until they accept */", content)
content = re.sub(r"/\* Booking ID [\x80-\xFF\u0080-\uFFFD?]+ generate and show \*/", r"/* Booking ID — generate and show */", content)
content = re.sub(r"// Only apply 'today' glow when NOT also selected [\x80-\xFF\u0080-\uFFFD?]+ prevents double highlight", r"// Only apply 'today' glow when NOT also selected — prevents double highlight", content)
content = re.sub(r"// No longer used [\x80-\xFF\u0080-\uFFFD?]+ India Post API", r"// No longer used — India Post API", content)
content = re.sub(r"STEP 1: Base pool [\x80-\xFF\u0080-\uFFFD?]+ spec \+ pincode \+ timeslot match", r"STEP 1: Base pool — spec + pincode + timeslot match", content)

# 22. HTML non-breaking space middle dot
content = re.sub(r"&nbsp;[\x80-\xFF\u0080-\uFFFD?]+&nbsp;", r"&nbsp;·&nbsp;", content)

# 23. date string
content = re.sub(r"Apr \$\{CS\.date\}, 2026 [\x80-\xFF\u0080-\uFFFD?]+ \$\{CS\.timeSlot\}", r"Apr ${CS.date}, 2026 · ${CS.timeSlot}", content)

# 24. authCard emoji
content = re.sub(r"<div style=\"font-size:2rem;margin-bottom:12px;\">[\x80-\xFF\u0080-\uFFFD?]+</div>", r'<div style="font-size:2rem;margin-bottom:12px;">👋</div>', content)

# 25. Confirm & Broadcast instant button
content = re.sub(r"'[\x80-\xFF\u0080-\uFFFD?]+ Confirm &amp; Broadcast", r"'⚡ Confirm &amp; Broadcast", content)

# 26. Custom price emoji and other issue emoji
content = re.sub(r"\\u270f\\ufe0f Other Issue", r"✏️ Other Issue", content)
content = re.sub(r"'[\x80-\xFF\u0080-\uFFFD?]+\s+No serviceman is available in pincode", r"'⚠️ No serviceman is available in pincode", content)
content = re.sub(r"'[\x80-\xFF\u0080-\uFFFD?]+\s+Could not fetch area\. Fill manually\.", r"'⚠️ Could not fetch area. Fill manually.", content)

print(f"After all fixes: {len(content)} chars")

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)
print("Done! File saved.")
