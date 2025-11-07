import { getDb, vibeTags, type VibeTag, type NewVibeTag } from './index';
import { eq, desc, sql } from 'drizzle-orm';

export class VibeTagRepository {
  // Create a new vibe tag
  static async create(vibeTag: NewVibeTag): Promise<VibeTag> {
    const db = getDb();
    const result = await db.insert(vibeTags).values(vibeTag).returning();
    const newVibeTag = result[0];
    if (!newVibeTag) {
      throw new Error('Failed to create vibe tag');
    }
    return newVibeTag;
  }

  // Get vibe tag by ID
  static async getById(id: string): Promise<VibeTag | null> {
    const db = getDb();
    const result = await db.select().from(vibeTags).where(eq(vibeTags.id, id));
    return result[0] || null;
  }

  // Get vibe tag by name
  static async getByName(name: string): Promise<VibeTag | null> {
    const db = getDb();
    const result = await db.select().from(vibeTags).where(eq(vibeTags.name, name));
    return result[0] || null;
  }

  // Get all vibe tags
  static async getAll(): Promise<VibeTag[]> {
    const db = getDb();
    return await db.select().from(vibeTags).orderBy(desc(vibeTags.searchCount));
  }

  // Get vibe tags by category
  static async getByCategory(category: string): Promise<VibeTag[]> {
    const db = getDb();
    return await db
      .select()
      .from(vibeTags)
      .where(eq(vibeTags.category, category))
      .orderBy(desc(vibeTags.searchCount));
  }

  // Get popular vibe tags (most searched)
  static async getPopular(limit: number = 8): Promise<VibeTag[]> {
    const db = getDb();
    return await db
      .select()
      .from(vibeTags)
      .orderBy(desc(vibeTags.searchCount))
      .limit(limit);
  }

  // Update vibe tag
  static async update(id: string, updates: Partial<NewVibeTag>): Promise<VibeTag | null> {
    const db = getDb();
    const result = await db
      .update(vibeTags)
      .set(updates)
      .where(eq(vibeTags.id, id))
      .returning();
    return result[0] || null;
  }

  // Increment search count for a vibe tag
  static async incrementSearchCount(name: string): Promise<VibeTag | null> {
    const db = getDb();
    const result = await db
      .update(vibeTags)
      .set({ 
        searchCount: sql`${vibeTags.searchCount} + 1`
      })
      .where(eq(vibeTags.name, name))
      .returning();
    return result[0] || null;
  }

  // Delete vibe tag
  static async delete(id: string): Promise<boolean> {
    const db = getDb();
    const result = await db.delete(vibeTags).where(eq(vibeTags.id, id));
    return result.length > 0;
  }

  // Seed initial vibe tags
  static async seedInitialTags(): Promise<VibeTag[]> {
    const db = getDb();
    const initialTags: NewVibeTag[] = [
      {
        name: 'romantik',
        displayName: 'Romantik',
        color: '#ec4899',
        icon: '💕',
        category: 'atmosphere',
        description: 'Romantik akşam yemekleri ve çiftler için ideal atmosfer'
      },
      {
        name: 'sakin',
        displayName: 'Sakin',
        color: '#10b981',
        icon: '🌿',
        category: 'atmosphere',
        description: 'Huzurlu ve sessiz ortam'
      },
      {
        name: 'canli',
        displayName: 'Canlı',
        color: '#f59e0b',
        icon: '⚡',
        category: 'atmosphere',
        description: 'Enerjik ve hareketli atmosfer'
      },
      {
        name: 'luks',
        displayName: 'Lüks',
        color: '#8b5cf6',
        icon: '✨',
        category: 'service',
        description: 'Premium hizmet ve şık dekorasyon'
      },
      {
        name: 'aile',
        displayName: 'Aile',
        color: '#f97316',
        icon: '👨‍👩‍👧‍👦',
        category: 'crowd',
        description: 'Aile dostu ortam'
      },
      {
        name: 'ogrenci',
        displayName: 'Öğrenci',
        color: '#06b6d4',
        icon: '🎓',
        category: 'crowd',
        description: 'Öğrenci dostu fiyatlar ve atmosfer'
      }
    ];

    const createdTags = await db.insert(vibeTags).values(initialTags).returning();
    return createdTags;
  }
}