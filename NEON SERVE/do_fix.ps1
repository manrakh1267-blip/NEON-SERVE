$path = 'c:\NEON SERVE\booking.js'
$content = [System.IO.File]::ReadAllText($path, [System.Text.Encoding]::UTF8)

$content = [System.Text.RegularExpressions.Regex]::Replace($content, '(?m)^\/\* [═]{10,}.*?DOM refs.*?$', '/* ═══════════════════════════════════════════════════ DOM refs ═══════════════════════════════════════════════════ */')
$content = [System.Text.RegularExpressions.Regex]::Replace($content, '(?m)^\/\* [═]{10,}.*?STATE.*?$', '/* ═══════════════════════════════════════════════════ STATE ═══════════════════════════════════════════════════ */')
$content = [System.Text.RegularExpressions.Regex]::Replace($content, '(?m)^\/\* [═]{10,}.*?SERVICEMEN DB.*?$', '/* ═══════════════════════════════════════════════════ SERVICEMEN DB — live from NSStore ═══════════════════════════════════════════════════ */')
$content = [System.Text.RegularExpressions.Regex]::Replace($content, '(?m)^\/\* [═]{10,}.*?SERVICES.*?$', '/* ═══════════════════════════════════════════════════ SERVICES ═══════════════════════════════════════════════════ */')
$content = [System.Text.RegularExpressions.Regex]::Replace($content, '(?m)^\/\* [═]{10,}(?:\r?\n.*?)*?STEP NAVIGATION(?:\r?\n.*?)*?═ 50 \*\/$', "/* ═══════════════════════════════════════════════════
   STEP NAVIGATION
   ═══════════════════════════════════════════════════ */")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, '(?m)^\/\* [═]{10,}(?:\r?\n.*?)*?STEP 1.*?BOOKING TYPE(?:\r?\n.*?)*?═ 50 \*\/$', "/* ═══════════════════════════════════════════════════
   STEP 1 — BOOKING TYPE
   ═══════════════════════════════════════════════════ */")

$content = [System.Text.RegularExpressions.Regex]::Replace($content, '(?m)^\s*standard:\s*\{ icon:.*$', "  standard:  { icon:'🔹', label:'Standard Service',       color:'cyan',  msg:'Smart auto-assignment — best matching pro will be allocated.' },")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, '(?m)^\s*preferred:\s*\{ icon:.*$', "  preferred: { icon:'⭐', label:'Preferred Serviceman',   color:'amber', msg:'Enter your preferred serviceman ID in Your Details step.' },")
$content = [System.Text.RegularExpressions.Regex]::Replace($content, '(?m)^\s*instant:\s*\{ icon:.*$', "  instant:   { icon:'⚡', label:'Instant Service (+₹10)', color:'green', msg:'Request broadcast to ALL matching servicemen — first available wins!' },")

$content = [System.Text.RegularExpressions.Regex]::Replace($content, '(?m)^   NEONSERVE.*BOOKING PAGE JS.*$', '   NEONSERVE — BOOKING PAGE JS  (6-step + 3 booking modes)')

$utf8Bom = New-Object System.Text.UTF8Encoding($true)
[System.IO.File]::WriteAllText($path, $content, $utf8Bom)
Write-Host "Success!"