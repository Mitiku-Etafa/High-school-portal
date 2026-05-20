import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
try {
  const { Sequelize } = require('sequelize');
  console.log('Sequelize loaded successfully');
} catch (e) {
  console.error('Failed to load sequelize:', e);
}
