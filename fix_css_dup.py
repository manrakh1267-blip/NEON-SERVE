import sys
sys.stdout.reconfigure(encoding='utf-8')

with open('c:/NEON SERVE/serviceman.css', 'rb') as f:
    content = f.read().decode('utf-8', errors='replace')

marker_end = '.sm-sidebar-overlay.show{ display:block; }'
idx = content.find(marker_end)
if idx == -1:
    print('Marker not found!')
else:
    after = content[idx + len(marker_end):]
    print('Length after marker:', len(after))
    # Remove old duplicate  
    content = content[:idx + len(marker_end)] + '\n'
    with open('c:/NEON SERVE/serviceman.css', 'wb') as f:
        f.write(content.encode('utf-8'))
    print('Cleaned. Lines:', content.count('\n'))
