import re

with open('booking.js', 'r', encoding='utf-8') as f:
    c = f.read()

old_str = r'(address:\s*CS\.address,)'
new_str = r'\1\n        dropAddress:   CS.dropAddress,\n        dropCity:      CS.dropCity,\n        dropState:     CS.dropState,\n        dropPincode:   CS.dropPincode,'

c = re.sub(old_str, new_str, c)

with open('booking.js', 'w', encoding='utf-8') as f:
    f.write(c)

print("booking.js payload patched via python.")
