#!/usr/bin/env tsx

import { config } from 'dotenv';
import { DatabaseTest } from '../src/lib/db/test-connection';

// Load environment variables
config({ path: '.env.local' });

async function main() {
  console.log('🔧 Testing database connection and setup...\n');
  
  // Check if required environment variables are set
  if (!process.env.DATABASE_URL) {
    console.error('❌ DATABASE_URL environment variable is not set');
    console.log('Please add your Supabase database URL to .env.local');
    process.exit(1);
  }
  
  console.log('✅ Environment variables loaded');
  console.log(`Database URL: ${process.env.DATABASE_URL.substring(0, 30)}...`);
  
  // Run database tests
  await DatabaseTest.runAllTests();
}

main().catch((error) => {
  console.error('❌ Test script failed:', error);
  process.exit(1);
});