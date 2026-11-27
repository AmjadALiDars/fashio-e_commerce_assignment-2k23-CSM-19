require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { Client } = require('pg');

async function migrate() {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is required');
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  try {
    const sql = fs.readFileSync(path.join(__dirname, '..', 'migrations', '001_sprint2_catalog.sql'), 'utf8');
    await client.query(sql);
    console.log('Migration 001_sprint2_catalog completed.');
  } finally {
    await client.end();
  }
}

migrate().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
