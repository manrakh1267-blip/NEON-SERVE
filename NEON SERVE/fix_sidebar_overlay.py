path = r'c:/NEON SERVE/dashboard.js'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

old = ("document.getElementById('topbar-menu')?.addEventListener('click', () => {\n"
       "  sidebar.classList.toggle('mobile-open');\n"
       "});")

new = ("document.getElementById('topbar-menu')?.addEventListener('click', () => {\n"
       "  const isOpen = sidebar.classList.toggle('mobile-open');\n"
       "  document.getElementById('sidebar-overlay')?.classList.toggle('active', isOpen);\n"
       "});\n"
       "// Tap dark overlay area to close sidebar\n"
       "document.getElementById('sidebar-overlay')?.addEventListener('click', () => {\n"
       "  sidebar.classList.remove('mobile-open');\n"
       "  document.getElementById('sidebar-overlay').classList.remove('active');\n"
       "});")

if old in content:
    content = content.replace(old, new, 1)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print('Done - sidebar overlay listener added')
else:
    print('NOT FOUND')
