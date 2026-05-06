$lines = Get-Content "c:\NEON SERVE\booking.js"

for ($i = 0; $i -lt $lines.Length; $i++) {
    if ($lines[$i] -match "DOM refs") { 
        $lines[$i] = "/* ═══════════════════════════════════════════════════ DOM refs ═══════════════════════════════════════════════════ */" 
    }
    if ($lines[$i] -match "STATE") { 
        $lines[$i] = "/* ═══════════════════════════════════════════════════ STATE ═══════════════════════════════════════════════════ */" 
    }
    if ($lines[$i] -match "SERVICEMEN DB") { 
        $lines[$i] = "/* ═══════════════════════════════════════════════════ SERVICEMEN DB — live from NSStore ═══════════════════════════════════════════════════ */" 
    }
    if ($lines[$i] -match "SERVICES") { 
        $lines[$i] = "/* ═══════════════════════════════════════════════════ SERVICES ═══════════════════════════════════════════════════ */" 
    }
    
    # Block headers
    if ($lines[$i] -match "STEP NAVIGATION") { 
        $lines[$i-2] = "/* ═══════════════════════════════════════════════════"
        $lines[$i] = "   STEP NAVIGATION"
        $lines[$i+2] = "   ═══════════════════════════════════════════════════ */"
    }
    if ($lines[$i] -match "STEP 1.*BOOKING TYPE") {
        $lines[$i-2] = "/* ═══════════════════════════════════════════════════"
        $lines[$i] = "   STEP 1 — BOOKING TYPE"
        $lines[$i+2] = "   ═══════════════════════════════════════════════════ */"
    }

    # BTYPE_META
    if ($lines[$i] -match "standard:  { icon:") {
        $lines[$i] = "  standard:  { icon:'🔹', label:'Standard Service',       color:'cyan',  msg:'Smart auto-assignment — best matching pro will be allocated.' },"
    }
    if ($lines[$i] -match "preferred: { icon:") {
        $lines[$i] = "  preferred: { icon:'⭐', label:'Preferred Serviceman',   color:'amber', msg:'Enter your preferred serviceman ID in Your Details step.' },"
    }
    if ($lines[$i] -match "instant:   { icon:") {
        $lines[$i] = "  instant:   { icon:'⚡', label:'Instant Service (+₹10)', color:'green', msg:'Request broadcast to ALL matching servicemen — first available wins!' },"
    }

    # Also clean the very first file header
    if ($lines[$i] -match "NEONSERVE.*BOOKING PAGE JS") {
        $lines[$i] = "   NEONSERVE — BOOKING PAGE JS  (6-step + 3 booking modes)"
    }
}

$utf8Bom = New-Object System.Text.UTF8Encoding($true)
[System.IO.File]::WriteAllLines("c:\NEON SERVE\booking.js", $lines, $utf8Bom)
Write-Host "Manual line replacements done."
