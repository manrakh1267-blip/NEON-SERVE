const fs = require('fs');

const content = fs.readFileSync('dashboard.js', 'utf-8');

function findSnippet(keyword, linesAround = 15) {
    const lines = content.split('\n');
    console.log(`=== Snippets in JS for "${keyword}" ===`);
    lines.forEach((line, idx) => {
        if (line.includes(keyword)) {
            console.log(`Line ${idx + 1}: ${line.trim()}`);
            console.log(lines.slice(Math.max(0, idx - 4), idx + linesAround).join('\n'));
            console.log('---\n');
        }
    });
}

findSnippet('Case assigned');
findSnippet('NeonServe Safety');
findSnippet('cust-chat-messages');
