$c = [System.IO.File]::ReadAllText('booking.js', [System.Text.Encoding]::UTF8)

$c = $c -replace '(?s)(address:\s*CS\.address,)', "`$1`r`n        dropAddress:   CS.dropAddress,`r`n        dropCity:      CS.dropCity,`r`n        dropState:     CS.dropState,`r`n        dropPincode:   CS.dropPincode,"

[System.IO.File]::WriteAllText('booking.js', $c, [System.Text.Encoding]::UTF8)
Write-Host "booking.js payload patched via PS Regex."
