$c = [System.IO.File]::ReadAllText('serviceman.html', [System.Text.Encoding]::UTF8)

$oldStr = '<div class="form-group"><label for="pf-addr">Home City</label><input type="text" id="pf-addr" value="Mumbai, Maharashtra"/></div>'
$newStr = '<div class="form-group"><label for="pf-addr">Home City</label><input type="text" id="pf-addr" value="Mumbai, Maharashtra"/></div>
            
            <div class="form-group" id="pf-vehicle-group" style="display:none;">
              <label for="pf-vehicle">Vehicle Type (Relocation)</label>
              <select id="pf-vehicle" class="adm-input" style="width:100%; padding: 12px; background: rgba(0,0,0,0.2); border: 1px solid var(--border); border-radius: 8px; color: var(--text);">
                <option value="">Select Vehicle</option>
                <option value="Tempo">Tempo</option>
                <option value="Truck - Small Size">Truck - Small Size</option>
                <option value="Truck - Medium Size">Truck - Medium Size</option>
                <option value="Truck - Large Size">Truck - Large Size</option>
              </select>
            </div>'

if ($c.Contains($oldStr)) {
    $c = $c.Replace($oldStr, $newStr)
    [System.IO.File]::WriteAllText('serviceman.html', $c, [System.Text.Encoding]::UTF8)
    Write-Host "serviceman.html patched."
} else {
    Write-Host "Failed to patch serviceman.html"
}
