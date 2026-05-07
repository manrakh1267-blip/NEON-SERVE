$c = [System.IO.File]::ReadAllText('booking.js', [System.Text.Encoding]::UTF8)

$c = $c -replace 'const res = await fetch\(https://api\.postalpincode\.in/pincode/\);', "const res = await fetch('https://api.postalpincode.in/pincode/' + val);"
$c = $c -replace 'dPinLabel\.textContent = \$\{po\.Name\}, ;', "dPinLabel.textContent = po.Name + ', ' + po.District;"

[System.IO.File]::WriteAllText('booking.js', $c, [System.Text.Encoding]::UTF8)
Write-Host "booking.js API syntax errors fixed."
