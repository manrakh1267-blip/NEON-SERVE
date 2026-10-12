import os
import re

html_files = [f for f in os.listdir('.') if f.endswith('.html')]
css_files = [f for f in os.listdir('.') if f.endswith('.css')]

print("HTML FILES:")
for html in html_files:
    try:
        with open(html, 'r', encoding='utf-8') as f:
            content = f.read()
            # Find floating divs or canvases
            floatings = re.findall(r'class="[^"]*(?:floating|fog|canvas)[^"]*"', content)
            cards = re.findall(r'class="[^"]*(?:card|glass|chip)[^"]*"', content)
            if floatings or cards:
                print(f"  {html}:")
                if floatings:
                    print(f"    Floatings found: {set(floatings)}")
                if cards:
                    # sample a few cards
                    print(f"    Cards found: {list(set(cards))[:5]}")
    except Exception as e:
        print(f"  Error reading {html}: {e}")

print("\nCSS FILES:")
for css in css_files:
    try:
        with open(css, 'r', encoding='utf-8') as f:
            content = f.read()
            has_light = '[data-theme="light"]' in content
            print(f"  {css}: has [data-theme=\"light\"]: {has_light}")
    except Exception as e:
        print(f"  Error reading {css}: {e}")
