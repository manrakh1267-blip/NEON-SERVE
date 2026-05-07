$content = [System.IO.File]::ReadAllText('booking.js', [System.Text.Encoding]::UTF8)
$changes = 0

# =========================================================
# 1. Replace service card click handler block (lines 380-444)
# Old: card inner click toggles expanded, issue items auto-advance to step 3
# New: card inner click selects category, enables Next btn which goes to step-2b
# =========================================================

$oldServiceCards = @'
document.querySelectorAll('.svc-card').forEach(card => {

  const inner = card.querySelector('.svc-card-inner');

  inner.addEventListener('click', () => {

    // toggle category open

    const isAct = card.classList.contains('expanded');

    document.querySelectorAll('.svc-card').forEach(c => c.classList.remove('expanded'));

    if (!isAct) card.classList.add('expanded');

  });



  // selecting an issue
'@

# Just check if start of this block exists
if ($content.Contains("document.querySelectorAll('.svc-card').forEach(card =>")) {
    Write-Host "svc-card block found"
} else {
    Write-Host "ERROR: svc-card block NOT found"
}

# Find the entire block from the querySelectorAll to the s1-next listener
$startMarker = "document.querySelectorAll('.svc-card').forEach(card => {"
$endMarker = "document.getElementById('s1-next').addEventListener('click', () => goToStep(3));"

$startIdx = $content.IndexOf($startMarker)
$endIdx = $content.IndexOf($endMarker)

if ($startIdx -ge 0 -and $endIdx -ge 0) {
    $endIdx2 = $endIdx + $endMarker.Length
    Write-Host "Block found: $startIdx to $endIdx2"
    
    $newBlock = @'
// ── STEP 2: Select Category ──
document.querySelectorAll('.svc-card').forEach(card => {

  const inner = card.querySelector('.svc-card-inner');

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

// ── STEP 2B: Select Issue ──
function renderIssueStep() {
  const svc    = SERVICES.find(s => s.id === CS.serviceId);
  const issues = RATE_CARD_ISSUES[svc ? svc.name : ''] || [];

  // Update heading
  const titleEl = document.getElementById('issue-step-title');
  const subEl   = document.getElementById('issue-step-sub');
  if (titleEl) titleEl.textContent = svc ? `${svc.icon} ${svc.name} — What's the issue?` : "What's the issue?";
  if (subEl)   subEl.textContent   = svc ? `Select the specific problem with your ${svc.name.toLowerCase()} service.` : '';

  // Show selected category badge
  const catEl = document.getElementById('issue-selected-category');
  if (catEl) {
    catEl.innerHTML = `<div class="issue-cat-badge"><span>${svc ? svc.icon : ''}</span><strong>${svc ? svc.name : ''}</strong></div>`;
  }

  // Render issue items + Other option
  const listEl = document.getElementById('issue-list');
  if (!listEl) return;

  const issueHtml = issues.map(iss => {
    const priceText = iss.priceRange || ('\u20b9' + iss.defaultPrice);
    return `<div class="issue-pick-item" data-iid="${iss.id}" data-price="${iss.defaultPrice}" data-title="${iss.title.replace(/"/g, '&quot;')}">
      <div class="issue-pick-left">
        <div class="issue-pick-check"></div>
        <div>
          <div class="issue-pick-name">${iss.title}</div>
          ${iss.remark ? `<div class="issue-pick-remark">${iss.remark}</div>` : ''}
        </div>
      </div>
      <div class="issue-pick-price">${priceText}</div>
    </div>`;
  }).join('');

  const otherHtml = `<div class="issue-pick-item issue-pick-other" data-iid="other" data-price="0" data-title="Other">
    <div class="issue-pick-left">
      <div class="issue-pick-check"></div>
      <div>
        <div class="issue-pick-name">\u270f\ufe0f Other Issue</div>
        <div class="issue-pick-remark">Describe your issue in the box below</div>
      </div>
    </div>
    <div class="issue-pick-price" style="color:var(--text-m);">Custom</div>
  </div>`;

  listEl.innerHTML = issueHtml + otherHtml;

  // Reset "other" textarea
  const otherWrap = document.getElementById('other-issue-wrap');
  const otherText = document.getElementById('other-issue-text');
  if (otherWrap) otherWrap.style.display = 'none';
  if (otherText) otherText.value = '';

  // Reset next button
  document.getElementById('s1b-next').disabled = true;

  // Attach click handlers
  listEl.querySelectorAll('.issue-pick-item').forEach(item => {
    item.addEventListener('click', () => {
      listEl.querySelectorAll('.issue-pick-item').forEach(x => x.classList.remove('selected'));
      item.classList.add('selected');

      const isOther = item.dataset.iid === 'other';

      if (otherWrap) otherWrap.style.display = isOther ? 'block' : 'none';

      if (!isOther) {
        CS.issueId   = item.dataset.iid;
        CS.issueName = item.dataset.title;
        CS.price     = parseInt(item.dataset.price, 10) || (svc ? svc.price : 0);
        document.getElementById('s1b-next').disabled = false;
      } else {
        CS.issueId   = 'other';
        CS.issueName = '';
        CS.price     = svc ? svc.price : 0;
        // Only enable next if they've typed something
        const checkOther = () => {
          const val = otherText ? otherText.value.trim() : '';
          CS.issueName = val ? ('Other: ' + val) : '';
          document.getElementById('s1b-next').disabled = val.length < 3;
        };
        if (otherText) {
          otherText.removeEventListener('input', checkOther);
          otherText.addEventListener('input', checkOther);
          otherText.focus();
        }
      }
    });
  });
}

// Issue step back: go back to service selection (step 2)
const issueBackBtn = document.getElementById('issue-back-btn');
if (issueBackBtn) {
  issueBackBtn.addEventListener('click', () => goToStep(2, 'back'));
}

// Issue step next: go to location (step 3)
const s1bNext = document.getElementById('s1b-next');
if (s1bNext) {
  s1bNext.addEventListener('click', () => goToStep(3));
}

// Location step back: go to issue step (step-2b)
const locBackBtn = document.getElementById('loc-back-btn');
if (locBackBtn) {
  locBackBtn.addEventListener('click', () => goToStep('2b', 'back'));
}
'@
    
    $content = $content.Substring(0, $startIdx) + $newBlock + $content.Substring($endIdx2)
    $changes++
    Write-Host "Service card + issue step block replaced: OK"
} else {
    Write-Host "ERROR: Could not find block boundaries. startIdx=$startIdx endIdx=$endIdx"
}

# =========================================================
# 2. Fix goToStep to handle string step IDs like '2b'
# Current: if (typeof target === 'number') { CS.step = target; ... }
# Need: also handle '2b' as a valid step with indicator update for step 2
# =========================================================
$oldGoToStepCheck = "  if (typeof target === 'number') {"
$newGoToStepCheck = "  if (typeof target === 'number' || target === '2b') {"

if ($content.Contains($oldGoToStepCheck)) {
    $content = $content.Replace($oldGoToStepCheck, $newGoToStepCheck)
    $changes++
    Write-Host "goToStep typeof check: OK"
} else {
    Write-Host "WARN: goToStep typeof check not found"
}

# But we also need to fix CS.step assignment for '2b' — keep numeric 2 for indicators
# The current block: CS.step = target; updateIndicators(target); ...
# Replace to: numeric step = '2b' shows indicator at step 2
$oldStepAssign = @'
  if (typeof target === 'number' || target === '2b') {

    CS.step = target;

    updateIndicators(target);

    updatePill();

    if (target === 6) renderSummary();

  }
'@
$newStepAssign = @'
  if (typeof target === 'number' || target === '2b') {

    CS.step = target;

    // For indicator display: step-2b shows step 2 as active
    const indicatorStep = (target === '2b') ? 2 : target;
    updateIndicators(indicatorStep);

    updatePill();

    if (target === 6) renderSummary();

  }
'@

if ($content.Contains($oldStepAssign)) {
    $content = $content.Replace($oldStepAssign, $newStepAssign)
    $changes++
    Write-Host "goToStep step assign: OK"
} else {
    Write-Host "WARN: goToStep step assign block not found"
}

[System.IO.File]::WriteAllText('booking.js', $content, [System.Text.Encoding]::UTF8)
Write-Host "`nDone. $changes changes applied."
