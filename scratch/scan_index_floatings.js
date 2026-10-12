const fs = require('fs');

const content = fs.readFileSync('index.html', 'utf-8');
const lines = content.split('\n');

lines.forEach((line, idx) => {
    if (line.includes('floating') || line.includes('fog-layer')) {
        console.log(`Line ${idx + 1}: ${line}`);
    }
});
