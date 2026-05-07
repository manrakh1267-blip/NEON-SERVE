$content = [System.IO.File]::ReadAllText('booking.html', [System.Text.Encoding]::UTF8)
$changes = 0

# Fix location back button: data-target="2"> Back -> id="loc-back-btn"> Back
$arrow = [char]0x2190
$old3 = "data-target=`"2`">$arrow Back</button>"
$new3 = "id=`"loc-back-btn`">$arrow Back</button>"
if ($content.Contains($old3)) {
    $content = $content.Replace($old3, $new3)
    $changes++
    Write-Host "Location back: OK"
} else {
    Write-Host "Location back: NOT FOUND"
}

# Fix confirm back: data-target="4"> Edit Details -> data-target="5">
$old5 = "data-target=`"4`">$arrow Edit Details</button>"
$new5 = "data-target=`"5`">$arrow Edit Details</button>"
if ($content.Contains($old5)) {
    $content = $content.Replace($old5, $new5)
    $changes++
    Write-Host "Confirm back: OK"
} else {
    Write-Host "Confirm back: NOT FOUND"
}

[System.IO.File]::WriteAllText('booking.html', $content, [System.Text.Encoding]::UTF8)
Write-Host "Done. $changes changes applied."
