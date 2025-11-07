import { NextResponse } from 'next/server';
import { DatabaseTest } from '@/lib/db/test-connection';

export async function GET() {
  // Check if database is configured
  if (!process.env.DATABASE_URL || process.env.DATABASE_URL === 'your_supabase_database_url') {
    return NextResponse.json({
      success: false,
      message: 'Database not configured',
      error: 'Please update .env.local with your Supabase credentials'
    });
  }

  try {
    console.log('🧪 Running database tests via API...');
    
    const connectionTest = await DatabaseTest.testConnection();
    const tablesTest = await DatabaseTest.testTablesExist();
    const crudTest = await DatabaseTest.testCRUDOperations();
    
    const results = {
      connection: connectionTest,
      tables: tablesTest,
      crud: crudTest,
      overall: connectionTest && tablesTest && crudTest
    };
    
    return NextResponse.json({
      success: results.overall,
      message: results.overall ? 'All database tests passed!' : 'Some tests failed',
      results
    });
  } catch (error) {
    console.error('Database test API error:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Database test failed',
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}