import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function GET(req: NextRequest) {
  try {
    const category = req.nextUrl.searchParams.get('category');
    const search = req.nextUrl.searchParams.get('search');
    const db = getDb();

    let sql = 'SELECT * FROM products WHERE 1=1';
    const args: string[] = [];
    if (category) { sql += ' AND category = ?'; args.push(category); }
    if (search) { sql += ' AND (name LIKE ? OR description LIKE ?)'; args.push(`%${search}%`, `%${search}%`); }
    sql += ' ORDER BY rating DESC';

    const result = await db.execute({ sql, args });
    return NextResponse.json({ products: result.rows });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
