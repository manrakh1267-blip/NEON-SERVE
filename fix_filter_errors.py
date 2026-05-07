import sys
sys.stdout.reconfigure(encoding='utf-8')

# Fix 1: serviceman.js — find and fix the syntax corruption
with open('c:/NEON SERVE/serviceman.js', 'rb') as f:
    raw = f.read()

content = raw.decode('utf-8', errors='replace')
content2 = content.replace('\r\r\n', '\n').replace('\r\n', '\n')
lines = content2.splitlines()

# The error is at node's "line 1659" in the normalized version
# It shows: }strict';   which means a string like "}strict'" is a token
# This is likely a 'use strict' that got merged with a closing brace
# Check around that area
problem = None
for i, l in enumerate(lines):
    if "strict'" in l and '}' in l and 'use' not in l:
        print(f'Line {i+1}: {repr(l[:100])}')
        problem = i
        break
    if '}strict' in l:
        print(f'Line {i+1}: {repr(l[:100])}')
        problem = i
        break

if problem is None:
    # Search differently
    idx = content2.find("}strict'")
    if idx > -1:
        print('Found at char', idx)
        print(repr(content2[idx-100:idx+50]))
    else:
        idx = content2.find("strict';\n")
        if idx > -1:
            print('strict line found:', repr(content2[idx-50:idx+20]))

# Fix: replace the corruption
fixes = [
    ("}strict';", "}\n'use strict';"),
    ("  }strict'", "  }\n'use strict'"),
]
original = content2
for bad, good in fixes:
    if bad in content2:
        content2 = content2.replace(bad, good, 1)
        print(f'Fixed: {repr(bad)} -> {repr(good)}')

if content2 != original:
    with open('c:/NEON SERVE/serviceman.js', 'wb') as f:
        f.write(content2.encode('utf-8'))
    print('serviceman.js fixed and saved')
else:
    print('No fix needed or pattern not found')

# Fix 2: dashboard.js — remove duplicate CUST declarations
with open('c:/NEON SERVE/dashboard.js', 'rb') as f:
    raw_d = f.read()

ds = raw_d.decode('utf-8', errors='replace').replace('\r\r\n', '\n').replace('\r\n', '\n')

# Find all occurrences of PHONE_REGEX_CUST declaration
import re
occurrences = [m.start() for m in re.finditer(r'const PHONE_REGEX_CUST', ds)]
print(f'\nDashboard: PHONE_REGEX_CUST declared {len(occurrences)} times')

if len(occurrences) > 1:
    # Keep the first (injected) one, remove later ones
    # Find where the 2nd full block starts and ends
    second_start = occurrences[1]
    # Go back to start of comment block if present
    comment_search_back = ds.rfind('// ===', 0, second_start)
    if comment_search_back > -1 and second_start - comment_search_back < 200:
        second_start = comment_search_back
    
    # Find where the second block ends (at 'function checkCustMessageViolation')
    # or at the second occurrence of CHAT_FORBIDDEN_KEYWORDS_CUST end ]
    end_marker = '}\n'  # end of checkCustMessageViolation function
    # Find the second occurrence of the function
    fn_locs = [m.start() for m in re.finditer(r'function checkCustMessageViolation', ds)]
    if len(fn_locs) >= 2:
        # End is after the second function's closing brace
        end_fn = ds.find('\n}\n', fn_locs[1]) + 3
        print(f'Removing duplicate from char {second_start} to {end_fn}')
        ds = ds[:second_start] + ds[end_fn:]
        print('Duplicate removed')
    else:
        # Just remove from second const declaration to next function def or empty line cluster
        next_fn = ds.find('\nfunction ', second_start + 100)
        if next_fn > -1:
            print(f'Removing duplicate from char {second_start} to {next_fn}')
            ds = ds[:second_start] + ds[next_fn:]
            print('Duplicate removed (to next function)')

with open('c:/NEON SERVE/dashboard.js', 'wb') as f:
    f.write(ds.encode('utf-8'))
print('dashboard.js saved')
print('Done.')
