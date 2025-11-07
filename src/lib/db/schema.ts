import { pgTable, uuid, text, numeric, integer, jsonb, timestamp, boolean } from 'drizzle-orm/pg-core';
import { sql } from 'drizzle-orm';

// Main venues table (mapped from existing businesses table)
export const venues = pgTable('businesses', {
  // Primary key - business_id
  businessId: text('business_id').primaryKey(),
  
  // Basic venue information
  name: text('name').notNull(),
  address: text('address').notNull(),
  gmbRating: numeric('gmb_rating'),
  totalReviewsCount: integer('total_reviews_count'),
  openingDate: timestamp('opening_date', { mode: 'date' }),
  
  // Reviews and analysis data
  reviews: jsonb('reviews'),
  vibeTags: jsonb('vibe_tags'),
  whatCustomersSay: text('what_customers_say'),
  lastVibeAnalysis: timestamp('last_vibe_analysis'),
  
  // Status flags
  isNew: boolean('is_new').default(false),
  isTrending: boolean('is_trending').default(false),
  isHiddenGem: boolean('is_hidden_gem').default(false),
  
  // Timestamps
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
  lastTrendingAnalysis: timestamp('last_trending_analysis', { withTimezone: true }),
});

// Vibe tags reference table
export const vibeTags = pgTable('vibe_tags', {
  id: uuid('id').primaryKey().default(sql`gen_random_uuid()`),
  name: text('name').unique().notNull(),
  displayName: text('display_name').notNull(),
  color: text('color').notNull(),
  icon: text('icon').notNull(),
  category: text('category').notNull(),
  description: text('description'),
  searchCount: integer('search_count').default(0),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
});

// Search analytics table
export const searchAnalytics = pgTable('search_analytics', {
  id: uuid('id').primaryKey().default(sql`gen_random_uuid()`),
  query: text('query'),
  vibeTagsArray: text('vibe_tags').array(),
  resultCount: integer('result_count'),
  userSession: text('user_session'),
  timestamp: timestamp('timestamp', { withTimezone: true }).defaultNow(),
});

// Type exports for use in the application
export type Venue = typeof venues.$inferSelect;
export type NewVenue = typeof venues.$inferInsert;
export type VibeTag = typeof vibeTags.$inferSelect;
export type NewVibeTag = typeof vibeTags.$inferInsert;
export type SearchAnalytic = typeof searchAnalytics.$inferSelect;
export type NewSearchAnalytic = typeof searchAnalytics.$inferInsert;

// Re-export enhanced types from types directory
export type {
  Venue as EnhancedVenue,
  VibeTag as EnhancedVibeTag,
  VenueVibeTag,
  Review,
  SearchFilters,
  VenueSearchResponse,
  PopularVibesResponse,
  VenueDetailResponse
} from '../../types';

export type {
  VenueWithParsedJson,
  VibeTagsJsonField,
  ReviewsJsonField,
  VenueQueryOptions
} from '../../types/database';

// Re-export validation utilities
export {
  validateSearchFilters,
  validatePagination,
  validateVenueVibeTag,
  validateReview,
  sanitizeSearchQuery,
  normalizeVibeTagName,
  VALIDATION_LIMITS
} from '../../types/validation';