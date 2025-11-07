// Core type definitions for the AI Vibe Venue Guide application
// Based on existing database schema and requirements

// Re-export database types
export type { Venue as DbVenue, VibeTag as DbVibeTag } from '../lib/db/schema';

// Import database JSON field types
import type { VibeTagsJsonField, ReviewsJsonField } from './database';
export type { VibeTagsJsonField, ReviewsJsonField } from './database';

// Enhanced Venue interface that matches the existing businesses table structure
export interface Venue {
  // Primary identifier
  businessId: string;
  
  // Basic venue information
  name: string;
  address: string;
  gmbRating: number | null;
  totalReviewsCount: number | null;
  openingDate: Date | null;
  
  // Reviews and analysis data (JSON fields from existing structure)
  reviews: Review[] | null;
  vibeTags: VibeTagsJsonField | null;
  whatCustomersSay: string | null;
  lastVibeAnalysis: Date | null;
  
  // Status flags
  isNew: boolean;
  isTrending: boolean;
  isHiddenGem: boolean;
  
  // Timestamps
  createdAt: Date;
  lastTrendingAnalysis: Date | null;
  
  // Computed/derived fields for frontend use
  slug?: string;
  coordinates?: [number, number];
  photos?: string[];
  aiSummary?: string;
  category?: string;
  priceLevel?: number;
}

// VibeTag interface that matches the vibe_tags table
export interface VibeTag {
  id: string;
  name: string;
  displayName: string;
  color: string;
  icon: string;
  category: VibeTagCategory;
  description: string | null;
  searchCount: number;
  createdAt: Date;
}

// Vibe tag categories as defined in the design document
export type VibeTagCategory = 'atmosphere' | 'service' | 'crowd' | 'music' | 'food';

// Vibe tags as they appear in the venue's vibe_tags JSON field
export interface VenueVibeTag {
  name: string;
  confidence: number; // AI confidence score (0-1)
  source: 'ai_analysis' | 'manual' | 'user_generated';
  createdAt: string; // ISO date string
}

// Review structure as stored in the reviews JSON field
export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string; // ISO date string
  source: 'google_maps' | 'manual';
  language?: string;
  helpful?: number;
}

// Search filters interface for advanced filtering
export interface SearchFilters {
  // Vibe-based filtering
  vibes: string[]; // Array of vibe tag names
  vibeOperator: 'AND' | 'OR'; // How to combine multiple vibes
  
  // Traditional filters
  categories: string[];
  rating: {
    min: number;
    max: number;
  };
  reviewCount: {
    min: number;
    max: number;
  };
  priceLevel: number[]; // Array of price levels (1-4)
  
  // Location-based filtering
  location?: {
    center: [number, number]; // [longitude, latitude]
    radius: number; // in kilometers
  };
  
  // Status filters
  isNew?: boolean;
  isTrending?: boolean;
  isHiddenGem?: boolean;
  
  // Sorting options
  sortBy: 'relevance' | 'rating' | 'reviewCount' | 'distance' | 'newest';
  sortOrder: 'asc' | 'desc';
}

// API Response Types

// Venue search response
export interface VenueSearchResponse {
  venues: Venue[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
  filters: SearchFilters;
  searchQuery?: string;
  executionTime?: number; // in milliseconds
}

// Popular vibes response for homepage
export interface PopularVibesResponse {
  vibes: VibeTag[];
  trending: VibeTag[];
  categories: Record<VibeTagCategory, VibeTag[]>;
  lastUpdated: string; // ISO date string
}

// Venue detail response
export interface VenueDetailResponse {
  venue: Venue;
  relatedVenues: Venue[];
  nearbyVenues: Venue[];
  popularVibes: VibeTag[];
  breadcrumbs: Breadcrumb[];
}

// Trending venues response
export interface TrendingVenuesResponse {
  venues: Venue[];
  period: 'daily' | 'weekly' | 'monthly';
  lastUpdated: string;
  algorithm: string; // Description of trending algorithm used
}

// Search suggestions response
export interface SearchSuggestionsResponse {
  suggestions: SearchSuggestion[];
  popularSearches: string[];
  vibeMatches: VibeTag[];
}

// Individual search suggestion
export interface SearchSuggestion {
  text: string;
  type: 'venue' | 'vibe' | 'category' | 'location';
  count?: number; // Number of results for this suggestion
  icon?: string;
}

// Breadcrumb for navigation
export interface Breadcrumb {
  label: string;
  href: string;
  isActive: boolean;
}

// API Error response
export interface ApiError {
  error: {
    type: ErrorType;
    message: string;
    code?: string;
    details?: Record<string, any>;
    timestamp: string;
  };
}

// Error types
export enum ErrorType {
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  NOT_FOUND = 'NOT_FOUND',
  RATE_LIMIT = 'RATE_LIMIT',
  SERVER_ERROR = 'SERVER_ERROR',
  DATABASE_ERROR = 'DATABASE_ERROR',
  EXTERNAL_API_ERROR = 'EXTERNAL_API_ERROR'
}

// Component Props Types

// VenueCard component props
export interface VenueCardProps {
  venue: Venue;
  variant: 'grid' | 'list' | 'map-popup';
  showVibes: boolean;
  onVenueClick?: (venue: Venue) => void;
  className?: string;
}

// VibeTagger component props
export interface VibeTagsProps {
  tags: VibeTag[] | VenueVibeTag[];
  variant: 'compact' | 'detailed' | 'filter';
  onTagClick?: (tag: VibeTag | VenueVibeTag) => void;
  maxTags?: number;
  className?: string;
}

// SearchInterface component props
export interface SearchInterfaceProps {
  onSearch: (query: string, filters: SearchFilters) => void;
  popularVibes: VibeTag[];
  suggestions: SearchSuggestion[];
  initialQuery?: string;
  initialFilters?: Partial<SearchFilters>;
  className?: string;
}

// InteractiveMap component props
export interface InteractiveMapProps {
  venues: Venue[];
  center: [number, number];
  zoom: number;
  onVenueClick: (venue: Venue) => void;
  selectedVenue?: string;
  clustering: boolean;
  className?: string;
}

// Utility Types

// Partial venue for list views (optimized payload)
export type VenueListItem = Pick<Venue, 
  | 'businessId' 
  | 'name' 
  | 'address' 
  | 'gmbRating' 
  | 'totalReviewsCount' 
  | 'vibeTags'
  | 'isNew'
  | 'isTrending'
  | 'isHiddenGem'
> & {
  slug: string;
  primaryPhoto?: string;
  coordinates?: [number, number];
};

// Venue for map markers (minimal data)
export type VenueMapMarker = Pick<Venue, 
  | 'businessId' 
  | 'name' 
  | 'gmbRating'
> & {
  coordinates: [number, number];
  primaryVibe?: string;
};

// Search analytics data
export interface SearchAnalytics {
  id: string;
  query: string | null;
  vibeTagsArray: string[] | null;
  resultCount: number | null;
  userSession: string | null;
  timestamp: Date;
}

// Form validation types
export interface ValidationError {
  field: string;
  message: string;
  code: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}

// Pagination helpers
export interface PaginationParams {
  page: number;
  limit: number;
  offset: number;
}

export interface PaginationMeta {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}