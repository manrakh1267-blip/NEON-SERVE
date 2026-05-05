$files = Get-ChildItem -Path 'c:\NEON SERVE' -Filter '*.html' -File
foreach ($f in $files) {
    $content = Get-Content $f.FullName -Raw -Encoding UTF8
    if ($content -match 'lock\.js') {
        Write-Host "Already patched: $($f.Name)"
        continue
    }
    if ($content -match '</body>') {
        $content = $content -replace '(</body>)', '<script src="lock.js"></script>$1'
    } else {
        $content = $content + '<script src="lock.js"></script>'
    }
    Set-Content -Path $f.FullName -Value $content -Encoding UTF8 -NoNewline
    Write-Host "Patched: $($f.Name)"
}
Write-Host "All done."
