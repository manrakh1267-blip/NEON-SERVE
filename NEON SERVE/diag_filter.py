import sys, re
sys.stdout.reconfigure(encoding='utf-8')

# ── Fix serviceman.js ──
with open('c:/NEON SERVE/serviceman.js', 'rb') as f:
    sm = f.read().decode('utf-8', errors='replace').replace('\r\r\n','\n').replace('\r\n','\n')

lines = sm.splitlines()
print(f'SM: {len(lines)} lines')

# Error at line 4758 "Unexpected end of input" - means a brace is unmatched
# Check around the NEW_CHECK injection area
idx = sm.find('const violationType = checkMessageViolation(text)')
if idx > -1:
    # Print 20 lines before and after
    char_line = sm[:idx].count('\n') + 1
    print(f'checkMessageViolation at line {char_line}')
    for i in range(char_line-3, char_line+35):
        if 0 <= i < len(lines):
            print(f'{i+1:4}: {lines[i]}')
