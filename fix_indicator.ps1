$content = [System.IO.File]::ReadAllText('booking.js', [System.Text.Encoding]::UTF8)

$old = "    CS.step = target;`r`n`r`n    updateIndicators(target);"
$new = "    CS.step = target;`r`n`r`n    // step-2b maps to indicator step 2`r`n    const indicatorStep = (target === '2b') ? 2 : target;`r`n    updateIndicators(indicatorStep);"

if ($content.Contains($old)) {
    $content = $content.Replace($old, $new)
    Write-Host "indicatorStep fix: OK"
} else {
    Write-Host "WARN: Looking for alternate form..."
    # Try without \r
    $old2 = "    CS.step = target;" + "`n`n" + "    updateIndicators(target);"
    $new2 = "    CS.step = target;`n`n    // step-2b maps to indicator step 2`n    const indicatorStep = (target === '2b') ? 2 : target;`n    updateIndicators(indicatorStep);"
    if ($content.Contains($old2)) {
        $content = $content.Replace($old2, $new2)
        Write-Host "indicatorStep fix (LF): OK"
    } else {
        Write-Host "ERROR: neither form found"
        # Just search for updateIndicators(target)
        $idx = $content.IndexOf("updateIndicators(target)")
        Write-Host "updateIndicators(target) at index: $idx"
    }
}

[System.IO.File]::WriteAllText('booking.js', $content, [System.Text.Encoding]::UTF8)
