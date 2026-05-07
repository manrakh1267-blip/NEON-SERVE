$c = [System.IO.File]::ReadAllText('booking.js', [System.Text.Encoding]::UTF8)

$open = 0
$close = 0

foreach ($char in $c.ToCharArray()) {
    if ($char -eq '{') { $open++ }
    elseif ($char -eq '}') { $close++ }
}

Write-Host "Open: $open"
Write-Host "Close: $close"

if ($open -ne $close) {
    Write-Host "MISMATCH DETECTED!"
} else {
    Write-Host "Brackets match."
}
