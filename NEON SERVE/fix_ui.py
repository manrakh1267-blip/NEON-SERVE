import re

path_dash = r'c:/NEON SERVE/dashboard.html'
with open(path_dash, 'r', encoding='utf-8') as f:
    html = f.read()

# Fix 1: Remove "Here's everything happening with your account today."
html = html.replace('<p class="panel-sub">Here\'s everything happening with your account today.</p>', '')

# Fix 2: Search input placeholder
html = html.replace('placeholder="Search bookings"', 'placeholder="Search by name or ID"')

# Fix 3: Remove dummy red dot
html = html.replace('<span class="notif-dot"></span>', '')

# Fix 4: Remove dummy "3" from alerts in bottom nav
html = html.replace('<span class="mob-nav-badge" id="mob-notif-badge">3</span>', '<span class="mob-nav-badge" id="mob-notif-badge" style="display:none"></span>')

with open(path_dash, 'w', encoding='utf-8') as f:
    f.write(html)
print('dashboard.html updated successfully')

path_mob = r'c:/NEON SERVE/mobile.css'
with open(path_mob, 'r', encoding='utf-8') as f:
    mcss = f.read()

addition = """
  /* Compact service cards on mobile */
  .service-cards-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 10px !important; }
  .svc-card:not(.toggle-card) { padding: 12px 8px !important; gap: 6px !important; }
  .svc-card-inner { padding: 12px 8px !important; gap: 6px !important; }
  .svc-icon { width: 44px !important; height: 44px !important; font-size: 1.5rem !important; border-radius: 12px !important; margin: 0 auto; }
  .svc-name { font-size: 0.85rem !important; margin: 0; text-align: center; }
  .svc-desc, .svc-price { display: none !important; }
"""

if 'Compact service cards' not in mcss:
    target = '.slot-grid { grid-template-columns: repeat(2,1fr) !important; }'
    if target in mcss:
        mcss = mcss.replace(target, target + "\n" + addition)
    else:
        # Try LF version
        target = '.slot-grid { grid-template-columns: repeat(2,1fr) !important; }'
        mcss = mcss.replace(target, target + "\n" + addition)

    with open(path_mob, 'w', encoding='utf-8') as f:
        f.write(mcss)
    print('mobile.css updated successfully')
else:
    print('mobile.css already updated')
