# Type Definitions for AI Vibe Venue Guide

This directory contains comprehensive TypeScript type definitions for the AI Vibe Venue Guide application. The types are designed to match the existing database structure while providing type safety and developer experience improvements.

## File Structure

```
src/types/
├── index.ts          # Core application types
├── api.ts           # API request/response types
├── database.ts      # Database-specific types
├── validation.ts    # Validation utilities and schemas
├── exports.ts       # Barrel exports and utility types
├── examples.ts      # Usage examples and utility functions
└── README.md        # This documentation
```

## Core Types

### Venue
The main venue entity that matches the existing `businesses` table structure:

```typescript
interface Venue {
  businessId: string;
  name: string;
  address: string;
  gmbRating: number | null;
  totalReviewsCount: number | null;
  openingDate: Date | null;
  reviews: Review[] | null;
  vibeTags: VibeTagsJsonField | null;
  whatCustomersSay: string | null;
  lastVibeAnalysis: Date | null;
  isNew: boolean;
  isTrending: boolean;
  isHiddenGem: boolean;
  createdAt: Date;
  lastTrendingAnalysis: Date | null;
  // ... additional computed fields
}
```

### VibeTag
Reference vibe tags from the `vibe_tags` table:

```typescript
interface VibeTag {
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
```

### SearchFilters
Comprehensive search and filtering options:

```typescript
interface SearchFilters {
  vibes: string[];
  vibeOperator: 'AND' | 'OR';
  categories: string[];
  rating: { min: number; max: number; };
  reviewCount: { min: number; max: number; };
  priceLevel: number[];
  location?: {
    center: [number, number];
    radius: number;
  };
  isNew?: boolean;
  isTrending?: boolean;
  isHiddenGem?: boolean;
  sortBy: 'relevance' | 'rating' | 'reviewCount' | 'distance' | 'newest';
  sortOrder: 'asc' | 'desc';
}
```

## Database Integration

### JSON Field Types
The types properly handle the JSONB fields in the database:

- `VibeTagsJsonField`: Structure for the `vibe_tags` JSON column
- `ReviewsJsonField`: Structure for the `reviews` JSON column

### Drizzle ORM Integration
The types work seamlessly with the existing Drizzle ORM schema:

```typescript
// Re-exported from schema
export type DbVenue = typeof venues.$inferSelect;
export type DbNewVenue = typeof venues.$inferInsert;
```

## API Types

### Request/Response Types
Comprehensive API types for all endpoints:

```typescript
interface SearchVenuesRequest {
  query?: string;
  filters?: Partial<SearchFilters>;
  page?: number;
  limit?: number;
  includeCoordinates?: boolean;
  includePhotos?: boolean;
}

interface SearchVenuesResponse {
  venues: VenueListItem[];
  pagination: PaginationMeta;
  filters: SearchFilters;
  executionTime: number;
  suggestions?: SearchSuggestion[];
}
```

### n8n Integration Types
Special types for n8n webhook integration:

```typescript
interface N8nVenuePayload {
  businessId: string;
  name: string;
  address: string;
  // ... Google Maps data
}

interface N8nVibeAnalysisPayload {
  businessId: string;
  vibeTags: Array<{
    name: string;
    confidence: number;
    reasoning: string;
  }>;
  aiSummary: string;
  // ... AI analysis results
}
```

## Validation

### Runtime Validation
Comprehensive validation functions with detailed error reporting:

```typescript
function validateSearchFilters(filters: any): ValidationResult;
function validateVenueVibeTag(vibeTag: any): ValidationResult;
function validateReview(review: any): ValidationResult;
```

### Sanitization Utilities
Input sanitization for security:

```typescript
function sanitizeSearchQuery(query: string): string;
function normalizeVibeTagName(name: string): string;
```

### Validation Limits
Configurable validation limits:

```typescript
export const VALIDATION_LIMITS = {
  MAX_VIBES_PER_SEARCH: 10,
  MAX_CATEGORIES_PER_SEARCH: 5,
  MAX_SEARCH_QUERY_LENGTH: 200,
  // ... more limits
} as const;
```

## Component Props

### UI Component Types
Type-safe props for React components:

```typescript
interface VenueCardProps {
  venue: Venue;
  variant: 'grid' | 'list' | 'map-popup';
  showVibes: boolean;
  onVenueClick?: (venue: Venue) => void;
  className?: string;
}

interface VibeTagsProps {
  tags: VibeTag[] | VenueVibeTag[];
  variant: 'compact' | 'detailed' | 'filter';
  onTagClick?: (tag: VibeTag | VenueVibeTag) => void;
  maxTags?: number;
  className?: string;
}
```

## Usage Examples

The `examples.ts` file contains practical examples of how to use these types:

1. **Creating venues from database data**
2. **Building search filters with validation**
3. **Processing API requests**
4. **Creating API responses**
5. **Processing AI vibe analysis**
6. **Converting between different venue representations**
7. **Type guards for runtime type checking**
8. **Utility functions for common operations**

## Key Features

### Type Safety
- All types match the existing database structure
- Comprehensive validation at runtime
- Type guards for safe type checking
- Proper handling of nullable fields

### Performance Optimized
- Separate types for list views (`VenueListItem`)
- Map-optimized types (`VenueMapMarker`)
- Pagination helpers
- Efficient query result types

### Developer Experience
- Comprehensive JSDoc comments
- Usage examples
- Validation error messages
- Barrel exports for easy importing

### Extensibility
- Modular type organization
- Easy to add new types
- Backward compatible
- Future-proof design

## Import Usage

### Basic Types
```typescript
import type { Venue, VibeTag, SearchFilters } from '@/types';
```

### API Types
```typescript
import type { SearchVenuesRequest, SearchVenuesResponse } from '@/types/api';
```

### Database Types
```typescript
import type { VenueWithParsedJson, VibeTagsJsonField } from '@/types/database';
```

### Validation
```typescript
import { validateSearchFilters, sanitizeSearchQuery } from '@/types/validation';
```

### Everything
```typescript
import type { Venue, SearchFilters } from '@/types/exports';
import { validateSearchFilters, DEFAULT_SEARCH_FILTERS } from '@/types/exports';
```

## Requirements Satisfied

This implementation satisfies all the requirements from task 3:

✅ **Mevcut businesses tablosuna uygun Venue interface tanımla**
- Complete Venue interface matching the existing database structure

✅ **Vibe_tags JSON field'ı için VibeTag type oluştur**
- VibeTagsJsonField for the JSON structure
- VenueVibeTag for individual vibe tags
- VibeTag for the reference table

✅ **Mevcut veri yapısını kullanarak SearchFilters interface kodla**
- Comprehensive SearchFilters interface with all filtering options

✅ **API response types'ları mevcut data structure'a göre tanımla**
- Complete API request/response types
- Proper pagination types
- Error handling types
- n8n integration types

The types are production-ready and provide a solid foundation for the rest of the application development.