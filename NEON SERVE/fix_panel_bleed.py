## Fix 1: dashboard.css — remove the non-.active rule that makes messages panel always visible
## Fix 2: mobile.css — proper bottom padding to clear the 60px mobile nav bar

path1 = r'c:/NEON SERVE/dashboard.css'
path2 = r'c:/NEON SERVE/mobile.css'

# ── FIX 1: dashboard.css ──
with open(path1, 'r', encoding='utf-8') as f:
    css = f.read()

# Remove the bad non-.active rule (it overrides display:none on inactive panels)
css = css.replace(
    '  /* Panel itself must flex on mobile */\r\n  #panel-messages{display:flex;flex-direction:column;}\r\n  /* Override the generic .panel.active{display:block} */\r\n  #panel-messages.active{display:flex;}',
    '  /* Force flex ONLY when active — never override display:none for inactive panel */\r\n  #panel-messages.active{display:flex !important;flex-direction:column !important;overflow:hidden !important;}'
)
# Also try LF version
css = css.replace(
    '  /* Panel itself must flex on mobile */\n  #panel-messages{display:flex;flex-direction:column;}\n  /* Override the generic .panel.active{display:block} */\n  #panel-messages.active{display:flex;}',
    '  /* Force flex ONLY when active — never override display:none for inactive panel */\n  #panel-messages.active{display:flex !important;flex-direction:column !important;overflow:hidden !important;}'
)

with open(path1, 'w', encoding='utf-8') as f:
    f.write(css)
print('dashboard.css fixed')

# ── FIX 2: mobile.css ──
with open(path2, 'rb') as f:
    raw = f.read().decode('utf-8')

old_block = (
    "  /* Messages panel \u2014 full-height flex, NO scroll on panel itself */\r\r\n"
    "  #panel-messages.active {\r\r\n"
    "    display: flex !important;\r\r\n"
    "    flex-direction: column !important;\r\r\n"
    "    overflow: hidden !important;\r\r\n"
    "    padding: 12px 12px 0 !important;\r\r\n"
    "  }\r\r\n"
    "  .chat-layout {\r\r\n"
    "    flex: 1 !important;\r\r\n"
    "    display: flex !important;\r\r\n"
    "    flex-direction: column !important;\r\r\n"
    "    gap: 8px !important;\r\r\n"
    "    height: auto !important;\r\r\n"
    "    min-height: 0 !important;\r\r\n"
    "    overflow: hidden !important;\r\r\n"
    "  }\r\r\n"
    "  .chat-contacts {\r\r\n"
    "    width: 100% !important;\r\r\n"
    "    min-width: 0 !important;\r\r\n"
    "    max-height: 160px !important;\r\r\n"
    "    flex-shrink: 0 !important;\r\r\n"
    "  }\r\r\n"
    "  .chat-main {\r\r\n"
    "    flex: 1 !important;\r\r\n"
    "    min-height: 0 !important;\r\r\n"
    "    display: flex !important;\r\r\n"
    "    flex-direction: column !important;\r\r\n"
    "    overflow: hidden !important;\r\r\n"
    "    margin-bottom: 8px;\r\r\n"
    "  }"
)

new_block = (
    "  /* Messages panel \u2014 fixed-height flex; bottom pad clears the mobile nav bar */\r\r\n"
    "  #panel-messages.active {\r\r\n"
    "    display: flex !important;\r\r\n"
    "    flex-direction: column !important;\r\r\n"
    "    overflow: hidden !important;\r\r\n"
    "    /* top 10 + bottom = nav-height(60) + 8 safety = 68 */\r\r\n"
    "    padding: 10px 10px calc(var(--mob-nav-h) + 8px) !important;\r\r\n"
    "  }\r\r\n"
    "  .chat-layout {\r\r\n"
    "    flex: 1 !important;\r\r\n"
    "    display: flex !important;\r\r\n"
    "    flex-direction: column !important;\r\r\n"
    "    gap: 6px !important;\r\r\n"
    "    min-height: 0 !important;\r\r\n"
    "    overflow: hidden !important;\r\r\n"
    "  }\r\r\n"
    "  .chat-contacts {\r\r\n"
    "    width: 100% !important;\r\r\n"
    "    min-width: 0 !important;\r\r\n"
    "    max-height: 150px !important;\r\r\n"
    "    flex-shrink: 0 !important;\r\r\n"
    "  }\r\r\n"
    "  .chat-main {\r\r\n"
    "    flex: 1 !important;\r\r\n"
    "    min-height: 0 !important;\r\r\n"
    "    display: flex !important;\r\r\n"
    "    flex-direction: column !important;\r\r\n"
    "    overflow: hidden !important;\r\r\n"
    "  }"
)

if old_block in raw:
    raw = raw.replace(old_block, new_block, 1)
    with open(path2, 'wb') as f:
        f.write(raw.encode('utf-8'))
    print('mobile.css fixed')
else:
    print('mobile.css block NOT FOUND - checking...')
    idx = raw.find('#panel-messages.active')
    if idx != -1:
        print(repr(raw[idx:idx+400]))
