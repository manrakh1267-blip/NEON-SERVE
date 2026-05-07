$path = 'c:\NEON SERVE\booking.js'
$text = [System.IO.File]::ReadAllText($path, [System.Text.Encoding]::UTF8)

# 1. Restore renderIssueStep and the missing category selection logic
$target_render = @'
  inner.addEventListener('click', () => {
    // Select this category
    document.getElementById('s1-next').disabled = false;
  });

});

document.getElementById('s1-next').addEventListener('click', () => {
  if (!CS.serviceId) return;
  renderIssueStep();
  goToStep('2b');
  // Show selected category badge
'@

$repl_render = @'
  inner.addEventListener('click', () => {
    // Select this category
    document.querySelectorAll('.svc-card').forEach(c => {
      c.classList.remove('selected', 'expanded');
    });
    card.classList.add('selected');

    const svc = SERVICES.find(s => s.id === card.dataset.sid);
    if (!svc) return;

    CS.serviceId   = svc.id;
    CS.serviceName = `${svc.icon} ${svc.name}`;
    CS.serviceIcon = svc.icon;
    CS.issueId     = null;
    CS.issueName   = '';
    CS.price       = svc.price;

    document.getElementById('s1-next').disabled = false;
  });

});

document.getElementById('s1-next').addEventListener('click', () => {
  if (!CS.serviceId) return;
  renderIssueStep();
  goToStep('2b');
});

// STEP 2B: Select Issue
function renderIssueStep() {
  const svc    = SERVICES.find(s => s.id === CS.serviceId);
  const issues = RATE_CARD_ISSUES[svc ? svc.name : ''] || [];

  // Update heading
  const titleEl = document.getElementById('issue-step-title');
  const subEl   = document.getElementById('issue-step-sub');
  if (titleEl) titleEl.textContent = svc ? `${svc.icon} ${svc.name} - What's the issue?` : "What's the issue?";
  if (subEl)   subEl.textContent   = svc ? `Select the specific problem with your ${svc.name.toLowerCase()} service.` : '';

  // Show selected category badge
'@

$text = $text.Replace($target_render, $repl_render)

# 2. Fix Step 3 Comment Block Unclosed Syntax Error
$text = [System.Text.RegularExpressions.Regex]::Replace($text, '(?s)/\*\s*={20,}.*?STEP 3 - LOCATION.*?\*/', "/* ===================================================`r`n   STEP 3 - LOCATION`r`n=================================================== */")
$text = [System.Text.RegularExpressions.Regex]::Replace($text, '(?s)/\*\s*\?{20,}.*?STEP 3 - LOCATION.*?\*/', "/* ===================================================`r`n   STEP 3 - LOCATION`r`n=================================================== */")
$text = [System.Text.RegularExpressions.Regex]::Replace($text, '(?s)/\*\s*[^a-zA-Z0-9\s]{20,}.*?STEP 3 - LOCATION.*?\*/', "/* ===================================================`r`n   STEP 3 - LOCATION`r`n=================================================== */")

# 3. Clean up other headers using regex
$text = [System.Text.RegularExpressions.Regex]::Replace($text, '(?s)/\*\s*[^a-zA-Z0-9\s]{20,}.*?STEP 4.*?50 \*/', "/* ===================================================`r`n   STEP 4 - DATE & TIME`r`n=================================================== */")
$text = [System.Text.RegularExpressions.Regex]::Replace($text, '(?s)/\*\s*[^a-zA-Z0-9\s]{20,}.*?STEP 5.*?50 \*/', "/* ===================================================`r`n   STEP 5 - YOUR DETAILS`r`n=================================================== */")
$text = [System.Text.RegularExpressions.Regex]::Replace($text, '(?s)/\*\s*[^a-zA-Z0-9\s]{20,}.*?STEP 6.*?50 \*/', "/* ===================================================`r`n   STEP 6 - SUMMARY & AUTH GATE`r`n=================================================== */")

# 4. Remove any floating mojibake lines
$text = [System.Text.RegularExpressions.Regex]::Replace($text, '(?m)^\/\*\s*[^a-zA-Z0-9\s]{20,}.*?50f.*$', '')

$utf8Bom = New-Object System.Text.UTF8Encoding($true)
[System.IO.File]::WriteAllText($path, $text, $utf8Bom)
Write-Host "Repaired successfully!"
