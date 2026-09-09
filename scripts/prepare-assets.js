const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, '..', '.vercel', 'output', 'static');
const targetFile = path.join(targetDir, '.assetsignore');

try {
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }
  fs.writeFileSync(targetFile, '_worker.js\n', 'utf8');
  console.log('[prepare-assets] Successfully wrote .assetsignore to ' + targetFile);
} catch (err) {
  console.error('[prepare-assets] Error writing .assetsignore:', err);
}
