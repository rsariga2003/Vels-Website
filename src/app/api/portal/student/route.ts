import { NextResponse } from 'next/server';
import { db } from '@/db/db';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const studentId = searchParams.get('studentId');

  if (!studentId) {
    return NextResponse.json({ error: 'studentId is required' }, { status: 400 });
  }

  const records = db.getStudentRecords();
  const record = records.find(r => r.studentId === studentId);

  if (!record) {
    return NextResponse.json({ error: 'Student record not found' }, { status: 404 });
  }

  return NextResponse.json(record);
}
