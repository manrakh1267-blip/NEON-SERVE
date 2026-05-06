import sys

path = r'c:\NEON SERVE\booking.js'

# Read raw bytes from disk
with open(path, 'rb') as f:
    raw_bytes = f.read()

# The file content appears to be UTF-8 bytes that were interpreted as Latin-1,
# then re-encoded as UTF-8 (double-encoding). We need to reverse this.

# Step 1: Decode raw bytes as UTF-8 to get the double-encoded string
try:
    step1 = raw_bytes.decode('utf-8')
    print(f"Step 1 (UTF-8 decode) - first 200 chars: {repr(step1[:200])}")
except Exception as e:
    print(f"UTF-8 decode failed: {e}")
    sys.exit(1)

# Step 2: Re-encode as Latin-1 to get back the original UTF-8 bytes
try:
    original_utf8_bytes = step1.encode('latin-1')
    print(f"\nStep 2 (Latin-1 re-encode) - first 20 hex bytes: {original_utf8_bytes[:20].hex()}")
except Exception as e:
    print(f"Latin-1 encode failed: {e}")
    sys.exit(1)

# Step 3: Decode those bytes as UTF-8 to get the final clean content
try:
    fixed = original_utf8_bytes.decode('utf-8')
    print(f"\nStep 3 (UTF-8 decode) - first 200 chars: {repr(fixed[:200])}")
except Exception as e:
    print(f"Second UTF-8 decode failed: {e}")
    sys.exit(1)

# Write out clean UTF-8
with open(path, 'w', encoding='utf-8', newline='') as f:
    f.write(fixed)

print(f"\nDone! File fixed. Original size: {len(raw_bytes)} bytes, Fixed size: {len(fixed.encode('utf-8'))} bytes")
