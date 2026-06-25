import { NextResponse } from 'next/server';
import { db, Event } from '@/db/db';

export async function GET() {
  return NextResponse.json(db.getEvents());
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const events = db.getEvents();
    
    const newEvent: Event = {
      id: 'e' + (events.length + 1) + Math.random().toString(36).substring(2, 5),
      title: data.title,
      titleTa: data.titleTa || data.title,
      date: data.date,
      time: data.time,
      location: data.location,
      description: data.description,
      category: data.category
    };

    events.push(newEvent);
    db.saveEvents(events);
    
    return NextResponse.json({ success: true, event: newEvent });
  } catch (e) {
    return NextResponse.json({ error: 'Failed to create event' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const data = await request.json();
    const events = db.getEvents();
    const index = events.findIndex(e => e.id === data.id);
    
    if (index === -1) {
      return NextResponse.json({ error: 'Event not found' }, { status: 404 });
    }

    events[index] = { ...events[index], ...data };
    db.saveEvents(events);

    return NextResponse.json({ success: true, event: events[index] });
  } catch (e) {
    return NextResponse.json({ error: 'Failed to update event' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 });
    }

    let events = db.getEvents();
    events = events.filter(e => e.id !== id);
    db.saveEvents(events);

    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ error: 'Failed to delete event' }, { status: 500 });
  }
}
