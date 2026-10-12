const fs = require('fs');

try {
    const content = fs.readFileSync('serviceman.html', 'utf-8');
    const hasScript = content.includes('data-theme') || content.includes('localStorage.getItem');
    console.log("serviceman.html has theme script:", hasScript);
    if (hasScript) {
        // print matching part
        const lines = content.split('\n');
        lines.forEach((line, idx) => {
            if (line.includes('localStorage') || line.includes('theme')) {
                console.log(`Line ${idx+1}: ${line.trim()}`);
            }
        });
    }
} catch (e) {
    console.log("Error checking serviceman.html:", e.message);
}
