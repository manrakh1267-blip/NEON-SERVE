with open('admin.js', 'r', encoding='utf-8') as f:
    lines = f.readlines()

# The broken area: line 2604 (index 2603) has:
#   <span class="adm-status adm-status-active">Active</span>
# followed immediately by code on line 2605 without a backtick closing.
# We need to insert the closing:  `); after line 2603 (the </span> line)

# Find the broken location - look for the specific broken pattern
fixed = False
for i in range(2595, 2615):
    line = lines[i].rstrip()
    if 'adm-status-active' in line and 'Active' in line and '</span>' in line:
        next_line = lines[i+1].rstrip() if i+1 < len(lines) else ''
        next_next = lines[i+2].rstrip() if i+2 < len(lines) else ''
        # Check if the next non-empty line is code (not HTML) - meaning backtick is missing
        if '// Refresh SM grid' in next_line or '// Refresh SM grid' in next_next or 'filteredSM' in next_line or 'filteredSM' in next_next:
            # Insert the missing closing template literal
            lines.insert(i+1, '        </div>\n')
            lines.insert(i+2, '      `);\n')
            lines.insert(i+3, '\n')
            print(f"Inserted closing backtick after line {i+1}")
            fixed = True
            break

if not fixed:
    print("Pattern not found, trying different approach...")
    # Search for the gap between HTML and code
    for i in range(2595, 2615):
        if i+1 < len(lines):
            cur = lines[i].rstrip()
            nxt = lines[i+1].rstrip()
            nxt2 = lines[i+2].rstrip() if i+2 < len(lines) else ''
            if '</span>' in cur and ('filteredSM' in nxt or '// Refresh' in nxt or '// Refresh' in nxt2):
                lines.insert(i+1, '        </div>\n')
                lines.insert(i+2, '      `);\n')
                lines.insert(i+3, '\n')
                print(f"Fixed at line {i+1}")
                fixed = True
                break

if fixed:
    with open('admin.js', 'w', encoding='utf-8') as f:
        f.writelines(lines)
    print(f"Saved. New length: {len(lines)} lines")
else:
    print("Could not find the broken location")
