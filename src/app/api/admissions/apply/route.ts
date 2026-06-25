import { NextResponse } from 'next/server';
import { db, Application } from '@/db/db';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const email = searchParams.get('email');
  const phone = searchParams.get('phone');
  
  const apps = db.getApplications();

  // If email or phone is provided, filter for tracing application status
  if (email || phone) {
    const filtered = apps.filter(
      a => 
        (email && a.email.toLowerCase() === email.toLowerCase()) || 
        (phone && a.phone === phone)
    );
    return NextResponse.json(filtered);
  }

  return NextResponse.json(apps);
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const apps = db.getApplications();

    const newApp: Application = {
      id: 'APP_' + Date.now().toString().substring(6) + Math.floor(100 + Math.random() * 900),
      studentName: data.studentName,
      email: data.email,
      phone: data.phone,
      programId: data.programId,
      status: 'Submitted',
      createdAt: new Date().toISOString()
    };

    apps.push(newApp);
    db.saveApplications(apps);

    return NextResponse.json({ success: true, application: newApp });
  } catch (e) {
    return NextResponse.json({ error: 'Failed to submit application' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const data = await request.json();
    const apps = db.getApplications();
    const index = apps.findIndex(a => a.id === data.id);

    if (index === -1) {
      return NextResponse.json({ error: 'Application not found' }, { status: 404 });
    }

    apps[index].status = data.status;
    db.saveApplications(apps);

    return NextResponse.json({ success: true, application: apps[index] });
  } catch (e) {
    return NextResponse.json({ error: 'Failed to update application status' }, { status: 500 });
  }
}
