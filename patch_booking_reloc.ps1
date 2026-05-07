$content = [System.IO.File]::ReadAllText('booking.js', [System.Text.Encoding]::UTF8)
$changes = 0

# 1. Update CS object
$oldCS = "  address:     '',"
$newCS = "  address:     '',`r`n  dropAddress: '',"
if ($content.Contains($oldCS) -and -not $content.Contains("dropAddress")) {
    $content = $content.Replace($oldCS, $newCS)
    $changes++
    Write-Host "1. CS dropAddress added."
}

# 2. Update SERVICES array
$oldServices = "{ id:'paint', name:'Painting',     desc:'Touch-ups, full room, exterior',      icon:'\uD83C\uDFA8', price:2499, spec:'Painting'     },"
$newServices = "{ id:'paint', name:'Painting',     desc:'Touch-ups, full room, exterior',      icon:'\uD83C\uDFA8', price:2499, spec:'Painting'     },`r`n  { id:'reloc', name:'Residential Relocation', desc:'Tempo, Truck, House Shifting', icon:'\uD83D\uDE9A', price:1000, spec:'Relocation' },"
if ($content.Contains($oldServices) -and -not $content.Contains("id:'reloc'")) {
    $content = $content.Replace($oldServices, $newServices)
    $changes++
    Write-Host "2. SERVICES array updated."
} else {
    $oldServices2 = "{ id:'paint', name:'Painting',     desc:'Touch-ups, full room, exterior',      icon:'🎨', price:2499, spec:'Painting'     },"
    $newServices2 = "{ id:'paint', name:'Painting',     desc:'Touch-ups, full room, exterior',      icon:'🎨', price:2499, spec:'Painting'     },`n  { id:'reloc', name:'Residential Relocation', desc:'Tempo, Truck, House Shifting', icon:'🚚', price:1000, spec:'Relocation' },"
    if ($content.Contains($oldServices2) -and -not $content.Contains("id:'reloc'")) {
        $content = $content.Replace($oldServices2, $newServices2)
        $changes++
        Write-Host "2. SERVICES array updated (fallback)."
    }
}

# 3. Update RATE_CARD_ISSUES
$rs = [char]0x20B9
$endash = [char]0x2013
$oldRate = "  'Painting': ["
$newRate = "  'Residential Relocation': [
    { id: 'reloc_tempo', title: 'Tempo', priceRange: '${rs}800 ${endash} ${rs}1500', defaultPrice: 1000, remark: 'Suitable for 1 BHK or fewer items' },
    { id: 'reloc_truck_small', title: 'Truck - Small Size', priceRange: '${rs}1500 ${endash} ${rs}2500', defaultPrice: 2000, remark: 'Suitable for 2 BHK' },
    { id: 'reloc_truck_medium', title: 'Truck - Medium Size', priceRange: '${rs}2500 ${endash} ${rs}4000', defaultPrice: 3000, remark: 'Suitable for 3 BHK' },
    { id: 'reloc_truck_large', title: 'Truck - Large Size', priceRange: '${rs}4000 ${endash} ${rs}8000', defaultPrice: 5000, remark: 'Suitable for 4+ BHK' }
  ],

  'Painting': ["
if ($content.Contains($oldRate) -and -not $content.Contains("'Residential Relocation': [")) {
    $content = $content.Replace($oldRate, $newRate)
    $changes++
    Write-Host "3. RATE_CARD_ISSUES updated."
}

# 4. Update checkS3()
$oldCheckS3 = "  const cityOk = !!CS.city;`r`n  s2Next.disabled = !(pinOk && addrOk && cityOk);"
$newCheckS3 = "  const cityOk = !!CS.city;`r`n  let dropOk = true;`r`n  if (CS.serviceId === 'reloc') {`r`n    const dropInput = document.getElementById('bk-drop-address');`r`n    dropOk = dropInput && dropInput.value.trim().length > 5;`r`n  }`r`n  s2Next.disabled = !(pinOk && addrOk && cityOk && dropOk);"
if ($content.Contains($oldCheckS3)) {
    $content = $content.Replace($oldCheckS3, $newCheckS3)
    $changes++
    Write-Host "4. checkS3() updated."
} else {
    $oldCheckS3_lf = "  const cityOk = !!CS.city;`n  s2Next.disabled = !(pinOk && addrOk && cityOk);"
    $newCheckS3_lf = "  const cityOk = !!CS.city;`n  let dropOk = true;`n  if (CS.serviceId === 'reloc') {`n    const dropInput = document.getElementById('bk-drop-address');`n    dropOk = dropInput && dropInput.value.trim().length > 5;`n  }`n  s2Next.disabled = !(pinOk && addrOk && cityOk && dropOk);"
    if ($content.Contains($oldCheckS3_lf)) {
        $content = $content.Replace($oldCheckS3_lf, $newCheckS3_lf)
        $changes++
        Write-Host "4. checkS3() updated (fallback LF)."
    }
}

# 5. Add event listener to bk-drop-address and update goToStep(3) logic
$oldGoToStepAssign = "    if (target === 6) renderSummary();"
$newGoToStepAssign = @"
    if (target === 6) renderSummary();

    // Step 3 UI customization for Relocation
    if (target === 3) {
      const dropWrap = document.getElementById('drop-address-wrap');
      const dropInput = document.getElementById('bk-drop-address');
      const pickupLabel = document.getElementById('pickup-address-label');
      if (CS.serviceId === 'reloc') {
        if (dropWrap) dropWrap.style.display = 'block';
        if (pickupLabel) pickupLabel.innerHTML = 'Initial Address (Pickup) <span class="req">*</span>';
        if (dropInput) {
            dropInput.removeEventListener('input', handleDropAddress);
            dropInput.addEventListener('input', handleDropAddress);
        }
      } else {
        if (dropWrap) dropWrap.style.display = 'none';
        if (pickupLabel) pickupLabel.innerHTML = 'Full Address <span class="req">*</span>';
      }
      checkS3();
    }
"@

$handleDropFn = @"

function handleDropAddress(e) {
    CS.dropAddress = e.target.value;
    checkS3();
}

"@

if ($content.Contains($oldGoToStepAssign) -and -not $content.Contains("handleDropAddress")) {
    $content = $content.Replace($oldGoToStepAssign, $newGoToStepAssign)
    $content = $content + $handleDropFn
    $changes++
    Write-Host "5. goToStep UI logic for Step 3 updated."
}

# 6. Update renderSummary
$oldRenderSumm = "  document.getElementById('sum-address').textContent = " + '`${CS.address}, ${CS.city}, ${CS.state} - ${CS.pincode}`;'
$newRenderSumm = "  let addrText = " + '`${CS.address}, ${CS.city}, ${CS.state} - ${CS.pincode}`;' + "
  if (CS.serviceId === 'reloc' && CS.dropAddress) {
      addrText = `Pickup: ${addrText}\\nDrop: ${CS.dropAddress}`;
  }
  document.getElementById('sum-address').textContent = addrText;"

if ($content.Contains($oldRenderSumm)) {
    $content = $content.Replace($oldRenderSumm, $newRenderSumm)
    $changes++
    Write-Host "6. renderSummary() updated."
} else {
    Write-Host "6. renderSummary() not found"
}

[System.IO.File]::WriteAllText('booking.js', $content, [System.Text.Encoding]::UTF8)
Write-Host "`nDone booking.js. $changes changes applied."
