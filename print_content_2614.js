const fs = require('fs');
const path = require('path');

const logDir = 'C:\\Users\\lenovo\\.gemini\\antigravity\\brain\\e45681c8-e71c-4701-b49c-bc3682c5a057\\.system_generated\\logs';
const transcriptPath = path.join(logDir, 'transcript.jsonl');

if (fs.existsSync(transcriptPath)) {
  const content = fs.readFileSync(transcriptPath, 'utf8');
  const lines = content.split('\n');
  const obj = JSON.parse(lines[2614].trim());
  console.log("obj.content length:", obj.content ? obj.content.length : 'undefined');
  if (obj.content) {
    console.log("Snippet:", obj.content.substring(0, 1000));
    fs.writeFileSync('step_2614_content.txt', obj.content);
  }
}
