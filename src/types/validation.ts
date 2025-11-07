// Validation utilities and schemas for type safety
// These utilities help validate data at runtime to ensure type safety

import type {
  SearchFilters,
  VenueVibeTag,
  Review,
  ValidationError,
  ValidationResult,
  VibeTagCategory
} from './index';

// ============================================================================
// VALIDATION CONSTANTS
// ============================================================================

export const VALIDATION_LIMITS = {
  // Search limits
  MAX_VIBES_PER_SEARCH: 10,
  MAX_CATEGORIES_PER_SEARCH: 5,
  MAX_SEARCH_QUERY_LENGTH: 200,
  
  // Pagination limits
  MIN_PAGE: 1,
  MAX_PAGE: 1000,
  MIN_LIMIT: 1,
  MAX_LIMIT: 100,
  DEFAULT_LIMIT: 20,
  
  // Rating limits
  MIN_RATING: 0,
  MAX_RATING: 5,
  
  // Location limits
  MAX_RADIUS_KM: 100,
  MIN_RADIUS_KM: 0.1,
  
  // Venue limits
  MAX_VENUE_NAME_LENGTH: 200,
  MAX_ADDRESS_LENGTH: 500,
  MAX_REVIEW_TEXT_LENGTH: 2000,
  MAX_VIBES_PER_VENUE: 8,
  MIN_VIBES_PER_VENUE: 1,
  
  // Vibe tag limits
  MAX_VIBE_NAME_LENGTH: 50,
  MAX_VIBE_DESCRIPTION_LENGTH: 200,
  MIN_CONFIDENCE_SCORE: 0,
  MAX_CONFIDENCE_SCORE: 1
} as const;

export const VALID_VIBE_CATEGORIES: VibeTagCategory[] = [
  'atmosphere',
  'service',
  'crowd',
  'music',
  'food'
];

export const VALID_SORT_FIELDS = [
  'relevance',
  'rating',
  'reviewCount',
  'distance',
  'newest'
] as const;

export const VALID_SORT_ORDERS = ['asc', 'desc'] as const;

export const VALID_VIBE_OPERATORS = ['AND', 'OR'] as const;

// ============================================================================
// VALIDATION FUNCTIONS
// ============================================================================

/**
 * Validates search filters object
 */
export function validateSearchFilters(filters: any): ValidationResult {
  const errors: ValidationError[] = [];
  
  if (!filters || typeof filters !== 'object') {
    errors.push({
      field: 'filters',
      message: 'Filters must be an object',
      code: 'INVALID_TYPE'
    });
    return { isValid: false, errors };
  }
  
  // Validate vibes array
  if (filters.vibes !== undefined) {
    if (!Array.isArray(filters.vibes)) {
      errors.push({
        field: 'vibes',
        message: 'Vibes must be an array',
        code: 'INVALID_TYPE'
      });
    } else if (filters.vibes.length > VALIDATION_LIMITS.MAX_VIBES_PER_SEARCH) {
      errors.push({
        field: 'vibes',
        message: `Maximum ${VALIDATION_LIMITS.MAX_VIBES_PER_SEARCH} vibes allowed`,
        code: 'LIMIT_EXCEEDED'
      });
    } else {
      // Validate each vibe is a string
      filters.vibes.forEach((vibe: any, index: number) => {
        if (typeof vibe !== 'string') {
          errors.push({
            field: `vibes[${index}]`,
            message: 'Each vibe must be a string',
            code: 'INVALID_TYPE'
          });
        }
      });
    }
  }
  
  // Validate vibe operator
  if (filters.vibeOperator !== undefined) {
    if (!VALID_VIBE_OPERATORS.includes(filters.vibeOperator)) {
      errors.push({
        field: 'vibeOperator',
        message: 'Vibe operator must be "AND" or "OR"',
        code: 'INVALID_VALUE'
      });
    }
  }
  
  // Validate categories
  if (filters.categories !== undefined) {
    if (!Array.isArray(filters.categories)) {
      errors.push({
        field: 'categories',
        message: 'Categories must be an array',
        code: 'INVALID_TYPE'
      });
    } else if (filters.categories.length > VALIDATION_LIMITS.MAX_CATEGORIES_PER_SEARCH) {
      errors.push({
        field: 'categories',
        message: `Maximum ${VALIDATION_LIMITS.MAX_CATEGORIES_PER_SEARCH} categories allowed`,
        code: 'LIMIT_EXCEEDED'
      });
    }
  }
  
  // Validate rating range
  if (filters.rating !== undefined) {
    if (typeof filters.rating !== 'object' || filters.rating === null) {
      errors.push({
        field: 'rating',
        message: 'Rating must be an object with min and max properties',
        code: 'INVALID_TYPE'
      });
    } else {
      if (typeof filters.rating.min !== 'number' || 
          filters.rating.min < VALIDATION_LIMITS.MIN_RATING || 
          filters.rating.min > VALIDATION_LIMITS.MAX_RATING) {
        errors.push({
          field: 'rating.min',
          message: `Rating min must be between ${VALIDATION_LIMITS.MIN_RATING} and ${VALIDATION_LIMITS.MAX_RATING}`,
          code: 'INVALID_RANGE'
        });
      }
      
      if (typeof filters.rating.max !== 'number' || 
          filters.rating.max < VALIDATION_LIMITS.MIN_RATING || 
          filters.rating.max > VALIDATION_LIMITS.MAX_RATING) {
        errors.push({
          field: 'rating.max',
          message: `Rating max must be between ${VALIDATION_LIMITS.MIN_RATING} and ${VALIDATION_LIMITS.MAX_RATING}`,
          code: 'INVALID_RANGE'
        });
      }
      
      if (filters.rating.min > filters.rating.max) {
        errors.push({
          field: 'rating',
          message: 'Rating min cannot be greater than max',
          code: 'INVALID_RANGE'
        });
      }
    }
  }
  
  // Validate location
  if (filters.location !== undefined) {
    if (typeof filters.location !== 'object' || filters.location === null) {
      errors.push({
        field: 'location',
        message: 'Location must be an object',
        code: 'INVALID_TYPE'
      });
    } else {
      // Validate center coordinates
      if (!Array.isArray(filters.location.center) || filters.location.center.length !== 2) {
        errors.push({
          field: 'location.center',
          message: 'Location center must be an array of [longitude, latitude]',
          code: 'INVALID_FORMAT'
        });
      } else {
        const [lng, lat] = filters.location.center;
        if (typeof lng !== 'number' || lng < -180 || lng > 180) {
          errors.push({
            field: 'location.center[0]',
            message: 'Longitude must be between -180 and 180',
            code: 'INVALID_RANGE'
          });
        }
        if (typeof lat !== 'number' || lat < -90 || lat > 90) {
          errors.push({
            field: 'location.center[1]',
            message: 'Latitude must be between -90 and 90',
            code: 'INVALID_RANGE'
          });
        }
      }
      
      // Validate radius
      if (typeof filters.location.radius !== 'number' || 
          filters.location.radius < VALIDATION_LIMITS.MIN_RADIUS_KM || 
          filters.location.radius > VALIDATION_LIMITS.MAX_RADIUS_KM) {
        errors.push({
          field: 'location.radius',
          message: `Radius must be between ${VALIDATION_LIMITS.MIN_RADIUS_KM} and ${VALIDATION_LIMITS.MAX_RADIUS_KM} km`,
          code: 'INVALID_RANGE'
        });
      }
    }
  }
  
  // Validate sort options
  if (filters.sortBy !== undefined && !VALID_SORT_FIELDS.includes(filters.sortBy)) {
    errors.push({
      field: 'sortBy',
      message: `Sort field must be one of: ${VALID_SORT_FIELDS.join(', ')}`,
      code: 'INVALID_VALUE'
    });
  }
  
  if (filters.sortOrder !== undefined && !VALID_SORT_ORDERS.includes(filters.sortOrder)) {
    errors.push({
      field: 'sortOrder',
      message: 'Sort order must be "asc" or "desc"',
      code: 'INVALID_VALUE'
    });
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

/**
 * Validates pagination parameters
 */
export function validatePagination(pagination: any): ValidationResult {
  const errors: ValidationError[] = [];
  
  if (!pagination || typeof pagination !== 'object') {
    errors.push({
      field: 'pagination',
      message: 'Pagination must be an object',
      code: 'INVALID_TYPE'
    });
    return { isValid: false, errors };
  }
  
  // Validate page
  if (pagination.page !== undefined) {
    if (typeof pagination.page !== 'number' || 
        pagination.page < VALIDATION_LIMITS.MIN_PAGE || 
        pagination.page > VALIDATION_LIMITS.MAX_PAGE) {
      errors.push({
        field: 'page',
        message: `Page must be between ${VALIDATION_LIMITS.MIN_PAGE} and ${VALIDATION_LIMITS.MAX_PAGE}`,
        code: 'INVALID_RANGE'
      });
    }
  }
  
  // Validate limit
  if (pagination.limit !== undefined) {
    if (typeof pagination.limit !== 'number' || 
        pagination.limit < VALIDATION_LIMITS.MIN_LIMIT || 
        pagination.limit > VALIDATION_LIMITS.MAX_LIMIT) {
      errors.push({
        field: 'limit',
        message: `Limit must be between ${VALIDATION_LIMITS.MIN_LIMIT} and ${VALIDATION_LIMITS.MAX_LIMIT}`,
        code: 'INVALID_RANGE'
      });
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

/**
 * Validates venue vibe tag
 */
export function validateVenueVibeTag(vibeTag: any): ValidationResult {
  const errors: ValidationError[] = [];
  
  if (!vibeTag || typeof vibeTag !== 'object') {
    errors.push({
      field: 'vibeTag',
      message: 'Vibe tag must be an object',
      code: 'INVALID_TYPE'
    });
    return { isValid: false, errors };
  }
  
  // Validate name
  if (typeof vibeTag.name !== 'string' || vibeTag.name.trim().length === 0) {
    errors.push({
      field: 'name',
      message: 'Vibe tag name must be a non-empty string',
      code: 'REQUIRED'
    });
  } else if (vibeTag.name.length > VALIDATION_LIMITS.MAX_VIBE_NAME_LENGTH) {
    errors.push({
      field: 'name',
      message: `Vibe tag name cannot exceed ${VALIDATION_LIMITS.MAX_VIBE_NAME_LENGTH} characters`,
      code: 'LIMIT_EXCEEDED'
    });
  }
  
  // Validate confidence
  if (typeof vibeTag.confidence !== 'number' || 
      vibeTag.confidence < VALIDATION_LIMITS.MIN_CONFIDENCE_SCORE || 
      vibeTag.confidence > VALIDATION_LIMITS.MAX_CONFIDENCE_SCORE) {
    errors.push({
      field: 'confidence',
      message: `Confidence must be between ${VALIDATION_LIMITS.MIN_CONFIDENCE_SCORE} and ${VALIDATION_LIMITS.MAX_CONFIDENCE_SCORE}`,
      code: 'INVALID_RANGE'
    });
  }
  
  // Validate source
  const validSources = ['ai_analysis', 'manual', 'user_generated'];
  if (!validSources.includes(vibeTag.source)) {
    errors.push({
      field: 'source',
      message: `Source must be one of: ${validSources.join(', ')}`,
      code: 'INVALID_VALUE'
    });
  }
  
  // Validate createdAt
  if (typeof vibeTag.createdAt !== 'string') {
    errors.push({
      field: 'createdAt',
      message: 'CreatedAt must be an ISO date string',
      code: 'INVALID_TYPE'
    });
  } else {
    const date = new Date(vibeTag.createdAt);
    if (isNaN(date.getTime())) {
      errors.push({
        field: 'createdAt',
        message: 'CreatedAt must be a valid ISO date string',
        code: 'INVALID_FORMAT'
      });
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

/**
 * Validates review object
 */
export function validateReview(review: any): ValidationResult {
  const errors: ValidationError[] = [];
  
  if (!review || typeof review !== 'object') {
    errors.push({
      field: 'review',
      message: 'Review must be an object',
      code: 'INVALID_TYPE'
    });
    return { isValid: false, errors };
  }
  
  // Validate required fields
  if (typeof review.id !== 'string' || review.id.trim().length === 0) {
    errors.push({
      field: 'id',
      message: 'Review ID is required',
      code: 'REQUIRED'
    });
  }
  
  if (typeof review.author !== 'string' || review.author.trim().length === 0) {
    errors.push({
      field: 'author',
      message: 'Review author is required',
      code: 'REQUIRED'
    });
  }
  
  if (typeof review.rating !== 'number' || 
      review.rating < VALIDATION_LIMITS.MIN_RATING || 
      review.rating > VALIDATION_LIMITS.MAX_RATING) {
    errors.push({
      field: 'rating',
      message: `Rating must be between ${VALIDATION_LIMITS.MIN_RATING} and ${VALIDATION_LIMITS.MAX_RATING}`,
      code: 'INVALID_RANGE'
    });
  }
  
  if (typeof review.text !== 'string') {
    errors.push({
      field: 'text',
      message: 'Review text must be a string',
      code: 'INVALID_TYPE'
    });
  } else if (review.text.length > VALIDATION_LIMITS.MAX_REVIEW_TEXT_LENGTH) {
    errors.push({
      field: 'text',
      message: `Review text cannot exceed ${VALIDATION_LIMITS.MAX_REVIEW_TEXT_LENGTH} characters`,
      code: 'LIMIT_EXCEEDED'
    });
  }
  
  // Validate date
  if (typeof review.date !== 'string') {
    errors.push({
      field: 'date',
      message: 'Review date must be an ISO date string',
      code: 'INVALID_TYPE'
    });
  } else {
    const date = new Date(review.date);
    if (isNaN(date.getTime())) {
      errors.push({
        field: 'date',
        message: 'Review date must be a valid ISO date string',
        code: 'INVALID_FORMAT'
      });
    }
  }
  
  // Validate source
  const validSources = ['google_maps', 'manual'];
  if (!validSources.includes(review.source)) {
    errors.push({
      field: 'source',
      message: `Source must be one of: ${validSources.join(', ')}`,
      code: 'INVALID_VALUE'
    });
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

/**
 * Sanitizes and normalizes search query
 */
export function sanitizeSearchQuery(query: string): string {
  if (typeof query !== 'string') {
    return '';
  }
  
  return query
    .trim()
    .slice(0, VALIDATION_LIMITS.MAX_SEARCH_QUERY_LENGTH)
    .replace(/[<>]/g, '') // Remove potential HTML
    .replace(/\s+/g, ' '); // Normalize whitespace
}

/**
 * Normalizes vibe tag name for consistent storage
 */
export function normalizeVibeTagName(name: string): string {
  if (typeof name !== 'string') {
    return '';
  }
  
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-zçğıöşü0-9\s]/gi, '') // Keep only Turkish letters, numbers, and spaces
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .slice(0, VALIDATION_LIMITS.MAX_VIBE_NAME_LENGTH);
}

/**
 * Creates a validation error object
 */
export function createValidationError(
  field: string, 
  message: string, 
  code: string
): ValidationError {
  return { field, message, code };
}

/**
 * Combines multiple validation results
 */
export function combineValidationResults(...results: ValidationResult[]): ValidationResult {
  const allErrors = results.flatMap(result => result.errors);
  
  return {
    isValid: allErrors.length === 0,
    errors: allErrors
  };
}