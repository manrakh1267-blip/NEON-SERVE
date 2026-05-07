$c = [System.IO.File]::ReadAllText('booking.js', [System.Text.Encoding]::UTF8)

$c = $c -replace '(?s)[ \t]*const data = await res\.json\(\);.*?\{ enableHighAccuracy: true, timeout: 10000, maximumAge: 0 \}\s*\);\s*\}\s*\);\s*\}', ''

[System.IO.File]::WriteAllText('booking.js', $c, [System.Text.Encoding]::UTF8)
Write-Host "booking.js syntax error fixed."
