$path = 'c:\NEON SERVE\booking.js'
$content = [System.IO.File]::ReadAllText($path, [System.Text.Encoding]::UTF8)

# The garbage matcher
$garbage = '[\x80-\xFF\u0080-\uFFFD?]+'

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
$boxdash = [char]0x2500
$equals = [char]0x2550

# In powershell, we must convert surrogate pairs for emojis
# Let's just use simple ASCII/basic unicode to be 100% safe
$diamond = "[Diamond]"
$star = "[Star]"
$flash = "[Flash]"
$check = "[Check]"
$cross = "[Cross]"
$sync = "[Sync]"
$house = "[House]"
$scared = "[Scared]"
$wave = "[Wave]"
$wrench = "[Wrench]"

$separator = '═══════════════════════════════════════════════════'
$smalldash = '──'

# Fix the mess from previous run
$content = [System.Text.RegularExpressions.Regex]::Replace($content, '═ 50', '')

# 1. Section headers inside comments
$content = [System.Text.RegularExpressions.Regex]::Replace($content, '(?m)^[ \t]*/\*[ \t]*(' + $garbage + ')[ \t]*$', '/* ' + $separator + ' */')
$content = [System.Text.RegularExpressions.Regex]::Replace($content, '(/\* )(' + $garbage + ')', '$1' + $separator)
$content = [System.Text.RegularExpressions.Regex]::Replace($content, '(' + $garbage + ')( \*/)', $separator + '$2')
$content = [System.Text.RegularExpressions.Regex]::Replace($content, '(?m)^([ \t]*)(' + $garbage + ')([ \t]*)$', '$1' + $separator + '$3')

# 2. Em dash in comments
$content = [System.Text.RegularExpressions.Regex]::Replace($content, 'STEP 1 ' + $garbage + ' BOOKING TYPE', "STEP 1 $emDash BOOKING TYPE")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, 'STEP 4 ' + $garbage + ' DATE', "STEP 4 $emDash DATE")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, 'STEP 5 ' + $garbage + ' YOUR DETAILS', "STEP 5 $emDash YOUR DETAILS")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, 'STEP 6 ' + $garbage + ' SUMMARY', "STEP 6 $emDash SUMMARY")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, 'NEONSERVE ' + $garbage + ' BOOKING PAGE', "NEONSERVE $emDash BOOKING PAGE")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, 'SERVICEMEN DB ' + $garbage + ' live from NSStore', "SERVICEMEN DB $emDash live from NSStore")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, 'No serviceman/pincode selected yet ' + $garbage + ' show all', "No serviceman/pincode selected yet $emDash show all")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, 'No matching serviceman right now ' + $garbage + ' still bookable', "No matching serviceman right now $emDash still bookable")

# 3. BTYPE_META object
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "icon:'" + $garbage + "',\s*label:'Standard Service'", "icon:'🔹', label:'Standard Service'")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "icon:'" + $garbage + "',\s*label:'Preferred Serviceman'", "icon:'⭐', label:'Preferred Serviceman'")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "icon:'" + $garbage + "',\s*label:'Instant Service", "icon:'⚡', label:'Instant Service")

# 4. msg strings with em dash
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "Smart auto-assignment " + $garbage + " best matching pro will be allocated", "Smart auto-assignment $emDash best matching pro will be allocated")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "Request broadcast to ALL matching servicemen " + $garbage + " first available wins", "Request broadcast to ALL matching servicemen $emDash first available wins")

# 5. Broadcasting text in startAssignment
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "'" + $garbage + " Broadcasting to all matching pros" + $garbage + "'", "'⚡ Broadcasting to all matching pros...'")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "'Finding your best match" + $garbage + "'", "'Finding your best match...'")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "'Connecting you with your preferred pro" + $garbage + "'", "'Connecting you with your preferred pro...'")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "'First Available Responding" + $garbage + "'", "'First Available Responding...'")

# 6. assign-service-icon default
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "icon \|\| '" + $garbage + "'", "icon || '🔧'")

# 7. typeLabel strings
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "'" + $garbage + " Instant'", "'⚡ Instant'")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "'" + $garbage + " Preferred'", "'⭐ Preferred'")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "'" + $garbage + " Standard'", "'🔹 Standard'")

# 8. pref-sm-result
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "'" + $garbage + "\s*<strong>\`\$\{match\.name\}", "'✔ <strong>`${match.name}")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "'" + $garbage + " No serviceman found", "'✘ No serviceman found")

# 9. star in preferred pro badge
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "``" + $garbage + " Preferred Pro``", "``⭐ Preferred Pro``")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "``" + $garbage + " Transferred Pro``", "``🔄 Transferred Pro``")

# 10. icon field in createBooking
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "icon:\s*svc\?\.icon\s*\|\|\s*'" + $garbage + "'", "icon:          svc?.icon   || '🏠'")

# 11. star in preferred pro summary row
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "``" + $garbage + " \$\{CS\.prefSmObj\.name\}", "``⭐ `${CS.prefSmObj.name}")

# 12. Losing Customers notification
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "``" + $garbage + " Losing Customers!", "``😨 Losing Customers!")

# 13. Instant broadcast text
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "``" + $garbage + " Your service has been broadcast", "``⚡ Your service has been broadcast")

# 14. rating notification
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "``" + $garbage + " A new \$\{svc", "``⚠️🔔 A new `${svc")

# 15. Authenticating... and Creating Account...
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "'Authenticating" + $garbage + "'", "'Authenticating...'")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "'Creating Account" + $garbage + "'", "'Creating Account...'")

# 16. Allocating... in jobs array
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "'Allocating" + $garbage + "'", "'Allocating...'")

# 17. Popup summary address
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "\$\{CS\.state\} " + $garbage + " \$\{CS\.pincode\}", "`${CS.state} $emDash `${CS.pincode}")

# 18. MODE-SPECIFIC MATCHING LOGIC comment
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "/\* " + $garbage + " MODE-SPECIFIC MATCHING LOGIC " + $garbage + " \*/", "/* ══ MODE-SPECIFIC MATCHING LOGIC ══ */")

# 19. Build set of slots comment
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "// " + $garbage + " Build set of slots covered by matching servicemen " + $garbage, "// $smalldash Build set of slots covered by matching servicemen $smalldash")

# 20. SMART STANDARD ASSIGNMENT ENGINE comment
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "// " + $garbage + " SMART STANDARD ASSIGNMENT ENGINE \(5-tier\) " + $garbage, "// $smalldash SMART STANDARD ASSIGNMENT ENGINE (5-tier) $smalldash")

# 21. Various inline comments
$content = [System.Text.RegularExpressions.Regex]::Replace($content, " " + $garbage + " cannot assign'", " $emDash cannot assign'")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "Panel full " + $garbage + " already has", "Panel full $emDash already has")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "// Log silently " + $garbage + " booking UI", "// Log silently $emDash booking UI")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "/\* Populate confirmation card " + $garbage + " hide SM identity until they accept \*/", "/* Populate confirmation card $emDash hide SM identity until they accept */")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "/\* Booking ID " + $garbage + " generate and show \*/", "/* Booking ID $emDash generate and show */")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "// Only apply 'today' glow when NOT also selected " + $garbage + " prevents double highlight", "// Only apply 'today' glow when NOT also selected $emDash prevents double highlight")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "// No longer used " + $garbage + " India Post API", "// No longer used $emDash India Post API")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "STEP 1: Base pool " + $garbage + " spec \+ pincode \+ timeslot match", "STEP 1: Base pool $emDash spec + pincode + timeslot match")

# 22. HTML non-breaking space middle dot
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "&nbsp;" + $garbage + "&nbsp;", "&nbsp;&#183;&nbsp;")

# 23. date string
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "Apr \$\{CS\.date\}, 2026 " + $garbage + " \$\{CS\.timeSlot\}", "Apr `${CS.date}, 2026 $bullet `${CS.timeSlot}")

# 24. authCard emoji
$content = [System.Text.RegularExpressions.Regex]::Replace($content, '<div style="font-size:2rem;margin-bottom:12px;">' + $garbage + '</div>', "<div style=`"font-size:2rem;margin-bottom:12px;`">👋</div>")

# 25. Confirm & Broadcast instant button
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "'" + $garbage + " Confirm &amp; Broadcast", "'⚡ Confirm &amp; Broadcast")

# 26. Replace the remaining generic corrupted comments with spaces to clean them up
# We should be careful to only do this in single-line comments or something safe
$content = [System.Text.RegularExpressions.Regex]::Replace($content, "// " + $garbage + " ", "// ")

$utf8Bom = New-Object System.Text.UTF8Encoding($true)
[System.IO.File]::WriteAllText($path, $content, $utf8Bom)
Write-Host "Replaced all mojibake successfully."
