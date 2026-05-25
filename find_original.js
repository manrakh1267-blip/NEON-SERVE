const fs = require('fs');
const path = require('path');

const logDir = 'C:\\Users\\lenovo\\.gemini\\antigravity\\brain\\e45681c8-e71c-4701-b49c-bc3682c5a057\\.system_generated\\logs';
const transcriptPath = path.join(logDir, 'transcript.jsonl');

if (fs.existsSync(transcriptPath)) {
  const content = fs.readFileSync(transcriptPath, 'utf8');
  const lines = content.split('\n');
  console.log(`Total log lines: ${lines.length}`);
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    try {
      const obj = JSON.parse(line);
      
      // Let's search inside the log object recursively for any string that contains "Select your portal" and "Customer" and "Serviceman"
      // because that is inside index.html's dropdown!
      const str = JSON.stringify(obj);
      if (str.includes('Select your portal') && str.includes('customer-login.html') && str.includes('serviceman-login.html')) {
        console.log(`Found candidate log step ${i}!`);
        
        // Let's look for large strings inside this object
        const findLargeStrings = (val) => {
          if (typeof val === 'string') {
            if (val.includes('Select your portal') && val.includes('customer-login.html') && val.length > 5000) {
              console.log(`Found matching string of length ${val.length}!`);
              fs.writeFileSync('index_recovered.html', val);
              console.log("Saved to index_recovered.html!");
            }
          } else if (typeof val === 'object' && val !== null) {
            for (const key in val) {
              findLargeStrings(val[key]);
            }
          }
        };
        findLargeStrings(obj);
      }
    } catch (e) {}
  }
} else {
  console.log("Transcript not found.");
}
