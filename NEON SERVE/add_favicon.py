import sys, os, glob
sys.stdout.reconfigure(encoding='utf-8')

favicon_tag = '  <link rel="icon" type="image/jpeg" href="ns-logo.jpg">\n  <link rel="apple-touch-icon" href="ns-logo.jpg">'

html_files = glob.glob('*.html')
updated = []

for fname in html_files:
    with open(fname, 'r', encoding='utf-8', errors='ignore') as f:
        content = f.read()
    
    # Skip if already has favicon
    if 'rel="icon"' in content or 'favicon' in content.lower():
        print(f'SKIP (already has favicon): {fname}')
        continue
    
    # Insert before </head>
    if '</head>' in content:
        content = content.replace('</head>', favicon_tag + '\n</head>', 1)
    else:
        print(f'SKIP (no head tag): {fname}')
        continue
    
    with open(fname, 'w', encoding='utf-8') as f:
        f.write(content)
    updated.append(fname)
    print(f'UPDATED: {fname}')

print(f'\nDone. Updated {len(updated)} files: {updated}')
