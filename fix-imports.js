import fs from 'node:fs';
import path from 'node:path';

const modelsDir = path.join(process.cwd(), 'backend', 'models');
const files = fs.readdirSync(modelsDir);

const oldImport = /^import \{ (.*?) \} from "sequelize";$/gm;
const newImport = `import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { $1 } = require("sequelize");`;

for (const file of files) {
  if (file.endsWith('.ts') && file !== 'index.ts') {
    const filePath = path.join(modelsDir, file);
    let content = fs.readFileSync(filePath, 'utf-8');
    const updated = content.replace(oldImport, newImport);
    if (updated !== content) {
      fs.writeFileSync(filePath, updated, 'utf-8');
      console.log(`Updated ${file}`);
    }
  }
}
