with open('c:/NEON SERVE/serviceman.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Add history div to Hostel Jobs unlocked state
old_hostel = '<div id="hostel-jobs-list" style="display:flex;flex-direction:column;gap:14px;min-height:80px;"></div>\r\n  </div>\r\n</main>\r\n</main>'
new_hostel = '''<div id="hostel-jobs-list" style="display:flex;flex-direction:column;gap:14px;min-height:80px;"></div>
    <!-- Completed History -->
    <div id="hostel-history-section" style="margin-top:32px;display:none;">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;padding-bottom:10px;border-bottom:1px solid rgba(255,255,255,0.06);">
        <span style="font-size:16px;">📋</span>
        <span style="font-size:14px;font-weight:600;color:var(--text-secondary);">Completed History</span>
      </div>
      <div id="hostel-history-list" style="display:flex;flex-direction:column;gap:10px;"></div>
    </div>
  </div>
</main>
</main>'''

# Add history div to PG Jobs unlocked state  
old_pg = '<div id="pg-jobs-list" style="display:flex;flex-direction:column;gap:14px;min-height:80px;"></div>\r\n  </div>\r\n</main>'
new_pg = '''<div id="pg-jobs-list" style="display:flex;flex-direction:column;gap:14px;min-height:80px;"></div>
    <!-- Completed History -->
    <div id="pg-history-section" style="margin-top:32px;display:none;">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;padding-bottom:10px;border-bottom:1px solid rgba(255,255,255,0.06);">
        <span style="font-size:16px;">📋</span>
        <span style="font-size:14px;font-weight:600;color:var(--text-secondary);">Completed History</span>
      </div>
      <div id="pg-history-list" style="display:flex;flex-direction:column;gap:10px;"></div>
    </div>
  </div>
</main>'''

if 'hostel-history-section' in content:
    print('Hostel history already exists.')
else:
    content = content.replace(old_hostel, new_hostel)
    print('Hostel history added.')

if 'pg-history-section' in content:
    print('PG history already exists.')
else:
    content = content.replace(old_pg, new_pg)
    print('PG history added.')

with open('c:/NEON SERVE/serviceman.html', 'w', encoding='utf-8') as f:
    f.write(content)
print('Done.')
