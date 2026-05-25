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
  // We want to find the card with this id, and modify its first <div class="card-icon-wrap ..."> inside it
  const regex = new RegExp(
    `(id="${id}"[\\s\\S]*?<div class="card-icon-wrap [^"]+")(>)`,
    'g'
  );
  
  const before = html;
  html = html.replace(regex, (match, p1, p2) => {
    // If it already has an inline style, don't duplicate it
    if (p1.includes('style=')) {
      return match;
    }
    return `${p1} ${styleAttr}${p2}`;
  });
  
  if (html !== before) {
    console.log(`✓ Removed boundary style for: ${id}`);
  } else {
    console.log(`✗ No change or already styled: ${id}`);
  }
}

fs.writeFileSync('index.html', html, 'utf8');
console.log('\nBoundaries successfully removed in index.html!');
