// Example usage of the type definitions
// This file demonstrates how to use the types in real application code

import type {
  Venue,
  VibeTag,
  VenueVibeTag,
  Review,
  SearchFilters,
  VenueListItem,
  SearchVenuesRequest
} from './exports';

import type {
  SearchVenuesResponse
} from './api';

import type { VibeTagsJsonField } from './database';

import {
  validateSearchFilters,
  validateVenueVibeTag,
  sanitizeSearchQuery,
  normalizeVibeTagName,
  DEFAULT_SEARCH_FILTERS
} from './exports';

// ============================================================================
// EXAMPLE 1: Creating a venue object from database data
// ============================================================================

export function createVenueFromDbData(dbData: any): Venue {
  return {
    businessId: dbData.business_id,
    name: dbData.name,
    address: dbData.address,
    gmbRating: dbData.gmb_rating,
    totalReviewsCount: dbData.total_reviews_count,
    openingDate: dbData.opening_date ? new Date(dbData.opening_date) : null,
    reviews: dbData.reviews ? JSON.parse(dbData.reviews) : null,
    vibeTags: dbData.vibe_tags ? JSON.parse(dbData.vibe_tags) : null,
    whatCustomersSay: dbData.what_customers_say,
    lastVibeAnalysis: dbData.last_vibe_analysis ? new Date(dbData.last_vibe_analysis) : null,
    isNew: dbData.is_new || false,
    isTrending: dbData.is_trending || false,
    isHiddenGem: dbData.is_hidden_gem || false,
    createdAt: new Date(dbData.created_at),
    lastTrendingAnalysis: dbData.last_trending_analysis ? new Date(dbData.last_trending_analysis) : null
  };
}

// ============================================================================
// EXAMPLE 2: Creating search filters with validation
// ============================================================================

export function createSearchFilters(params: {
  query?: string;
  vibes?: string[];
  category?: string;
  minRating?: number;
  location?: { lat: number; lng: number; radius: number };
}): SearchFilters {
  const filters: SearchFilters = {
    ...DEFAULT_SEARCH_FILTERS,
    vibes: params.vibes || [],
    categories: params.category ? [params.category] : [],
    rating: {
      min: params.minRating || 0,
      max: 5
    }
  };

  if (params.location) {
    filters.location = {
      center: [params.location.lng, params.location.lat],
      radius: params.location.radius
    };
  }

  // Validate the filters
  const validation = validateSearchFilters(filters);
  if (!validation.isValid) {
    throw new Error(`Invalid search filters: ${validation.errors.map(e => e.message).join(', ')}`);
  }

  return filters;
}

// ============================================================================
// EXAMPLE 3: Processing API request
// ============================================================================

export function processSearchRequest(request: SearchVenuesRequest): {
  sanitizedQuery: string;
  validatedFilters: SearchFilters;
  pagination: { page: number; limit: number; offset: number };
} {
  // Sanitize the search query
  const sanitizedQuery = request.query ? sanitizeSearchQuery(request.query) : '';

  // Create and validate filters
  const filters = request.filters ? 
    { ...DEFAULT_SEARCH_FILTERS, ...request.filters } : 
    DEFAULT_SEARCH_FILTERS;

  const validation = validateSearchFilters(filters);
  if (!validation.isValid) {
    throw new Error(`Invalid filters: ${validation.errors[0]?.message}`);
  }

  // Setup pagination
  const page = Math.max(1, request.page || 1);
  const limit = Math.min(100, Math.max(1, request.limit || 20));
  const offset = (page - 1) * limit;

  return {
    sanitizedQuery,
    validatedFilters: filters,
    pagination: { page, limit, offset }
  };
}

// ============================================================================
// EXAMPLE 4: Creating API response
// ============================================================================

export function createSearchResponse(
  venues: VenueListItem[],
  total: number,
  page: number,
  limit: number,
  filters: SearchFilters,
  executionTime: number
): SearchVenuesResponse {
  const totalPages = Math.ceil(total / limit);
  
  return {
    venues,
    pagination: {
      currentPage: page,
      totalPages,
      totalItems: total,
      itemsPerPage: limit,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1
    },
    filters,
    executionTime
  };
}

// ============================================================================
// EXAMPLE 5: Processing vibe tags from AI analysis
// ============================================================================

export function processAiVibeAnalysis(
  businessId: string,
  aiResults: Array<{ vibe: string; confidence: number; reasoning: string }>
): VibeTagsJsonField {
  const processedTags = aiResults
    .filter(result => result.confidence >= 0.6) // Only keep high-confidence vibes
    .slice(0, 8) // Max 8 vibes per venue
    .map(result => {
      const vibeTag = {
        name: normalizeVibeTagName(result.vibe),
        confidence: result.confidence,
        source: 'ai_analysis' as const,
        createdAt: new Date().toISOString(),
        reasoning: result.reasoning
      };

      // Validate the vibe tag
      const validation = validateVenueVibeTag(vibeTag);
      if (!validation.isValid) {
        console.warn(`Invalid vibe tag for ${businessId}:`, validation.errors);
        return null;
      }

      return vibeTag;
    })
    .filter(tag => tag !== null);

  return {
    tags: processedTags,
    metadata: {
      analysisVersion: '1.0',
      modelUsed: 'openai-gpt-4',
      lastAnalysis: new Date().toISOString(),
      reviewsAnalyzed: aiResults.length
    }
  };
}

// ============================================================================
// EXAMPLE 6: Converting venue to list item (for performance)
// ============================================================================

export function venueToListItem(venue: Venue): VenueListItem {
  return {
    businessId: venue.businessId,
    name: venue.name,
    address: venue.address,
    gmbRating: venue.gmbRating,
    totalReviewsCount: venue.totalReviewsCount,
    vibeTags: venue.vibeTags,
    isNew: venue.isNew,
    isTrending: venue.isTrending,
    isHiddenGem: venue.isHiddenGem,
    slug: venue.businessId.toLowerCase().replace(/[^a-z0-9]/g, '-'),
    primaryPhoto: venue.photos?.[0],
    coordinates: venue.coordinates
  };
}

// ============================================================================
// EXAMPLE 7: Type guards in action
// ============================================================================

export function processUnknownVenueData(data: unknown): Venue | null {
  // Type guard to check if data is a valid venue
  if (
    data &&
    typeof data === 'object' &&
    'businessId' in data &&
    'name' in data &&
    typeof (data as any).businessId === 'string' &&
    typeof (data as any).name === 'string'
  ) {
    // Now TypeScript knows this is likely a venue
    return data as Venue;
  }

  return null;
}

// ============================================================================
// EXAMPLE 8: Working with vibe tag categories
// ============================================================================

export function groupVibesByCategory(vibes: VibeTag[]): Record<string, VibeTag[]> {
  return vibes.reduce((groups, vibe) => {
    const category = vibe.category;
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(vibe);
    return groups;
  }, {} as Record<string, VibeTag[]>);
}

// ============================================================================
// EXAMPLE 9: Error handling with types
// ============================================================================

export class VenueValidationError extends Error {
  constructor(
    public field: string,
    public code: string,
    message: string
  ) {
    super(message);
    this.name = 'VenueValidationError';
  }
}

export function validateVenueData(data: Partial<Venue>): void {
  if (!data.businessId) {
    throw new VenueValidationError('businessId', 'REQUIRED', 'Business ID is required');
  }

  if (!data.name || data.name.trim().length === 0) {
    throw new VenueValidationError('name', 'REQUIRED', 'Venue name is required');
  }

  if (data.gmbRating !== null && data.gmbRating !== undefined && (data.gmbRating < 0 || data.gmbRating > 5)) {
    throw new VenueValidationError('gmbRating', 'INVALID_RANGE', 'Rating must be between 0 and 5');
  }
}

// ============================================================================
// EXAMPLE 10: Utility functions for common operations
// ============================================================================

export const VenueUtils = {
  // Get primary vibe for a venue
  getPrimaryVibe(venue: Venue): string | null {
    if (!venue.vibeTags?.tags || venue.vibeTags.tags.length === 0) {
      return null;
    }
    
    // Return the vibe with highest confidence
    const sortedVibes = [...venue.vibeTags.tags].sort((a, b) => b.confidence - a.confidence);
    return sortedVibes[0]?.name || null;
  },

  // Check if venue matches vibe filter
  matchesVibeFilter(venue: Venue, vibes: string[], operator: 'AND' | 'OR' = 'OR'): boolean {
    if (!venue.vibeTags?.tags || vibes.length === 0) {
      return true;
    }

    const venueVibes = venue.vibeTags.tags.map((tag: any) => tag.name);
    
    if (operator === 'AND') {
      return vibes.every(vibe => venueVibes.includes(vibe));
    } else {
      return vibes.some(vibe => venueVibes.includes(vibe));
    }
  },

  // Calculate venue relevance score
  calculateRelevanceScore(venue: Venue, searchQuery: string, vibeFilters: string[]): number {
    let score = 0;

    // Name match
    if (venue.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      score += 10;
    }

    // Address match
    if (venue.address.toLowerCase().includes(searchQuery.toLowerCase())) {
      score += 5;
    }

    // Vibe matches
    if (venue.vibeTags?.tags) {
      const matchingVibes = venue.vibeTags.tags.filter((tag: any) => 
        vibeFilters.includes(tag.name)
      );
      score += matchingVibes.length * 3;
    }

    // Rating boost
    if (venue.gmbRating) {
      score += venue.gmbRating;
    }

    // Status boosts
    if (venue.isTrending) score += 2;
    if (venue.isNew) score += 1;

    return score;
  }
};