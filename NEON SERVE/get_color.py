from PIL import Image

img_path = r"c:\NEON SERVE\assets\promo-banner.png"

with Image.open(img_path) as img:
    img = img.convert("RGB")
    w, h = img.size
    # Sample the top-left corner (which should be the pure background of the photo)
    samples = []
    for x in range(5, 30):
        for y in range(5, 30):
            samples.append(img.getpixel((x, y)))
    avg_r = sum(s[0] for s in samples) // len(samples)
    avg_g = sum(s[1] for s in samples) // len(samples)
    avg_b = sum(s[2] for s in samples) // len(samples)
    print(f"Background color: rgb({avg_r}, {avg_g}, {avg_b})")
    print(f"Hex: #{avg_r:02x}{avg_g:02x}{avg_b:02x}")
