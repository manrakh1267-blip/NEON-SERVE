$text = Get-Content 'c:\NEON SERVE\booking_rebuild.js' -Encoding Unicode
[System.IO.File]::WriteAllText('c:\NEON SERVE\booking_utf8.js', $text, [System.Text.Encoding]::UTF8)
Write-Host "Converted"
