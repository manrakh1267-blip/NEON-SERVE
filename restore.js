const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log("Looking for git...");
const gitPaths = [
  'git',
  'C:\\Program Files\\Git\\cmd\\git.exe',
  'C:\\Program Files\\Git\\bin\\git.exe',
  'C:\\Program Files (x86)\\Git\\cmd\\git.exe',
  'C:\\Program Files (x86)\\Git\\bin\\git.exe',
];

let gitFound = null;
for (const p of gitPaths) {
  try {
    const out = execSync(`"${p}" --version`, { stdio: 'pipe' }).toString().strip();
    console.log(`Found git at ${p}: ${out}`);
    gitFound = p;
    break;
  } catch (e) {}
}

if (gitFound) {
  console.log(`Reverting index.html using ${gitFound}...`);
  try {
    execSync(`"${gitFound}" checkout index.html`);
    console.log("Reverted index.html successfully!");
  } catch (e) {
    console.error("Error reverting index.html:", e.message);
  }
} else {
  console.log("Git not found. Scanning transcript.jsonl for index.html contents...");
  const logDir = 'C:\\Users\\lenovo\\.gemini\\antigravity\\brain\\e45681c8-e71c-4701-b49c-bc3682c5a057\\.system_generated\\logs';
  const transcriptPath = path.join(logDir, 'transcript.jsonl');
  if (fs.existsSync(transcriptPath)) {
    console.log("Found transcript.jsonl! Parsing...");
    const content = fs.readFileSync(transcriptPath, 'utf8');
    const lines = content.split('\n');
    let originalLines = null;
    for (const line of lines) {
      if (!line.trim()) continue;
      try {
        const obj = JSON.parse(line);
        // Look for tool output that lists view_file of index.html
        if (obj.tool_calls) {
          for (const tc of obj.tool_calls) {
            if (tc.name === 'view_file' && tc.args && tc.args.AbsolutePath && tc.args.AbsolutePath.includes('index.html')) {
              console.log("Found view_file tool call in logs!");
            }
          }
        }
        // Let's look for our specific view_file step output
        if (obj.type === 'VIEW_FILE' && obj.status === 'DONE' && obj.content && obj.content.includes('Showing lines 90 to 160')) {
          console.log("Found matching view_file output in logs!");
        }
      } catch (e) {}
    }
  } else {
    console.log("transcript.jsonl not found.");
  }
}
