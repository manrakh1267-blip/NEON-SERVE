from PIL import Image, ImageFilter
import os

img_path = r"c:\NEON SERVE\assets\promo-banner.png"

with Image.open(img_path) as img:
    img = img.convert("RGBA")
    w, h = img.size

    # Step 1: Crop right side more to remove green border glow (~40px)
    img = img.crop((0, 0, w - 40, h))
    w, h = img.size

    # Step 2: Apply horizontal fade on left and right edges
    # so the floor/base lines blend seamlessly into the dark background
    from PIL import ImageDraw
    img_array = img.load()

    fade_width = 120  # how many pixels to fade on each side

    for x in range(fade_width):
        alpha_factor = x / fade_width  # 0 = fully transparent, 1 = full opacity
        for y in range(h):
            r, g, b, a = img_array[x, y]
            img_array[x, y] = (r, g, b, int(a * alpha_factor))

    for x in range(w - fade_width, w):
        alpha_factor = (w - x) / fade_width
        for y in range(h):
            r, g, b, a = img_array[x, y]
            img_array[x, y] = (r, g, b, int(a * alpha_factor))

    # Step 3: Fade bottom edge slightly so floor blends naturally
    fade_bottom = 30
    for y in range(h - fade_bottom, h):
        alpha_factor = (h - y) / fade_bottom
        for x in range(w):
            r, g, b, a = img_array[x, y]
            img_array[x, y] = (r, g, b, int(a * alpha_factor))

    img.save(img_path, "PNG")
    print(f"Done! Saved: {w}x{h}")
