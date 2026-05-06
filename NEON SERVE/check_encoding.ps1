# Check the actual encoding state of the file
$path = 'c:\NEON SERVE\booking.js'

# Read as UTF-8
$asUtf8 = [System.IO.File]::ReadAllText($path, [System.Text.Encoding]::UTF8)

# Show first 200 chars
Write-Host "=== READ AS UTF-8 (first 400 chars) ==="
Write-Host $asUtf8.Substring(0, [Math]::Min(400, $asUtf8.Length))

# Now try to detect if it's double-encoded by checking for the mojibake pattern
$hasMojibake = $asUtf8 -match 'Ã'
Write-Host ""
Write-Host "Contains Ã (mojibake marker): $hasMojibake"
Write-Host "File length in chars: $($asUtf8.Length)"
