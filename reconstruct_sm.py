import sys
sys.stdout.reconfigure(encoding='utf-8')

with open('c:/NEON SERVE/serviceman.js', 'rb') as f:
    raw = f.read().decode('utf-8', errors='replace').replace('\r\r\n','\n').replace('\r\n','\n')

lines = raw.splitlines()
print('Total lines:', len(lines))

# Part 1: lines 0-1658 (indices), which is lines 1-1659 (1-based)
# This is the correct first part ending with: "    }" (closing if violationType)
part1 = lines[:1659]

# Part 2: continuation from the DUPLICATE copy
# The duplicate's sendMsg ends its violation check at line 3311 (0-indexed: 3310)
# Then at line 3312 (0-indexed: 3311): "  }" which closes if(!isSMInB2BChat())
# Then at line 3313 (0-indexed: 3312): "" empty
# Then at line 3314 (0-indexed: 3313): "  btn.disabled = true;"
# The REST of the file from line 3312 onwards is correct continuation

# Verify line 3311 (0-indexed 3310)
print('Line 3311:', repr(lines[3310]))
print('Line 3312:', repr(lines[3311]))
print('Line 3313:', repr(lines[3312]))
print('Line 3314:', repr(lines[3313]))

# The continuation starts at index 3311 (line 3312: "  }" closing isSMInB2BChat)
continuation_start_idx = 3311  # This gives us "  }\n\n  btn.disabled = true;..."

part2 = lines[continuation_start_idx:]
print('Part2 first 5 lines:')
for l in part2[:5]:
    print(' ', repr(l[:80]))

# Reconstruct
fixed_lines = part1 + part2
fixed = '\n'.join(fixed_lines) + '\n'
print('\nReconstructed:', len(part1), '+', len(part2), '=', len(fixed_lines), 'lines')

with open('c:/NEON SERVE/serviceman.js', 'wb') as f:
    f.write(fixed.encode('utf-8'))
print('serviceman.js SAVED!')
