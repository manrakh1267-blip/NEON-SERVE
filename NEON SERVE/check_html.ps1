$c = [System.IO.File]::ReadAllText('booking.html', [System.Text.Encoding]::UTF8)
$idx = $c.IndexOf('STEP 2B')
Write-Host "STEP 2B at: $idx"
$idx2 = $c.IndexOf('STEP 3: LOCATION')
Write-Host "STEP 3 LOCATION at: $idx2"
Write-Host "File size: $($c.Length)"

# Also show context around step-3 marker
$idx3 = $c.IndexOf('--- STEP 3: LOCATION')
if ($idx3 -ge 0) {
    Write-Host "Context before STEP 3: " + $c.Substring([Math]::Max(0, $idx3-200), 200)
}
