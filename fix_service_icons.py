import re

with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()

img_style = 'width:100%;height:100%;object-fit:contain;border-radius:12px;'

replacements = [
    # (article_id, old_emoji_in_span, icon_filename, alt_text)
    ('service-deep-cleaning', r'✨', 'deep-cleaning.png', 'Deep Cleaning'),
    ('service-refrigerator',  r'🧊', 'refrigerator.png',  'Refrigerator Repair'),
    ('service-ac',            r'❄️', 'ac-service.png',    'AC Service'),
    ('service-relocation',    r'🚚', 'relocation.png',     'Relocation'),
]

for (article_id, emoji, filename, alt) in replacements:
    # Match the span with the emoji inside the article
    pattern = (
        r'(id="' + article_id + r'"[^>]*>.*?<div class="card-icon-wrap [^"]+">)\s*'
        r'<span[^>]*>' + emoji + r'</span>\s*'
        r'(</div>)'
    )
    replacement = (
        r'\1\n              '
        f'<img src="assets/icons/{filename}" alt="{alt}" style="{img_style}" />'
        r'\n            \2'
    )
    new_html = re.sub(pattern, replacement, html, count=1, flags=re.DOTALL)
    if new_html != html:
        print(f'  Replaced icon for: {article_id}')
        html = new_html
    else:
        print(f'  WARNING: No match found for: {article_id}')

# Also add Solar card if not present
if 'service-solar' not in html:
    solar_card = '''
        <article class="service-card tilt-card" id="service-solar" tabindex="0" aria-label="Solar Installation" onclick="window.location.href='booking.html'" style="cursor: pointer;">
          <div class="card-glow"></div>
          <div class="card-inner">
            <div class="card-icon-wrap icon-amber" style="background:transparent;border:none;padding:0;overflow:hidden;">
              <img src="assets/icons/solar.png" alt="Solar Installation" style="width:100%;height:100%;object-fit:contain;border-radius:12px;" />
            </div>
            <h3 class="card-title">Solar Installation</h3>
            <p class="card-desc">Rooftop solar panel installation, wiring, inverter setup, and government subsidy assistance.</p>
            <div class="card-tags">
              <span class="tag">Green Energy</span>
              <span class="tag">Installation</span>
            </div>
            <a href="booking.html" class="card-cta">Book Now →</a>
          </div>
        </article>
'''
    # Insert before </div> that closes services-grid
    html = html.replace('      </div>\n    </div>\n  </section>\n\n  <!-- ========== HOW IT WORKS',
                         solar_card + '      </div>\n    </div>\n  </section>\n\n  <!-- ========== HOW IT WORKS', 1)
    print('  Added Solar card')

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(html)

print('Done!')
