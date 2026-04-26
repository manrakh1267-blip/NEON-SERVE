from PIL import Image
import os

img_path = r"c:\NEON SERVE\assets\promo-banner.png"
if os.path.exists(img_path):
    with Image.open(img_path) as img:
        width, height = img.size
        # The glowing border is quite prominent, let's crop 18 pixels from all sides.
        crop_amount = 18
        left = crop_amount
        top = crop_amount
        right = width - crop_amount
        bottom = height - crop_amount
        cropped_img = img.crop((left, top, right, bottom))
        cropped_img.save(img_path)
    print("Cropped successfully!")
else:
    print("File not found.")
