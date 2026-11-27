require('dotenv').config();
const { Client } = require('pg');
const bcrypt = require('bcryptjs');

async function seed() {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is required');
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  try {
    await client.query('BEGIN');
    await client.query(`
      INSERT INTO users (email, password_hash, full_name, role)
      VALUES ($1, $2, 'Sprint 2 Administrator', 'ADMIN')
      ON CONFLICT (email) DO UPDATE SET role = 'ADMIN', full_name = EXCLUDED.full_name
    `, ['admin@fashionhub.local', await bcrypt.hash('Admin123!', 10)]);

    const footwear = await client.query(`
      INSERT INTO categories (name, slug, is_active)
      VALUES ('Footwear', 'footwear', true)
      ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name
      RETURNING id
    `);
    const mens = await client.query(`
      INSERT INTO categories (name, slug, parent_id, is_active)
      VALUES ('Men''s Shoes', 'mens-shoes', $1, true)
      ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, parent_id = EXCLUDED.parent_id
      RETURNING id
    `, [footwear.rows[0].id]);

    const products = [
      ['Running Shoes', 'running-shoes', 'Lightweight running shoes.', mens.rows[0].id, 'active'],
      ['Casual Sneakers', 'casual-sneakers', 'Everyday casual sneakers.', mens.rows[0].id, 'draft'],
      ['Formal Shoes', 'formal-shoes', 'Polished leather formal shoes.', mens.rows[0].id, 'active'],
    ];
    for (const [name, slug, description, categoryId, status] of products) {
      await client.query(`
        INSERT INTO products (category_id, name, slug, description, status)
        VALUES ($1,$2,$3,$4,$5)
        ON CONFLICT (slug) DO UPDATE SET name=EXCLUDED.name, description=EXCLUDED.description, status=EXCLUDED.status
      `, [categoryId, name, slug, description, status]);
    }

    const running = await client.query(`SELECT id FROM products WHERE slug='running-shoes'`);
    const casual = await client.query(`SELECT id FROM products WHERE slug='casual-sneakers'`);
    const formal = await client.query(`SELECT id FROM products WHERE slug='formal-shoes'`);

    const combinations = [
      [running.rows[0].id, { color: 'Black', size: '40' }, 'RUN-BLK-40', 89.99, 12],
      [running.rows[0].id, { color: 'Black', size: '41' }, 'RUN-BLK-41', 89.99, 8],
      [running.rows[0].id, { color: 'White', size: '40' }, 'RUN-WHT-40', 94.99, 5],
      [casual.rows[0].id, { color: 'Navy', size: '42' }, 'CAS-NVY-42', 69.99, 0],
      [formal.rows[0].id, { color: 'Brown', size: '43' }, 'FOR-BRN-43', 119.99, 3],
    ];
    for (const [productId, options, code, price, stock] of combinations) {
      const variant = await client.query(`
        INSERT INTO variants (product_id, option_values)
        VALUES ($1,$2)
        ON CONFLICT (product_id, (md5(option_values::text))) DO UPDATE SET option_values=EXCLUDED.option_values
        RETURNING id
      `, [productId, JSON.stringify(options)]);
      await client.query(`
        INSERT INTO skus (variant_id, sku_code, price, stock_quantity, is_active)
        VALUES ($1,$2,$3,$4,true)
        ON CONFLICT (sku_code) DO UPDATE SET price=EXCLUDED.price, stock_quantity=EXCLUDED.stock_quantity
      `, [variant.rows[0].id, code, price, stock]);
    }
    await client.query('COMMIT');
    console.log('Seed completed: 2 categories, 3 products, 5 valid SKUs.');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    await client.end();
  }
}

seed().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
