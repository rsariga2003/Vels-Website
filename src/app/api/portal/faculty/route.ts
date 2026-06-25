import { NextResponse } from 'next/server';
import { db } from '@/db/db';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const facultyId = searchParams.get('facultyId');

  if (!facultyId) {
    return NextResponse.json({ error: 'facultyId is required' }, { status: 400 });
  }

  const records = db.getFacultyRecords();
  const record = records.find(r => r.facultyId === facultyId);

  if (!record) {
    return NextResponse.json({ error: 'Faculty record not found' }, { status: 404 });
  }

  return NextResponse.json(record);
}

// POST endpoint to update attendance or submit marks
export async function POST(request: Request) {
  try {
    const { action, studentId, subject, conducted, attended, test1, test2, assignment } = await request.json();
    
    if (!studentId || !subject) {
      return NextResponse.json({ error: 'studentId and subject are required' }, { status: 400 });
    }

    const records = db.getStudentRecords();
    const index = records.findIndex(r => r.studentId === studentId);

    if (index === -1) {
      return NextResponse.json({ error: 'Student record not found' }, { status: 404 });
    }

    const record = records[index];

    if (action === 'attendance') {
      const attIndex = record.attendance.findIndex(a => a.subject.includes(subject));
      if (attIndex !== -1) {
        record.attendance[attIndex].conducted += Number(conducted || 0);
        record.attendance[attIndex].attended += Number(attended || 0);
      } else {
        record.attendance.push({
          subject,
          conducted: Number(conducted || 0),
          attended: Number(attended || 0)
        });
      }
    } else if (action === 'marks') {
      const marksIndex = record.internalMarks.findIndex(m => m.subject.includes(subject));
      const t1 = Number(test1 ?? 0);
      const t2 = Number(test2 ?? 0);
      const assign = Number(assignment ?? 0);
      const totalVal = t1 + t2 + assign;

      if (marksIndex !== -1) {
        record.internalMarks[marksIndex] = {
          subject,
          test1: t1,
          test2: t2,
          assignment: assign,
          total: totalVal
        };
      } else {
        record.internalMarks.push({
          subject,
          test1: t1,
          test2: t2,
          assignment: assign,
          total: totalVal
        });
      }
    } else {
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
    }

    records[index] = record;
    db.saveStudentRecords(records);

    return NextResponse.json({ success: true, record });
  } catch (e) {
    return NextResponse.json({ error: 'Failed to update student record' }, { status: 500 });
  }
}
