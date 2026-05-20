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
      
      // Replace relative imports without extensions
      content = content.replace(/^(import.*from\s+["'])(\..*?)(["'];)$/gm, (match, prefix, importPath, suffix) => {
        if (!importPath.endsWith('.js') && !importPath.endsWith('.ts')) {
          return `${prefix}${importPath}.js${suffix}`;
        }
        return match;
      });
      
      fs.writeFileSync(fullPath, content, 'utf-8');
      console.log(`Processed: ${fullPath}`);
    }
  }
}

processDirectory(backendDir);
console.log('Done adding .js extensions to imports!');
