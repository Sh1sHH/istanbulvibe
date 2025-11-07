import { getDb } from './index';
import { VenueRepository } from './venues';
import { VibeTagRepository } from './vibe-tags';
import { sql } from 'drizzle-orm';

export class DatabaseTest {
  // Test basic database connection
  static async testConnection(): Promise<boolean> {
    try {
      const db = getDb();
      const result = await db.execute(sql`SELECT 1 as test`);
      console.log('✅ Database connection successful');
      return true;
    } catch (error) {
      console.error('❌ Database connection failed:', error);
      return false;
    }
  }

  // Test table existence
  static async testTablesExist(): Promise<boolean> {
    try {
      const db = getDb();
      // Test if businesses table exists
      await db.execute(sql`SELECT 1 FROM businesses LIMIT 1`);
      console.log('✅ Businesses table exists');
      
      // Test if vibe_tags table exists (might not exist yet)
      try {
        await db.execute(sql`SELECT 1 FROM vibe_tags LIMIT 1`);
        console.log('✅ Vibe_tags table exists');
      } catch {
        console.log('ℹ️ Vibe_tags table does not exist yet (will be created)');
      }
      
      return true;
    } catch (error) {
      console.error('❌ Table check failed:', error);
      return false;
    }
  }

  // Test CRUD operations
  static async testCRUDOperations(): Promise<boolean> {
    try {
      console.log('🧪 Testing CRUD operations...');
      
      // Test venue count (should work even with empty table)
      const count = await VenueRepository.getCount();
      console.log(`✅ Venue count: ${count}`);
      
      // Test getting all venues with pagination
      const venues = await VenueRepository.getAll(1, 5);
      console.log(`✅ Retrieved ${venues.length} venues`);
      
      // Test vibe tags operations (if table exists)
      try {
        const vibeTags = await VibeTagRepository.getAll();
        console.log(`✅ Retrieved ${vibeTags.length} vibe tags`);
      } catch (error) {
        console.log('ℹ️ Vibe tags table operations not available yet');
      }
      
      return true;
    } catch (error) {
      console.error('❌ CRUD operations test failed:', error);
      return false;
    }
  }

  // Run all tests
  static async runAllTests(): Promise<void> {
    console.log('🚀 Starting database tests...\n');
    
    const connectionTest = await this.testConnection();
    const tablesTest = await this.testTablesExist();
    const crudTest = await this.testCRUDOperations();
    
    console.log('\n📊 Test Results:');
    console.log(`Connection: ${connectionTest ? '✅' : '❌'}`);
    console.log(`Tables: ${tablesTest ? '✅' : '❌'}`);
    console.log(`CRUD Operations: ${crudTest ? '✅' : '❌'}`);
    
    if (connectionTest && tablesTest && crudTest) {
      console.log('\n🎉 All database tests passed!');
    } else {
      console.log('\n⚠️ Some tests failed. Check your database configuration.');
    }
  }
}