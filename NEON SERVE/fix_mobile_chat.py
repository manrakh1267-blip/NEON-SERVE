path = r'c:/NEON SERVE/mobile.css'
with open(path, 'rb') as f:
    content = f.read().decode('utf-8')

old = (
  "  /* Messages panel \u2014 full height stack */\r\r\n"
  "  #panel-messages > div {\r\r\n"
  "    flex-direction: column !important;\r\r\n"
  "    height: auto !important; min-height: auto !important;\r\r\n"
  "  }\r\r\n"
  "  #panel-messages .glass-card:first-child {\r\r\n"
  "    width: 100% !important; min-width: unset !important;\r\r\n"
  "    height: 200px !important;\r\r\n"
  "  }\r\r\n"
  "  #panel-messages .glass-card:last-child {\r\r\n"
  "    height: 350px !important;\r\r\n"
  "  }"
)

new = (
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

if old in content:
    content = content.replace(old, new, 1)
    with open(path, 'wb') as f:
        f.write(content.encode('utf-8'))
    print('Done')
else:
    # find the section manually
    idx = content.find('#panel-messages > div')
    print(f'NOT FOUND. Context around panel-messages: {repr(content[max(0,idx-30):idx+300]) if idx!=-1 else "section not found"}')
