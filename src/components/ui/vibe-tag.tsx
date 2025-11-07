'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { getVibeTagStyle } from '@/lib/vibe-config';
import type { VibeTag as VibeTagType, VenueVibeTag } from '@/types';

// Component props interface
export interface VibeTagProps {
  tag: VibeTagType | VenueVibeTag | string;
  variant?: 'compact' | 'detailed' | 'filter';
  isSelected?: boolean;
  showConfidence?: boolean;
  onClick?: (tag: VibeTagType | VenueVibeTag | string) => void;
  className?: string;
}

// Helper function to extract tag name from different tag types
function getTagName(tag: VibeTagType | VenueVibeTag | string): string {
  if (typeof tag === 'string') return tag;
  if ('displayName' in tag) return tag.name;
  return tag.name;
}

// Helper function to get display name
function getDisplayName(tag: VibeTagType | VenueVibeTag | string): string {
  if (typeof tag === 'string') {
    return getVibeTagStyle(tag).displayName;
  }
  if ('displayName' in tag) return tag.displayName;
  return getVibeTagStyle(tag.name).displayName;
}

// Helper function to get confidence score
function getConfidence(tag: VibeTagType | VenueVibeTag | string): number | undefined {
  if (typeof tag === 'string') return undefined;
  if ('confidence' in tag) return tag.confidence;
  return undefined;
}

export function VibeTag({ 
  tag, 
  variant = 'compact', 
  isSelected = false,
  showConfidence = false,
  onClick,
  className 
}: VibeTagProps) {
  const tagName = getTagName(tag);
  const displayName = getDisplayName(tag);
  const confidence = getConfidence(tag);
  const style = getVibeTagStyle(tagName);
  
  const handleClick = () => {
    if (onClick) {
      onClick(tag);
    }
  };

  // Base classes for all variants
  const baseClasses = cn(
    'inline-flex items-center gap-1 font-medium transition-all duration-200',
    'border rounded-full',
    style.bg,
    style.text,
    style.border,
    {
      // Interactive states
      [style.hover]: onClick && !isSelected,
      'cursor-pointer': onClick,
      'cursor-default': !onClick,
      
      // Selected state
      'ring-2 ring-offset-1': isSelected,
      'ring-blue-500': isSelected,
      'bg-blue-50 text-blue-800 border-blue-200': isSelected && variant === 'filter',
    },
    className
  );

  // Variant-specific classes and content
  switch (variant) {
    case 'compact':
      return (
        <span
          className={cn(baseClasses, 'px-2 py-1 text-xs')}
          onClick={handleClick}
          role={onClick ? 'button' : undefined}
          tabIndex={onClick ? 0 : undefined}
          onKeyDown={onClick ? (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleClick();
            }
          } : undefined}
        >
          <span className="text-sm" role="img" aria-label={displayName}>
            {style.icon}
          </span>
          <span>{displayName}</span>
        </span>
      );

    case 'detailed':
      return (
        <div
          className={cn(baseClasses, 'px-3 py-2 text-sm flex-col items-start gap-1')}
          onClick={handleClick}
          role={onClick ? 'button' : undefined}
          tabIndex={onClick ? 0 : undefined}
          onKeyDown={onClick ? (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleClick();
            }
          } : undefined}
        >
          <div className="flex items-center gap-2">
            <span className="text-base" role="img" aria-label={displayName}>
              {style.icon}
            </span>
            <span className="font-semibold">{displayName}</span>
          </div>
          
          {showConfidence && confidence !== undefined && (
            <div className="flex items-center gap-1 text-xs opacity-75">
              <span>Güven:</span>
              <div className="flex items-center gap-1">
                <div className="w-12 h-1 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-current rounded-full transition-all duration-300"
                    style={{ width: `${confidence * 100}%` }}
                  />
                </div>
                <span>{Math.round(confidence * 100)}%</span>
              </div>
            </div>
          )}
          
          {typeof tag === 'object' && 'description' in tag && tag.description && (
            <p className="text-xs opacity-75 mt-1">{tag.description}</p>
          )}
        </div>
      );

    case 'filter':
      return (
        <button
          className={cn(
            baseClasses, 
            'px-3 py-2 text-sm',
            'hover:shadow-sm active:scale-95',
            {
              'shadow-sm': isSelected,
            }
          )}
          onClick={handleClick}
          type="button"
          aria-pressed={isSelected}
        >
          <span className="text-sm" role="img" aria-label={displayName}>
            {style.icon}
          </span>
          <span>{displayName}</span>
          
          {isSelected && (
            <span className="ml-1 text-xs opacity-75">✓</span>
          )}
        </button>
      );

    default:
      return null;
  }
}

// Preset configurations for common use cases
export const VibeTagPresets = {
  // For venue cards in grid/list view
  VenueCard: (props: Omit<VibeTagProps, 'variant'>) => (
    <VibeTag {...props} variant="compact" />
  ),
  
  // For search filters sidebar
  FilterOption: (props: Omit<VibeTagProps, 'variant'>) => (
    <VibeTag {...props} variant="filter" />
  ),
  
  // For venue detail page with AI analysis
  DetailedAnalysis: (props: Omit<VibeTagProps, 'variant' | 'showConfidence'>) => (
    <VibeTag {...props} variant="detailed" showConfidence />
  ),
  
  // For homepage popular vibes
  PopularVibe: (props: Omit<VibeTagProps, 'variant'>) => (
    <VibeTag {...props} variant="detailed" />
  ),
};

export default VibeTag;