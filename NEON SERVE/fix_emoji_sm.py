files_to_fix = [
    'c:/NEON SERVE/serviceman.js',
    'c:/NEON SERVE/serviceman.html',
]

fixes = [
    ("'? Profile saved successfully!'", "'Profile saved successfully! '"),
    ("'? Failed to save profile.'", "'Failed to save profile.'"),
    ("? Access to all PG", " Access to all PG"),
    ("? Matched by specialization", " Matched by specialization"),
    ("? Accept jobs directly", " Accept jobs directly"),
    ("? Access to all hostel", " Access to all hostel"),
    ("? Priority assignment", " Priority assignment"),
    ("? Dedicated support", " Dedicated support"),
    ("? Refresh", " Refresh"),
    ("? Mark All Read", " Mark All Read"),
    ("? Clear All", " Clear All"),
    ("? Accept", " Accept"),
    ("? Complete", " Complete"),
    ("? Start", " Start"),
]

# Better: use proper emojis
fixes = [
    ("'? Profile saved successfully!'", "'\u2705 Profile saved successfully!'"),
    ("'? Failed to save profile.'", "'\u274c Failed to save profile.'"),
    ("? Access to all PG", "\u2705 Access to all PG"),
    ("? Matched by specialization", "\u2705 Matched by specialization"),
    ("? Accept jobs directly", "\u2705 Accept jobs directly"),
    ("? Access to all hostel", "\u2705 Access to all hostel"),
    ("? Priority assignment", "\u2705 Priority assignment"),
    ("? Dedicated support", "\u2705 Dedicated support"),
    ("? Refresh", "\U0001f504 Refresh"),
    ("? Mark All Read", "\u2705 Mark All Read"),
    ("? Clear All", "\U0001f5d1 Clear All"),
    ("? Accept", "\u2705 Accept"),
    ("? Complete", "\u2705 Complete"),
    ("? Start", "\u25b6 Start"),
]

for path in files_to_fix:
    try:
        with open(path, 'rb') as f:
            content = f.read().decode('utf-8', errors='replace')
        original = content
        for bad, good in fixes:
            if bad in content:
                content = content.replace(bad, good)
                print('Fixed: ' + bad[:40] + ' in ' + path.split('/')[-1])
        if content != original:
            with open(path, 'wb') as f:
                f.write(content.encode('utf-8'))
            print('Saved: ' + path.split('/')[-1])
        else:
            print('No changes: ' + path.split('/')[-1])
    except Exception as e:
        print('Error ' + path + ': ' + str(e))

print('Done.')
