$content = [System.IO.File]::ReadAllText('booking.html', [System.Text.Encoding]::UTF8)

# Check exact bytes around the back button
$idx1 = $content.IndexOf('data-target="2"')
Write-Host "data-target-2 at:" $idx1
if ($idx1 -ge 0) {
    $ctx = $content.Substring($idx1, 80)
    Write-Host "Context: $ctx"
    $bytes = [System.Text.Encoding]::UTF8.GetBytes($ctx)
    Write-Host "Bytes:" ($bytes | ForEach-Object { $_.ToString("X2") }) -join ' '
}

$idx2 = $content.IndexOf('Edit Details')
Write-Host "`nEdit Details at:" $idx2
if ($idx2 -ge 0) {
    $ctx2 = $content.Substring($idx2-40, 80)
    Write-Host "Context: $ctx2"
}
