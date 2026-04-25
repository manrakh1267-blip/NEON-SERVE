files = [
    'c:/NEON SERVE/admin.html',
    'c:/NEON SERVE/serviceman.html',
    'c:/NEON SERVE/serviceman.js',
    'c:/NEON SERVE/admin.js',
    'c:/NEON SERVE/dashboard.js',
    'c:/NEON SERVE/dashboard.html',
]

# Broken multi-byte sequences mapped to correct Unicode characters
replacements = [
    (b'\xe2\x80\xa6', '\u2026'.encode('utf-8')),   # ellipsis
    (b'\xe2\x86\x92', '\u2192'.encode('utf-8')),   # right arrow
    (b'\xef\xbf\xbd', b''),                        # replacement char (junk)
]

for path in files:
    try:
        with open(path, 'rb') as f:
            raw = f.read()
        original = raw
        for bad_bytes, good_bytes in replacements:
            raw = raw.replace(bad_bytes, good_bytes)
        if raw != original:
            with open(path, 'wb') as f:
                f.write(raw)
            print('Fixed: ' + path)
        else:
            print('Clean: ' + path)
    except Exception as e:
        print('Error ' + path + ': ' + str(e))

print('Done.')
