const fs = require('fs');

const path = 'c:\\NEON SERVE\\booking.js';
let content = fs.readFileSync(path, 'utf8');
console.log(`Original length: ${content.length} chars`);

const garbagePattern = /[\x80-\xFF\u0080-\uFFFD?]+/g;

// 1. Section headers inside comments
content = content.replace(/(?:\/\*\s*)([\x80-\xFF\u0080-\uFFFD?]{3,})/g, '/* ═══════════════════════════════════════════════════');
content = content.replace(/([\x80-\xFF\u0080-\uFFFD?]{3,})(?:\s*\*\/)/g, '═══════════════════════════════════════════════════ */');
content = content.replace(/^[ \t]*([\x80-\xFF\u0080-\uFFFD?]{5,})[ \t]*$/gm, '   ═══════════════════════════════════════════════════');

// 2. Em dash in comments
content = content.replace(/STEP 1 [\x80-\xFF\u0080-\uFFFD?]+ BOOKING TYPE/g, 'STEP 1 — BOOKING TYPE');
content = content.replace(/STEP 4 [\x80-\xFF\u0080-\uFFFD?]+ DATE/g, 'STEP 4 — DATE');
content = content.replace(/STEP 5 [\x80-\xFF\u0080-\uFFFD?]+ YOUR DETAILS/g, 'STEP 5 — YOUR DETAILS');
content = content.replace(/STEP 6 [\x80-\xFF\u0080-\uFFFD?]+ SUMMARY/g, 'STEP 6 — SUMMARY');
content = content.replace(/NEONSERVE [\x80-\xFF\u0080-\uFFFD?]+ BOOKING PAGE/g, 'NEONSERVE — BOOKING PAGE');
content = content.replace(/SERVICEMEN DB [\x80-\xFF\u0080-\uFFFD?]+ live from NSStore/g, 'SERVICEMEN DB — live from NSStore');
content = content.replace(/No serviceman\/pincode selected yet [\x80-\xFF\u0080-\uFFFD?]+ show all/g, 'No serviceman/pincode selected yet — show all');
content = content.replace(/No matching serviceman right now [\x80-\xFF\u0080-\uFFFD?]+ still bookable/g, 'No matching serviceman right now — still bookable');

// 3. BTYPE_META object
content = content.replace(/icon:'[\x80-\xFF\u0080-\uFFFD?]+',\s*label:'Standard Service'/g, "icon:'🔹', label:'Standard Service'");
content = content.replace(/icon:'[\x80-\xFF\u0080-\uFFFD?]+',\s*label:'Preferred Serviceman'/g, "icon:'⭐', label:'Preferred Serviceman'");
content = content.replace(/icon:'[\x80-\xFF\u0080-\uFFFD?]+',\s*label:'Instant Service/g, "icon:'⚡', label:'Instant Service");

// 4. msg strings with em dash
content = content.replace(/Smart auto-assignment [\x80-\xFF\u0080-\uFFFD?]+ best matching pro will be allocated/g, "Smart auto-assignment — best matching pro will be allocated");
content = content.replace(/Request broadcast to ALL matching servicemen [\x80-\xFF\u0080-\uFFFD?]+ first available wins/g, "Request broadcast to ALL matching servicemen — first available wins");

// 5. Broadcasting text in startAssignment
content = content.replace(/'[\x80-\xFF\u0080-\uFFFD?]+\s*Broadcasting to all matching pros[\x80-\xFF\u0080-\uFFFD?]+'/g, "'⚡ Broadcasting to all matching pros…'");
content = content.replace(/'Finding your best match[\x80-\xFF\u0080-\uFFFD?]+'/g, "'Finding your best match…'");
content = content.replace(/'Connecting you with your preferred pro[\x80-\xFF\u0080-\uFFFD?]+'/g, "'Connecting you with your preferred pro…'");
content = content.replace(/'First Available Responding[\x80-\xFF\u0080-\uFFFD?]+'/g, "'First Available Responding…'");

// 6. assign-service-icon default
content = content.replace(/icon\s*\|\|\s*'[\x80-\xFF\u0080-\uFFFD?]+'/g, "icon || '🔧'");

// 7. typeLabel strings
content = content.replace(/'[\x80-\xFF\u0080-\uFFFD?]+ Instant'/g, "'⚡ Instant'");
content = content.replace(/'[\x80-\xFF\u0080-\uFFFD?]+ Preferred'/g, "'⭐ Preferred'");
content = content.replace(/'[\x80-\xFF\u0080-\uFFFD?]+ Standard'/g, "'🔹 Standard'");

// 8. pref-sm-result
content = content.replace(/'[\x80-\xFF\u0080-\uFFFD?]+\s*<strong>\$\{match\.name\}/g, "'✔ <strong>${match.name}");
content = content.replace(/'[\x80-\xFF\u0080-\uFFFD?]+ No serviceman found/g, "'✘ No serviceman found");

// 9. ⭐ in preferred pro badge
content = content.replace(/`[\x80-\xFF\u0080-\uFFFD?]+ Preferred Pro`/g, "`⭐ Preferred Pro`");
content = content.replace(/`[\x80-\xFF\u0080-\uFFFD?]+ Transferred Pro`/g, "`🔄 Transferred Pro`");

// 10. icon field in createBooking
content = content.replace(/icon:\s*svc\?\.icon\s*\|\|\s*'[\x80-\xFF\u0080-\uFFFD?]+'/g, "icon:          svc?.icon   || '🏠'");

// 11. ⭐ in preferred pro summary row
content = content.replace(/`[\x80-\xFF\u0080-\uFFFD?]+ \$\{CS\.prefSmObj\.name\}/g, "`⭐ ${CS.prefSmObj.name}");

// 12. Losing Customers notification
content = content.replace(/`[\x80-\xFF\u0080-\uFFFD?]+ Losing Customers!/g, "`😨 Losing Customers!");

// 13. ⚡ Instant broadcast text
content = content.replace(/`[\x80-\xFF\u0080-\uFFFD?]+ Your service has been broadcast/g, "`⚡ Your service has been broadcast");

// 14. ⚠️ rating notification
content = content.replace(/`[\x80-\xFF\u0080-\uFFFD?]+ A new \$\{svc/g, "`⚠️🔔 A new ${svc");

// 15. Authenticating... and Creating Account...
content = content.replace(/'Authenticating[\x80-\xFF\u0080-\uFFFD?]+'/g, "'Authenticating…'");
content = content.replace(/'Creating Account[\x80-\xFF\u0080-\uFFFD?]+'/g, "'Creating Account…'");

// 16. Allocating... in jobs array
content = content.replace(/'Allocating[\x80-\xFF\u0080-\uFFFD?]+'/g, "'Allocating…'");

// 17. Popup summary address
content = content.replace(/\$\{CS\.state\} [\x80-\xFF\u0080-\uFFFD?]+ \$\{CS\.pincode\}/g, "${CS.state} — ${CS.pincode}");

// 18. MODE-SPECIFIC MATCHING LOGIC comment
content = content.replace(/\/\* [\x80-\xFF\u0080-\uFFFD?]+ MODE-SPECIFIC MATCHING LOGIC [\x80-\xFF\u0080-\uFFFD?]+ \*\//g, "/* ══ MODE-SPECIFIC MATCHING LOGIC ══ */");

// 19. Build set of slots comment
content = content.replace(/\/\/ [\x80-\xFF\u0080-\uFFFD?]+ Build set of slots covered by matching servicemen [\x80-\xFF\u0080-\uFFFD?]+/g, "// ── Build set of slots covered by matching servicemen ──");

// 20. SMART STANDARD ASSIGNMENT ENGINE comment
content = content.replace(/\/\/ [\x80-\xFF\u0080-\uFFFD?]+ SMART STANDARD ASSIGNMENT ENGINE \(5-tier\) [\x80-\xFF\u0080-\uFFFD?]+/g, "// ── SMART STANDARD ASSIGNMENT ENGINE (5-tier) ──");

// 21. Various inline comments
content = content.replace(/ [\x80-\xFF\u0080-\uFFFD?]+ cannot assign'/g, " — cannot assign'");
content = content.replace(/Panel full [\x80-\xFF\u0080-\uFFFD?]+ already has/g, "Panel full — already has");
content = content.replace(/\/\/ Log silently [\x80-\xFF\u0080-\uFFFD?]+ booking UI/g, "// Log silently — booking UI");
content = content.replace(/\/\* Populate confirmation card [\x80-\xFF\u0080-\uFFFD?]+ hide SM identity until they accept \*\//g, "/* Populate confirmation card — hide SM identity until they accept */");
content = content.replace(/\/\* Booking ID [\x80-\xFF\u0080-\uFFFD?]+ generate and show \*\//g, "/* Booking ID — generate and show */");
content = content.replace(/\/\/ Only apply 'today' glow when NOT also selected [\x80-\xFF\u0080-\uFFFD?]+ prevents double highlight/g, "// Only apply 'today' glow when NOT also selected — prevents double highlight");
content = content.replace(/\/\/ No longer used [\x80-\xFF\u0080-\uFFFD?]+ India Post API/g, "// No longer used — India Post API");
content = content.replace(/STEP 1: Base pool [\x80-\xFF\u0080-\uFFFD?]+ spec \+ pincode \+ timeslot match/g, "STEP 1: Base pool — spec + pincode + timeslot match");

// 22. HTML non-breaking space middle dot
content = content.replace(/&nbsp;[\x80-\xFF\u0080-\uFFFD?]+&nbsp;/g, "&nbsp;·&nbsp;");

// 23. date string
content = content.replace(/Apr \$\{CS\.date\}, 2026 [\x80-\xFF\u0080-\uFFFD?]+ \$\{CS\.timeSlot\}/g, "Apr ${CS.date}, 2026 · ${CS.timeSlot}");

// 24. authCard emoji
content = content.replace(/<div style="font-size:2rem;margin-bottom:12px;">[\x80-\xFF\u0080-\uFFFD?]+<\/div>/g, '<div style="font-size:2rem;margin-bottom:12px;">👋</div>');

// 25. Confirm & Broadcast instant button
content = content.replace(/'[\x80-\xFF\u0080-\uFFFD?]+ Confirm &amp; Broadcast/g, "'⚡ Confirm &amp; Broadcast");

// 26. Replace the remaining generic corrupted comments with spaces to clean them up
// We should be careful to only do this in single-line comments or something safe
content = content.replace(/\/\/ [\x80-\xFF\u0080-\uFFFD?]+ /g, "// ");

console.log(`After all fixes: ${content.length} chars`);
fs.writeFileSync(path, content, 'utf8');
console.log("Done! File saved.");
