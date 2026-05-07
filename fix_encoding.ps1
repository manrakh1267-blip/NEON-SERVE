# Fix mojibake in booking.js
# The file was saved as UTF-8 but read as Latin-1 (double-encoded)
# We reverse that by: read bytes -> decode as Latin-1 -> re-encode as Latin-1 -> decode as UTF-8

$path = 'c:\NEON SERVE\booking.js'

# Read raw bytes
$bytes = [System.IO.File]::ReadAllBytes($path)

# Decode bytes as Latin-1 (this gives us a string where each char = 1 byte)
$latin1 = [System.Text.Encoding]::GetEncoding('iso-8859-1').GetString($bytes)

# Get back the original UTF-8 bytes by encoding as Latin-1
$utf8bytes = [System.Text.Encoding]::GetEncoding('iso-8859-1').GetBytes($latin1)

# Decode as UTF-8 to get the correct Unicode string
$fixed = [System.Text.Encoding]::UTF8.GetString($utf8bytes)

# Write back as UTF-8 without BOM
$utf8nobom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText($path, $fixed, $utf8nobom)

Write-Host "Done. booking.js encoding fixed."
