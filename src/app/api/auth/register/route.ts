import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { createHash } from 'crypto';

function md5(str: string) {
  return createHash('md5').update(str).digest('hex');
}

export async function POST(req: NextRequest) {
  try {
    const { username, email, password } = await req.json();
    if (!username || !email || !password) {
      return NextResponse.json({ error: 'All fields required' }, { status: 400 });
    }

    const db = getDb();

    // Check duplicate
    const existing = await db.execute({
      sql: 'SELECT id FROM users WHERE email = ? OR username = ?',
      args: [email, username],
    });
    if (existing.rows.length > 0) {
      return NextResponse.json({ error: 'Username or email already exists' }, { status: 409 });
    }

    await db.execute({
      sql: 'INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)',
      args: [username, email, md5(password), 'user'],
    });

    // Fetch new user
    const newUser = await db.execute({
      sql: 'SELECT id, username, email, role FROM users WHERE email = ?',
      args: [email],
    });

    return NextResponse.json({ user: newUser.rows[0] }, { status: 201 });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
