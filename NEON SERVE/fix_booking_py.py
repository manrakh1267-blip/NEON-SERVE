import re

filepath = r"c:\NEON SERVE\booking.js"

with open(filepath, "r", encoding="utf-8") as f:
    text = f.read()

services_clean = r"""const SERVICES = [
  { id:'elec',  name:'Electrical',   desc:'Wiring, switchboards, MCB, fans',     icon:'\u26A1', price:599,  spec:'Electrical'   },
  { id:'plum',  name:'Plumbing',     desc:'Pipe leaks, taps, motors, tanks',     icon:'\uD83D\uDD27', price:499,  spec:'Plumbing'     },
  { id:'ac',    name:'AC Servicing', desc:'Gas refill, filter cleaning, repair', icon:'\u2744\uFE0F', price:899,  spec:'AC Servicing' },
  { id:'carp',  name:'Carpentry',    desc:'Doors, locks, hinges, furniture',     icon:'\uD83E\uDEDA', price:699,  spec:'Carpentry'    },
  { id:'clean', name:'Deep Cleaning',desc:'Full home, kitchen, bathroom',        icon:'\u2728', price:1499, spec:'Cleaning'     },
  { id:'paint', name:'Painting',     desc:'Touch-ups, full room, exterior',      icon:'\uD83C\uDFA8', price:2499, spec:'Painting'     },
];"""

btype_clean = r"""const BTYPE_META = {
  standard:  { icon:'\uD83D\uDCCB', label:'Standard Service',       color:'cyan',  msg:'Smart auto-assignment \u2014 best matching pro will be allocated.' },
  preferred: { icon:'\u2B50',       label:'Preferred Serviceman',   color:'amber', msg:'Enter your preferred serviceman ID in Your Details step.' },
  instant:   { icon:'\u26A1',       label:'Instant Service (+\u20B910)', color:'green', msg:'Request broadcast to ALL matching servicemen \u2014 first available wins!' },
};"""

text = re.sub(r"const SERVICES = \[.*?\];", services_clean, text, flags=re.DOTALL)
text = re.sub(r"const BTYPE_META = \{.*?\};", btype_clean, text, flags=re.DOTALL)
text = re.sub(r'<div class="svc-check">.*?</div>', r'<div class="svc-check">\u2713</div>', text, flags=re.DOTALL)
text = re.sub(r"textContent = CS\.pincode \? '.*? ' \+ CS\.pincode : 'Location';", r"textContent = CS.pincode ? '\uD83D\uDCCD ' + CS.pincode : 'Location';", text)
text = re.sub(r"textContent = CS\.timeSlot \? '.*? ' \+ CS\.timeSlot : 'Time';", r"textContent = CS.timeSlot ? '\uD83D\uDD50 ' + CS.timeSlot : 'Time';", text)

with open(filepath, "w", encoding="utf-8") as f:
    f.write(text)

print("Replaced successfully with Python.")
