import { describe, it, expect } from 'vitest';
import { 
  VIBE_TAG_STYLES, 
  DEFAULT_VIBE_STYLE,
  getVibeTagStyle,
  getVibeTagsByCategory,
  POPULAR_VIBE_TAGS,
  VIBE_CATEGORIES
} from '../vibe-config';

describe('Vibe Configuration', () => {
  describe('VIBE_TAG_STYLES', () => {
    it('contains expected vibe tags', () => {
      expect(VIBE_TAG_STYLES.romantic).toBeDefined();
      expect(VIBE_TAG_STYLES.calm).toBeDefined();
      expect(VIBE_TAG_STYLES.energetic).toBeDefined();
      expect(VIBE_TAG_STYLES.luxury).toBeDefined();
      expect(VIBE_TAG_STYLES.family).toBeDefined();
    });

    it('has consistent structure for all vibe tags', () => {
      Object.entries(VIBE_TAG_STYLES).forEach(([name, style]) => {
        expect(style).toHaveProperty('bg');
        expect(style).toHaveProperty('text');
        expect(style).toHaveProperty('border');
        expect(style).toHaveProperty('hover');
        expect(style).toHaveProperty('icon');
        expect(style).toHaveProperty('category');
        expect(style).toHaveProperty('displayName');
        
        // Check that all properties are strings
        expect(typeof style.bg).toBe('string');
        expect(typeof style.text).toBe('string');
        expect(typeof style.border).toBe('string');
        expect(typeof style.hover).toBe('string');
        expect(typeof style.icon).toBe('string');
        expect(typeof style.category).toBe('string');
        expect(typeof style.displayName).toBe('string');
        
        // Check CSS class format
        expect(style.bg).toMatch(/^bg-\w+-\d+$/);
        expect(style.text).toMatch(/^text-\w+-\d+$/);
        expect(style.border).toMatch(/^border-\w+-\d+$/);
        expect(style.hover).toMatch(/^hover:bg-\w+-\d+$/);
      });
    });

    it('has valid category values', () => {
      const validCategories = ['atmosphere', 'service', 'crowd', 'music', 'food'];
      
      Object.values(VIBE_TAG_STYLES).forEach(style => {
        expect(validCategories).toContain(style.category);
      });
    });

    it('has unique display names', () => {
      const displayNames = Object.values(VIBE_TAG_STYLES).map(style => style.displayName);
      const uniqueDisplayNames = [...new Set(displayNames)];
      
      expect(displayNames).toHaveLength(uniqueDisplayNames.length);
    });

    it('has unique icons', () => {
      const icons = Object.values(VIBE_TAG_STYLES).map(style => style.icon);
      const uniqueIcons = [...new Set(icons)];
      
      expect(icons).toHaveLength(uniqueIcons.length);
    });
  });

  describe('DEFAULT_VIBE_STYLE', () => {
    it('has the same structure as other vibe styles', () => {
      expect(DEFAULT_VIBE_STYLE).toHaveProperty('bg');
      expect(DEFAULT_VIBE_STYLE).toHaveProperty('text');
      expect(DEFAULT_VIBE_STYLE).toHaveProperty('border');
      expect(DEFAULT_VIBE_STYLE).toHaveProperty('hover');
      expect(DEFAULT_VIBE_STYLE).toHaveProperty('icon');
      expect(DEFAULT_VIBE_STYLE).toHaveProperty('category');
      expect(DEFAULT_VIBE_STYLE).toHaveProperty('displayName');
    });

    it('uses gray colors for unknown tags', () => {
      expect(DEFAULT_VIBE_STYLE.bg).toBe('bg-gray-50');
      expect(DEFAULT_VIBE_STYLE.text).toBe('text-gray-800');
      expect(DEFAULT_VIBE_STYLE.border).toBe('border-gray-200');
    });
  });

  describe('getVibeTagStyle', () => {
    it('returns correct style for known vibe tags', () => {
      const romanticStyle = getVibeTagStyle('romantic');
      expect(romanticStyle).toEqual(VIBE_TAG_STYLES.romantic);
      
      const calmStyle = getVibeTagStyle('calm');
      expect(calmStyle).toEqual(VIBE_TAG_STYLES.calm);
    });

    it('returns default style for unknown vibe tags', () => {
      const unknownStyle = getVibeTagStyle('unknown-vibe');
      expect(unknownStyle).toEqual(DEFAULT_VIBE_STYLE);
    });

    it('handles case insensitive matching', () => {
      const upperCaseStyle = getVibeTagStyle('ROMANTIC');
      expect(upperCaseStyle).toEqual(VIBE_TAG_STYLES.romantic);
      
      const mixedCaseStyle = getVibeTagStyle('RoMaNtIc');
      expect(mixedCaseStyle).toEqual(VIBE_TAG_STYLES.romantic);
    });

    it('handles spaces and special characters', () => {
      const spacedStyle = getVibeTagStyle('ro man tic');
      expect(spacedStyle).toEqual(VIBE_TAG_STYLES.romantic);
      
      const specialCharStyle = getVibeTagStyle('ro-man_tic!');
      expect(spacedStyle).toEqual(VIBE_TAG_STYLES.romantic);
    });

    it('handles empty and null inputs', () => {
      const emptyStyle = getVibeTagStyle('');
      expect(emptyStyle).toEqual(DEFAULT_VIBE_STYLE);
      
      const nullStyle = getVibeTagStyle(null as any);
      expect(nullStyle).toEqual(DEFAULT_VIBE_STYLE);
    });
  });

  describe('getVibeTagsByCategory', () => {
    it('returns tags for atmosphere category', () => {
      const atmosphereTags = getVibeTagsByCategory('atmosphere');
      
      expect(atmosphereTags.length).toBeGreaterThan(0);
      atmosphereTags.forEach(tag => {
        expect(tag.category).toBe('atmosphere');
        expect(tag).toHaveProperty('name');
        expect(tag).toHaveProperty('displayName');
        expect(tag).toHaveProperty('icon');
      });
    });

    it('returns tags for service category', () => {
      const serviceTags = getVibeTagsByCategory('service');
      
      expect(serviceTags.length).toBeGreaterThan(0);
      serviceTags.forEach(tag => {
        expect(tag.category).toBe('service');
      });
    });

    it('returns tags for crowd category', () => {
      const crowdTags = getVibeTagsByCategory('crowd');
      
      expect(crowdTags.length).toBeGreaterThan(0);
      crowdTags.forEach(tag => {
        expect(tag.category).toBe('crowd');
      });
    });

    it('returns tags for music category', () => {
      const musicTags = getVibeTagsByCategory('music');
      
      expect(musicTags.length).toBeGreaterThan(0);
      musicTags.forEach(tag => {
        expect(tag.category).toBe('music');
      });
    });

    it('returns tags for food category', () => {
      const foodTags = getVibeTagsByCategory('food');
      
      expect(foodTags.length).toBeGreaterThan(0);
      foodTags.forEach(tag => {
        expect(tag.category).toBe('food');
      });
    });

    it('returns empty array for invalid category', () => {
      const invalidTags = getVibeTagsByCategory('invalid' as any);
      expect(invalidTags).toEqual([]);
    });

    it('covers all defined vibe tags across categories', () => {
      const allCategories = ['atmosphere', 'service', 'crowd', 'music', 'food'] as const;
      const allTagsFromCategories = allCategories.flatMap(cat => 
        getVibeTagsByCategory(cat)
      );
      
      const allDefinedTags = Object.keys(VIBE_TAG_STYLES);
      
      expect(allTagsFromCategories).toHaveLength(allDefinedTags.length);
    });
  });

  describe('POPULAR_VIBE_TAGS', () => {
    it('contains only valid vibe tag names', () => {
      POPULAR_VIBE_TAGS.forEach(tagName => {
        expect(VIBE_TAG_STYLES[tagName]).toBeDefined();
      });
    });

    it('has reasonable number of popular tags', () => {
      expect(POPULAR_VIBE_TAGS.length).toBeGreaterThan(4);
      expect(POPULAR_VIBE_TAGS.length).toBeLessThan(12);
    });

    it('includes diverse categories', () => {
      const categories = POPULAR_VIBE_TAGS.map(tagName => 
        VIBE_TAG_STYLES[tagName].category
      );
      const uniqueCategories = [...new Set(categories)];
      
      expect(uniqueCategories.length).toBeGreaterThan(2);
    });
  });

  describe('VIBE_CATEGORIES', () => {
    it('has Turkish display names', () => {
      expect(VIBE_CATEGORIES.atmosphere).toBe('Atmosfer');
      expect(VIBE_CATEGORIES.service).toBe('Hizmet');
      expect(VIBE_CATEGORIES.crowd).toBe('Kitle');
      expect(VIBE_CATEGORIES.music).toBe('Müzik');
      expect(VIBE_CATEGORIES.food).toBe('Yemek');
    });

    it('covers all category types', () => {
      const categoryKeys = Object.keys(VIBE_CATEGORIES);
      const expectedCategories = ['atmosphere', 'service', 'crowd', 'music', 'food'];
      
      expect(categoryKeys.sort()).toEqual(expectedCategories.sort());
    });

    it('has unique display names', () => {
      const displayNames = Object.values(VIBE_CATEGORIES);
      const uniqueDisplayNames = [...new Set(displayNames)];
      
      expect(displayNames).toHaveLength(uniqueDisplayNames.length);
    });
  });

  describe('Color Consistency', () => {
    it('uses consistent color naming patterns', () => {
      Object.values(VIBE_TAG_STYLES).forEach(style => {
        // Extract color name from bg class (e.g., 'bg-pink-50' -> 'pink')
        const bgColorMatch = style.bg.match(/^bg-(\w+)-\d+$/);
        const textColorMatch = style.text.match(/^text-(\w+)-\d+$/);
        const borderColorMatch = style.border.match(/^border-(\w+)-\d+$/);
        const hoverColorMatch = style.hover.match(/^hover:bg-(\w+)-\d+$/);
        
        expect(bgColorMatch).toBeTruthy();
        expect(textColorMatch).toBeTruthy();
        expect(borderColorMatch).toBeTruthy();
        expect(hoverColorMatch).toBeTruthy();
        
        if (bgColorMatch && textColorMatch && borderColorMatch && hoverColorMatch) {
          const bgColor = bgColorMatch[1];
          const textColor = textColorMatch[1];
          const borderColor = borderColorMatch[1];
          const hoverColor = hoverColorMatch[1];
          
          // All colors should be the same for consistency
          expect(textColor).toBe(bgColor);
          expect(borderColor).toBe(bgColor);
          expect(hoverColor).toBe(bgColor);
        }
      });
    });

    it('uses appropriate color intensities', () => {
      Object.values(VIBE_TAG_STYLES).forEach(style => {
        // Background should be light (50)
        expect(style.bg).toMatch(/-50$/);
        
        // Text should be dark (800)
        expect(style.text).toMatch(/-800$/);
        
        // Border should be medium (200)
        expect(style.border).toMatch(/-200$/);
        
        // Hover should be slightly darker than background (100)
        expect(style.hover).toMatch(/-100$/);
      });
    });
  });
});