$c = [System.IO.File]::ReadAllText('ns-store.js', [System.Text.Encoding]::UTF8)

$oldOrderProps = "      address:      data.address      || '',

      amount:       data.amount       || 0,"

$newOrderProps = "      address:      data.address      || '',
      drop_address: data.dropAddress  || null,
      drop_city:    data.dropCity     || null,
      drop_state:   data.dropState    || null,
      drop_pincode: data.dropPincode  || null,
      amount:       data.amount       || 0,"

$c = $c.Replace($oldOrderProps, $newOrderProps)

if (-not $c.Contains("drop_address: data.dropAddress")) {
    $oldOrderPropsLF = "      address:      data.address      || '',`n`n      amount:       data.amount       || 0,"
    $newOrderPropsLF = "      address:      data.address      || '',`n      drop_address: data.dropAddress  || null,`n      drop_city:    data.dropCity     || null,`n      drop_state:   data.dropState    || null,`n      drop_pincode: data.dropPincode  || null,`n      amount:       data.amount       || 0,"
    $c = $c.Replace($oldOrderPropsLF, $newOrderPropsLF)
}

if (-not $c.Contains("drop_address: data.dropAddress")) {
    $c = $c -replace '(?s)(address:\s*data\.address\s*\|\|\s*'''',)', "`$1`r`n      drop_address: data.dropAddress  || null,`r`n      drop_city:    data.dropCity     || null,`r`n      drop_state:   data.dropState    || null,`r`n      drop_pincode: data.dropPincode  || null,"
}


[System.IO.File]::WriteAllText('ns-store.js', $c, [System.Text.Encoding]::UTF8)
Write-Host "ns-store.js patched."
