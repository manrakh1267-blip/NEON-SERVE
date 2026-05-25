const fs = require('fs');
const path = require('path');

const logDir = 'C:\\Users\\lenovo\\.gemini\\antigravity\\brain\\e45681c8-e71c-4701-b49c-bc3682c5a057\\.system_generated\\logs';
const transcriptPath = path.join(logDir, 'transcript.jsonl');

if (fs.existsSync(transcriptPath)) {
  const content = fs.readFileSync(transcriptPath, 'utf8');
  const lines = content.split('\n');
  console.log(`Total log lines: ${lines.length}`);
  
  let matchCount = 0;
  for (let idx = 0; idx < lines.length; idx++) {
    const line = lines[idx].trim();
    if (!line) continue;
    try {
      const obj = JSON.parse(line);
      
      const checkVal = (val, pathStr) => {
        if (typeof val === 'string') {
          if (val.includes('Select your portal') && val.includes('customer-login.html') && val.length > 20000) {
            console.log(`FOUND IT! Step ${idx}, Path: ${pathStr}, Length: ${val.length}`);
            fs.writeFileSync(`index_recovered_${idx}.html`, val);
            console.log(`Saved to index_recovered_${idx}.html`);
            matchCount++;
          }
        } else if (typeof val === 'object' && val !== null) {
          for (const key in val) {
            checkVal(val[key], pathStr + '.' + key);
          }
        }
      };
      
      checkVal(obj, 'obj');
    } catch (e) {}
  }
  console.log(`Done scanning! Matches found: ${matchCount}`);
} else {
  console.log("Transcript not found.");
}
