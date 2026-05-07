import re

# Update serviceman.js
try:
    with open('serviceman.js', 'r', encoding='utf-8') as f:
        js_content = f.read()

    js_replace = "setEl('sm-role-sidebar', (SM.spec || SM.role || 'Service Professional') + '  Elite');\nsetEl('prof-role-disp', (SM.spec || SM.role || 'Service Professional') + '  Elite Member');"
    js_content = js_content.replace("setEl('sm-role-sidebar', (SM.spec || SM.role || 'Service Professional') + '  Elite');", js_replace)

    with open('serviceman.js', 'w', encoding='utf-8') as f:
        f.write(js_content)
    print("serviceman.js patched for prof-role-disp.")
except Exception as e:
    print(f"Error patching serviceman.js: {e}")

# Update serviceman.html
try:
    with open('serviceman.html', 'r', encoding='utf-8') as f:
        html_content = f.read()

    html_content = html_content.replace('<p class="prof-role">Electrician  Elite Member</p>', '<p class="prof-role" id="prof-role-disp">Elite Member</p>')

    with open('serviceman.html', 'w', encoding='utf-8') as f:
        f.write(html_content)
    print("serviceman.html patched for prof-role-disp.")
except Exception as e:
    print(f"Error patching serviceman.html: {e}")
