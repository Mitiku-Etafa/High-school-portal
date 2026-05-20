import fs from 'node:fs';
import path from 'node:path';

const backendDir = path.join(process.cwd(), 'backend');

// Fix mysql.ts first
const mysqlPath = path.join(backendDir, 'config', 'mysql.ts');
let mysqlContent = fs.readFileSync(mysqlPath, 'utf-8');
mysqlContent = mysqlContent.replace(
  /import \{ createRequire \} from "node:module";\nimport dotenv from "dotenv";\n\ndotenv.config();\n\nconst require = createRequire\(import.meta.url\);\nconst \{ Sequelize \} = require\("sequelize"\);/,
  `import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();`
);
fs.writeFileSync(mysqlPath, mysqlContent, 'utf-8');
console.log('Fixed mysql.ts');

// Now fix all model files
const modelsDir = path.join(backendDir, 'models');
const modelFiles = fs.readdirSync(modelsDir);

for (const file of modelFiles) {
  if (file.endsWith('.ts') && file !== 'index.ts') {
    const filePath = path.join(modelsDir, file);
    let content = fs.readFileSync(filePath, 'utf-8');
    content = content.replace(
      /import \{ createRequire \} from "node:module";\nconst require = createRequire\(import.meta.url\);\nconst \{ (.*?) \} = require\("sequelize"\);/,
      `import { $1 } from "sequelize";`
    );
    fs.writeFileSync(filePath, content, 'utf-8');
    console.log(`Fixed ${file}`);
  }
}

console.log('Done fixing all files!');
