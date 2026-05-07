$c = [System.IO.File]::ReadAllText('booking.js', [System.Text.Encoding]::UTF8)

# Remove map and detect btn safely
$startMarker = "const detectBtn = document.getElementById('btn-detect-loc');"
$endMarker = "addrInput.addEventListener('input', e => { CS.address = e.target.value; checkS3(); });"

$idxStart = $c.IndexOf($startMarker)
$idxEnd = $c.IndexOf($endMarker)

if ($idxStart -ge 0 -and $idxEnd -gt $idxStart) {
    $pre = $c.Substring(0, $idxStart)
    $post = $c.Substring($idxEnd)

    $dropPinJS = @"
// --- DROP PINCODE LOGIC ---
const dPinInput = document.getElementById('bk-drop-pincode');
const dPinArea  = document.getElementById('drop-pincode-area');
const dPinLabel = document.getElementById('drop-pincode-label');
const dStateInp = document.getElementById('bk-drop-state');
const dCityInp  = document.getElementById('bk-drop-city');
const dAddrInp  = document.getElementById('bk-drop-address');

if (dPinInput) {
    dPinInput.addEventListener('input', async (e) => {
      let val = e.target.value.replace(/\D/g, '');
      e.target.value = val;
      CS.dropPincode = val;
      
      if (val.length === 6) {
        dPinArea.classList.add('loading');
        dPinLabel.textContent = 'Verifying Drop location...';
        
        try {
          const res = await fetch('https://api.postalpincode.in/pincode/' + val);
          const data = await res.json();
          dPinArea.classList.remove('loading');
          
          if (data && data.length > 0 && data[0].Status === 'Success') {
            const po = data[0].PostOffice[0];
            dPinArea.classList.add('valid');
            dPinArea.classList.remove('invalid');
            dPinLabel.textContent = po.Name + ', ' + po.District;
            
            dStateInp.value = po.State;
            dCityInp.value = po.District;
            CS.dropState = po.State;
            CS.dropCity = po.District;
          } else {
            dPinArea.classList.add('invalid');
            dPinArea.classList.remove('valid');
            dPinLabel.textContent = 'Invalid Drop PIN code';
            dStateInp.value = ''; dCityInp.value = '';
            CS.dropState = ''; CS.dropCity = '';
          }
        } catch (err) {
          dPinArea.classList.remove('loading');
          dPinLabel.textContent = 'Error checking pincode';
        }
      } else {
        dPinArea.className = 'pincode-area';
        dPinLabel.textContent = 'Enter drop pincode to detect area';
        dStateInp.value = ''; dCityInp.value = '';
        CS.dropState = ''; CS.dropCity = '';
      }
      checkS3();
    });
}

if (dStateInp) dStateInp.addEventListener('input', e => { CS.dropState = e.target.value; checkS3(); });
if (dCityInp)  dCityInp.addEventListener('input', e => { CS.dropCity = e.target.value; checkS3(); });
if (dAddrInp)  dAddrInp.addEventListener('input', e => { CS.dropAddress = e.target.value; checkS3(); });

"@

    $c = $pre + $dropPinJS + $post
    Write-Host "Map logic removed and Drop PIN logic injected."
} else {
    Write-Host "Markers not found for Map logic."
}

# Update goToStep(3)
$oldGoToStep = "    if (target === 6) renderSummary();

  }"
$newGoToStep = "    if (target === 6) renderSummary();

    // Step 3 UI customization for Relocation
    if (target === 3) {
      const dropSection = document.getElementById('drop-location-section');
      const pickupLabel = document.getElementById('pickup-address-label');
      if (CS.serviceId === 'reloc') {
        if (dropSection) dropSection.style.display = 'block';
        if (pickupLabel) pickupLabel.innerHTML = 'Initial Address (Pickup) <span class="req">*</span>';
      } else {
        if (dropSection) dropSection.style.display = 'none';
        if (pickupLabel) pickupLabel.innerHTML = 'Full Address <span class="req">*</span>';
      }
      checkS3();
    }
  }"

$c = $c.Replace($oldGoToStep, $newGoToStep)

# Update checkS3
$oldCheckS3 = "function checkS3() {
  const pinOk  = pinInput.value.length === 6 && /^\d+$/.test(pinInput.value);
  const addrOk = addrInput.value.trim().length > 5;
  const cityOk = !!CS.city;
  s2Next.disabled = !(pinOk && addrOk && cityOk);
}"

$newCheckS3 = "function checkS3() {
  const pinOk  = CS.pincode && CS.pincode.length === 6 && !document.getElementById('pincode-area').classList.contains('invalid');
  const addrOk = CS.address && CS.address.length > 5;
  const cityOk = !!CS.city;
  
  let dropOk = true;
  if (CS.serviceId === 'reloc') {
    const dPinOk = CS.dropPincode && CS.dropPincode.length === 6 && !document.getElementById('drop-pincode-area').classList.contains('invalid');
    const dAddrOk = CS.dropAddress && CS.dropAddress.length > 5;
    const dCityOk = !!CS.dropCity;
    dropOk = dPinOk && dAddrOk && dCityOk;
  }
  
  s2Next.disabled = !(pinOk && addrOk && cityOk && dropOk);
}"

if (-not $c.Contains("let dropOk = true;")) {
    $c = $c -replace '(?s)function checkS3\(\) \{.*?s2Next.disabled = !\(pinOk && addrOk && cityOk\);\s*\}', $newCheckS3
}

[System.IO.File]::WriteAllText('booking.js', $c, [System.Text.Encoding]::UTF8)
Write-Host "booking.js safely patched."
