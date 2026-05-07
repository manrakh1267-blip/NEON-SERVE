$c = [System.IO.File]::ReadAllText('booking.js', [System.Text.Encoding]::UTF8)

$oldBookingFields = "        pincode:       CS.pincode,

        area:          CS.area,

        address:       CS.address,"

$newBookingFields = "        pincode:       CS.pincode,

        area:          CS.area,

        address:       CS.address,
        
        dropAddress:   CS.dropAddress,
        dropCity:      CS.dropCity,
        dropState:     CS.dropState,
        dropPincode:   CS.dropPincode,"

$c = $c.Replace($oldBookingFields, $newBookingFields)

[System.IO.File]::WriteAllText('booking.js', $c, [System.Text.Encoding]::UTF8)
Write-Host "booking.js data fields patched."
