import { HealthRecord } from './backend/models/HealthRecord';
import { sequelize } from './backend/config/mysql';

async function testHealth() {
  await sequelize.authenticate();
  const records = await HealthRecord.findAll();
  for (const r of records) {
    console.log('Record id:', r.id);
    console.log('allergies type:', typeof r.allergies, Array.isArray(r.allergies), r.allergies);
    console.log('medicalConditions type:', typeof r.medicalConditions, Array.isArray(r.medicalConditions), r.medicalConditions);
    console.log('immunizations type:', typeof r.immunizations, Array.isArray(r.immunizations), r.immunizations);
  }
  process.exit(0);
}
testHealth().catch(console.error);
