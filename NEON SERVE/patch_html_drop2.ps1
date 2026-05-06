$c = [System.IO.File]::ReadAllText('booking.html', [System.Text.Encoding]::UTF8)
$changes = 0

$oldHTML = '<label for="bk-address">Full Address <span class="req">*</span></label>'
$newHTML = '<label for="bk-address" id="pickup-address-label">Full Address <span class="req">*</span></label>'

if ($c.Contains($oldHTML)) {
    $c = $c.Replace($oldHTML, $newHTML)
    $changes++
    Write-Host "Label replaced."
}

$oldHTML2 = '<textarea id="bk-address" rows="2" placeholder="Flat no., Building name, Street"></textarea>
        </div>'
$newHTML2 = '<textarea id="bk-address" rows="2" placeholder="Flat no., Building name, Street"></textarea>
        </div>

        <div class="form-group-bk" id="drop-address-wrap" style="display:none; margin-top: 15px;">
          <label for="bk-drop-address">Final Address (Drop) <span class="req">*</span></label>
          <textarea id="bk-drop-address" rows="2" placeholder="Flat no., Building name, Street, City, Pincode"></textarea>
        </div>'

if ($c.Contains($oldHTML2)) {
    $c = $c.Replace($oldHTML2, $newHTML2)
    $changes++
    Write-Host "Textarea replaced."
} else {
    # fallback for line endings
    $oldHTML2_lf = "<textarea id=`"bk-address`" rows=`"2`" placeholder=`"Flat no., Building name, Street`"></textarea>`r`n        </div>"
    if ($c.Contains($oldHTML2_lf)) {
        $c = $c.Replace($oldHTML2_lf, $newHTML2)
        $changes++
        Write-Host "Textarea replaced (LF)."
    } else {
        $idx = $c.IndexOf('<textarea id="bk-address"')
        Write-Host "Index of textarea: $idx"
    }
}

[System.IO.File]::WriteAllText('booking.html', $c, [System.Text.Encoding]::UTF8)
Write-Host "Done html. $changes changes."
