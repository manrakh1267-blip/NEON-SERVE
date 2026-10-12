$files = Get-ChildItem -Path "c:\NEON-SERVE\*.html"
foreach ($file in $files) {
    if ($file.Name -match "hostel" -or $file.Name -match "serviceman") {
        Write-Host "Skipping $($file.Name)"
        continue
    }
    
    $content = Get-Content -Path $file.FullName -Raw -Encoding utf8
    $modified = $false
    
    if ($content -match 'data-theme="dark"') {
        $content = $content -replace 'data-theme="dark"', 'data-theme="light"'
        $modified = $true
    }
    
    if ($content -match "localStorage.getItem\('ns-theme'\)\s*\|\|\s*'dark'") {
        $content = $content -replace "localStorage.getItem\('ns-theme'\)\s*\|\|\s*'dark'", "localStorage.getItem('ns-theme') || 'light'"
        $modified = $true
    }

    if ($content -match 'localStorage.getItem\("ns-theme"\)\s*\|\|\s*"dark"') {
        $content = $content -replace 'localStorage.getItem\("ns-theme"\)\s*\|\|\s*"dark"', "localStorage.getItem('ns-theme') || 'light'"
        $modified = $true
    }
    
    if ($modified) {
        [System.IO.File]::WriteAllText($file.FullName, $content, [System.Text.Encoding]::UTF8)
        Write-Host "Updated $($file.Name)"
    }
}
