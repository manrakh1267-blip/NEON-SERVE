from PIL import Image

img_path = r"c:\NEON SERVE\assets\promo-banner.png"

with Image.open(img_path) as img:
    img = img.convert("RGBA")
    w, h = img.size

    # Composite onto the site's dark background color #050810
    bg = Image.new("RGBA", (w, h), (5, 8, 16, 255))
    combined = Image.alpha_composite(bg, img)

    # Save as PNG (fully opaque, no transparency fog)
    final = combined.convert("RGB")
    final.save(img_path, "PNG")
    print(f"Done! Fog removed. Size: {w}x{h}")
