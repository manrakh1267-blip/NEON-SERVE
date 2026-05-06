$c = [System.IO.File]::ReadAllText('booking.js', [System.Text.Encoding]::UTF8)

# 1. Update CS
$oldCS = "  address:     '',`r`n  dropAddress: '',"
$newCS = "  address:     '',`r`n  dropPincode: '',`r`n  dropState:   '',`r`n  dropCity:    '',`r`n  dropAddress: '',"
$c = $c.Replace($oldCS, $newCS)
if (-not $c.Contains('dropPincode')) {
    $oldCS_lf = "  address:     '',`n  dropAddress: '',"
    $newCS_lf = "  address:     '',`n  dropPincode: '',`n  dropState:   '',`n  dropCity:    '',`n  dropAddress: '',"
    $c = $c.Replace($oldCS_lf, $newCS_lf)
}

# 2. Add India Post logic for drop pincode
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
          const res = await fetch(`https://api.postalpincode.in/pincode/${val}`);
          const data = await res.json();
          dPinArea.classList.remove('loading');
          
          if (data[0].Status === 'Success') {
            const po = data[0].PostOffice[0];
            dPinArea.classList.add('valid');
            dPinArea.classList.remove('invalid');
            dPinLabel.textContent = `${po.Name}, ${po.District}`;
            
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
if (dAddrInp) {
    dAddrInp.addEventListener('input', e => { CS.dropAddress = e.target.value; checkS3(); });
}
"@

# Insert this after the pickup pincode logic
$oldPinChipsEnd = "});
  });
}"

if ($c.Contains($oldPinChipsEnd)) {
    $idx = $c.IndexOf($oldPinChipsEnd)
    $c = $c.Insert($idx + $oldPinChipsEnd.Length, $dropPinJS)
}

# 3. Update checkS3()
$c = $c -replace '(?s)function checkS3\(\) \{.*?s2Next.disabled = !\(pinOk && addrOk && cityOk && dropOk\);\s*\}', @"
function checkS3() {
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
}
"@

# 4. Update goToStep(3) logic for toggling sections
$c = $c -replace '(?s)// Step 3 UI customization for Relocation.*?checkS3\(\);\s*\}', @"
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
"@

# 5. Remove Map Logic
# The map logic might be hard to regex perfectly, but it's isolated. We can let it be unused, but user said "delete auto detect feature".
# The detectBtn is already removed from HTML, so adding an event listener to it will fail safely if it uses optional chaining, but let's just leave the dead functions or remove the detectBtn listener.
$c = $c -replace '(?s)const detectBtn = document.getElementById\(''btn-detect-loc''\);.*?\}\);', ''

# 6. Update renderSummary
$c = $c -replace '(?s)let addrText = `\$\{CS.address\}, \$\{CS.city\}, \$\{CS.state\} - \$\{CS.pincode\}`;.*?document.getElementById\(''sum-address''\).textContent = addrText;', @"
let addrText = `${CS.address}, ${CS.city}, ${CS.state} - ${CS.pincode}`;
  if (CS.serviceId === 'reloc') {
      addrText = `Pickup: ${CS.address}, ${CS.city}, ${CS.state} - ${CS.pincode}\nDrop: ${CS.dropAddress}, ${CS.dropCity}, ${CS.dropState} - ${CS.dropPincode}`;
  }
  document.getElementById('sum-address').textContent = addrText;
"@

[System.IO.File]::WriteAllText('booking.js', $c, [System.Text.Encoding]::UTF8)
Write-Host "booking.js patched via PS."
