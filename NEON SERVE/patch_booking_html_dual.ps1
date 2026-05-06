$c = [System.IO.File]::ReadAllText('booking.html', [System.Text.Encoding]::UTF8)

# 1. Remove map & detect button
# PowerShell Regex replace across multiple lines
$c = $c -replace '(?s)<button class="btn-detect-loc" id="btn-detect-loc" type="button">.*?</button>\s*</div>\s*<div id="map-container".*?</div>\s*</div>', '</div>'

# 2. Add Drop Location block
$dropHTML = @"
        <div id="drop-location-section" style="display:none; margin-top:20px; padding-top:20px; border-top:1px solid var(--border);">
          <h3 style="font-size:1rem;margin-bottom:15px;color:var(--cyan)">Final Location (Drop)</h3>
          
          <div class="form-group-bk">
            <label for="bk-drop-pincode">Drop PIN Code <span class="req">*</span></label>
            <div class="pincode-wrap">
              <input type="text" id="bk-drop-pincode" maxlength="6" placeholder="Enter 6-digit PIN code" autocomplete="postal-code"/>
              <div class="pincode-area" id="drop-pincode-area">
                <svg viewBox="0 0 20 20" fill="currentColor" width="14"><path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"/></svg>
                <span id="drop-pincode-label">Enter pincode to detect area</span>
              </div>
            </div>
          </div>

          <div class="form-row-2">
              <div class="form-group-bk">
                <label for="bk-drop-state">Drop State</label>
                <input type="text" id="bk-drop-state" placeholder="State" />
              </div>
              <div class="form-group-bk">
                <label for="bk-drop-city">Drop City</label>
                <input type="text" id="bk-drop-city" placeholder="City" />
              </div>
          </div>

          <div class="form-group-bk">
            <label for="bk-drop-address">Final Address (Drop) <span class="req">*</span></label>
            <textarea id="bk-drop-address" rows="2" placeholder="Flat no., Building name, Street"></textarea>
          </div>
        </div>
"@

$c = $c -replace '(?s)<div class="form-group-bk" id="drop-address-wrap".*?</textarea>\s*</div>', $dropHTML

[System.IO.File]::WriteAllText('booking.html', $c, [System.Text.Encoding]::UTF8)
Write-Host "booking.html patched successfully via PS."
