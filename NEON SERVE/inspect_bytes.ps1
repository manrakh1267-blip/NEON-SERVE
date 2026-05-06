# Inspect the actual bytes around the mojibake patterns
$path = 'c:\NEON SERVE\booking.js'
$bytes = [System.IO.File]::ReadAllBytes($path)

# Show hex of first 50 bytes
$hexStr = ($bytes[0..49] | ForEach-Object { $_.ToString('X2') }) -join ' '
Write-Host "First 50 bytes (hex): $hexStr"

# Find the position of 'NEONSERVE ' and show what follows
$asString = [System.Text.Encoding]::ASCII.GetString($bytes)
$idx = $asString.IndexOf('NEONSERVE ')
if ($idx -ge 0) {
    Write-Host "Found NEONSERVE at index $idx"
    # Show next 30 bytes
    $nextBytes = $bytes[($idx+10)..($idx+39)]
    $nextHex = ($nextBytes | ForEach-Object { $_.ToString('X2') }) -join ' '
    Write-Host "Bytes after NEONSERVE: $nextHex"
}
