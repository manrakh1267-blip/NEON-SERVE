$path = 'c:\NEON SERVE\booking.js'
$text = [System.IO.File]::ReadAllText($path, [System.Text.Encoding]::UTF8)

# 1. Add back renderIssueStep
$target1 = "  if (!CS.serviceId) return;
  renderIssueStep();
  goToStep('2b');
  // Show selected category badge"
$repl1 = "  if (!CS.serviceId) return;
  renderIssueStep();
  goToStep('2b');
});

// 📋 STEP 2B: Select Issue 📋
function renderIssueStep() {
  const svc    = SERVICES.find(s => s.id === CS.serviceId);
  const issues = RATE_CARD_ISSUES[svc ? svc.name : ''] || [];

  // Update heading
  const titleEl = document.getElementById('issue-step-title');
  const subEl   = document.getElementById('issue-step-sub');
  if (titleEl) titleEl.textContent = svc ? `${svc.icon} ${svc.name} — What's the issue?` : "What's the issue?";
  if (subEl)   subEl.textContent   = svc ? `Select the specific problem with your ${svc.name.toLowerCase()} service.` : '';

  // Show selected category badge"
$text = $text.Replace($target1, $repl1)

# 2. Fix the syntax error at step 3
$text = [System.Text.RegularExpressions.Regex]::Replace($text, '(?s)/\*\s*═{20,}.*?STEP 3 - LOCATION.*?\*/', "/* ═══════════════════════════════════════════════════
   STEP 3 — LOCATION
═══════════════════════════════════════════════════ */")

# 3. Clean up other headers using regex
$text = [System.Text.RegularExpressions.Regex]::Replace($text, '(?s)/\*\s*═{20,}.*?STEP 4.*?═ 50 \*/', "/* ═══════════════════════════════════════════════════
   STEP 4 — DATE & TIME
═══════════════════════════════════════════════════ */")
$text = [System.Text.RegularExpressions.Regex]::Replace($text, '(?s)/\*\s*═{20,}.*?STEP 5.*?═ 50 \*/', "/* ═══════════════════════════════════════════════════
   STEP 5 — YOUR DETAILS
═══════════════════════════════════════════════════ */")
$text = [System.Text.RegularExpressions.Regex]::Replace($text, '(?s)/\*\s*═{20,}.*?STEP 6.*?═ 50 \*/', "/* ═══════════════════════════════════════════════════
   STEP 6 — SUMMARY & AUTH GATE
═══════════════════════════════════════════════════ */")

# 4. Remove any floating mojibake lines
$text = [System.Text.RegularExpressions.Regex]::Replace($text, '(?m)^\/\*\s*═{20,}.*?50f.*$', '')

$utf8Bom = New-Object System.Text.UTF8Encoding($true)
[System.IO.File]::WriteAllText($path, $text, $utf8Bom)
Write-Host "Replaced!"