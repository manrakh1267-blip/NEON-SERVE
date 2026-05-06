$c = [System.IO.File]::ReadAllText('booking.html', [System.Text.Encoding]::UTF8)
$changes = 0

$oldHTML = '<div class="form-group-bk">
          <label for="bk-address">Full Address <span class="req">*</span></label>
          <textarea id="bk-address" rows="2" placeholder="Flat no., Building name, Street"></textarea>
        </div>'

$newHTML = '<div class="form-group-bk">
          <label for="bk-address" id="pickup-address-label">Full Address <span class="req">*</span></label>
          <textarea id="bk-address" rows="2" placeholder="Flat no., Building name, Street"></textarea>
        </div>

        <div class="form-group-bk" id="drop-address-wrap" style="display:none; margin-top: 15px;">
          <label for="bk-drop-address">Final Address (Drop) <span class="req">*</span></label>
          <textarea id="bk-drop-address" rows="2" placeholder="Flat no., Building name, Street, City, Pincode"></textarea>
        </div>'

if ($c.Contains($oldHTML)) {
    $c = $c.Replace($oldHTML, $newHTML)
    $changes++
    Write-Host "booking.html patch OK"
} else {
    Write-Host "booking.html patch FAILED - chunk not found"
}

[System.IO.File]::WriteAllText('booking.html', $c, [System.Text.Encoding]::UTF8)
Write-Host "Done html. $changes changes."
