$lines = [System.IO.File]::ReadAllLines('booking.js', [System.Text.Encoding]::UTF8)

$newLines = @()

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

$inMapLogic = $false
for ($i = 0; $i -lt $lines.Length; $i++) {
    $line = $lines[$i]
    
    if ($line.Contains("const detectBtn = document.getElementById('btn-detect-loc');")) {
        $inMapLogic = $true
        $newLines += $dropPinJS
    }
    
    if (-not $inMapLogic) {
        $newLines += $line
    }
    
    if ($inMapLogic -and $line.Contains("addrInput.addEventListener('input'")) {
        $inMapLogic = $false
        $newLines += $line
    }
}

[System.IO.File]::WriteAllLines('booking.js', $newLines, [System.Text.Encoding]::UTF8)
Write-Host "Replaced safely by lines."
