const fs = require('fs');

const cssFiles = ['styles.css', 'dashboard.css', 'booking.css', 'serviceman.css', 'admin.css', 'hostel.css'];

cssFiles.forEach(file => {
    console.log(`=========================================`);
    console.log(`FILE: ${file}`);
    console.log(`=========================================`);
    try {
        const content = fs.readFileSync(file, 'utf-8');
        const lines = content.split('\n');
        
        let inLightBlock = false;
        let braceCount = 0;
        let blockLines = [];
        
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            if (line.includes('[data-theme="light"]')) {
                inLightBlock = true;
                braceCount = 0;
            }
            
            if (inLightBlock) {
                blockLines.push(`${i+1}: ${line}`);
                const openBraces = (line.match(/\{/g) || []).length;
                const closeBraces = (line.match(/\}/g) || []).length;
                braceCount += openBraces - closeBraces;
                
                // If we found a selector and processed it, or brace count drops back to 0
                if (line.includes('}') && braceCount <= 0) {
                    // Let's keep looking if there are adjacent light selectors
                    if (i + 1 < lines.length && !lines[i+1].includes('[data-theme="light"]') && !lines[i+1].trim().startsWith('.')) {
                        inLightBlock = false;
                        console.log(blockLines.join('\n'));
                        console.log('...\n');
                        blockLines = [];
                    }
                }
            }
        }
        if (blockLines.length > 0) {
            console.log(blockLines.join('\n'));
        }
    } catch (e) {
        console.log(`Error reading ${file}: ${e.message}`);
    }
});
