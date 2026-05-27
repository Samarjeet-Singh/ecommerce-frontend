const fs = require('fs');
const path = require('path');

function stripComments(content) {
  // Remove /* */ block comments (including multiline)
  content = content.replace(/\/\*[\s\S]*?\*\//g, '');
  // Remove // line comments
  content = content.replace(/\/\/.*$/gm, '');
  // Remove JSX comments {/* ... */}
  content = content.replace(/\{\s*\/\*[^]*?\*\/\s*\}/g, '');
  return content;
}

function processFile(filePath) {
  const ext = path.extname(filePath);
  if (!['.tsx', '.ts', '.js', '.jsx', '.css'].includes(ext)) return;
  const original = fs.readFileSync(filePath, 'utf8');
  const stripped = stripComments(original);
  if (original !== stripped) {
    fs.writeFileSync(filePath, stripped, 'utf8');
    console.log('Stripped comments from', filePath);
  }
}

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath);
    } else {
      processFile(fullPath);
    }
  }
}

const root = path.resolve('c:/Users/Samarjeet Singh/Documents/Summer Training/ecommerce/app');
walk(root);
console.log('Comment removal complete');
