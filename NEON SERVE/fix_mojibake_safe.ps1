$path = 'c:\NEON SERVE\booking.js'
$content = [System.IO.File]::ReadAllText($path, [System.Text.Encoding]::UTF8)

$emDash = [char]0x2014
$bullet = [char]0x25AA
$check = [char]0x2714
$cross = [char]0x2718
$star = [char]0x2B50
$flash = [char]0x26A1
$diamond = [char]0x1F539
$wrench = [char]0x1F527
$house = [char]0x1F3E0
$sync = [char]0x1F504
$scared = [char]0x1F628
$wave = [char]0x1F44B

# 1. Section headers inside comments
$content = [System.Text.RegularExpressions.Regex]::Replace($content, '(?m)^[ \t]*/\*[ \t]*([\x80-\xFF\u0080-\uFFFD?]{3,})[ \t]*$', '/* ═══════════════════════════════════════════════════ */')
$content = [System.Text.RegularExpressions.Regex]::Replace($content, '(/\* )([\x80-\xFF\u0080-\uFFFD?]{3,})', '$1═══════════════════════════════════════════════════')
$content = [System.Text.RegularExpressions.Regex]::Replace($content, '([\x80-\xFF\u0080-\uFFFD?]{3,})( \*/)', '═══════════════════════════════════════════════════$2')
$content = [System.Text.RegularExpressions.Regex]::Replace($content, '(?m)^([ \t]*)([\x80-\xFF\u0080-\uFFFD?]{5,})([ \t]*)$', '$1═══════════════════════════════════════════════════$3')

# 2. Em dash in comments
$content = [System.Text.RegularExpressions.Regex]::Replace($content, 'STEP 1 [\x80-\xFF\u0080-\uFFFD?]+ BOOKING TYPE', "STEP 1 $emDash BOOKING TYPE")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, 'STEP 4 [\x80-\xFF\u0080-\uFFFD?]+ DATE', "STEP 4 $emDash DATE")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, 'STEP 5 [\x80-\xFF\u0080-\uFFFD?]+ YOUR DETAILS', "STEP 5 $emDash YOUR DETAILS")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, 'STEP 6 [\x80-\xFF\u0080-\uFFFD?]+ SUMMARY', "STEP 6 $emDash SUMMARY")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, 'NEONSERVE [\x80-\xFF\u0080-\uFFFD?]+ BOOKING PAGE', "NEONSERVE $emDash BOOKING PAGE")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, 'SERVICEMEN DB [\x80-\xFF\u0080-\uFFFD?]+ live from NSStore', "SERVICEMEN DB $emDash live from NSStore")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, 'No serviceman/pincode selected yet [\x80-\xFF\u0080-\uFFFD?]+ show all', "No serviceman/pincode selected yet $emDash show all")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, 'No matching serviceman right now [\x80-\xFF\u0080-\uFFFD?]+ still bookable', "No matching serviceman right now $emDash still bookable")

# 3. BTYPE_META object
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "icon:'[\x80-\xFF\u0080-\uFFFD?]+',\s*label:'Standard Service'", "icon:'$diamond', label:'Standard Service'")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "icon:'[\x80-\xFF\u0080-\uFFFD?]+',\s*label:'Preferred Serviceman'", "icon:'$star', label:'Preferred Serviceman'")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "icon:'[\x80-\xFF\u0080-\uFFFD?]+',\s*label:'Instant Service", "icon:'$flash', label:'Instant Service")

# 4. msg strings with em dash
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "Smart auto-assignment [\x80-\xFF\u0080-\uFFFD?]+ best matching pro will be allocated", "Smart auto-assignment $emDash best matching pro will be allocated")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "Request broadcast to ALL matching servicemen [\x80-\xFF\u0080-\uFFFD?]+ first available wins", "Request broadcast to ALL matching servicemen $emDash first available wins")

# 5. Broadcasting text in startAssignment
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "'[\x80-\xFF\u0080-\uFFFD?]+\s*Broadcasting to all matching pros[\x80-\xFF\u0080-\uFFFD?]+'", "'$flash Broadcasting to all matching pros...'")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "'Finding your best match[\x80-\xFF\u0080-\uFFFD?]+'", "'Finding your best match...'")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "'Connecting you with your preferred pro[\x80-\xFF\u0080-\uFFFD?]+'", "'Connecting you with your preferred pro...'")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "'First Available Responding[\x80-\xFF\u0080-\uFFFD?]+'", "'First Available Responding...'")

# 6. assign-service-icon default
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "icon \|\| '[\x80-\xFF\u0080-\uFFFD?]+'", "icon || '$wrench'")

# 7. typeLabel strings
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "'[\x80-\xFF\u0080-\uFFFD?]+ Instant'", "'$flash Instant'")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "'[\x80-\xFF\u0080-\uFFFD?]+ Preferred'", "'$star Preferred'")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "'[\x80-\xFF\u0080-\uFFFD?]+ Standard'", "'$diamond Standard'")

# 8. pref-sm-result
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "'[\x80-\xFF\u0080-\uFFFD?]+\s*<strong>\`\$\{match\.name\}", "'$check <strong>`${match.name}")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "'[\x80-\xFF\u0080-\uFFFD?]+ No serviceman found", "'$cross No serviceman found")

# 9. star in preferred pro badge
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "``[\x80-\xFF\u0080-\uFFFD?]+ Preferred Pro``", "``$star Preferred Pro``")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "``[\x80-\xFF\u0080-\uFFFD?]+ Transferred Pro``", "``$sync Transferred Pro``")

# 10. icon field in createBooking
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "icon:\s*svc\?\.icon\s*\|\|\s*'[\x80-\xFF\u0080-\uFFFD?]+'", "icon:          svc?.icon   || '$house'")

# 11. star in preferred pro summary row
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "``[\x80-\xFF\u0080-\uFFFD?]+ \$\{CS\.prefSmObj\.name\}", "``$star `${CS.prefSmObj.name}")

# 12. Losing Customers notification
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "``[\x80-\xFF\u0080-\uFFFD?]+ Losing Customers!", "``$scared Losing Customers!")

# 13. Instant broadcast text
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "``[\x80-\xFF\u0080-\uFFFD?]+ Your service has been broadcast", "``$flash Your service has been broadcast")

# 14. rating notification
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "``[\x80-\xFF\u0080-\uFFFD?]+ A new \$\{svc", "`` A new `${svc")

# 15. Authenticating... and Creating Account...
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "'Authenticating[\x80-\xFF\u0080-\uFFFD?]+'", "'Authenticating...'")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "'Creating Account[\x80-\xFF\u0080-\uFFFD?]+'", "'Creating Account...'")

# 16. Allocating... in jobs array
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "'Allocating[\x80-\xFF\u0080-\uFFFD?]+'", "'Allocating...'")

# 17. Popup summary address
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "\$\{CS\.state\} [\x80-\xFF\u0080-\uFFFD?]+ \$\{CS\.pincode\}", "`${CS.state} $emDash `${CS.pincode}")

# 18. MODE-SPECIFIC MATCHING LOGIC comment
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "/\* [\x80-\xFF\u0080-\uFFFD?]+ MODE-SPECIFIC MATCHING LOGIC [\x80-\xFF\u0080-\uFFFD?]+ \*/", "/* ══ MODE-SPECIFIC MATCHING LOGIC ══ */")

# 19. Build set of slots comment
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "// [\x80-\xFF\u0080-\uFFFD?]+ Build set of slots covered by matching servicemen [\x80-\xFF\u0080-\uFFFD?]+", "// ── Build set of slots covered by matching servicemen ──")

# 20. SMART STANDARD ASSIGNMENT ENGINE comment
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "// [\x80-\xFF\u0080-\uFFFD?]+ SMART STANDARD ASSIGNMENT ENGINE \(5-tier\) [\x80-\xFF\u0080-\uFFFD?]+", "// ── SMART STANDARD ASSIGNMENT ENGINE (5-tier) ──")

# 21. Various inline comments
$content = [System.Text.RegularExpressions.Regex]::Replace($content, " [\x80-\xFF\u0080-\uFFFD?]+ cannot assign'", " $emDash cannot assign'")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "Panel full [\x80-\xFF\u0080-\uFFFD?]+ already has", "Panel full $emDash already has")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "// Log silently [\x80-\xFF\u0080-\uFFFD?]+ booking UI", "// Log silently $emDash booking UI")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "/\* Populate confirmation card [\x80-\xFF\u0080-\uFFFD?]+ hide SM identity until they accept \*/", "/* Populate confirmation card $emDash hide SM identity until they accept */")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "/\* Booking ID [\x80-\xFF\u0080-\uFFFD?]+ generate and show \*/", "/* Booking ID $emDash generate and show */")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "// Only apply 'today' glow when NOT also selected [\x80-\xFF\u0080-\uFFFD?]+ prevents double highlight", "// Only apply 'today' glow when NOT also selected $emDash prevents double highlight")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "// No longer used [\x80-\xFF\u0080-\uFFFD?]+ India Post API", "// No longer used $emDash India Post API")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "STEP 1: Base pool [\x80-\xFF\u0080-\uFFFD?]+ spec \+ pincode \+ timeslot match", "STEP 1: Base pool $emDash spec + pincode + timeslot match")

# 22. HTML non-breaking space middle dot
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "&nbsp;[\x80-\xFF\u0080-\uFFFD?]+&nbsp;", "&nbsp;&#183;&nbsp;")

# 23. date string
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "Apr \$\{CS\.date\}, 2026 [\x80-\xFF\u0080-\uFFFD?]+ \$\{CS\.timeSlot\}", "Apr `${CS.date}, 2026 $bullet `${CS.timeSlot}")

# 24. authCard emoji
$content = [System.Text.RegularExpressions.Regex]::Replace($content, '<div style="font-size:2rem;margin-bottom:12px;">[\x80-\xFF\u0080-\uFFFD?]+</div>', "<div style=`"font-size:2rem;margin-bottom:12px;`">$wave</div>")

# 25. Confirm & Broadcast instant button
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "'[\x80-\xFF\u0080-\uFFFD?]+ Confirm &amp; Broadcast", "'$flash Confirm &amp; Broadcast")

# 26. Replace the remaining generic corrupted comments with spaces to clean them up
# We should be careful to only do this in single-line comments or something safe
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "// [\x80-\xFF\u0080-\uFFFD?]+ ", "// ")

$utf8nobom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText($path, $content, $utf8nobom)
Write-Host "Replaced all mojibake successfully."
