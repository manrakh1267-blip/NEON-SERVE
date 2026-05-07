# Comprehensive fix for booking.js - replace all corrupted sequences with proper content
$path = 'c:\NEON SERVE\booking.js'
$content = [System.IO.File]::ReadAllText($path, [System.Text.Encoding]::UTF8)

Write-Host "Original length: $($content.Length) chars"

# The corrupted file has sequences of garbage chars from triple-encoding.
# Strategy: use regex to replace known patterns

# Garbage char class - matches the corrupted multi-byte sequences
# The garbage chars are from this set: U+FFFD, U+00A2, U+00E2, U+00AC, U+009D, 
# U+0090, U+00B0, U+00B8, U+00B9, U+00AD, U+00A1, U+0161, U+00B7, U+00A6,
# U+00A7, U+00A8, U+017E, U+00A5, U+00A0, U+00AF, U+008F
# Plus regular ASCII: f, s, ?, 

$garbagePattern = '[^\x00-\x7F\u20B9\u2014\u2013\u2019\u2018\u201C\u201D\u2022\u2026\u2713\u2714\u2718\u2728\u26A1\u2744\u2605\u2764\u00B7]+'

# Let's define exact replacements for known contexts:

# 1. In BTYPE_META, fix the icons and messages
# standard icon should be 🔹
# preferred icon should be ⭐ 
# instant icon should be ⚡

# 2. Section header separator lines (long runs of garbage inside /* */)
# Replace with clean ═══ lines

# Strategy: Replace garbage runs with appropriate chars based on context
# Using regex with lookahead/lookbehind

# Fix 1: Section separator lines in comments - the long garbage runs
# Pattern: a line that starts with /* or spaces then has lots of garbage chars
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    '(/\* )([\x80-\xFF\u0080-\u00FF\uFFFD]{3,})',
    '$1═══════════════════════════════════════════════════'
)

$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    '([\x80-\xFF\u0080-\u00FF\uFFFD]{3,})( \*/)',
    '═══════════════════════════════════════════════════ $2'
)

# Fix 2: Section header separator lines (standalone garbage lines that end with */)
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    '^([ \t]*)([\x80-\xFF\u0080-\u00FF\uFFFD]{5,})([ \t]*)$',
    '$1═══════════════════════════════════════════════════$3',
    [System.Text.RegularExpressions.RegexOptions]::Multiline
)

Write-Host "After separator fix: $($content.Length) chars"

# Fix 3: em dash (—) used in comments like "STEP 1 — BOOKING TYPE"
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    'STEP 1 [\x80-\xFF\u0080-\u00FF\uFFFD]+ BOOKING TYPE',
    'STEP 1 — BOOKING TYPE'
)
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    'STEP 4 [\x80-\xFF\u0080-\u00FF\uFFFD]+ DATE',
    'STEP 4 — DATE'
)
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    'STEP 5 [\x80-\xFF\u0080-\u00FF\uFFFD]+ YOUR DETAILS',
    'STEP 5 — YOUR DETAILS'
)
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    'STEP 6 [\x80-\xFF\u0080-\u00FF\uFFFD]+ SUMMARY',
    'STEP 6 — SUMMARY'
)
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    'NEONSERVE [\x80-\xFF\u0080-\u00FF\uFFFD]+ BOOKING PAGE',
    'NEONSERVE — BOOKING PAGE'
)
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    'SERVICEMEN DB [\x80-\xFF\u0080-\u00FF\uFFFD]+ live from NSStore',
    'SERVICEMEN DB — live from NSStore'
)
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    'No serviceman/pincode selected yet [\x80-\xFF\u0080-\u00FF\uFFFD]+ show all',
    'No serviceman/pincode selected yet — show all'
)
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    'No matching serviceman right now [\x80-\xFF\u0080-\u00FF\uFFFD]+ still bookable',
    'No matching serviceman right now — still bookable'
)

# Fix 4: In BTYPE_META object - icon strings
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    "icon:'[\x80-\xFF\u0080-\u00FF\uFFFD?]+',\s*label:'Standard Service'",
    "icon:'🔹', label:'Standard Service'"
)
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    "icon:'[\x80-\xFF\u0080-\u00FF\uFFFD?]+',\s*label:'Preferred Serviceman'",
    "icon:'⭐', label:'Preferred Serviceman'"
)
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    "icon:'[\x80-\xFF\u0080-\u00FF\uFFFD?]+',\s*label:'Instant Service",
    "icon:'⚡', label:'Instant Service"
)

# Fix 5: msg strings with em dash
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    "Smart auto-assignment [\x80-\xFF\u0080-\u00FF\uFFFD?]+ best matching pro",
    "Smart auto-assignment — best matching pro"
)
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    "Request broadcast to ALL matching servicemen [\x80-\xFF\u0080-\u00FF\uFFFD?]+ first available wins",
    "Request broadcast to ALL matching servicemen — first available wins"
)

# Fix 6: Broadcasting text in startAssignment
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    "'[\x80-\xFF\u0080-\u00FF\uFFFD?]+ Broadcasting to all matching pros[\x80-\xFF\u0080-\u00FF\uFFFD?]+'",
    "'⚡ Broadcasting to all matching pros…'"
)
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    "'Finding your best match[\x80-\xFF\u0080-\u00FF\uFFFD?]+'",
    "'Finding your best match…'"
)
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    "'Connecting you with your preferred pro[\x80-\xFF\u0080-\u00FF\uFFFD?]+'",
    "'Connecting you with your preferred pro…'"
)
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    "'First Available Responding[\x80-\xFF\u0080-\u00FF\uFFFD?]+'",
    "'First Available Responding…'"
)

# Fix 7: assign-service-icon default
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    "icon || '[\x80-\xFF\u0080-\u00FF\uFFFD?]+'",
    "icon || '🔧'"
)

# Fix 8: typeLabel strings  
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    "'[\x80-\xFF\u0080-\u00FF\uFFFD?]+ Instant'",
    "'⚡ Instant'"
)
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    "'[\x80-\xFF\u0080-\u00FF\uFFFD?]+ Preferred'",
    "'⭐ Preferred'"
)
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    "'[\x80-\xFF\u0080-\u00FF\uFFFD?]+ Standard'",
    "'🔹 Standard'"
)

# Fix 9: pref-sm-result innerHTML
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    "'[\x80-\xFF\u0080-\u00FF\uFFFD?]+\s*<strong>\`$\{match\.name\}",
    "'✔ <strong>`${match.name}"
)
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    "'[\x80-\xFF\u0080-\u00FF\uFFFD?]+ No serviceman found",
    "'✘ No serviceman found"
)

# Fix 10: ⭐ in preferred pro badge and pref-sm-result
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    '`[\x80-\xFF\u0080-\u00FF\uFFFD?]+ Preferred Pro`',
    '`⭐ Preferred Pro`'
)
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    '`[\x80-\xFF\u0080-\u00FF\uFFFD?]+ Transferred Pro`',
    '`🔄 Transferred Pro`'
)

# Fix 11: icon field in createBooking
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    "icon:  +svc\?\.icon +\|\| '[\x80-\xFF\u0080-\u00FF\uFFFD?]+'",
    "icon:          svc?.icon   || '🏠'"
)

# Fix 12: ⭐ in preferred pro summary row
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    '`[\x80-\xFF\u0080-\u00FF\uFFFD?]+ \$\{CS\.prefSmObj\.name\}',
    '`⭐ ${CS.prefSmObj.name}'
)

# Fix 13: Losing Customers notification
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    '`[\x80-\xFF\u0080-\u00FF\uFFFD?]+ Losing Customers!',
    '`😨 Losing Customers!'
)

# Fix 14: ⚡ Instant broadcast text
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    '`[\x80-\xFF\u0080-\u00FF\uFFFD?]+ Your service has been broadcast',
    '`⚡ Your service has been broadcast'
)

# Fix 15: ⚠️ rating notification
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    '`[\x80-\xFF\u0080-\u00FF\uFFFD?]+ A new \$\{svc',
    '`⚠️🔔 A new ${svc'
)

# Fix 16: Authenticating… and Creating Account… 
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    "'Authenticating[\x80-\xFF\u0080-\u00FF\uFFFD?]+'",
    "'Authenticating…'"
)
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    "'Creating Account[\x80-\xFF\u0080-\u00FF\uFFFD?]+'",
    "'Creating Account…'"
)

# Fix 17: Allocating… in jobs array
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    "'Allocating[\x80-\xFF\u0080-\u00FF\uFFFD?]+'",
    "'Allocating…'"
)

# Fix 18: 🏥 emoji in authCard
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    "'[\x80-\xFF\u0080-\u00FF\uFFFD?]+'\s*\</div\>\s*\<!--.*sign",
    # This one needs specific context
    ''
)

# Fix 19: Popup summary address — em dash
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    '\$\{CS\.state\} [\x80-\xFF\u0080-\u00FF\uFFFD?]+ \$\{CS\.pincode\}',
    '${CS.state} — ${CS.pincode}'
)

# Fix 20: MODE-SPECIFIC MATCHING LOGIC comment
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    '/\* [\x80-\xFF\u0080-\u00FF\uFFFD?]+ MODE-SPECIFIC MATCHING LOGIC [\x80-\xFF\u0080-\u00FF\uFFFD?]+ \*/',
    '/* ══ MODE-SPECIFIC MATCHING LOGIC ══ */'
)

# Fix 21: Build set of slots comment
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    '// [\x80-\xFF\u0080-\u00FF\uFFFD?]+ Build set of slots covered by matching servicemen [\x80-\xFF\u0080-\u00FF\uFFFD?]+',
    '// ── Build set of slots covered by matching servicemen ──'
)

# Fix 22: SMART STANDARD ASSIGNMENT ENGINE comment
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    '// [\x80-\xFF\u0080-\u00FF\uFFFD?]+ SMART STANDARD ASSIGNMENT ENGINE \(5-tier\) [\x80-\xFF\u0080-\u00FF\uFFFD?]+',
    '// ── SMART STANDARD ASSIGNMENT ENGINE (5-tier) ──'
)

# Fix 23: Various — in inline comments (No service/pincode selected yet —, Panel full —, etc.)
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    ' [\x80-\xFF\u0080-\u00FF\uFFFD?]+ cannot assign',
    ' — cannot assign'
)
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    'Panel full [\x80-\xFF\u0080-\u00FF\uFFFD?]+ already has',
    'Panel full — already has'
)
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    'booking was transferred to another serviceman\.',
    'booking was transferred to another serviceman.'
)

# Fix 24: Log silently — comment
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    '// Log silently [\x80-\xFF\u0080-\u00FF\uFFFD?]+ booking UI',
    '// Log silently — booking UI'
)

# Fix 25: Populate confirmation card — hide SM identity
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    '/\* Populate confirmation card [\x80-\xFF\u0080-\u00FF\uFFFD?]+ hide SM identity until they accept \*/',
    '/* Populate confirmation card — hide SM identity until they accept */'
)

# Fix 26: Booking ID — generate and show
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    '/\* Booking ID [\x80-\xFF\u0080-\u00FF\uFFFD?]+ generate and show \*/',
    '/* Booking ID — generate and show */'
)

# Fix 27: Only apply 'today' glow when NOT also selected — prevents double highlight
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    "// Only apply 'today' glow when NOT also selected [\x80-\xFF\u0080-\u00FF\uFFFD?]+ prevents double highlight",
    "// Only apply 'today' glow when NOT also selected — prevents double highlight"
)

# Fix 28: No longer used — India Post API
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    '// No longer used [\x80-\xFF\u0080-\u00FF\uFFFD?]+ India Post API',
    '// No longer used — India Post API'
)

# Fix 29: smartest/standard auto-assign
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    'STEP 1: Base pool [\x80-\xFF\u0080-\u00FF\uFFFD?]+ spec \+ pincode \+ timeslot match',
    'STEP 1: Base pool — spec + pincode + timeslot match'
)
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    'Instant: spec \+ pincode match, sorted by rating \(highest first\)',
    'Instant: spec + pincode match, sorted by rating (highest first)'
)

# Fix 30: the · separator in pref-sm-result HTML
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    '&nbsp;[\x80-\xFF\u0080-\u00FF\uFFFD?]+&nbsp;',
    '&nbsp;·&nbsp;'
)

# Fix 31: date string with · separator
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    'Apr \$\{CS\.date\}, 2026 [\x80-\xFF\u0080-\u00FF\uFFFD?]+ \$\{CS\.timeSlot\}',
    'Apr ${CS.date}, 2026 · ${CS.timeSlot}'
)

# Fix 32: authCard emoji (was 😊 or 👋)
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    '<div style="font-size:2rem;margin-bottom:12px;">[\x80-\xFF\u0080-\u00FF\uFFFD?]+</div>',
    '<div style="font-size:2rem;margin-bottom:12px;">👋</div>'
)

# Fix 33: Confirm & Broadcast instant button  
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    "'[\x80-\xFF\u0080-\u00FF\uFFFD?]+ Confirm &amp; Broadcast",
    "'⚡ Confirm &amp; Broadcast"
)

# Fix 34: "— best matching pro" in BTYPE_META msg
$content = [System.Text.RegularExpressions.Regex]::Replace(
    $content,
    'msg:''Smart auto-assignment [\x80-\xFF\u0080-\u00FF\uFFFD?]+ best matching pro will be allocated\.',
    "msg:'Smart auto-assignment — best matching pro will be allocated."
)

# Final: Fix any remaining isolated garbage char sequences that are 3+ chars
# in comments only (between /* and */)
# This is a catch-all for any remaining garbage in comment blocks

Write-Host "After all fixes: $($content.Length) chars"

# Write back
$utf8nobom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText($path, $content, $utf8nobom)
Write-Host "Done! File saved."

# Verify a few key lines
$lines = $content -split "`r`n"
Write-Host ""
Write-Host "=== Verification ==="
Write-Host "Line 5: $($lines[4])"
Write-Host "Line 312: $($lines[311])"
Write-Host "Line 313: $($lines[312])"
