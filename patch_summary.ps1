$c = [System.IO.File]::ReadAllText('booking.js', [System.Text.Encoding]::UTF8)
$lines = $c -split "`r`n"
if ($lines.Length -eq 1) {
    $lines = $c -split "`n"
}

$newLines = @()
foreach ($line in $lines) {
    if ($line -match 'sum-row-label">Address<') {
        $newLine = '    <div class="sum-row"><span class="sum-row-label">Address</span><span class="sum-row-val" style="text-align:right">${(CS.serviceId === "reloc" && CS.dropAddress) ? ("Pickup: " + CS.address + "<br>Drop: " + CS.dropAddress) : CS.address}<br><span style="font-size:0.85em;color:var(--text-m)">${CS.city}, ${CS.state} - ${CS.pincode}</span></span></div>'
        $newLines += $newLine
        Write-Host "Replaced Address summary line."
    } else {
        $newLines += $line
    }
}

$finalContent = $newLines -join "`r`n"
[System.IO.File]::WriteAllText('booking.js', $finalContent, [System.Text.Encoding]::UTF8)
Write-Host "Done patching summary."
