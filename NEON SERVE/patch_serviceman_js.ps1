$c = [System.IO.File]::ReadAllText('serviceman.js', [System.Text.Encoding]::UTF8)

$oldPopulate = "  const lnEl = document.getElementById('pf-ln');
  if (lnEl) lnEl.value = SM.lastName;"
$newPopulate = "  const lnEl = document.getElementById('pf-ln');
  if (lnEl) lnEl.value = SM.lastName;

  const vg = document.getElementById('pf-vehicle-group');
  const vv = document.getElementById('pf-vehicle');
  if (SM.spec === 'Relocation') {
    if (vg) vg.style.display = 'block';
    if (vv && SM.vehicleType) vv.value = SM.vehicleType;
  }"

$c = $c.Replace($oldPopulate, $newPopulate)

$oldSubmit = "  const fn = document.getElementById('pf-fn').value.trim();"
$newSubmit = "  const fn = document.getElementById('pf-fn').value.trim();
  const vsel = document.getElementById('pf-vehicle');
  const vval = (SM.spec === 'Relocation' && vsel) ? vsel.value : null;"

$c = $c.Replace($oldSubmit, $newSubmit)

$oldDB = "const success = await NSStore.updateServiceman(SM.id, { name: fullName.trim(), phone: ph, email: em });"
$newDB = "let updateData = { name: fullName.trim(), phone: ph, email: em };
      if (vval) updateData.vehicleType = vval;
      const success = await NSStore.updateServiceman(SM.id, updateData);"

$c = $c.Replace($oldDB, $newDB)

$oldState = "SM.email = em;"
$newState = "SM.email = em;
    if (vval) SM.vehicleType = vval;"

$c = $c.Replace($oldState, $newState)

[System.IO.File]::WriteAllText('serviceman.js', $c, [System.Text.Encoding]::UTF8)
Write-Host "serviceman.js patched."
