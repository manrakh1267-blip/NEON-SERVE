with open('admin.js', 'r', encoding='utf-8') as f:
    lines = f.readlines()

print('Total lines:', len(lines))

# Print around line 2597
for i in range(2589, min(2605, len(lines))):
    print(f'{i+1}: {lines[i].rstrip()}')
