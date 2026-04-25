with open('c:/NEON SERVE/serviceman.js', 'rb') as f:
    content = f.read().decode('utf-8', errors='replace')

old = "document.getElementById('sm-menu-btn').addEventListener('click', () => sidebar.classList.toggle('mobile-open'));"
new = (
    "document.getElementById('sm-menu-btn').addEventListener('click', () => {\n"
    "  sidebar.classList.toggle('mobile-open');\n"
    "  const overlay = document.getElementById('sm-sidebar-overlay');\n"
    "  if (overlay) overlay.classList.toggle('show', sidebar.classList.contains('mobile-open'));\n"
    "});"
)

# Try with different line endings
for lf in ['\r\r\n', '\r\n', '\n']:
    old_v = old.replace('\n', lf)
    new_v = new.replace('\n', lf)
    if old_v in content:
        content = content.replace(old_v, new_v, 1)
        print(f'Fixed with {repr(lf)}')
        break
else:
    # Plain search
    if old in content:
        content = content.replace(old, new, 1)
        print('Fixed plain')
    else:
        print('NOT FOUND')

with open('c:/NEON SERVE/serviceman.js', 'wb') as f:
    f.write(content.encode('utf-8'))
print('Done.')
