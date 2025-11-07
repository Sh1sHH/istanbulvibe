import { NextRequest, NextResponse } from 'next/server';
import { VibeTagRepository } from '@/lib/db/vibe-tags';

export async function GET(request: NextRequest) {
  // Check if database is configured
  if (!process.env.DATABASE_URL || process.env.DATABASE_URL === 'your_supabase_database_url') {
    return NextResponse.json(
      { error: 'Database not configured. Please update .env.local with your Supabase credentials.' },
      { status: 503 }
    );
  }

  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const popular = searchParams.get('popular') === 'true';
    const limit = parseInt(searchParams.get('limit') || '0');

    let vibeTags;

    if (popular) {
      vibeTags = await VibeTagRepository.getPopular(limit || 8);
    } else if (category) {
      vibeTags = await VibeTagRepository.getByCategory(category);
    } else {
      vibeTags = await VibeTagRepository.getAll();
    }

    return NextResponse.json({ vibeTags });
  } catch (error) {
    console.error('Error fetching vibe tags:', error);
    return NextResponse.json(
      { error: 'Failed to fetch vibe tags' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  // Check if database is configured
  if (!process.env.DATABASE_URL || process.env.DATABASE_URL === 'your_supabase_database_url') {
    return NextResponse.json(
      { error: 'Database not configured. Please update .env.local with your Supabase credentials.' },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    
    if (body.action === 'seed') {
      // Seed initial vibe tags
      const seededTags = await VibeTagRepository.seedInitialTags();
      return NextResponse.json({ 
        message: 'Vibe tags seeded successfully',
        tags: seededTags 
      });
    }

    // Create new vibe tag
    const newTag = await VibeTagRepository.create(body);
    return NextResponse.json({ vibeTag: newTag });
  } catch (error) {
    console.error('Error creating vibe tag:', error);
    return NextResponse.json(
      { error: 'Failed to create vibe tag' },
      { status: 500 }
    );
  }
}