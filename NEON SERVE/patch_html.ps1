$content = [System.IO.File]::ReadAllText('booking.html', [System.Text.Encoding]::UTF8)
$changes = 0

# 1. Change step-2 Next button text
$old1 = 'Next: Add Location '
$new1 = 'Next: Select Issue '
if ($content.Contains($old1)) {
    $content = $content.Replace($old1, $new1)
    $changes++
    Write-Host "1. Next button text: OK"
} else {
    Write-Host "1. ERROR: Next button text not found"
}

# 2. Insert step-2b section before step-3 comment
$marker = '    <!-- --- STEP 3: LOCATION --- -->'
$step2b = @'
    <!-- --- STEP 2B: ISSUE SELECTION --- -->
    <section class="bk-step" id="step-2b">
      <div class="bk-step-header">
        <h1 class="bk-step-title" id="issue-step-title">What's the issue?</h1>
        <p class="bk-step-sub" id="issue-step-sub">Select the specific problem you need help with.</p>
      </div>
      <div class="bk-form-card issue-selection-card" style="max-width:720px;">
        <div class="issue-selected-category" id="issue-selected-category"></div>
        <div class="issue-list" id="issue-list"></div>
        <div class="other-issue-wrap" id="other-issue-wrap" style="display:none;">
          <label class="other-issue-label" for="other-issue-text">&#9999;&#65039; Describe your issue</label>
          <textarea id="other-issue-text" rows="3" placeholder="Please describe the issue in detail..."></textarea>
        </div>
      </div>
      <div class="bk-step-footer">
        <button class="btn-back" id="issue-back-btn">&#8592; Back</button>
        <button class="btn-next" id="s1b-next" disabled>Next: Add Location <svg viewBox="0 0 20 20" fill="currentColor" width="16"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"/></svg></button>
      </div>
    </section>

'@

if ($content.Contains($marker)) {
    $content = $content.Replace($marker, $step2b + $marker)
    $changes++
    Write-Host "2. step-2b inserted: OK"
} else {
    Write-Host "2. ERROR: step-3 marker not found"
}

# 3. Fix location step back button
$old3 = 'data-target="2">&#8592; Back</button>'
$new3 = 'id="loc-back-btn">&#8592; Back</button>'
if ($content.Contains($old3)) {
    $content = $content.Replace($old3, $new3)
    $changes++
    Write-Host "3. Location back (html encoded): OK"
} else {
    # Try with unicode arrow
    $old3b = "data-target=`"2`">`u{2190} Back</button>"
    $new3b = "id=`"loc-back-btn`">`u{2190} Back</button>"
    if ($content.Contains($old3b)) {
        $content = $content.Replace($old3b, $new3b)
        $changes++
        Write-Host "3. Location back (unicode): OK"
    } else {
        Write-Host "3. WARN: trying substring search"
        # Find by context
        $idx = $content.IndexOf('data-target="2">')
        if ($idx -ge 0) {
            Write-Host "  Found data-target=2 at index $idx"
        }
    }
}

# 4. Add map drag hint  
$old4 = '<div id="interactive-map" style="width:100%; height:250px; border-radius:10px; z-index:1;"></div>'
$new4 = '<p style="font-size:.75rem;color:var(--cyan);margin-bottom:8px;">&#128204; Drag the pin to set your exact location &#8212; address &amp; pincode will update automatically.</p>' + "`r`n" + '          <div id="interactive-map" style="width:100%; height:260px; border-radius:10px; z-index:1;"></div>'
if ($content.Contains($old4)) {
    $content = $content.Replace($old4, $new4)
    $changes++
    Write-Host "4. Map hint: OK"
} else {
    Write-Host "4. ERROR: interactive-map not found"
}

# 5. Fix confirm step back button: data-target="4" -> data-target="5"
$old5 = 'data-target="4">&#8592; Edit Details</button>'
$new5 = 'data-target="5">&#8592; Edit Details</button>'
if ($content.Contains($old5)) {
    $content = $content.Replace($old5, $new5)
    $changes++
    Write-Host "5. Confirm back (html encoded): OK"
} else {
    $old5b = "data-target=`"4`">`u{2190} Edit Details</button>"
    $new5b = "data-target=`"5`">`u{2190} Edit Details</button>"
    if ($content.Contains($old5b)) {
        $content = $content.Replace($old5b, $new5b)
        $changes++
        Write-Host "5. Confirm back (unicode): OK"
    } else {
        Write-Host "5. ERROR: Confirm back not found"
    }
}

[System.IO.File]::WriteAllText('booking.html', $content, [System.Text.Encoding]::UTF8)
Write-Host "`nDone. $changes changes applied."
