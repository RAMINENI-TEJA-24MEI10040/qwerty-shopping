// scripts/seed.mjs  — run with: node --env-file=.env.local scripts/seed.mjs
import { createClient } from '@libsql/client';
import { createHash } from 'crypto';

const db = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

function md5(str) {
  return createHash('md5').update(str).digest('hex');
}

async function seed() {
  console.log('🌱 Seeding QWERTY Shopping database...');

  // Create tables
  await db.batch([
    `CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL,
      role TEXT DEFAULT 'user',
      bio TEXT,
      created_at TEXT DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      price REAL NOT NULL,
      category TEXT,
      image TEXT,
      stock INTEGER DEFAULT 10,
      rating REAL DEFAULT 4.0
    )`,
    `CREATE TABLE IF NOT EXISTS cart (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      product_id INTEGER NOT NULL,
      quantity INTEGER NOT NULL DEFAULT 1,
      price REAL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    )`,
    `CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      total REAL NOT NULL,
      status TEXT DEFAULT 'pending',
      address TEXT,
      phone TEXT,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    )`,
    `CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id INTEGER NOT NULL,
      product_id INTEGER NOT NULL,
      quantity INTEGER NOT NULL,
      price REAL NOT NULL,
      FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
    )`,
    `CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_id INTEGER NOT NULL,
      user_name TEXT,
      review TEXT,
      rating INTEGER,
      created_at TEXT DEFAULT (datetime('now'))
    )`,
  ]);

  console.log('✅ Tables created');

  // Seed users
  try {
    await db.batch([
      {
        sql: `INSERT OR IGNORE INTO users (username, email, password, role) VALUES (?, ?, ?, ?)`,
        args: ['admin', 'admin@qwerty.shop', md5('admin123'), 'admin'],
      },
      {
        sql: `INSERT OR IGNORE INTO users (username, email, password, role) VALUES (?, ?, ?, ?)`,
        args: ['user', 'user@example.com', md5('user123'), 'user'],
      },
    ]);
    console.log('✅ Users seeded');
  } catch (e) {
    console.log('⚠️  Users already exist');
  }

  // Seed products
  const products = [
    ['Pro Laptop Z1', 'High-performance laptop for professional work and creative tasks. Built for speed and reliability.', 125000, 'Laptops', '💻', 5, 4.9],
    ['X-Phone 15', 'Elegant design with advanced camera features and ultra-long battery life. 108MP camera.', 85000, 'Smartphones', '📱', 12, 4.7],
    ['Studio Headphones V2', 'Experience crystal clear sound with active noise cancellation and ergonomic fit. 40hr battery.', 15000, 'Accessories', '🎧', 25, 4.5],
    ['Ultra Gaming Mouse', 'Precision sensor and customisable RGB lights. 25000 DPI. Designed for competitive gameplay.', 4500, 'Accessories', '🖱️', 50, 4.8],
    ['Smart Watch Series X', 'Track your health and stay connected with this premium wearable. AMOLED display.', 12000, 'Accessories', '⌚', 30, 4.3],
    ['Wireless Keyboard K9', 'Silent keys and long-lasting battery. Perfect for home and office use. Multi-device connect.', 3500, 'Accessories', '⌨️', 45, 4.4],
    ['Pro Tablet T7', 'Versatile tablet with stunning OLED display. Ideal for drawing, streaming and work.', 45000, 'Tablets', '📲', 10, 4.6],
    ['4K Action Camera', 'Capture adventures in high definition. Waterproof up to 30m. Optical stabilisation.', 22000, 'Cameras', '📷', 15, 4.2],
    ['Gaming Laptop G5', 'RTX 4070 graphics, 165Hz display, 32GB RAM. Dominate every game.', 185000, 'Laptops', '💻', 8, 4.8],
    ['Budget Phone B3', 'Great camera, big battery, affordable price. The perfect everyday smartphone.', 15000, 'Smartphones', '📱', 40, 4.1],
    ['Mechanical Keyboard MK1', 'Cherry MX switches, per-key RGB, aluminium frame. For serious typists and gamers.', 8500, 'Accessories', '⌨️', 20, 4.7],
    ['Wireless Earbuds E2', '30hr total battery, IPX5 water resistant, transparent mode. Crystal clear audio.', 6500, 'Accessories', '🎵', 60, 4.5],
  ];

  for (const p of products) {
    await db.execute({
      sql: `INSERT OR IGNORE INTO products (name, description, price, category, image, stock, rating) VALUES (?,?,?,?,?,?,?)`,
      args: p,
    });
  }
  console.log('✅ Products seeded');

  // Sample reviews
  const reviews = [
    [1, 'Priya S.', 'Absolutely fantastic laptop! Worth every rupee.', 5],
    [1, 'Rahul M.', 'Super fast, great build quality. Highly recommend.', 5],
    [2, 'Anita K.', 'Amazing camera, battery lasts all day easily.', 5],
    [3, 'Deepak R.', 'Best noise cancellation in this price range.', 4],
  ];

  for (const r of reviews) {
    await db.execute({
      sql: `INSERT OR IGNORE INTO reviews (product_id, user_name, review, rating) VALUES (?,?,?,?)`,
      args: r,
    });
  }
  console.log('✅ Reviews seeded');

  console.log('\n🎉 Database seeded successfully!');
  console.log('  Admin: admin@qwerty.shop / admin123');
  console.log('  User:  user@example.com / user123');
}

seed().catch(console.error).finally(() => process.exit(0));
