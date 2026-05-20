import fs from 'node:fs';
import path from 'node:path';

const backendDir = path.join(process.cwd(), 'backend');

function processDirectory(dir) {
  const files = fs.readdirSync(dir, { withFileTypes: true });
  for (const file of files) {
    const fullPath = path.join(dir, file.name);
    if (file.isDirectory()) {
      processDirectory(fullPath);
    } else if (file.name.endsWith('.ts')) {
      let content = fs.readFileSync(fullPath, 'utf-8');
      
      // Replace .js extensions on relative imports with no extension
      content = content.replace(/^(import.*from\s+["'])(\..*?)\.js(["'];)$/gm, (match, prefix, importPath, suffix) => {
        return `${prefix}${importPath}${suffix}`;
      });
      
      fs.writeFileSync(fullPath, content, 'utf-8');
      console.log(`Reverted extensions: ${fullPath}`);
    }
  }
}

processDirectory(backendDir);
console.log('Done reverting .js extensions!');
