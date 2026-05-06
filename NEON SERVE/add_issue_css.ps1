$content = [System.IO.File]::ReadAllText('booking.css', [System.Text.Encoding]::UTF8)

$newCss = @'


/* ────────────────────────────────────────

   STEP 2B — ISSUE SELECTION

───────────────────────────────────────── */

.issue-selection-card { padding: 24px 28px; }

/* Category badge shown at top of issue step */
.issue-cat-badge {
  display: inline-flex; align-items: center; gap: 10px;
  padding: 8px 18px; border-radius: 99px; margin-bottom: 22px;
  background: rgba(0,245,255,.08); border: 1.5px solid rgba(0,245,255,.25);
  font-size: .9rem; font-weight: 700; color: var(--cyan);
}

.issue-cat-badge span { font-size: 1.3rem; }

/* Issue pick items */
.issue-list { display: flex; flex-direction: column; gap: 10px; margin-bottom: 8px; }

.issue-pick-item {
  display: flex; justify-content: space-between; align-items: center;
  padding: 14px 18px; border-radius: 14px;
  background: rgba(255,255,255,.03); border: 1.5px solid var(--border);
  cursor: pointer; transition: all var(--t);
  gap: 12px;
}

.issue-pick-item:hover {
  background: rgba(0,245,255,.06);
  border-color: rgba(0,245,255,.3);
  transform: translateX(4px);
}

.issue-pick-item.selected {
  background: rgba(0,245,255,.1);
  border-color: var(--cyan);
  box-shadow: 0 0 0 3px rgba(0,245,255,.1);
}

.issue-pick-left { display: flex; align-items: center; gap: 14px; flex: 1; min-width: 0; }

.issue-pick-check {
  width: 20px; height: 20px; border-radius: 50%; flex-shrink: 0;
  border: 2px solid var(--border); transition: all var(--t);
  background: transparent;
  display: flex; align-items: center; justify-content: center;
}

.issue-pick-item.selected .issue-pick-check {
  background: var(--grad); border-color: transparent;
}

.issue-pick-item.selected .issue-pick-check::after {
  content: '✓'; font-size: .65rem; color: #050810; font-weight: 800;
}

.issue-pick-name { font-size: .92rem; font-weight: 600; color: var(--text); }

.issue-pick-remark { font-size: .75rem; color: var(--text-m); margin-top: 2px; }

.issue-pick-price {
  font-size: .85rem; font-weight: 700; color: var(--cyan);
  white-space: nowrap; flex-shrink: 0;
}

/* Other issue option styling */
.issue-pick-other { border-style: dashed; }

.issue-pick-other:hover { border-style: solid; }

.issue-pick-other.selected { border-style: solid; }

/* Other issue textarea */
.other-issue-wrap {
  margin-top: 18px; padding: 18px;
  background: rgba(255,179,71,.05); border: 1.5px solid rgba(255,179,71,.25);
  border-radius: 14px; animation: fadeIn .25s ease;
}

@keyframes fadeIn { from { opacity:0; transform:translateY(-8px); } to { opacity:1; transform:translateY(0); } }

.other-issue-label {
  display: block; font-size: .8rem; font-weight: 700;
  color: var(--amber); margin-bottom: 10px;
}

.other-issue-wrap textarea {
  width: 100%; padding: 12px 16px; border-radius: 10px;
  background: rgba(255,255,255,.06); border: 1.5px solid rgba(255,179,71,.3);
  color: var(--text); font-size: .9rem; outline: none; resize: vertical;
  font-family: inherit; transition: border-color var(--t), box-shadow var(--t);
}

.other-issue-wrap textarea:focus {
  border-color: var(--amber);
  box-shadow: 0 0 0 4px rgba(255,179,71,.1);
}

.other-issue-wrap textarea::placeholder { color: var(--text-m); }

/* ─── Mobile responsiveness for issue list ─── */
@media (max-width: 600px) {
  .issue-pick-item { padding: 12px 14px; }
  .issue-pick-name { font-size: .85rem; }
  .issue-cat-badge { font-size: .82rem; }
}
'@

$content = $content + $newCss

[System.IO.File]::WriteAllText('booking.css', $content, [System.Text.Encoding]::UTF8)
Write-Host "CSS added successfully."
