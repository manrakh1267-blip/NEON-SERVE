$content = [System.IO.File]::ReadAllText('booking.js', [System.Text.Encoding]::UTF8)
$changes = 0

# ─── FIX 1: updatePill - handle step '2b' ───────────────────────────────────
# Current: const visible = CS.step > 1 && CS.step < 6;
# Fix: also show pill when step is '2b'
$old1 = "  const visible = CS.step > 1 && CS.step < 6;"
$new1 = "  const stepNum = (CS.step === '2b') ? 2.5 : CS.step;`r`n  const visible = stepNum > 1 && stepNum < 6;"
if ($content.Contains($old1)) {
    $content = $content.Replace($old1, $new1)
    $changes++
    Write-Host "1. updatePill step 2b: OK"
} else {
    Write-Host "1. WARN: updatePill not found"
}

# ─── FIX 2: Address autofill in detect location button ─────────────────────
# Current: addrInput.value = data.display_name || '';
# Fix: Build proper address from components
$old2 = "                addrInput.value = data.display_name || '';"
$new2 = @'
                // Build proper address from components (more accurate than display_name)
                const addr = data.address;
                const parts = [
                  addr.house_number,
                  addr.road || addr.pedestrian || addr.footway,
                  addr.suburb || addr.neighbourhood || addr.quarter,
                  addr.village || addr.town || addr.city_district
                ].filter(Boolean);
                const builtAddr = parts.join(', ') || data.display_name || '';
                addrInput.value = builtAddr;
'@

if ($content.Contains($old2)) {
    $content = $content.Replace($old2, $new2)
    $changes++
    Write-Host "2. Address autofill fix (detect): OK"
} else {
    Write-Host "2. WARN: address autofill not found"
}

# ─── FIX 3: Address autofill in drag handler ────────────────────────────────
# Current: addrInput.value = md.display_name || '';
$old3 = "                        addrInput.value = md.display_name || '';"
$new3 = @'
                        // Build proper address from components
                        const maddr = md.address;
                        const mparts = [
                          maddr.house_number,
                          maddr.road || maddr.pedestrian || maddr.footway,
                          maddr.suburb || maddr.neighbourhood || maddr.quarter,
                          maddr.village || maddr.town || maddr.city_district
                        ].filter(Boolean);
                        addrInput.value = mparts.join(', ') || md.display_name || '';
'@

if ($content.Contains($old3)) {
    $content = $content.Replace($old3, $new3)
    $changes++
    Write-Host "3. Address autofill fix (drag): OK"
} else {
    Write-Host "3. WARN: drag address autofill not found"
}

# ─── FIX 4: CS.address assignment after address fix (detect) ─────────────────
# Make sure CS.address is set after the new assignment
$old4 = "                addrInput.dispatchEvent(new Event('input'));"
$new4 = @'
                CS.address = addrInput.value;
                addrInput.dispatchEvent(new Event('input'));
'@
# Only replace inside the detect button handler (first occurrence)
$idx4 = $content.IndexOf($old4)
if ($idx4 -ge 0) {
    $content = $content.Substring(0, $idx4) + $new4 + $content.Substring($idx4 + $old4.Length)
    $changes++
    Write-Host "4. CS.address detect: OK"
} else {
    Write-Host "4. WARN: CS.address detect not found"
}

[System.IO.File]::WriteAllText('booking.js', $content, [System.Text.Encoding]::UTF8)
Write-Host "`nDone. $changes changes applied."
