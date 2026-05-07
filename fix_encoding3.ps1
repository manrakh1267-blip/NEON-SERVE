# Fix triple-encoded mojibake in booking.js
# The file has been double/triple encoded. We need to iteratively decode.

$path = 'c:\NEON SERVE\booking.js'

# Read raw bytes
$bytes = [System.IO.File]::ReadAllBytes($path)

# Decode as UTF-8 -> gives us the "double encoded" string  
$step1 = [System.Text.Encoding]::UTF8.GetString($bytes)

Write-Host "After UTF-8 decode, first 100 chars:"
Write-Host $step1.Substring(0, [Math]::Min(100, $step1.Length))
Write-Host ""

# Now encode that string as Latin-1 to get back the original UTF-8 bytes
try {
    $latin1enc = [System.Text.Encoding]::GetEncoding('iso-8859-1')
    $step2bytes = $latin1enc.GetBytes($step1)
    
    # Decode those bytes as UTF-8 to get the clean content
    $fixed = [System.Text.Encoding]::UTF8.GetString($step2bytes)
    
    Write-Host "After fix, first 100 chars:"
    Write-Host $fixed.Substring(0, [Math]::Min(100, $fixed.Length))
    Write-Host ""
    
    # Write back as UTF-8
    $utf8nobom = New-Object System.Text.UTF8Encoding($false)
    [System.IO.File]::WriteAllText($path, $fixed, $utf8nobom)
    Write-Host "Done! File written successfully."
} catch {
    Write-Host "Error: $_"
}
