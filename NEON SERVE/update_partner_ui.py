with open('c:\\NEON SERVE\\serviceman.html', 'r', encoding='utf-8') as f:
    html = f.read()

if 'partner-ui-logic' not in html:
    logic = '''
    <script id="partner-ui-logic">
      document.addEventListener('DOMContentLoaded', () => {
        const smUser = JSON.parse(localStorage.getItem('ns_sm_user') || '{}');
        if (smUser.spec === 'Partner') {
          document.title = 'Service Partner Dashboard | NeonServe';
          
          // Replace 5% commission text
          const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
          let node;
          while (node = walker.nextNode()) {
              if (node.nodeValue.includes('5% commission')) {
                  node.nodeValue = node.nodeValue.replace(/5% commission/g, '15% commission');
              }
          }

          // Replace Serviceman Portal badge
          const badge = document.querySelector('.portal-badge');
          if (badge && badge.innerHTML.includes('Serviceman Portal')) {
              badge.innerHTML = badge.innerHTML.replace('Serviceman Portal', 'Service Partner Portal');
          }
          
          // Replace headers
          document.querySelectorAll('.app-title span, h1').forEach(el => {
            if (el.textContent.includes('Serviceman')) {
              el.textContent = el.textContent.replace('Serviceman', 'Service Partner');
            }
          });
        }
      });
    </script>
</body>
'''
    html = html.replace('</body>', logic)
    with open('c:\\NEON SERVE\\serviceman.html', 'w', encoding='utf-8') as f:
        f.write(html)
    print("Updated serviceman.html")
else:
    print("Logic already exists")
