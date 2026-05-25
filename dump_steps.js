const fs = require('fs');
const path = require('path');

const logDir = 'C:\\Users\\lenovo\\.gemini\\antigravity\\brain\\e45681c8-e71c-4701-b49c-bc3682c5a057\\.system_generated\\logs';
const transcriptPath = path.join(logDir, 'transcript.jsonl');

if (fs.existsSync(transcriptPath)) {
  const content = fs.readFileSync(transcriptPath, 'utf8');
  const lines = content.split('\n');
  const targetIndices = [2672, 2692];
  for (const idx of targetIndices) {
    if (idx < lines.length) {
      const line = lines[idx].trim();
      if (!line) continue;
      try {
        const obj = JSON.parse(line);
        console.log(`\n--- STEP ${idx} ---`);
        console.log("Keys:", Object.keys(obj));
        if (obj.tool_calls) {
          console.log("Tool calls count:", obj.tool_calls.length);
          for (let tc of obj.tool_calls) {
            console.log("  Tool Name:", tc.name);
            console.log("  Args keys:", Object.keys(tc.args || {}));
            if (tc.output) {
               console.log("  Output length:", tc.output.length);
               // Let's check if output has what we want
               if (tc.output.includes('Select your portal')) {
                 console.log("  OUTPUT CONTAINS SELECT PORTAL!");
                 fs.writeFileSync(`step_${idx}_output.txt`, tc.output);
                 console.log(`Saved step_${idx}_output.txt`);
               }
            }
          }
        }
        if (obj.output) {
          console.log("Step output length:", obj.output.length);
          if (obj.output.includes('Select your portal')) {
             fs.writeFileSync(`step_${idx}_output.txt`, obj.output);
             console.log(`Saved step_${idx}_output.txt`);
          }
        }
      } catch (e) {
        console.log("Error parsing line", idx, e.message);
      }
    }
  }
}
