$c = [System.IO.File]::ReadAllText('admin.html', [System.Text.Encoding]::UTF8)
$oldStr = '<option>Painting</option>'
$newStr = '<option>Painting</option>`r`n                      <option>Relocation</option>'

if ($c.Contains($oldStr)) {
    $c = $c.Replace($oldStr, $newStr)
    [System.IO.File]::WriteAllText('admin.html', $c, [System.Text.Encoding]::UTF8)
    Write-Host "admin.html patched."
} else {
    Write-Host "Failed to patch admin.html"
}
