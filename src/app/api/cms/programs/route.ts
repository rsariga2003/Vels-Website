import { NextResponse } from 'next/server';
import { db, Program } from '@/db/db';

export async function GET() {
  return NextResponse.json(db.getPrograms());
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const programs = db.getPrograms();
    
    const newProgram: Program = {
      id: 'p' + (programs.length + 1) + Math.random().toString(36).substring(2, 5),
      name: data.name,
      code: data.code,
      level: data.level,
      school: data.school,
      duration: data.duration,
      description: data.description,
      eligibility: data.eligibility,
      fees: data.fees
    };

    programs.push(newProgram);
    db.savePrograms(programs);
    
    return NextResponse.json({ success: true, program: newProgram });
  } catch (e) {
    return NextResponse.json({ error: 'Failed to create program' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const data = await request.json();
    const programs = db.getPrograms();
    const index = programs.findIndex(p => p.id === data.id);
    
    if (index === -1) {
      return NextResponse.json({ error: 'Program not found' }, { status: 404 });
    }

    programs[index] = { ...programs[index], ...data };
    db.savePrograms(programs);

    return NextResponse.json({ success: true, program: programs[index] });
  } catch (e) {
    return NextResponse.json({ error: 'Failed to update program' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 });
    }

    let programs = db.getPrograms();
    programs = programs.filter(p => p.id !== id);
    db.savePrograms(programs);

    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ error: 'Failed to delete program' }, { status: 500 });
  }
}
