import { getDb, venues, type Venue, type NewVenue } from './index';
import { eq, desc, sql } from 'drizzle-orm';

export class VenueRepository {
  // Create a new venue
  static async create(venue: NewVenue): Promise<Venue> {
    const db = getDb();
    const result = await db.insert(venues).values(venue).returning();
    const newVenue = result[0];
    if (!newVenue) {
      throw new Error('Failed to create venue');
    }
    return newVenue;
  }

  // SİLİNDİ: 'id' sütunu artık şemada (schema) yok.
  // Bu fonksiyonun amacı zaten 'getByBusinessId' tarafından karşılanıyor.
  // static async getById(id: string): Promise<Venue | null> {
  //   const db = getDb();
  //   const result = await db.select().from(venues).where(eq(venues.id, id));
  //   return result[0] || null;
  // }

  // Get venue by name (slug functionality için geçici olarak name kullanıyoruz)
  static async getByName(name: string): Promise<Venue | null> {
    const db = getDb();
    const result = await db.select().from(venues).where(eq(venues.name, name));
    return result[0] || null;
  }

  // Get venue by business ID (Bu artık bizim birincil anahtarımız)
  static async getByBusinessId(businessId: string): Promise<Venue | null> {
    const db = getDb();
    const result = await db.select().from(venues).where(eq(venues.businessId, businessId));
    return result[0] || null;
  }

  // Get all venues with pagination
  static async getAll(page: number = 1, limit: number = 20): Promise<Venue[]> {
    const db = getDb();
    const offset = (page - 1) * limit;
    return await db.select().from(venues).limit(limit).offset(offset).orderBy(desc(venues.createdAt));
  }

  // Search venues by name or address
  static async search(query: string, page: number = 1, limit: number = 20): Promise<Venue[]> {
    const db = getDb();
    const offset = (page - 1) * limit;
    return await db
      .select()
      .from(venues)
      .where(
        sql`(${venues.name} ILIKE ${`%${query}%`} OR ${venues.address} ILIKE ${`%${query}%`})`
      )
      .limit(limit)
      .offset(offset)
      .orderBy(desc(venues.gmbRating));
  }

  // Get venues by vibe tags
  static async getByVibeTags(vibeTagNames: string[], page: number = 1, limit: number = 20): Promise<Venue[]> {
    const db = getDb();
    const offset = (page - 1) * limit;
    return await db
      .select()
      .from(venues)
      .where(
        sql`${venues.vibeTags} ?& ${vibeTagNames}`
      )
      .limit(limit)
      .offset(offset)
      .orderBy(desc(venues.gmbRating));
  }

  // Get trending venues
  static async getTrending(limit: number = 10): Promise<Venue[]> {
    const db = getDb();
    return await db
      .select()
      .from(venues)
      .where(eq(venues.isTrending, true))
      .limit(limit)
      .orderBy(desc(venues.gmbRating));
  }

  // Update venue
  // DEĞİŞTİ: Parametre 'id' yerine 'businessId' oldu.
  static async update(businessId: string, updates: Partial<NewVenue>): Promise<Venue | null> {
    const db = getDb();
    const result = await db
      .update(venues)
      .set(updates)
      // DEĞİŞTİ: Sorgu 'venues.id' yerine 'venues.businessId' kullanıyor.
      .where(eq(venues.businessId, businessId))
      .returning();
    return result[0] || null;
  }

  // Delete venue
  // DEĞİŞTİ: Parametre 'id' yerine 'businessId' oldu.
  static async delete(businessId: string): Promise<boolean> {
    const db = getDb();
    // DEĞİŞTİ: Sorgu 'venues.id' yerine 'venues.businessId' kullanıyor.
    const result = await db.delete(venues).where(eq(venues.businessId, businessId));
    return result.length > 0;
  }

  // Get venues count
  static async getCount(): Promise<number> {
    const db = getDb();
    const result = await db.select({ count: sql<number>`count(*)` }).from(venues);
    return result[0]?.count || 0;
  }

  // Update vibe tags for a venue
  // DEĞİŞTİ: Parametre 'id' yerine 'businessId' oldu.
  static async updateVibeTags(businessId: string, vibeTagsData: any): Promise<Venue | null> {
    const db = getDb();
    const result = await db
      .update(venues)
      .set({
        vibeTags: vibeTagsData,
        lastVibeAnalysis: new Date()
      })
      // DEĞİŞTİ: Sorgu 'venues.id' yerine 'venues.businessId' kullanıyor.
      .where(eq(venues.businessId, businessId))
      .returning();
    return result[0] || null;
  }
}