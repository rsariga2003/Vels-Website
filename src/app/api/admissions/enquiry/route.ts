import { NextResponse } from 'next/server';
import { db, Enquiry } from '@/db/db';

export async function GET() {
  return NextResponse.json(db.getEnquiries());
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const enquiries = db.getEnquiries();

    const newEnquiry: Enquiry = {
      id: 'enq_' + Date.now() + Math.random().toString(36).substring(2, 5),
      name: data.name,
      email: data.email,
      phone: data.phone,
      programOfInterest: data.programOfInterest,
      message: data.message,
      status: 'New',
      createdAt: new Date().toISOString()
    };

    enquiries.push(newEnquiry);
    db.saveEnquiries(enquiries);

    return NextResponse.json({ success: true, enquiry: newEnquiry });
  } catch (e) {
    return NextResponse.json({ error: 'Failed to submit enquiry' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const data = await request.json();
    const enquiries = db.getEnquiries();
    const index = enquiries.findIndex(e => e.id === data.id);

    if (index === -1) {
      return NextResponse.json({ error: 'Enquiry not found' }, { status: 404 });
    }

    enquiries[index].status = data.status;
    db.saveEnquiries(enquiries);

    return NextResponse.json({ success: true, enquiry: enquiries[index] });
  } catch (e) {
    return NextResponse.json({ error: 'Failed to update enquiry status' }, { status: 500 });
  }
}
