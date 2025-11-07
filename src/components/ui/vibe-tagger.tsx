'use client';

import React, { useState, useMemo } from 'react';
import { cn } from '@/lib/utils';
import { VibeTag } from './vibe-tag';
import { getVibeTagsByCategory, VIBE_CATEGORIES } from '@/lib/vibe-config';
import type { VibeTag as VibeTagType, VenueVibeTag, VibeTagCategory } from '@/types';

// Component props interface
export interface VibeTaggerProps {
  tags: (VibeTagType | VenueVibeTag | string)[];
  variant?: 'compact' | 'detailed' | 'filter';
  maxTags?: number;
  showCategories?: boolean;
  showConfidence?: boolean;
  selectedTags?: string[];
  onTagClick?: (tag: VibeTagType | VenueVibeTag | string) => void;
  onTagSelect?: (selectedTags: string[]) => void;
  className?: string;
  emptyMessage?: string;
  layout?: 'horizontal' | 'grid' | 'categorized';
}

export function VibeTagger({
  tags,
  variant = 'compact',
  maxTags,
  showCategories = false,
  showConfidence = false,
  selectedTags = [],
  onTagClick,
  onTagSelect,
  className,
  emptyMessage = 'Henüz vibe etiketi bulunmuyor.',
  layout = 'horizontal'
}: VibeTaggerProps) {
  const [internalSelectedTags, setInternalSelectedTags] = useState<string[]>(selectedTags);
  
  // Use controlled or uncontrolled selection
  const currentSelectedTags = onTagSelect ? selectedTags : internalSelectedTags;
  
  // Process and limit tags
  const processedTags = useMemo(() => {
    const limitedTags = maxTags ? tags.slice(0, maxTags) : tags;
    return limitedTags;
  }, [tags, maxTags]);

  // Group tags by category if needed
  const tagsByCategory = useMemo(() => {
    if (!showCategories) return null;
    
    const grouped: Record<VibeTagCategory, (VibeTagType | VenueVibeTag | string)[]> = {
      atmosphere: [],
      service: [],
      crowd: [],
      music: [],
      food: []
    };
    
    processedTags.forEach(tag => {
      const tagName = typeof tag === 'string' ? tag : tag.name;
      // Find category by checking available vibe tags
      let category: VibeTagCategory = 'atmosphere'; // default
      
      Object.entries(VIBE_CATEGORIES).forEach(([cat, _]) => {
        const categoryTags = getVibeTagsByCategory(cat as VibeTagCategory);
        if (categoryTags.some(catTag => catTag.name === tagName.toLowerCase())) {
          category = cat as VibeTagCategory;
        }
      });
      
      grouped[category].push(tag);
    });
    
    return grouped;
  }, [processedTags, showCategories]);

  // Handle tag click
  const handleTagClick = (tag: VibeTagType | VenueVibeTag | string) => {
    const tagName = typeof tag === 'string' ? tag : tag.name;
    
    if (onTagClick) {
      onTagClick(tag);
    }
    
    if (onTagSelect || (!onTagClick && variant === 'filter')) {
      const newSelectedTags = currentSelectedTags.includes(tagName)
        ? currentSelectedTags.filter(t => t !== tagName)
        : [...currentSelectedTags, tagName];
      
      if (onTagSelect) {
        onTagSelect(newSelectedTags);
      } else {
        setInternalSelectedTags(newSelectedTags);
      }
    }
  };

  // Check if tag is selected
  const isTagSelected = (tag: VibeTagType | VenueVibeTag | string) => {
    const tagName = typeof tag === 'string' ? tag : tag.name;
    return currentSelectedTags.includes(tagName);
  };

  // Render empty state
  if (processedTags.length === 0) {
    return (
      <div className={cn('text-gray-500 text-sm italic', className)}>
        {emptyMessage}
      </div>
    );
  }

  // Render tags by layout
  const renderTags = (tagsToRender: (VibeTagType | VenueVibeTag | string)[]) => {
    const baseClasses = {
      horizontal: 'flex flex-wrap gap-2',
      grid: 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2',
      categorized: 'space-y-4'
    };

    return (
      <div className={baseClasses[layout]}>
        {tagsToRender.map((tag, index) => {
          const tagKey = typeof tag === 'string' ? tag : `${tag.name}-${index}`;
          
          return (
            <VibeTag
              key={tagKey}
              tag={tag}
              variant={variant}
              isSelected={isTagSelected(tag)}
              showConfidence={showConfidence}
              onClick={handleTagClick}
            />
          );
        })}
      </div>
    );
  };

  // Render categorized layout
  if (layout === 'categorized' && tagsByCategory) {
    return (
      <div className={cn('space-y-6', className)}>
        {Object.entries(tagsByCategory).map(([category, categoryTags]) => {
          if (categoryTags.length === 0) return null;
          
          return (
            <div key={category} className="space-y-3">
              <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                {VIBE_CATEGORIES[category as VibeTagCategory]}
              </h3>
              <div className="flex flex-wrap gap-2">
                {categoryTags.map((tag, index) => {
                  const tagKey = typeof tag === 'string' ? tag : `${tag.name}-${index}`;
                  
                  return (
                    <VibeTag
                      key={tagKey}
                      tag={tag}
                      variant={variant}
                      isSelected={isTagSelected(tag)}
                      showConfidence={showConfidence}
                      onClick={handleTagClick}
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  // Render standard layouts
  return (
    <div className={className}>
      {renderTags(processedTags)}
      
      {/* Show "more tags" indicator if tags were limited */}
      {maxTags && tags.length > maxTags && (
        <div className="mt-2 text-xs text-gray-500">
          +{tags.length - maxTags} daha fazla etiket
        </div>
      )}
    </div>
  );
}

// Preset configurations for common use cases
export const VibeTaggerPresets = {
  // For venue cards - compact horizontal layout
  VenueCard: (props: Omit<VibeTaggerProps, 'variant' | 'layout' | 'maxTags'>) => (
    <VibeTagger 
      {...props} 
      variant="compact" 
      layout="horizontal" 
      maxTags={4}
    />
  ),
  
  // For search filters - filter variant with categories
  SearchFilter: (props: Omit<VibeTaggerProps, 'variant' | 'layout' | 'showCategories'>) => (
    <VibeTagger 
      {...props} 
      variant="filter" 
      layout="categorized" 
      showCategories
    />
  ),
  
  // For venue detail page - detailed with confidence
  VenueDetail: (props: Omit<VibeTaggerProps, 'variant' | 'showConfidence' | 'layout'>) => (
    <VibeTagger 
      {...props} 
      variant="detailed" 
      showConfidence 
      layout="grid"
    />
  ),
  
  // For homepage popular vibes - grid layout
  PopularVibes: (props: Omit<VibeTaggerProps, 'variant' | 'layout'>) => (
    <VibeTagger 
      {...props} 
      variant="detailed" 
      layout="grid"
    />
  ),
  
  // For mobile-optimized compact view
  MobileCompact: (props: Omit<VibeTaggerProps, 'variant' | 'layout' | 'maxTags'>) => (
    <VibeTagger 
      {...props} 
      variant="compact" 
      layout="horizontal" 
      maxTags={3}
    />
  ),
};

export default VibeTagger;