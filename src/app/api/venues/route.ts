import { NextRequest, NextResponse } from 'next/server';
import { VenueRepository } from '@/lib/db/venues';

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
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const query = searchParams.get('q');
    const vibes = searchParams.get('vibes')?.split(',').filter(Boolean) || [];

    let venues;

    if (query) {
      // Search venues by name/address
      venues = await VenueRepository.search(query, page, limit);
    } else if (vibes.length > 0) {
      // Filter by vibe tags
      venues = await VenueRepository.getByVibeTags(vibes, page, limit);
    } else {
      // Get all venues
      venues = await VenueRepository.getAll(page, limit);
    }

    const total = await VenueRepository.getCount();

    return NextResponse.json({
      venues,
      pagination: {
        page,
        limit,
        total,
        hasMore: page * limit < total
      }
    });
  } catch (error) {
    console.error('Error fetching venues:', error);
    return NextResponse.json(
      { error: 'Failed to fetch venues' },
      { status: 500 }
    );
  }
}