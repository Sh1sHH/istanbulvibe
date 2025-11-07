// Barrel export file for all type definitions
// This file provides a single import point for all types used throughout the application

// ============================================================================
// CORE TYPES
// ============================================================================
export type {
  // Main entity types
  Venue,
  VibeTag,
  VenueVibeTag,
  Review,
  
  // Search and filtering
  SearchFilters,
  SearchSuggestion,
  
  // Component props
  VenueCardProps,
  VibeTagsProps,
  SearchInterfaceProps,
  InteractiveMapProps,
  
  // Utility types
  VenueListItem,
  VenueMapMarker,
  Breadcrumb,
  PaginationParams,
  PaginationMeta,
  
  // Enums and constants
  VibeTagCategory,
  ErrorType,
  
  // Validation
  ValidationError,
  ValidationResult
} from './index';

// ============================================================================
// API TYPES
// ============================================================================
export type {
  // Request types
  SearchVenuesRequest,
  GetVenueRequest,
  GetPopularVibesRequest,
  SearchSuggestionsRequest,
  UpdateVenueRequest,
  
  // Response types
  ApiResponse,
  ApiErrorResponse,
  SearchVenuesResponse,
  GetVenueResponse,
  GetPopularVibesResponse,
  GetTrendingVenuesResponse,
  GetSearchSuggestionsResponse,
  GetMapDataResponse,
  GetAnalyticsResponse,
  
  // n8n integration
  N8nVenuePayload,
  N8nVibeAnalysisPayload,
  
  // Validation schemas
  SearchFiltersSchema,
  PaginationSchema,
  
  // Utility types
  ApiHandler,
  ApiRouteResponse,
  VenueSearchQuery,
  VenueDetailQuery,
  PopularVibesQuery,
  
  // Cache types
  CacheKey,
  CacheData,
  
  // Webhook types
  WebhookEventType,
  WebhookPayload
} from './api';

// ============================================================================
// DATABASE TYPES
// ============================================================================
export type {
  // Drizzle inferred types
  DbVenue,
  DbNewVenue,
  DbVibeTag,
  DbNewVibeTag,
  DbSearchAnalytic,
  DbNewSearchAnalytic,
  
  // JSON field types
  ReviewsJsonField,
  VibeTagsJsonField,
  
  // Query result types
  VenueWithParsedJson,
  VenueSearchResult,
  VenueDetailResult,
  VibeTagWithStats,
  
  // Repository types
  VenueQueryOptions,
  SearchQueryBuilder,
  
  // Aggregation types
  VenueStats,
  VibeTagStats,
  SearchAnalyticsStats,
  
  // Migration types
  MigrationVenue,
  BatchVenueUpdate,
  BatchVibeTagUpdate,
  
  // Validation types
  DbValidationError,
  DbValidationResult,
  
  // Transaction types
  TransactionContext,
  TransactionResult,
  
  // Performance types
  QueryPerformance,
  DatabaseHealth
} from './database';

// ============================================================================
// COMMONLY USED TYPE COMBINATIONS
// ============================================================================

// Import the types we need for composite types
import type {
  VenueListItem,
  PaginationMeta,
  SearchFilters,
  VibeTag,
  Venue,
  Breadcrumb,
  SearchSuggestion,
  VenueMapMarker
} from './index';

// For venue listing pages
export type VenueListingData = {
  venues: VenueListItem[];
  pagination: PaginationMeta;
  filters: SearchFilters;
  popularVibes: VibeTag[];
};

// For venue detail pages
export type VenueDetailData = {
  venue: Venue;
  relatedVenues: VenueListItem[];
  nearbyVenues: VenueListItem[];
  breadcrumbs: Breadcrumb[];
};

// For homepage data
export type HomepageData = {
  popularVibes: VibeTag[];
  trendingVenues: VenueListItem[];
  featuredVibes: VibeTag[];
  stats: {
    totalVenues: number;
    totalVibes: number;
  };
};

// For search results
export type SearchResultsData = {
  venues: VenueListItem[];
  suggestions: SearchSuggestion[];
  filters: SearchFilters;
  pagination: PaginationMeta;
  executionTime: number;
};

// For map data
export type MapData = {
  markers: VenueMapMarker[];
  bounds: {
    north: number;
    south: number;
    east: number;
    west: number;
  };
  clustering: boolean;
};

// ============================================================================
// TYPE GUARDS AND UTILITIES
// ============================================================================

// Type guard functions
export const isVenue = (obj: any): obj is Venue => {
  return obj && typeof obj.businessId === 'string' && typeof obj.name === 'string';
};

export const isVibeTag = (obj: any): obj is VibeTag => {
  return obj && typeof obj.id === 'string' && typeof obj.name === 'string';
};

export const isSearchFilters = (obj: any): obj is SearchFilters => {
  return obj && typeof obj === 'object';
};

// Utility type for making all properties optional except specified ones
export type PartialExcept<T, K extends keyof T> = Partial<T> & Pick<T, K>;

// Utility type for making all properties required except specified ones
export type RequiredExcept<T, K extends keyof T> = Required<T> & Partial<Pick<T, K>>;

// Utility type for deep partial
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

// ============================================================================
// CONSTANTS AND DEFAULTS
// ============================================================================

// Import additional types for constants
import type { PaginationParams, VibeTagCategory } from './index';

// Default search filters
export const DEFAULT_SEARCH_FILTERS: SearchFilters = {
  vibes: [],
  vibeOperator: 'OR',
  categories: [],
  rating: { min: 0, max: 5 },
  reviewCount: { min: 0, max: 10000 },
  priceLevel: [1, 2, 3, 4],
  sortBy: 'relevance',
  sortOrder: 'desc'
};

// Default pagination
export const DEFAULT_PAGINATION: PaginationParams = {
  page: 1,
  limit: 20,
  offset: 0
};

// Vibe tag categories
export const VIBE_TAG_CATEGORIES: VibeTagCategory[] = [
  'atmosphere',
  'service', 
  'crowd',
  'music',
  'food'
];

// API error codes
export const API_ERROR_CODES = {
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  NOT_FOUND: 'NOT_FOUND',
  RATE_LIMIT: 'RATE_LIMIT',
  SERVER_ERROR: 'SERVER_ERROR',
  DATABASE_ERROR: 'DATABASE_ERROR',
  EXTERNAL_API_ERROR: 'EXTERNAL_API_ERROR'
} as const;

// ============================================================================
// VALIDATION UTILITIES
// ============================================================================
export {
  validateSearchFilters,
  validatePagination,
  validateVenueVibeTag,
  validateReview,
  sanitizeSearchQuery,
  normalizeVibeTagName,
  createValidationError,
  combineValidationResults,
  VALIDATION_LIMITS,
  VALID_VIBE_CATEGORIES,
  VALID_SORT_FIELDS,
  VALID_SORT_ORDERS,
  VALID_VIBE_OPERATORS
} from './validation';