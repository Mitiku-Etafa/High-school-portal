import * as models from './backend/models';
import { sequelize } from './backend/config/mysql';

async function testAll() {
  await sequelize.authenticate();
  console.log('DB connected successfully');
  for (const [name, model] of Object.entries(models)) {
    if (model && typeof (model as any).findAll === 'function') {
      try {
        const rows = await (model as any).findAll({ limit: 5 });
        console.log('Model ' + name + ': OK, found ' + rows.length + ' rows');
        for (const row of rows) {
          const json = JSON.stringify(row.toJSON());
        }
      } catch (err: any) {
        console.error('Model ' + name + ': ERROR:', err.message);
      }
    }
  }
  process.exit(0);
}
testAll().catch(e => { console.error('Fatal:', e); process.exit(1); });
