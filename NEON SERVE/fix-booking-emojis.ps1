$file = 'c:\NEON SERVE\booking.js'
$text = [System.IO.File]::ReadAllText($file)

# 1. Replace SERVICES block
$servicesClean = @"
const SERVICES = [
  { id:'elec',  name:'Electrical',   desc:'Wiring, switchboards, MCB, fans',     icon:'\u26A1', price:599,  spec:'Electrical'   },
  { id:'plum',  name:'Plumbing',     desc:'Pipe leaks, taps, motors, tanks',      icon:'\uD83D\uDD27', price:499,  spec:'Plumbing'     },
  { id:'ac',    name:'AC Servicing', desc:'Gas refill, filter cleaning, repair',  icon:'\u2744\uFE0F', price:899,  spec:'AC Servicing' },
  { id:'carp',  name:'Carpentry',    desc:'Doors, locks, hinges, furniture',      icon:'\uD83E\uDEDA', price:699,  spec:'Carpentry'    },
  { id:'clean', name:'Deep Cleaning',desc:'Full home, kitchen, bathroom',         icon:'\u2728', price:1499, spec:'Cleaning'     },
  { id:'paint', name:'Painting',     desc:'Touch-ups, full room, exterior',       icon:'\uD83C\uDFA8', price:2499, spec:'Painting'     },
];
"@

$text = $text -replace '(?s)const SERVICES = \[\r?\n.*?\];', $servicesClean

# 2. Replace BTYPE_META block
$btypeClean = @"
const BTYPE_META = {
  standard:  { icon:'\uD83D\uDCCB', label:'Standard Service',       color:'cyan',  msg:'Smart auto-assignment \u2014 best matching pro will be allocated.' },
  preferred: { icon:'\u2B50',       label:'Preferred Serviceman',   color:'amber', msg:'Enter your preferred serviceman ID in Your Details step.' },
  instant:   { icon:'\u26A1',       label:'Instant Service (+\u20B910)', color:'green', msg:'Request broadcast to ALL matching servicemen \u2014 first available wins!' },
};
"@

$text = $text -replace '(?s)const BTYPE_META = \{\r?\n.*?\};', $btypeClean

# 3. Replace the garbled checkmark in svGrid.innerHTML
$text = $text -replace '(?s)<div class="svc-check">.*?</div>', '<div class="svc-check">\u2713</div>'

# 4. Replace garbled checkmarks in summary pill (if any)
$text = $text -replace "textContent \= CS.pincode \? '.*? ' \+ CS.pincode : 'Location';", "textContent = CS.pincode ? '\uD83D\uDCCD ' + CS.pincode : 'Location';"
$text = $text -replace "textContent \= CS.timeSlot \? '.*? ' \+ CS.timeSlot : 'Time';", "textContent = CS.timeSlot ? '\uD83D\uDD50 ' + CS.timeSlot : 'Time';"

[System.IO.File]::WriteAllText($file, $text)
Write-Host "Replaced successfully."
