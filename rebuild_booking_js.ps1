$c = [System.IO.File]::ReadAllText('booking_rebuild.js', [System.Text.Encoding]::UTF8)

# 1. Add reloc to SERVICES
$oldSvc = "  { id:'paint', name:'Painting',     desc:'Touch-ups, full room, exterior',      icon:'🎨', price:2499, spec:'Painting'     },"
$newSvc = "  { id:'paint', name:'Painting',     desc:'Touch-ups, full room, exterior',      icon:'🎨', price:2499, spec:'Painting'     },
  { id:'reloc', name:'Residential Relocation', desc:'Tempo, Truck, House Shifting', icon:'🚚', price:1000, spec:'Relocation' },"
$c = $c.Replace($oldSvc, $newSvc)

# 2. Add vehicles to RATE_CARD_ISSUES
$oldIssues = "  'Painting': ["
$newIssues = "  'Residential Relocation': [
    { id: 'reloc_tempo', title: 'Tempo', priceRange: '₹800 – ₹1500', defaultPrice: 1000, remark: 'Suitable for 1 BHK or fewer items' },
    { id: 'reloc_truck_small', title: 'Truck - Small Size', priceRange: '₹1500 – ₹2500', defaultPrice: 2000, remark: 'Suitable for 2 BHK' },
    { id: 'reloc_truck_medium', title: 'Truck - Medium Size', priceRange: '₹2500 – ₹4000', defaultPrice: 3000, remark: 'Suitable for 3 BHK' },
    { id: 'reloc_truck_large', title: 'Truck - Large Size', priceRange: '₹4000 – ₹8000', defaultPrice: 5000, remark: 'Suitable for 4+ BHK' }
  ],

  'Painting': ["
$c = $c.Replace($oldIssues, $newIssues)

# 3. Add Drop fields to CS
$oldCS = "  address:     '',"
$newCS = "  address:     '',
  dropPincode: '',
  dropState:   '',
  dropCity:    '',
  dropAddress: '',"
$c = $c.Replace($oldCS, $newCS)

# 4. Update createBooking payload
$oldPayload = "        pincode:       CS.pincode,

        area:          CS.area,

        address:       CS.address,"
$newPayload = "        pincode:       CS.pincode,

        area:          CS.area,

        address:       CS.address,
        dropAddress:   CS.dropAddress,
        dropCity:      CS.dropCity,
        dropState:     CS.dropState,
        dropPincode:   CS.dropPincode,"
$c = $c.Replace($oldPayload, $newPayload)
if (-not $c.Contains("dropAddress:   CS.dropAddress")) {
    $c = $c -replace '(?s)address:\s*CS\.address,', "address:       CS.address,`r`n        dropAddress:   CS.dropAddress,`r`n        dropCity:      CS.dropCity,`r`n        dropState:     CS.dropState,`r`n        dropPincode:   CS.dropPincode,"
}

# 5. Replace Map Logic and Detect Button Logic safely
# The map logic starts exactly at `const detectBtn = document.getElementById('btn-detect-loc');`
# and ends right before `addrInput.addEventListener('input', e => { CS.address = e.target.value; checkS3(); });`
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
}

# 6. Update checkS3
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
$c = $c.Replace($oldCheckS3, $newCheckS3)
if (-not $c.Contains("let dropOk = true;")) {
    $c = $c -replace '(?s)function checkS3\(\) \{.*?s2Next.disabled = !\(pinOk && addrOk && cityOk\);\s*\}', $newCheckS3
}

# 7. Update goToStep(3)
$oldGoToStep = "    if (target === 6) renderSummary();

  }"
$newGoToStep = "    if (target === 6) renderSummary();

    // Step 3 UI customization for Relocation
    if (target === 3) {
      const dropSection = document.getElementById('drop-location-section');
      const pickupLabel = document.getElementById('pickup-address-label');
      if (CS.serviceId === 'reloc') {
        if (dropSection) dropSection.style.display = 'block';
        if (pickupLabel) pickupLabel.innerHTML = 'Initial Address (Pickup) <span class=`"req`">*</span>';
      } else {
        if (dropSection) dropSection.style.display = 'none';
        if (pickupLabel) pickupLabel.innerHTML = 'Full Address <span class=`"req`">*</span>';
      }
      checkS3();
    }
  }"
$c = $c.Replace($oldGoToStep, $newGoToStep)

# 8. Update renderSummary
$oldSummary = "let addrText = ``${CS.address}, ${CS.city}, ${CS.state} - ${CS.pincode}``;"
$newSummary = "let addrText = ``${CS.address}, ${CS.city}, ${CS.state} - ${CS.pincode}``;
  if (CS.serviceId === 'reloc') {
      addrText = ``Pickup: ${CS.address}, ${CS.city}, ${CS.state} - ${CS.pincode}\nDrop: ${CS.dropAddress}, ${CS.dropCity}, ${CS.dropState} - ${CS.dropPincode}``;
  }"
$c = $c.Replace($oldSummary, $newSummary)
if (-not $c.Contains("addrText = ``Pickup:")) {
    $c = $c -replace '(?s)let addrText = `\$\{CS.address\}, \$\{CS.city\}, \$\{CS.state\} - \$\{CS.pincode\}`;', $newSummary
}

[System.IO.File]::WriteAllText('booking.js', $c, [System.Text.Encoding]::UTF8)
Write-Host "booking.js fully rebuilt safely."
