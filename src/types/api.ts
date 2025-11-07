// API-specific type definitions
// These types are specifically designed for API request/response handling

import type { 
  Venue, 
  VibeTag, 
  SearchFilters, 
  VenueListItem,
  VenueMapMarker,
  SearchSuggestion,
  Breadcrumb,
  PaginationMeta
} from './index';

// ============================================================================
// REQUEST TYPES
// ============================================================================

// Search venues request
export interface SearchVenuesRequest {
  query?: string;
  filters?: Partial<SearchFilters>;
  page?: number;
  limit?: number;
  includeCoordinates?: boolean;
  includePhotos?: boolean;
}

// Get venue by ID/slug request
export interface GetVenueRequest {
  identifier: string; // Can be businessId or slug
  includeRelated?: boolean;
  includeNearby?: boolean;
  nearbyRadius?: number; // in kilometers
}

// Get popular vibes request
export interface GetPopularVibesRequest {
  limit?: number;
  category?: string;
  period?: 'daily' | 'weekly' | 'monthly' | 'all-time';
}

// Search suggestions request
export interface SearchSuggestionsRequest {
  query: string;
  limit?: number;
  includeVibes?: boolean;
  includeVenues?: boolean;
}

// Update venue request (for admin/n8n)
export interface UpdateVenueRequest {
  businessId: string;
  updates: Partial<Venue>;
  source?: 'n8n' | 'admin' | 'api';
}

// ============================================================================
// RESPONSE TYPES
// ============================================================================

// Base API response wrapper
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  timestamp: string;
  requestId?: string;
}

// Error response
export interface ApiErrorResponse {
  success: false;
  error: {
    type: string;
    message: string;
    code?: string;
    details?: Record<string, any>;
  };
  timestamp: string;
  requestId?: string;
}

// Search venues response
export interface SearchVenuesResponse {
  venues: VenueListItem[];
  pagination: PaginationMeta;
  filters: SearchFilters;
  searchQuery?: string;
  executionTime: number;
  suggestions?: SearchSuggestion[];
}

// Get venue detail response
export interface GetVenueResponse {
  venue: Venue;
  relatedVenues: VenueListItem[];
  nearbyVenues: VenueListItem[];
  breadcrumbs: Breadcrumb[];
  seoData: {
    title: string;
    description: string;
    keywords: string[];
    canonicalUrl: string;
    structuredData: Record<string, any>;
  };
}

// Popular vibes response
export interface GetPopularVibesResponse {
  popular: VibeTag[];
  trending: VibeTag[];
  byCategory: Record<string, VibeTag[]>;
  stats: {
    totalVibes: number;
    totalSearches: number;
    lastUpdated: string;
  };
}

// Trending venues response
export interface GetTrendingVenuesResponse {
  venues: VenueListItem[];
  period: string;
  algorithm: {
    name: string;
    description: string;
    factors: string[];
  };
  lastUpdated: string;
}

// Search suggestions response
export interface GetSearchSuggestionsResponse {
  suggestions: SearchSuggestion[];
  popularSearches: string[];
  vibeMatches: VibeTag[];
  venueMatches: VenueListItem[];
}

// Map data response (optimized for map rendering)
export interface GetMapDataResponse {
  markers: VenueMapMarker[];
  bounds: {
    north: number;
    south: number;
    east: number;
    west: number;
  };
  clusteringEnabled: boolean;
  totalVenues: number;
}

// Analytics response
export interface GetAnalyticsResponse {
  searchTrends: {
    query: string;
    count: number;
    growth: number;
  }[];
  popularVibes: {
    name: string;
    searchCount: number;
    growth: number;
  }[];
  venueStats: {
    totalVenues: number;
    newThisWeek: number;
    trendingCount: number;
  };
  period: {
    start: string;
    end: string;
  };
}

// ============================================================================
// INTERNAL API TYPES (for n8n integration)
// ============================================================================

// n8n webhook payload for new venue data
export interface N8nVenuePayload {
  businessId: string;
  name: string;
  address: string;
  gmbRating?: number;
  totalReviewsCount?: number;
  reviews?: Array<{
    author: string;
    rating: number;
    text: string;
    date: string;
  }>;
  coordinates?: [number, number];
  photos?: string[];
  category?: string;
  openingHours?: Record<string, string>;
  source: 'google_maps';
  timestamp: string;
}

// n8n AI analysis result payload
export interface N8nVibeAnalysisPayload {
  businessId: string;
  vibeTags: Array<{
    name: string;
    confidence: number;
    reasoning: string;
  }>;
  aiSummary: string;
  whatCustomersSay: string;
  analysisMetadata: {
    model: string;
    version: string;
    reviewsAnalyzed: number;
    timestamp: string;
  };
}

// ============================================================================
// VALIDATION SCHEMAS (for runtime validation)
// ============================================================================

// Search filters validation schema
export interface SearchFiltersSchema {
  vibes?: string[];
  vibeOperator?: 'AND' | 'OR';
  categories?: string[];
  rating?: {
    min?: number;
    max?: number;
  };
  reviewCount?: {
    min?: number;
    max?: number;
  };
  priceLevel?: number[];
  location?: {
    center?: [number, number];
    radius?: number;
  };
  isNew?: boolean;
  isTrending?: boolean;
  isHiddenGem?: boolean;
  sortBy?: 'relevance' | 'rating' | 'reviewCount' | 'distance' | 'newest';
  sortOrder?: 'asc' | 'desc';
}

// Pagination validation schema
export interface PaginationSchema {
  page?: number;
  limit?: number;
}

// ============================================================================
// UTILITY TYPES FOR API HANDLERS
// ============================================================================

// Next.js API route handler types
export type ApiHandler<T = any> = (
  req: any,
  res: any
) => Promise<void>;

// API route response helper
export type ApiRouteResponse<T> = 
  | ApiResponse<T>
  | ApiErrorResponse;

// Query parameter types for different endpoints
export interface VenueSearchQuery {
  q?: string;
  vibes?: string;
  category?: string;
  rating?: string;
  location?: string;
  radius?: string;
  page?: string;
  limit?: string;
  sort?: string;
  order?: string;
}

export interface VenueDetailQuery {
  slug?: string;
  id?: string;
  include?: string;
}

export interface PopularVibesQuery {
  limit?: string;
  category?: string;
  period?: string;
}

// ============================================================================
// CACHE TYPES
// ============================================================================

// Cache key patterns
export type CacheKey = 
  | `venues:search:${string}`
  | `venues:detail:${string}`
  | `vibes:popular:${string}`
  | `venues:trending:${string}`
  | `suggestions:${string}`;

// Cache data structure
export interface CacheData<T> {
  data: T;
  timestamp: number;
  ttl: number;
  key: CacheKey;
}

// ============================================================================
// WEBHOOK TYPES
// ============================================================================

// Webhook event types
export type WebhookEventType = 
  | 'venue.created'
  | 'venue.updated'
  | 'venue.analyzed'
  | 'vibes.updated'
  | 'trending.calculated';

// Webhook payload
export interface WebhookPayload<T = any> {
  event: WebhookEventType;
  data: T;
  timestamp: string;
  source: string;
  version: string;
}