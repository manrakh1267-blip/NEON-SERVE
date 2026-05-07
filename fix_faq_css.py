content = open(r'c:\NEON SERVE\styles.css', 'r', encoding='utf-8').read()

# 1. Remove stray standalone .faq-answer { max-height: 500px; } rule
content = content.replace('.faq-answer { max-height: 500px; }', '', 1)

# 2. Restyle the .faq-answer block — subtle cyan tint, clearly different from question
old_block = (
    '.faq-answer {\n'
    '  overflow: hidden;\n'
    '  transition: max-height 0.45s cubic-bezier(0.4,0,0.2,1);\n'
    '  background: rgba(255,255,255,0.03);\n'
    '  border-top: 1px solid rgba(255,255,255,0.06);\n'
    '}\n'
    '[data-theme="light"] .faq-answer { background: rgba(0,0,0,0.02); }\n'
    '.faq-answer p {\n'
    '  padding: 18px 24px 22px;\n'
    '  margin: 0;\n'
    '  font-size: 0.95rem;\n'
    '  color: var(--text-secondary);\n'
    '  line-height: 1.7;\n'
    '}'
)
new_block = (
    '.faq-answer {\n'
    '  overflow: hidden;\n'
    '  background: rgba(0, 245, 255, 0.04);\n'
    '  border-top: 1px solid rgba(0, 245, 255, 0.12);\n'
    '}\n'
    '[data-theme="light"] .faq-answer { background: rgba(0,0,0,0.02); }\n'
    '.faq-answer p {\n'
    '  padding: 16px 26px 20px;\n'
    '  margin: 0;\n'
    '  font-size: 0.875rem;\n'
    '  font-weight: 400;\n'
    '  color: #8b97a9;\n'
    '  line-height: 1.85;\n'
    '  letter-spacing: 0.015em;\n'
    '}'
)
if old_block in content:
    content = content.replace(old_block, new_block)
    print("Replaced faq-answer block")
else:
    print("WARN: faq-answer block not found exactly")

# 3. Make question bold white to contrast with the muted answer
old_q = '  font-size: 1.1rem;\n  font-weight: 600;\n  color: var(--text-primary);'
new_q = '  font-size: 1rem;\n  font-weight: 700;\n  color: #ffffff;'
if old_q in content:
    content = content.replace(old_q, new_q)
    print("Updated faq-question font")
else:
    print("WARN: faq-question font rule not found")

open(r'c:\NEON SERVE\styles.css', 'w', encoding='utf-8').write(content)
print('Done')
