const fs = require('fs');
const path = require('path');

const logDir = 'C:\\Users\\lenovo\\.gemini\\antigravity\\brain\\e45681c8-e71c-4701-b49c-bc3682c5a057\\.system_generated\\logs';
const transcriptPath = path.join(logDir, 'transcript.jsonl');

if (fs.existsSync(transcriptPath)) {
  const content = fs.readFileSync(transcriptPath, 'utf8');
  const lines = content.split('\n');
  const obj = JSON.parse(lines[2613].trim());
  console.log("Keys of step 2613:", Object.keys(obj));
  console.log("Type:", obj.type);
  console.log("Status:", obj.status);
  
  if (obj.tool_calls) {
    for (let tc of obj.tool_calls) {
      console.log("  Tool Name:", tc.name);
      console.log("  Tool keys:", Object.keys(tc));
      // Let's dump all keys and value lengths
      for (const k in tc) {
        if (typeof tc[k] === 'string') {
          console.log(`    ${k} length: ${tc[k].length}`);
        } else {
          console.log(`    ${k} type: ${typeof tc[k]}`);
        }
      }
      // Let's search inside tc for any large content
      // Let's recursively search for the content
      const dumpStrings = (val, path) => {
        if (typeof val === 'string') {
          if (val.includes('Select your portal') && val.length > 10000) {
            console.log(`Found matching string of length ${val.length} at path ${path}!`);
            fs.writeFileSync('index_recovered.html', val);
            console.log("Saved to index_recovered.html!");
          }
        } else if (typeof val === 'object' && val !== null) {
          for (const key in val) {
            dumpStrings(val[key], path + '.' + key);
          }
        }
      };
      dumpStrings(tc, 'tc');
    }
  }
}
