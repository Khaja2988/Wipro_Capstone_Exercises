// Exercise 5: Demonstrates Node modules, Buffers, Streams, and File System (fs)
const fs = require('fs');
const path = require('path');

console.log('=== 1. Node Modules ===');
const outFile = path.join(__dirname, 'sample-output.txt');
console.log('Resolved path using built-in `path` module:', outFile);

console.log('\n=== 2. Buffers ===');
const buf = Buffer.from('Wipro TalentNext - Student Management', 'utf8');
console.log('Buffer length (bytes):', buf.length);
console.log('Buffer hex preview:', buf.subarray(0, 12).toString('hex'));
console.log('Buffer decoded text:', buf.toString('utf8'));

console.log('\n=== 3. File System (fs) ===');
fs.writeFileSync(outFile, `${buf.toString('utf8')}\nWritten at: ${new Date().toISOString()}\n`);
console.log('File written successfully!');

console.log('\n=== 4. Streams (Readable Stream) ===');
const stream = fs.createReadStream(outFile, { encoding: 'utf8' });
stream.on('data', (chunk) => {
  console.log('Stream chunk received:\n' + chunk.trim());
});
stream.on('end', () => {
  console.log('Stream finished reading file.');
});
