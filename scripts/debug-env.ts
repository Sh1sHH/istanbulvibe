#!/usr/bin/env tsx

import { config } from 'dotenv';

// Load environment variables
config({ path: '.env.local' });

console.log('🔍 Environment Variables Debug:\n');

console.log('NEXT_PUBLIC_SUPABASE_URL:', process.env.NEXT_PUBLIC_SUPABASE_URL);
console.log('NEXT_PUBLIC_SUPABASE_ANON_KEY:', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? 'SET' : 'NOT SET');
console.log('SUPABASE_SERVICE_ROLE_KEY:', process.env.SUPABASE_SERVICE_ROLE_KEY ? 'SET' : 'NOT SET');
console.log('DATABASE_URL:', process.env.DATABASE_URL ? 'SET' : 'NOT SET');

console.log('\n🔍 Validation checks:');
console.log('URL is placeholder?', process.env.NEXT_PUBLIC_SUPABASE_URL === 'your_supabase_project_url');
console.log('Key is placeholder?', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY === 'your_supabase_anon_key');