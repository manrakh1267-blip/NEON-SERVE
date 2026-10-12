const fs = require('fs');

const content = fs.readFileSync('dashboard.html', 'utf-8');

function findSnippet(keyword, linesAround = 15) {
    const lines = content.split('\n');
    console.log(`=== Snippets for "${keyword}" ===`);
    lines.forEach((line, idx) => {
        if (line.includes(keyword)) {
            console.log(`Line ${idx + 1}: ${line.trim()}`);
            console.log(lines.slice(Math.max(0, idx - 4), idx + linesAround).join('\n'));
            console.log('---\n');
        }
    });
}

findSnippet('table');
findSnippet('chat-header');
findSnippet('chat-input');
findSnippet('message');
