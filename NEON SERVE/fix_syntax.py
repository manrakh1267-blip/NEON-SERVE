with open('admin.js', 'r', encoding='utf-8') as f:
    content = f.read()

# Fix the broken alert inside the onclick that has unescaped single quotes
bad = """          <td><button class="adm-btn-ghost" style="padding:4px 8px;font-size:0.75rem;" onclick="event.stopPropagation(); alert('Audit Logic Details:\\\\n\\\\nThis booking type is: ' + (o.type || 'Standard') + '\\\\n\\\\nThe intelligent model evaluates specialization, pincode, current standard job load, and ranks matching servicemen to pick the most optimal one.\\\\n\\\\nDetailed step-by-step audit logs will be available here soon.')">View Log</button></td>"""

good = """          <td><button class="adm-btn-ghost" style="padding:4px 8px;font-size:0.75rem;" onclick="event.stopPropagation(); showAuditInfo(this)">View Log</button></td>"""

if bad in content:
    content = content.replace(bad, good)
    print("Fixed inline onclick alert.")
else:
    print("String not found — trying alternate fix...")
    # Try to find and replace by line keyword
    lines = content.split('\n')
    fixed = []
    for line in lines:
        if 'View Log' in line and 'Audit Logic Details' in line:
            fixed.append('          <td><button class="adm-btn-ghost" style="padding:4px 8px;font-size:0.75rem;" onclick="event.stopPropagation(); showAuditInfo(this)">View Log</button></td>')
            print("Fixed via line scan.")
        else:
            fixed.append(line)
    content = '\n'.join(fixed)

# Also add the showAuditInfo helper function before the closing of renderRevenue
if 'function showAuditInfo' not in content:
    helper = """
// Audit info helper (called from Assignment Tracking table)
function showAuditInfo(btn) {
  const row = btn.closest('tr');
  const type = row ? (row.querySelector('td:nth-child(3)')?.textContent?.trim() || 'Standard') : 'Standard';
  alert('Audit Logic Details:\\n\\nBooking Type: ' + type + '\\n\\nThe intelligent assignment model selects servicemen by:\\n1. Matching Specialization + Pincode + Time Slot\\n2. Excluding those with 2+ active Standard jobs\\n3. Prioritizing fewest completed jobs (fair rotation)\\n4. Tiebreak: fewest Instant/Priority jobs\\n5. Final tiebreak: highest customer rating');
}
"""
    # Insert before the auto-load revenue comment
    content = content.replace('// Auto-load revenue when panel is navigated to', helper + '\n// Auto-load revenue when panel is navigated to')
    print("Added showAuditInfo helper.")

with open('admin.js', 'w', encoding='utf-8') as f:
    f.write(content)

print("Done. Running syntax check...")
import subprocess
result = subprocess.run(['node', '--check', 'admin.js'], capture_output=True, text=True)
if result.returncode == 0:
    print("✅ Syntax OK!")
else:
    print("❌ Still has errors:", result.stderr[:500])
