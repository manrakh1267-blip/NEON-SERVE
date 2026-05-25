const fs = require('fs');
const path = require('path');

const logDir = 'C:\\Users\\lenovo\\.gemini\\antigravity\\brain\\e45681c8-e71c-4701-b49c-bc3682c5a057\\.system_generated\\logs';
const transcriptPath = path.join(logDir, 'transcript.jsonl');

if (fs.existsSync(transcriptPath)) {
  const content = fs.readFileSync(transcriptPath, 'utf8');
  const lines = content.split('\n');
  const obj = JSON.parse(lines[2614].trim());
  console.log("Keys of step 2614:", Object.keys(obj));
  console.log("Type:", obj.type);
  console.log("Status:", obj.status);
  console.log("Source:", obj.source);
  
  // Recursively search for any string that contains "Select your portal" and "Customer" and write it!
  const dumpStrings = (val, p) => {
    if (typeof val === 'string') {
      if (val.includes('Select your portal') && val.includes('customer-login.html') && val.length > 10000) {
        console.log(`Found matching string of length ${val.length} at path ${p}!`);
        fs.writeFileSync('index_recovered.html', val);
        console.log("Saved to index_recovered.html!");
      }
    } else if (typeof val === 'object' && val !== null) {
      for (const key in val) {
        dumpStrings(val[key], p + '.' + key);
      }
    }
  };
  dumpStrings(obj, 'obj');
}
