const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

const targetIds = [
  'service-deep-cleaning',
  'service-refrigerator',
  'service-ac',
  'service-relocation',
  'service-plumbing',
  'service-geyser',
  'service-ro'
];

const styleAttr = 'style="background:transparent;border:none;padding:0;overflow:hidden;"';

for (const id of targetIds) {
  // Group 1: article open tag and preceding card content
  // Group 2: <div class="card-icon-wrap ...
  // Group 3: >
  const articleRegex = new RegExp(
    `(<article[^>]*?id="${id}"[\\s\\S]*?)(<div class="card-icon-wrap [^>]*)(>)`,
    'i'
  );
  
  const before = html;
  html = html.replace(articleRegex, (match, p1, p2, p3) => {
    if (p2.includes('style=')) {
      // It already has a style attribute in the card-icon-wrap tag itself
      return match;
    }
    return `${p1}${p2} ${styleAttr}${p3}`;
  });
  
  if (html !== before) {
    console.log(`✓ Removed boundary style for: ${id}`);
  } else {
    console.log(`✗ No change or already styled: ${id}`);
  }
}

fs.writeFileSync('index.html', html, 'utf8');
console.log('\nBoundaries successfully removed in index.html!');
