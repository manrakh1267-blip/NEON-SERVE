with open('c:/NEON SERVE/admin.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Extract the B2B panel block
start_marker = '<!-- B2B HISTORY PANEL -->'
end_marker   = '<!-- Order Detail Modal (global) -->'

start_idx = content.find(start_marker)
end_idx   = content.find(end_marker)

if start_idx == -1 or end_idx == -1:
    print(f'Markers not found! start={start_idx} end={end_idx}')
    exit()

# Extract the panel HTML (from start_marker to just before end_marker, trimming whitespace)
panel_block = content[start_idx:end_idx].rstrip()

# Remove it from its current position (replace the whole block with empty string)
content = content[:start_idx] + content[end_idx:]

# Find the insertion point: right before </div><!-- /adm-content -->
insert_marker = '</div><!-- /adm-content -->'
insert_idx = content.find(insert_marker)

if insert_idx == -1:
    print('Insert marker not found!')
    exit()

# Insert panel block inside adm-content, before the closing tag
content = content[:insert_idx] + '\r\n        ' + panel_block + '\r\n\r\n        ' + content[insert_idx:]

with open('c:/NEON SERVE/admin.html', 'w', encoding='utf-8') as f:
    f.write(content)

print('B2B panel moved inside adm-content successfully.')
