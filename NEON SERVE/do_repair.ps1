$text = Get-Content 'c:\NEON SERVE\booking.js' -Raw -Encoding UTF8

$missingRates = @"
    { id: 'carp_7', title: 'Wood Polishing',                priceRange: '₹1500 - ₹2500', defaultPrice: 2000 }
  ],

  'Cleaning': [
    { id: 'clean_1', title: '1 BHK Full Deep Clean',     priceRange: '₹1299 - ₹1699', defaultPrice: 1499 },
    { id: 'clean_2', title: '2 BHK Full Deep Clean',     priceRange: '₹1999 - ₹2399', defaultPrice: 2199 },
    { id: 'clean_3', title: '3 BHK Full Deep Clean',     priceRange: '₹2699 - ₹3099', defaultPrice: 2899 },
    { id: 'clean_4', title: 'Sofa/Carpet Dry Clean',     priceRange: '₹599 - ₹999',  defaultPrice: 799 },
    { id: 'clean_5', title: 'Bathroom Deep Clean',       priceRange: '₹499 - ₹699',  defaultPrice: 599 },
    { id: 'clean_6', title: 'Kitchen Deep Clean',        priceRange: '₹699 - ₹1099', defaultPrice: 899 },
    { id: 'clean_7', title: 'Pest Control Services',     priceRange: '₹899 - ₹1299', defaultPrice: 1100 }
  ],

  'Painting': [
    { id: 'paint_1', title: 'Touch-up & Patch Repair',       priceRange: '₹600 - ₹1000', defaultPrice: 800 },
    { id: 'paint_2', title: 'Single Room Custom Paint',       priceRange: '₹2000 - ₹3000', defaultPrice: 2500 },
    { id: 'paint_3', title: '2 BHK Full Painting',           priceRange: '₹6000 - ₹10000', defaultPrice: 8000 },
    { id: 'paint_4', title: 'Exterior Wall Painting',         priceRange: '₹10000 - ₹15000', defaultPrice: 12000 },
    { id: 'paint_5', title: 'Waterproofing Treatment',        priceRange: '₹2500 - ₹4500', defaultPrice: 3500 },
    { id: 'paint_6', title: 'Door/Window Enamel Paint',       priceRange: '₹1200 - ₹1800', defaultPrice: 1500 }
  ],

  'Relocation': [
    { id: 'reloc_1', title: '1 BHK Complete Shifting', priceRange: '₹4000 - ₹6000', defaultPrice: 5000, remark: 'Includes packing & local transport' },
    { id: 'reloc_2', title: '2 BHK Complete Shifting', priceRange: '₹6000 - ₹9000', defaultPrice: 7500, remark: 'Includes packing & local transport' },
    { id: 'reloc_3', title: '3 BHK Complete Shifting', priceRange: '₹9000 - ₹14000', defaultPrice: 11500, remark: 'Includes packing & local transport' },
    { id: 'reloc_4', title: 'Only Transport (Mini Truck)', priceRange: '₹1000 - ₹2000', defaultPrice: 1500, remark: 'Customer packs/loads' },
    { id: 'reloc_5', title: 'Only Packing Labor', priceRange: '₹1500 - ₹2500', defaultPrice: 2000, remark: 'Materials extra' }
  ]
};

/* ═══════════════════════════════════════════════════ SERVICES ═══════════════════════════════════════════════════ */
const SERVICES = [
"@

$text = $text -replace '(?s)    \{ id: ''carp_6'', title: ''Modular Kitchen Repairs'',       priceRange: ''\?800 - \?1500'', defaultPrice: 1200 \},.*?const SERVICES = \[', "    { id: 'carp_6', title: 'Modular Kitchen Repairs',       priceRange: '₹800 - ₹1500', defaultPrice: 1200 },`r`n$missingRates"

$text = $text -replace '(?s)  \{ id:''paint'', name:''Painting'',     desc:''Touch-ups, full room, exterior'',      icon:.*?, price:2499, spec:''Painting''     \}', "  { id:'paint', name:'Painting',     desc:'Touch-ups, full room, exterior',      icon:'🎨', price:2499, spec:'Painting'     },`r`n  { id:'reloc', name:'Residential Relocation', desc:'Full house shifting, packing, transport', icon:'🚚', price:4999, spec:'Relocation' }"

# Fix step 3 syntax error
$text = $text -replace '(?s)/\*\s*═{30,}.*?STEP 3 - LOCATION\s*\r?\n═{30,}\s*\*/', "/* ═══════════════════════════════════════════════════`r`n   STEP 3 — LOCATION`r`n═══════════════════════════════════════════════════ */"

# Remove leftover broken mojibake headers
$text = $text -replace '(?m)^\/\*\s*═{20,}.*?50f.*$', ''
$text = $text -replace '(?m)^.*═ 50 \*\/\s*$', ''

# Fix other missing step headers
$text = $text -replace '(?s)/\*\s*═{30,}.*?STEP 4.*?═ 50\s*\*/', "/* ═══════════════════════════════════════════════════`r`n   STEP 4 — DATE & TIME`r`n═══════════════════════════════════════════════════ */"
$text = $text -replace '(?s)/\*\s*═{30,}.*?STEP 5.*?═ 50\s*\*/', "/* ═══════════════════════════════════════════════════`r`n   STEP 5 — YOUR DETAILS`r`n═══════════════════════════════════════════════════ */"
$text = $text -replace '(?s)/\*\s*═{30,}.*?STEP 6.*?═ 50\s*\*/', "/* ═══════════════════════════════════════════════════`r`n   STEP 6 — SUMMARY & AUTH GATE`r`n═══════════════════════════════════════════════════ */"

# Fix unclosed generic blocks
$text = $text -replace '(?s)/\*\s*═{30,} 50f.*?═ 50\s*\*/', "/* ═══════════════════════════════════════════════════ */"

# Fix price mojibake
$text = $text -replace "priceRange: '\?(\d+)", "priceRange: '₹`$1"
$text = $text -replace " - \?(\d+)'", " - ₹`$1'"

$utf8Bom = New-Object System.Text.UTF8Encoding($true)
[System.IO.File]::WriteAllText('c:\NEON SERVE\booking.js', $text, $utf8Bom)
Write-Host "Repairs complete."
