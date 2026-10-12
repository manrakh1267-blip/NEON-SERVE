const fs = require('fs');
const path = require('path');

const files = fs.readdirSync('.');
const interestingFiles = files.filter(f => f.endsWith('.html') || f.endsWith('.css'));

const modifiedRecently = [];
const now = Date.now();
const sevenDays = 7 * 24 * 60 * 60 * 1000;

interestingFiles.forEach(file => {
    try {
        const stats = fs.statSync(file);
        const age = now - stats.mtimeMs;
        if (age < sevenDays) {
            modifiedRecently.push({ file, mtime: stats.mtime });
        }
    } catch (e) {
        console.log(`Error reading stats for ${file}: ${e.message}`);
    }
});

modifiedRecently.sort((a, b) => b.mtime - a.mtime);

console.log("FILES MODIFIED RECENTLY (TO COMMIT AND PUSH):");
modifiedRecently.forEach(item => {
    console.log(`  - ${item.file}  (Modified: ${item.mtime.toLocaleString()})`);
});
