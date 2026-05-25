const fs = require('fs');
const path = require('path');

const logDir = 'C:\\Users\\lenovo\\.gemini\\antigravity\\brain\\e45681c8-e71c-4701-b49c-bc3682c5a057\\.system_generated\\logs';
const transcriptPath = path.join(logDir, 'transcript.jsonl');

if (fs.existsSync(transcriptPath)) {
  const content = fs.readFileSync(transcriptPath, 'utf8');
  const lines = content.split('\n');
  console.log(`Scanning ${lines.length} lines for view_file...`);
  
  for (let idx = 0; idx < lines.length; idx++) {
    const line = lines[idx].trim();
    if (!line) continue;
    try {
      const obj = JSON.parse(line);
      
      // Look for a completed tool call or tool response that viewed index.html
      // Let's check obj.tool_calls
      if (obj.tool_calls) {
        for (const tc of obj.tool_calls) {
          if (tc.name === 'view_file' && tc.args && tc.args.AbsolutePath && tc.args.AbsolutePath.includes('index.html')) {
            console.log(`Step ${idx}: tool call view_file on index.html, args:`, JSON.stringify(tc.args));
            if (tc.output) {
              console.log(`  Output length: ${tc.output.length}`);
              if (tc.output.includes('Select your portal') && tc.output.length > 30000) {
                console.log(`  -> THIS IS A FULL OR LARGE VIEW OF index.html!`);
                fs.writeFileSync(`recovered_from_step_${idx}.html`, tc.output);
                console.log(`  Saved to recovered_from_step_${idx}.html`);
              }
            }
          }
        }
      }
      
      // Let's also check if the step is of type VIEW_FILE and has target index.html
      if (obj.type === 'VIEW_FILE' && obj.status === 'DONE' && obj.content) {
         if (obj.content.includes('Select your portal') && obj.content.length > 30000) {
             console.log(`Step ${idx}: VIEW_FILE type step contains Select your portal and length ${obj.content.length}`);
             fs.writeFileSync(`recovered_from_step_${idx}.html`, obj.content);
             console.log(`  Saved to recovered_from_step_${idx}.html`);
         }
      }
      
    } catch (e) {}
  }
}
