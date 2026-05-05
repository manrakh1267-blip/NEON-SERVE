# Fix double-encoded UTF-8 in booking.js
# Lines 240-403 (0-indexed: 239-402) are clean (step3 section written correctly)
# All other lines need Latin-1 reversal to recover original UTF-8

$file = 'c:\NEON SERVE\booking.js'
$utf8NoBom = New-Object System.Text.UTF8Encoding $false
$latin1 = [System.Text.Encoding]::GetEncoding(28591) # ISO-8859-1

$bytes = [System.IO.File]::ReadAllBytes($file)
$lines = ([System.Text.Encoding]::UTF8.GetString($bytes)) -split "`r?`n"

$fixedLines = @()
for ($i = 0; $i -lt $lines.Count; $i++) {
    # Lines 239-402 (0-indexed) = step3 section, already correct UTF-8
    if ($i -ge 239 -and $i -le 402) {
        $fixedLines += $lines[$i]
    } else {
        # Reverse double-encoding: decode UTF-8 chars back to Latin-1 bytes, re-read as UTF-8
        $lineBytes = $utf8NoBom.GetBytes($lines[$i])
        $originalUtf8 = $latin1.GetString($lineBytes)
        $fixedLines += $originalUtf8
    }
}

$result = $fixedLines -join "`r`n"
[System.IO.File]::WriteAllBytes($file, $utf8NoBom.GetBytes($result))
Write-Host "Fixed. Lines: $($fixedLines.Count)"
