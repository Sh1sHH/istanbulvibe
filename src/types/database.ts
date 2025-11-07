// Database-specific type definitions
// These types work with the existing Drizzle ORM schema and database structure

import type { InferSelectModel, InferInsertModel } from 'drizzle-orm';
import type { venues, vibeTags, searchAnalytics } from '../lib/db/schema';

// ============================================================================
// DATABASE MODEL TYPES (from Drizzle schema)
// ============================================================================

// Inferred types from Drizzle schema
export type DbVenue = InferSelectModel<typeof venues>;
export type DbNewVenue = InferInsertModel<typeof venues>;
export type DbVibeTag = InferSelectModel<typeof vibeTags>;
export type DbNewVibeTag = InferInsertModel<typeof vibeTags>;
export type DbSearchAnalytic = InferSelectModel<typeof searchAnalytics>;
export type DbNewSearchAnalytic = InferInsertModel<typeof searchAnalytics>;

// ============================================================================
// JSON FIELD TYPES (for JSONB columns)
// ============================================================================

// Structure of the reviews JSON field in venues table
export interface ReviewsJsonField {
  reviews: Array<{
    id: string;
    author: string;
    rating: number;
    text: string;
    date: string; // ISO date string
    source: 'google_maps' | 'manual';
    language?: string;
    helpful?: number;
  }>;
  metadata?: {
    totalReviews: number;
    averageRating: number;
    lastUpdated: string;
    source: string;
  };
}

// Structure of the vibe_tags JSON field in venues table
export interface VibeTagsJsonField {
  tags: Array<{
    name: string;
    confidence: number; // 0-1 scale
    source: 'ai_analysis' | 'manual' | 'user_generated';
    createdAt: string; // ISO date string
    reasoning?: string; // Why this vibe was assigned
  }>;
  metadata?: {
    analysisVersion: string;
    modelUsed: string;
    lastAnalysis: string;
    reviewsAnalyzed: number;
  };
}

// ============================================================================
// QUERY RESULT TYPES
// ============================================================================

// Venue with parsed JSON fields
export interface VenueWithParsedJson extends Omit<DbVenue, 'reviews' | 'vibeTags'> {
  reviews: ReviewsJsonField | null;
  vibeTags: VibeTagsJsonField | null;
}

// Venue search result (optimized for list views)
export interface VenueSearchResult {
  businessId: string;
  name: string;
  address: string;
  gmbRating: number | null;
  totalReviewsCount: number | null;
  vibeTags: VibeTagsJsonField | null;
  isNew: boolean;
  isTrending: boolean;
  isHiddenGem: boolean;
  createdAt: Date;
}

// Venue detail result (full data)
export interface VenueDetailResult extends VenueWithParsedJson {
  // Additional computed fields that might be added in queries
  distance?: number; // If location-based search
  relevanceScore?: number; // If text search
  matchingVibes?: string[]; // Which vibes matched the search
}

// Vibe tag with usage statistics
export interface VibeTagWithStats extends DbVibeTag {
  venueCount?: number; // How many venues have this vibe
  recentSearches?: number; // Searches in last 7 days
  growthRate?: number; // Growth percentage
}

// ============================================================================
// REPOSITORY TYPES
// ============================================================================

// Venue repository query options
export interface VenueQueryOptions {
  // Filtering
  vibes?: string[];
  vibeOperator?: 'AND' | 'OR';
  categories?: string[];
  minRating?: number;
  maxRating?: number;
  minReviews?: number;
  isNew?: boolean;
  isTrending?: boolean;
  isHiddenGem?: boolean;
  
  // Location-based
  location?: {
    center: [number, number];
    radius: number; // in kilometers
  };
  
  // Sorting
  sortBy?: 'rating' | 'reviewCount' | 'newest' | 'distance' | 'relevance';
  sortOrder?: 'asc' | 'desc';
  
  // Pagination
  limit?: number;
  offset?: number;
  
  // Include options
  includeReviews?: boolean;
  includeVibes?: boolean;
  includeDistance?: boolean;
}

// Search query builder options
export interface SearchQueryBuilder {
  textSearch?: {
    query: string;
    fields: ('name' | 'address' | 'whatCustomersSay')[];
    fuzzy?: boolean;
  };
  vibeFilters?: {
    include: string[];
    exclude?: string[];
    operator: 'AND' | 'OR';
  };
  locationFilter?: {
    center: [number, number];
    radius: number;
    unit: 'km' | 'miles';
  };
  statusFilters?: {
    isNew?: boolean;
    isTrending?: boolean;
    isHiddenGem?: boolean;
  };
  ratingFilter?: {
    min: number;
    max: number;
  };
}

// ============================================================================
// AGGREGATION TYPES
// ============================================================================

// Venue statistics aggregation
export interface VenueStats {
  totalVenues: number;
  averageRating: number;
  totalReviews: number;
  newVenuesThisWeek: number;
  trendingVenues: number;
  hiddenGems: number;
  byCategory: Record<string, number>;
  byVibeTag: Record<string, number>;
}

// Vibe tag statistics
export interface VibeTagStats {
  totalTags: number;
  totalSearches: number;
  averageTagsPerVenue: number;
  mostPopularTags: Array<{
    name: string;
    count: number;
    percentage: number;
  }>;
  trendingTags: Array<{
    name: string;
    growth: number;
    currentCount: number;
  }>;
}

// Search analytics aggregation
export interface SearchAnalyticsStats {
  totalSearches: number;
  uniqueQueries: number;
  averageResultsPerSearch: number;
  topQueries: Array<{
    query: string;
    count: number;
    averageResults: number;
  }>;
  topVibes: Array<{
    vibe: string;
    searchCount: number;
    successRate: number; // Percentage of searches that returned results
  }>;
  searchTrends: Array<{
    date: string;
    searches: number;
    uniqueUsers: number;
  }>;
}

// ============================================================================
// MIGRATION TYPES
// ============================================================================

// Data migration helpers
export interface MigrationVenue {
  businessId: string;
  name: string;
  address: string;
  gmbRating?: number;
  totalReviewsCount?: number;
  rawReviews?: any; // Raw data from source
  rawVibes?: any; // Raw vibe data
  source: 'google_maps' | 'manual' | 'import';
  importedAt: Date;
}

// Batch operation types
export interface BatchVenueUpdate {
  businessId: string;
  updates: Partial<DbNewVenue>;
  upsert?: boolean;
}

export interface BatchVibeTagUpdate {
  name: string;
  updates: Partial<DbNewVibeTag>;
  upsert?: boolean;
}

// ============================================================================
// VALIDATION TYPES
// ============================================================================

// Database constraint validation
export interface DbValidationError {
  table: string;
  column: string;
  constraint: string;
  value: any;
  message: string;
}

export interface DbValidationResult {
  isValid: boolean;
  errors: DbValidationError[];
  warnings?: string[];
}

// ============================================================================
// TRANSACTION TYPES
// ============================================================================

// Transaction context for complex operations
export interface TransactionContext {
  venueUpdates: BatchVenueUpdate[];
  vibeTagUpdates: BatchVibeTagUpdate[];
  analyticsRecords: DbNewSearchAnalytic[];
  rollbackOnError: boolean;
}

// Transaction result
export interface TransactionResult {
  success: boolean;
  venuesAffected: number;
  vibeTagsAffected: number;
  analyticsRecorded: number;
  errors?: DbValidationError[];
  executionTime: number;
}

// ============================================================================
// INDEX AND PERFORMANCE TYPES
// ============================================================================

// Query performance metrics
export interface QueryPerformance {
  query: string;
  executionTime: number;
  rowsExamined: number;
  rowsReturned: number;
  indexesUsed: string[];
  suggestions?: string[];
}

// Database health metrics
export interface DatabaseHealth {
  connectionPool: {
    active: number;
    idle: number;
    total: number;
  };
  queryPerformance: {
    averageTime: number;
    slowQueries: QueryPerformance[];
  };
  indexUsage: Record<string, {
    table: string;
    index: string;
    usage: number;
    efficiency: number;
  }>;
  tableStats: Record<string, {
    rowCount: number;
    size: string;
    lastVacuum?: Date;
    lastAnalyze?: Date;
  }>;
}