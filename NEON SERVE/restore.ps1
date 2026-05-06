$text = [System.IO.File]::ReadAllText('c:\NEON SERVE\booking_rebuild.js', [System.Text.Encoding]::Unicode)
[System.IO.File]::WriteAllText('c:\NEON SERVE\booking.js', $text, [System.Text.Encoding]::UTF8)
Write-Host "Restored booking.js from booking_rebuild.js"
