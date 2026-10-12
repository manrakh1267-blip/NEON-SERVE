const fs = require('fs');

const content = fs.readFileSync('index.html', 'utf-8');
const lines = content.split('\n');

const keywords = ['glow', 'blur', 'orb', 'blob', 'bg-', 'background-', 'shape', 'gradient'];
console.log("Searching for background glows/decorations in index.html:");
lines.forEach((line, idx) => {
    const match = keywords.some(k => line.toLowerCase().includes(k.toLowerCase()));
    if (match) {
        console.log(`Line ${idx + 1}: ${line.trim()}`);
    }
});
