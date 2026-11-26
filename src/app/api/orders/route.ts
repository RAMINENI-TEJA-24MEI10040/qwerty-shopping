import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    const { userId, items, total, address, phone } = await req.json();
    if (!items || !items.length || !total || !address || !phone) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const db = getDb();

    const orderResult = await db.execute({
      sql: 'INSERT INTO orders (user_id, total, status, address, phone) VALUES (?, ?, ?, ?, ?)',
      args: [userId, total, 'pending', address, phone],
    });

    const orderId = orderResult.lastInsertRowid;

    // Insert order items
    for (const item of items) {
      await db.execute({
        sql: 'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
        args: [orderId, item.product_id, item.quantity, item.price],
      });
      // Decrement stock
      await db.execute({
        sql: 'UPDATE products SET stock = MAX(0, stock - ?) WHERE id = ?',
        args: [item.quantity, item.product_id],
      });
    }

    return NextResponse.json({ orderId, message: 'Order placed successfully!' }, { status: 201 });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const userId = req.nextUrl.searchParams.get('userId');
    if (!userId) return NextResponse.json({ error: 'userId required' }, { status: 400 });

    const db = getDb();
    const result = await db.execute({
      sql: 'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC',
      args: [userId],
    });

    return NextResponse.json({ orders: result.rows });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
