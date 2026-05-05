$file = 'c:\NEON SERVE\booking.js'
$content = Get-Content $file -Raw

$targetStart = "const detectBtn = document.getElementById('btn-detect-loc');"
$targetEnd = "addrInput.addEventListener('input', e => { CS.address = e.target.value; checkS3(); });"

$startIndex = $content.IndexOf($targetStart)
$endIndex = $content.IndexOf($targetEnd)

if ($startIndex -ge 0 -and $endIndex -gt $startIndex) {
    $before = $content.Substring(0, $startIndex)
    $after = $content.Substring($endIndex)
    
    $goodBlock = @"
const detectBtn = document.getElementById('btn-detect-loc');
if (detectBtn) {
  detectBtn.addEventListener('click', () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }
    
    detectBtn.innerHTML = '⏳ Detecting...';
    detectBtn.disabled = true;

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          // Free reverse geocoding via Nominatim
          const res = await fetch(``https://nominatim.openstreetmap.org/reverse?format=json&lat=`${latitude}&lon=`${longitude}&zoom=18&addressdetails=1``, {
            headers: {
              'Accept-Language': 'en-US,en;q=0.9',
              'User-Agent': 'NeonServe/1.0'
            }
          });
          const data = await res.json();
          
          if (data && data.address) {
            const address = data.address;
            const pin = address.postcode;
            
            if (pin) {
              pinInput.value = pin;
              pinInput.dispatchEvent(new Event('input'));
              
              // Ensure we show the map
              const iframe = document.getElementById('gmap-iframe');
              const mapCont = document.getElementById('map-container');
              if (iframe && mapCont) {
                iframe.src = ``https://maps.google.com/maps?q=`${latitude},`${longitude}&t=&z=15&ie=UTF8&iwloc=&output=embed``;
                mapCont.style.display = 'block';
              }
              
              setTimeout(() => {
                if (addrInput.value.length < 5) {
                  addrInput.value = data.display_name;
                  addrInput.dispatchEvent(new Event('input'));
                }
              }, 800);
            } else {
              alert('Could not detect postal code from location. Please enter manually.');
            }
          } else {
            alert('Could not resolve location. Please enter manually.');
          }
        } catch (err) {
          console.error(err);
          alert('Failed to detect location due to network error.');
        } finally {
          detectBtn.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
              <circle cx="12" cy="9" r="2.5"/>
            </svg>
            Detect Location Automatically
          `;
          detectBtn.disabled = false;
        }
      },
      (error) => {
        console.error(error);
        alert('Location access denied or unavailable.');
        detectBtn.innerHTML = `
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
            <circle cx="12" cy="9" r="2.5"/>
          </svg>
          Detect Location Automatically
        `;
        detectBtn.disabled = false;
      }
    );
  });
}

"@

    $newContent = $before + $goodBlock + $after
    [System.IO.File]::WriteAllText($file, $newContent)
    Write-Host "Replaced successfully!"
} else {
    Write-Host "Target start or end not found!"
}
