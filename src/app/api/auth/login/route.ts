import { NextResponse } from 'next/server';
import { db } from '@/db/db';

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();
    const users = db.getUsers();
    
    const user = users.find(
      u => u.username.toLowerCase() === username.toLowerCase() && u.passwordHash === password
    );

    if (!user) {
      return NextResponse.json({ error: 'Invalid username or password' }, { status: 401 });
    }

    // Omit sensitive details
    const { passwordHash, ...safeUser } = user;

    const response = NextResponse.json({ success: true, user: safeUser });
    
    // Set a simple cookie for session tracking
    response.cookies.set('vels_session', JSON.stringify(safeUser), {
      httpOnly: false, // Accessible to client-side JS for simple auth checks
      maxAge: 60 * 60 * 24, // 1 day
      path: '/'
    });

    return response;
  } catch (e) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
