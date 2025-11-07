#!/usr/bin/env tsx

import { config } from 'dotenv';
import { getSupabase } from '../src/lib/supabase';

// Load environment variables
config({ path: '.env.local' });

async function testSupabaseClient() {
  console.log('🧪 Testing Supabase client connection...\n');
  
  try {
    const supabase = getSupabase();
    
    // First, test basic connection with a simple query
    console.log('Testing basic connection...');
    const { data: basicTest, error: basicError } = await supabase
      .rpc('version');
    
    if (basicError) {
      console.log('Basic connection test failed, trying table list...');
    } else {
      console.log('✅ Basic Supabase connection successful');
    }
    
    // Try to list tables or get schema info
    console.log('Testing businesses table access...');
    const { data, error, count } = await supabase
      .from('businesses')
      .select('*', { count: 'exact', head: true });
    
    if (error) {
      console.error('❌ Businesses table error:', error);
      
      // Try to see what tables are available
      console.log('Checking available tables...');
      const { data: tables, error: tablesError } = await supabase
        .rpc('get_schema_tables');
        
      if (tablesError) {
        console.log('Could not list tables:', tablesError);
      } else {
        console.log('Available tables:', tables);
      }
      
      return false;
    }
    
    console.log('✅ Supabase client connection successful');
    console.log(`✅ Found ${count} records in businesses table`);
    return true;
    
  } catch (error) {
    console.error('❌ Supabase client test failed:', error);
    return false;
  }
}

async function main() {
  console.log('🔧 Testing Supabase client...\n');
  
  // Check environment variables
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    console.error('❌ Missing Supabase environment variables');
    process.exit(1);
  }
  
  console.log('✅ Environment variables loaded');
  console.log(`Supabase URL: ${process.env.NEXT_PUBLIC_SUPABASE_URL}`);
  
  const success = await testSupabaseClient();
  
  if (success) {
    console.log('\n🎉 Supabase client test passed!');
  } else {
    console.log('\n⚠️ Supabase client test failed.');
  }
}

main().catch((error) => {
  console.error('❌ Test script failed:', error);
  process.exit(1);
});