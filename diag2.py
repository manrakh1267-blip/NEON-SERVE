import sys
sys.stdout.reconfigure(encoding='utf-8')

with open('c:/NEON SERVE/serviceman.js', 'rb') as f:
    raw = f.read().decode('utf-8', errors='replace').replace('\r\r\n','\n').replace('\r\n','\n')

lines = raw.splitlines()
print(f'Total lines: {len(lines)}')

# Print lines 1655-1670 to see the corruption
print('\n--- Lines 1655-1670 ---')
for i in range(1654, 1670):
    print(f'{i+1:4}: {repr(lines[i])}')

# Find all occurrences of 'use strict'
strict_locs = [i for i,l in enumerate(lines) if l.strip() == "'use strict';" or l.strip() == '"use strict";']
print(f'\n"use strict" at lines: {[i+1 for i in strict_locs]}')

# Find all occurrences of the splash screen IIFE (good indicator of file start)
splash_locs = [i for i,l in enumerate(lines) if 'sm-splash' in l and 'getElementById' in l]
print(f'\nsplash screen at lines: {[i+1 for i in splash_locs]}')

# Find sendMsg occurrences
sendmsg_locs = [i for i,l in enumerate(lines) if 'async function smSendMsg' in l or 'function smSendMsg' in l or ('sendMsg' in l and 'async' in l and 'function' in l)]
print(f'\nsmSendMsg function at lines: {[i+1 for i in sendmsg_locs]}')
