import { NextResponse } from 'next/server';
import { db, News } from '@/db/db';

export async function GET() {
  return NextResponse.json(db.getNews());
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const news = db.getNews();
    
    const newNews: News = {
      id: 'n' + (news.length + 1) + Math.random().toString(36).substring(2, 5),
      title: data.title,
      titleTa: data.titleTa || data.title,
      category: data.category,
      content: data.content,
      contentTa: data.contentTa || data.content,
      date: data.date || new Date().toISOString().split('T')[0],
      isImportant: !!data.isImportant
    };

    news.push(newNews);
    db.saveNews(news);
    
    return NextResponse.json({ success: true, news: newNews });
  } catch (e) {
    return NextResponse.json({ error: 'Failed to create news' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const data = await request.json();
    const news = db.getNews();
    const index = news.findIndex(n => n.id === data.id);
    
    if (index === -1) {
      return NextResponse.json({ error: 'News item not found' }, { status: 404 });
    }

    news[index] = { ...news[index], ...data };
    db.saveNews(news);

    return NextResponse.json({ success: true, news: news[index] });
  } catch (e) {
    return NextResponse.json({ error: 'Failed to update news' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 });
    }

    let news = db.getNews();
    news = news.filter(n => n.id !== id);
    db.saveNews(news);

    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ error: 'Failed to delete news' }, { status: 500 });
  }
}
