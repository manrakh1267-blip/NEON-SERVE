import re

with open('c:/NEON SERVE/booking.js', 'r', encoding='utf-8-sig') as f:
    content = f.read()

# Replace any giant block of ═ and mojibake that spans multiple lines and contains STEP X, DOM refs, etc.
# The regex uses (?s) to match across newlines.
content = re.sub(r'(?s)/\*  ═{30,}.*?STEP 1.*?═ 50 \*/', '/* ═══════════════════════════════════════════════════\n   STEP 1 — BOOKING TYPE\n═══════════════════════════════════════════════════ */', content)
content = re.sub(r'(?s)/\*  ═{30,}.*?STEP 3.*?═ 50  \*/', '/* ═══════════════════════════════════════════════════\n   STEP 3 — LOCATION\n═══════════════════════════════════════════════════ */', content)
content = re.sub(r'(?s)/\*  ═{30,}.*?STEP 4.*?═ 50 \*/', '/* ═══════════════════════════════════════════════════\n   STEP 4 — DATE & TIME\n═══════════════════════════════════════════════════ */', content)
content = re.sub(r'(?s)/\*  ═{30,}.*?STEP 5.*?═ 50 \*/', '/* ═══════════════════════════════════════════════════\n   STEP 5 — YOUR DETAILS\n═══════════════════════════════════════════════════ */', content)
content = re.sub(r'(?s)/\*  ═{30,}.*?STEP 6.*?═ 50 \*/', '/* ═══════════════════════════════════════════════════\n   STEP 6 — SUMMARY & AUTH GATE\n═══════════════════════════════════════════════════ */', content)

# But wait, Step 3 has a different closing: `══════════════════════════════════════════════════  */`
# Let's just use a more generic matcher for ANY unclosed giant block of ═.
content = re.sub(r'(?s)/\*  ═{30,} 50f.*?/\*  ═{30,}\n\s*STEP 3 - LOCATION\n═{30,}  \*/', '/* ═══════════════════════════════════════════════════\n   STEP 3 — LOCATION\n═══════════════════════════════════════════════════ */', content)

# Let's just strip out any line that contains the mojibake `50f` and `═`.
content = re.sub(r'(?m)^.*═ 50f.*$\n?', '', content)
content = re.sub(r'(?m)^.*═ 50 \*/\n?', '', content)

# Fix inline comments
content = re.sub(r'// .*? STEP 2: Select Category .*', '// 🔧 STEP 2: Select Category 🔧', content)
content = re.sub(r'// .*? STEP 2B: Select Issue .*', '// 📋 STEP 2B: Select Issue 📋', content)

# Fix prices with ?
content = re.sub(r"priceRange: '\?(\d+)", r"priceRange: '₹\1", content)
content = re.sub(r" - \?(\d+)'", r" - ₹\1'", content)
content = re.sub(r"priceRange: '\?([a-zA-Z0-9 ]+)'", r"priceRange: '₹\1'", content)
content = re.sub(r"priceRange: '\?(\d+) \- \?(\d+)", r"priceRange: '₹\1 - ₹\2", content)

# Add relocation back if it's missing
if 'Residential Relocation' not in content:
    svc_target = r"  \{ id:'paint', name:'Painting',     desc:'Touch-ups, full room, exterior',      icon:'\uD83C\uDFA8', price:2499, spec:'Painting'     \},\n\];"
    svc_repl = "  { id:'paint', name:'Painting',     desc:'Touch-ups, full room, exterior',      icon:'🎨', price:2499, spec:'Painting'     },\n  { id:'reloc', name:'Residential Relocation', desc:'Full house shifting, packing, transport', icon:'🚚', price:4999, spec:'Relocation' }\n];"
    content = re.sub(svc_target, svc_repl, content)

    rc_target = r"    \{ id: 'paint_6', title: 'Door\/Window Enamel Paint',       priceRange: '₹1200 - ₹1800', defaultPrice: 1500 \}\n\n  \]\n\n\};"
    rc_repl = "    { id: 'paint_6', title: 'Door/Window Enamel Paint',       priceRange: '₹1200 - ₹1800', defaultPrice: 1500 }\n\n  ],\n\n  'Relocation': [\n    { id: 'reloc_1', title: '1 BHK Complete Shifting', priceRange: '₹4000 - ₹6000', defaultPrice: 5000, remark: 'Includes packing & local transport' },\n    { id: 'reloc_2', title: '2 BHK Complete Shifting', priceRange: '₹6000 - ₹9000', defaultPrice: 7500, remark: 'Includes packing & local transport' },\n    { id: 'reloc_3', title: '3 BHK Complete Shifting', priceRange: '₹9000 - ₹14000', defaultPrice: 11500, remark: 'Includes packing & local transport' },\n    { id: 'reloc_4', title: 'Only Transport (Mini Truck)', priceRange: '₹1000 - ₹2000', defaultPrice: 1500, remark: 'Customer packs/loads' },\n    { id: 'reloc_5', title: 'Only Packing Labor', priceRange: '₹1500 - ₹2500', defaultPrice: 2000, remark: 'Materials extra' }\n  ]\n\n};"
    content = re.sub(rc_target, rc_repl, content)

# Check and fix missing closing braces or broken headers explicitly:
content = re.sub(r'/\*  ═{30,}\n\s*STEP 3 - LOCATION\n═{30,}  \*/', '/* ═══════════════════════════════════════════════════\n   STEP 3 — LOCATION\n═══════════════════════════════════════════════════ */', content)

with open('c:/NEON SERVE/booking.js', 'w', encoding='utf-8-sig') as f:
    f.write(content)
print("Syntax fix applied.")
