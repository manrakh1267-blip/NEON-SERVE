import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace SVG in Deep Cleaning
content = re.sub(
    r'(<div class="card-icon-wrap icon-cyan">\s*)<svg.*?</svg>(\s*</div>\s*<h3 class="card-title">Deep Cleaning)',
    r'\1<span style="font-size:32px; display:flex; align-items:center; justify-content:center; width:100%; height:100%;">✨</span>\2',
    content,
    flags=re.DOTALL
)

# Replace SVG in Plumbing
content = re.sub(
    r'(<div class="card-icon-wrap icon-green">\s*)<svg.*?</svg>(\s*</div>\s*<h3 class="card-title">Plumbing)',
    r'\1<span style="font-size:32px; display:flex; align-items:center; justify-content:center; width:100%; height:100%;">🔧</span>\2',
    content,
    flags=re.DOTALL
)

# Replace SVG in Electrical
content = re.sub(
    r'(<div class="card-icon-wrap icon-blue">\s*)<svg.*?</svg>(\s*</div>\s*<h3 class="card-title">Electrical)',
    r'\1<span style="font-size:32px; display:flex; align-items:center; justify-content:center; width:100%; height:100%;">⚡</span>\2',
    content,
    flags=re.DOTALL
)

# Replace SVG in Painting
content = re.sub(
    r'(<div class="card-icon-wrap icon-purple">\s*)<svg.*?</svg>(\s*</div>\s*<h3 class="card-title">Painting)',
    r'\1<span style="font-size:32px; display:flex; align-items:center; justify-content:center; width:100%; height:100%;">🎨</span>\2',
    content,
    flags=re.DOTALL
)

# Replace SVG in Carpentry
content = re.sub(
    r'(<div class="card-icon-wrap icon-amber">\s*)<svg.*?</svg>(\s*</div>\s*<h3 class="card-title">Carpentry)',
    r'\1<span style="font-size:32px; display:flex; align-items:center; justify-content:center; width:100%; height:100%;">🚪</span>\2',
    content,
    flags=re.DOTALL
)

# Replace SVG in AC Service
content = re.sub(
    r'(<div class="card-icon-wrap icon-cyan">\s*)<svg.*?</svg>(\s*</div>\s*<h3 class="card-title">AC Service)',
    r'\1<span style="font-size:32px; display:flex; align-items:center; justify-content:center; width:100%; height:100%;">❄️</span>\2',
    content,
    flags=re.DOTALL
)

# Add Relocation card
new_card = '''
        <article class="service-card tilt-card" id="service-relocation" tabindex="0" aria-label="Relocation Service" onclick="window.location.href='relocation.html'" style="cursor: pointer;">
          <div class="card-glow"></div>
          <div class="card-inner">
            <div class="card-icon-wrap icon-amber">
              <span style="font-size:32px; display:flex; align-items:center; justify-content:center; width:100%; height:100%;">🚚</span>
            </div>
            <h3 class="card-title">Residential Relocation</h3>
            <p class="card-desc">Home shifting, mini trucks, and professional labor for seamless relocation to your new place.</p>
            <div class="card-tags">
              <span class="tag">Transport</span>
              <span class="tag">Shifting</span>
            </div>
            <a href="relocation.html" class="card-cta">View Details →</a>
          </div>
        </article>
      </div>'''

content = content.replace('      </div>\n    </div>\n  </section>', new_card + '\n    </div>\n  </section>')

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Replaced emojis and added relocation card!")
