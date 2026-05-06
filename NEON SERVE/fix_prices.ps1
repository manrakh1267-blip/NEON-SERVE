$content = [System.IO.File]::ReadAllText('booking.js', [System.Text.Encoding]::UTF8)

# Replace the entire RATE_CARD_ISSUES block (lines 95-187)
# Find the start and end markers
$start = $content.IndexOf('const RATE_CARD_ISSUES = {')
$end   = $content.IndexOf('};', $start) + 2   # closing }; of the object

if ($start -lt 0 -or $end -lt 2) {
    Write-Host "ERROR: could not find RATE_CARD_ISSUES block"
    exit 1
}

$rs = [char]0x20B9   # ₹ rupee sign
$dash = ' \u2013 '  # will be literal in string — use en-dash character
$endash = [char]0x2013  # –

$newBlock = @"
const RATE_CARD_ISSUES = {

  'Electrical': [

    { id: 'elec_1',  title: 'Ceiling Fan Installation',        priceRange: '${rs}300 ${endash} ${rs}450',  defaultPrice: 375,  remark: 'Customer fan + basic wiring' },

    { id: 'elec_2',  title: 'Ceiling Fan Repair / Speed Fix',  priceRange: '${rs}200 ${endash} ${rs}350',  defaultPrice: 275,  remark: 'Capacitor, bearing, wiring check' },

    { id: 'elec_3',  title: 'Wall Fan / Exhaust Fan Fitting',  priceRange: '${rs}250 ${endash} ${rs}400',  defaultPrice: 325,  remark: 'Customer provided' },

    { id: 'elec_4',  title: 'Tube Light / LED Light Fitting',  priceRange: '${rs}120 ${endash} ${rs}200 per light', defaultPrice: 160, remark: 'Simple point + fitting' },

    { id: 'elec_5',  title: 'Fancy Light / Chandelier Fitting',priceRange: '${rs}350 ${endash} ${rs}700',  defaultPrice: 525,  remark: 'Size & height dependent' },

    { id: 'elec_6',  title: 'Switch / Socket Replacement',     priceRange: '${rs}80 ${endash} ${rs}150 per piece', defaultPrice: 115, remark: '5A or 15A normal switch' },

    { id: 'elec_7',  title: 'New Switch Board Installation',   priceRange: '${rs}600 ${endash} ${rs}1200', defaultPrice: 900,  remark: '4${endash}8 switches (board by customer)' },

    { id: 'elec_8',  title: 'Power Point (15A) Installation',  priceRange: '${rs}350 ${endash} ${rs}550',  defaultPrice: 450,  remark: 'For AC, geyser, fridge etc.' },

    { id: 'elec_9',  title: 'Fault Finding + Repair',          priceRange: '${rs}250 ${endash} ${rs}500',  defaultPrice: 375,  remark: 'Per visit (fixed within 1 hour)' },

    { id: 'elec_10', title: 'Full Room Wiring (new points)',   priceRange: '${rs}900 ${endash} ${rs}1800 per room', defaultPrice: 1350, remark: '4${endash}6 points, labour only' },

    { id: 'elec_11', title: 'Inverter / Battery Connection',   priceRange: '${rs}600 ${endash} ${rs}1200', defaultPrice: 900,  remark: 'Connection & testing' },

    { id: 'elec_12', title: 'MCB / Main Switch Change',        priceRange: '${rs}350 ${endash} ${rs}650',  defaultPrice: 500,  remark: 'Customer MCB provided' },

    { id: 'elec_13', title: 'Geyser / AC Wiring & Point',     priceRange: '${rs}500 ${endash} ${rs}900',  defaultPrice: 700,  remark: 'Heavy duty labour only' },

    { id: 'elec_14', title: 'Motor / Pump Connection',         priceRange: '${rs}400 ${endash} ${rs}750',  defaultPrice: 575,  remark: 'Connection, testing & safety check' },

  ],

  'Plumbing': [

    { id: 'plum_1', title: 'Tap & Sink Leakage Fix',       priceRange: '${rs}150 ${endash} ${rs}300', defaultPrice: 200 },
    { id: 'plum_2', title: 'Motor Pump Install/Repair',     priceRange: '${rs}500 ${endash} ${rs}900', defaultPrice: 700 },
    { id: 'plum_3', title: 'Drain/Pipe Unclogging',         priceRange: '${rs}300 ${endash} ${rs}600', defaultPrice: 400 },
    { id: 'plum_4', title: 'Flush/Commode Repair',          priceRange: '${rs}250 ${endash} ${rs}500', defaultPrice: 350 },
    { id: 'plum_5', title: 'Bathroom Fittings Install',     priceRange: '${rs}350 ${endash} ${rs}600', defaultPrice: 450 },
    { id: 'plum_6', title: 'Water Tank Installation',       priceRange: '${rs}900 ${endash} ${rs}1500', defaultPrice: 1200 },
    { id: 'plum_7', title: 'Concealed Pipeline Work',       priceRange: '${rs}1200 ${endash} ${rs}2500', defaultPrice: 1800 }

  ],

  'AC Servicing': [

    { id: 'ac_1', title: 'Split AC Regular Service',   priceRange: '${rs}399 ${endash} ${rs}599', defaultPrice: 499 },
    { id: 'ac_2', title: 'Window AC Regular Service',  priceRange: '${rs}299 ${endash} ${rs}499', defaultPrice: 399 },
    { id: 'ac_3', title: 'AC Gas Refill',              priceRange: '${rs}900 ${endash} ${rs}1500', defaultPrice: 1200 },
    { id: 'ac_4', title: 'PCB Circuit Repair',         priceRange: '${rs}1000 ${endash} ${rs}2000', defaultPrice: 1500 },
    { id: 'ac_5', title: 'AC Install / Dismantle',     priceRange: '${rs}600 ${endash} ${rs}1000', defaultPrice: 800 },
    { id: 'ac_6', title: 'Water Leakage Fix',          priceRange: '${rs}300 ${endash} ${rs}500', defaultPrice: 400 },
    { id: 'ac_7', title: 'Compressor Replacement',     priceRange: '${rs}2000 ${endash} ${rs}3000', defaultPrice: 2500 }

  ],

  'Carpentry': [

    { id: 'carp_1', title: 'Door Lock/Hinge Fix',          priceRange: '${rs}150 ${endash} ${rs}350', defaultPrice: 250 },
    { id: 'carp_2', title: 'Furniture Assembly',            priceRange: '${rs}400 ${endash} ${rs}800', defaultPrice: 600 },
    { id: 'carp_3', title: 'Bed / Sofa Repair',            priceRange: '${rs}600 ${endash} ${rs}1000', defaultPrice: 800 },
    { id: 'carp_4', title: 'Window Mosquito Net Fix',       priceRange: '${rs}300 ${endash} ${rs}500', defaultPrice: 400 },
    { id: 'carp_5', title: 'Custom Wardrobe Work',          priceRange: '${rs}2500 ${endash} ${rs}5000', defaultPrice: 3500 },
    { id: 'carp_6', title: 'Modular Kitchen Repairs',       priceRange: '${rs}800 ${endash} ${rs}1500', defaultPrice: 1200 },
    { id: 'carp_7', title: 'Wood Polishing',                priceRange: '${rs}1500 ${endash} ${rs}2500', defaultPrice: 2000 }

  ],

  'Cleaning': [

    { id: 'clean_1', title: '1 BHK Full Deep Clean',     priceRange: '${rs}1299 ${endash} ${rs}1699', defaultPrice: 1499 },
    { id: 'clean_2', title: '2 BHK Full Deep Clean',     priceRange: '${rs}1999 ${endash} ${rs}2399', defaultPrice: 2199 },
    { id: 'clean_3', title: '3 BHK Full Deep Clean',     priceRange: '${rs}2699 ${endash} ${rs}3099', defaultPrice: 2899 },
    { id: 'clean_4', title: 'Sofa/Carpet Dry Clean',     priceRange: '${rs}599 ${endash} ${rs}999',  defaultPrice: 799 },
    { id: 'clean_5', title: 'Bathroom Deep Clean',       priceRange: '${rs}499 ${endash} ${rs}699',  defaultPrice: 599 },
    { id: 'clean_6', title: 'Kitchen Deep Clean',        priceRange: '${rs}699 ${endash} ${rs}1099', defaultPrice: 899 },
    { id: 'clean_7', title: 'Pest Control Services',     priceRange: '${rs}899 ${endash} ${rs}1299', defaultPrice: 1100 }

  ],

  'Painting': [

    { id: 'paint_1', title: 'Touch-up & Patch Repair',       priceRange: '${rs}600 ${endash} ${rs}1000', defaultPrice: 800 },
    { id: 'paint_2', title: 'Single Room Custom Paint',       priceRange: '${rs}2000 ${endash} ${rs}3000', defaultPrice: 2500 },
    { id: 'paint_3', title: '2 BHK Full Painting',           priceRange: '${rs}6000 ${endash} ${rs}10000', defaultPrice: 8000 },
    { id: 'paint_4', title: 'Exterior Wall Painting',         priceRange: '${rs}10000 ${endash} ${rs}15000', defaultPrice: 12000 },
    { id: 'paint_5', title: 'Waterproofing Treatment',        priceRange: '${rs}2500 ${endash} ${rs}4500', defaultPrice: 3500 },
    { id: 'paint_6', title: 'Door/Window Enamel Paint',       priceRange: '${rs}1200 ${endash} ${rs}1800', defaultPrice: 1500 }

  ]

};
"@

$content = $content.Substring(0, $start) + $newBlock + $content.Substring($end)

[System.IO.File]::WriteAllText('booking.js', $content, [System.Text.Encoding]::UTF8)
Write-Host "RATE_CARD_ISSUES fixed successfully."
Write-Host "New file size: $($content.Length) chars"
