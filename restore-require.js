import fs from 'node:fs';
import path from 'node:path';

const backendDir = path.join(process.cwd(), 'backend');

// Fix mysql.ts
const mysqlPath = path.join(backendDir, 'config', 'mysql.ts');
let mysqlContent = fs.readFileSync(mysqlPath, 'utf-8');
mysqlContent = mysqlContent.replace(
  /import \{ Sequelize \} from "sequelize";\nimport dotenv from "dotenv";\n\ndotenv.config();/,
  `import { createRequire } from "node:module";
import dotenv from "dotenv";

dotenv.config();

const require = createRequire(import.meta.url);
const { Sequelize } = require("sequelize");`
);
fs.writeFileSync(mysqlPath, mysqlContent, 'utf-8');
console.log('Fixed mysql.ts');

// Fix all model files
const modelsDir = path.join(backendDir, 'models');
const modelFiles = fs.readdirSync(modelsDir);

for (const file of modelFiles) {
  if (file.endsWith('.ts') && file !== 'index.ts') {
    const filePath = path.join(modelsDir, file);
    let content = fs.readFileSync(filePath, 'utf-8');
    content = content.replace(
      /import \{ (.*?) \} from "sequelize";/,
      `import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { $1 } = require("sequelize");`
    );
    fs.writeFileSync(filePath, content, 'utf-8');
    console.log(`Fixed ${file}`);
  }
}

console.log('Done!');
