const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

function getGitObject(sha) {
  const dir = sha.slice(0, 2);
  const file = sha.slice(2);
  const objPath = path.join('.git', 'objects', dir, file);
  if (!fs.existsSync(objPath)) {
    throw new Error(`Git object not found at ${objPath}`);
  }
  const compressed = fs.readFileSync(objPath);
  const decompressed = zlib.unzipSync(compressed);
  
  // Format is "blob <size>\0<content>"
  const nullIndex = decompressed.indexOf(0);
  if (nullIndex === -1) {
    return decompressed.toString('utf8');
  }
  return decompressed.slice(nullIndex + 1).toString('utf8');
}

// Let's read .git/index to find the sha of index.html
// The git index file format:
// Header: 12 bytes ("DIRC", version, number of entries)
// For each entry:
//   ctime (8 bytes), mtime (8 bytes), dev (4 bytes), ino (4 bytes), mode (4 bytes), uid (4 bytes), gid (4 bytes), file size (4 bytes)
//   SHA-1 (20 bytes)
//   flags (2 bytes)
//   path name (null terminated or padded to 8 bytes boundary)
function findIndexHtmlSha() {
  const indexPath = path.join('.git', 'index');
  if (!fs.existsSync(indexPath)) {
    throw new Error("Git index not found");
  }
  const buf = fs.readFileSync(indexPath);
  
  const signature = buf.slice(0, 4).toString();
  if (signature !== 'DIRC') {
    throw new Error("Invalid git index signature");
  }
  
  const version = buf.readUInt32BE(4);
  const numEntries = buf.readUInt32BE(8);
  console.log(`Git index version: ${version}, Entries: ${numEntries}`);
  
  let pos = 12;
  for (let i = 0; i < numEntries; i++) {
    if (pos >= buf.length) break;
    
    // ctime, mtime, dev, ino, mode, uid, gid, file size: 62 bytes total before SHA-1
    // Wait, let's look at standard offset:
    // ctime: 8 bytes
    // mtime: 8 bytes
    // dev: 4 bytes
    // ino: 4 bytes
    // mode: 4 bytes
    // uid: 4 bytes
    // gid: 4 bytes
    // size: 4 bytes
    // total metadata: 8 + 8 + 4 + 4 + 4 + 4 + 4 + 4 = 40 bytes!
    const shaPos = pos + 40;
    const shaBin = buf.slice(shaPos, shaPos + 20);
    const shaHex = shaBin.toString('hex');
    
    const flags = buf.readUInt16BE(shaPos + 20);
    const pathLen = flags & 0x0FFF;
    
    let pathStart = shaPos + 22;
    let pathEnd = pathStart + pathLen;
    const entryPath = buf.slice(pathStart, pathEnd).toString('utf8');
    
    if (entryPath === 'index.html') {
      console.log(`Found index.html in git index! SHA-1: ${shaHex}`);
      return shaHex;
    }
    
    // Parse next entry. Entry size is padded to 8-byte boundary relative to index start (or offset)
    // Actually, in git index v2, entry length = 62 + pathLen + padding to 8-byte boundary
    // Let's compute entry size:
    const entryLenWithoutPadding = 40 + 20 + 2 + pathLen;
    // Padding is 1-8 null bytes to align the entry length (from the start of the entry) to a multiple of 8 bytes.
    const entryLen = Math.ceil((entryLenWithoutPadding + 1) / 8) * 8;
    pos += entryLen;
  }
  
  // If we couldn't parse the index (e.g. version 3 or 4 or different padding), let's fallback to searching
  // .git/logs/HEAD to get the latest commit hash, then parse the commit object, then parse the tree!
  throw new Error("Could not find index.html entry in git index");
}

try {
  const sha = findIndexHtmlSha();
  const content = getGitObject(sha);
  fs.writeFileSync('index_recovered.html', content);
  console.log("Successfully recovered original index.html into index_recovered.html!");
} catch (e) {
  console.error("Failed to recover using index file:", e.message);
  
  // Fallback: Let's search all blob files in .git/objects/ to find a blob that starts with "<!DOCTYPE html>" and contains "NeonServe"
  console.log("Fallback: Scanning .git/objects directory for index.html blob...");
  try {
    const objectsDir = path.join('.git', 'objects');
    const dirs = fs.readdirSync(objectsDir);
    let found = false;
    for (const d of dirs) {
      if (d.length !== 2) continue;
      const subpath = path.join(objectsDir, d);
      const files = fs.readdirSync(subpath);
      for (const f of files) {
        const sha = d + f;
        try {
          const content = getGitObject(sha);
          if (content.includes('<!DOCTYPE html>') && content.includes('NeonServe') && content.includes('customer-login.html') && content.length > 40000) {
            console.log(`Found index.html blob! SHA-1: ${sha}, Length: ${content.length}`);
            fs.writeFileSync('index_recovered.html', content);
            console.log("Successfully recovered original index.html into index_recovered.html!");
            found = true;
            break;
          }
        } catch (err) {}
      }
      if (found) break;
    }
  } catch (err) {
    console.error("Fallback scan failed:", err.message);
  }
}
