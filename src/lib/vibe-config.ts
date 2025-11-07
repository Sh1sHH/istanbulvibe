// Vibe tag configuration and constants
// Based on the design document color palette and icon system

import type { VibeTagCategory } from '@/types';

// Vibe tag color and icon configuration
export const VIBE_TAG_STYLES = {
  // Atmosphere vibes
  romantic: {
    bg: 'bg-pink-50',
    text: 'text-pink-800',
    border: 'border-pink-200',
    hover: 'hover:bg-pink-100',
    icon: '💕',
    category: 'atmosphere' as VibeTagCategory,
    displayName: 'Romantik'
  },
  calm: {
    bg: 'bg-green-50',
    text: 'text-green-800',
    border: 'border-green-200',
    hover: 'hover:bg-green-100',
    icon: '🌿',
    category: 'atmosphere' as VibeTagCategory,
    displayName: 'Sakin'
  },
  energetic: {
    bg: 'bg-orange-50',
    text: 'text-orange-800',
    border: 'border-orange-200',
    hover: 'hover:bg-orange-100',
    icon: '⚡',
    category: 'atmosphere' as VibeTagCategory,
    displayName: 'Canlı'
  },
  luxury: {
    bg: 'bg-purple-50',
    text: 'text-purple-800',
    border: 'border-purple-200',
    hover: 'hover:bg-purple-100',
    icon: '✨',
    category: 'atmosphere' as VibeTagCategory,
    displayName: 'Lüks'
  },
  cozy: {
    bg: 'bg-amber-50',
    text: 'text-amber-800',
    border: 'border-amber-200',
    hover: 'hover:bg-amber-100',
    icon: '🏠',
    category: 'atmosphere' as VibeTagCategory,
    displayName: 'Samimi'
  },
  
  // Service vibes
  friendly: {
    bg: 'bg-blue-50',
    text: 'text-blue-800',
    border: 'border-blue-200',
    hover: 'hover:bg-blue-100',
    icon: '😊',
    category: 'service' as VibeTagCategory,
    displayName: 'Güler Yüzlü'
  },
  professional: {
    bg: 'bg-slate-50',
    text: 'text-slate-800',
    border: 'border-slate-200',
    hover: 'hover:bg-slate-100',
    icon: '👔',
    category: 'service' as VibeTagCategory,
    displayName: 'Profesyonel'
  },
  fast: {
    bg: 'bg-red-50',
    text: 'text-red-800',
    border: 'border-red-200',
    hover: 'hover:bg-red-100',
    icon: '🚀',
    category: 'service' as VibeTagCategory,
    displayName: 'Hızlı Servis'
  },
  
  // Crowd vibes
  family: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-800',
    border: 'border-emerald-200',
    hover: 'hover:bg-emerald-100',
    icon: '👨‍👩‍👧‍👦',
    category: 'crowd' as VibeTagCategory,
    displayName: 'Aile Dostu'
  },
  student: {
    bg: 'bg-indigo-50',
    text: 'text-indigo-800',
    border: 'border-indigo-200',
    hover: 'hover:bg-indigo-100',
    icon: '🎓',
    category: 'crowd' as VibeTagCategory,
    displayName: 'Öğrenci Dostu'
  },
  business: {
    bg: 'bg-gray-50',
    text: 'text-gray-800',
    border: 'border-gray-200',
    hover: 'hover:bg-gray-100',
    icon: '💼',
    category: 'crowd' as VibeTagCategory,
    displayName: 'İş Dünyası'
  },
  
  // Music vibes
  liveMusic: {
    bg: 'bg-violet-50',
    text: 'text-violet-800',
    border: 'border-violet-200',
    hover: 'hover:bg-violet-100',
    icon: '🎵',
    category: 'music' as VibeTagCategory,
    displayName: 'Canlı Müzik'
  },
  quiet: {
    bg: 'bg-teal-50',
    text: 'text-teal-800',
    border: 'border-teal-200',
    hover: 'hover:bg-teal-100',
    icon: '🤫',
    category: 'music' as VibeTagCategory,
    displayName: 'Sessiz'
  },
  
  // Food vibes
  authentic: {
    bg: 'bg-yellow-50',
    text: 'text-yellow-800',
    border: 'border-yellow-200',
    hover: 'hover:bg-yellow-100',
    icon: '🍽️',
    category: 'food' as VibeTagCategory,
    displayName: 'Otantik'
  },
  healthy: {
    bg: 'bg-lime-50',
    text: 'text-lime-800',
    border: 'border-lime-200',
    hover: 'hover:bg-lime-100',
    icon: '🥗',
    category: 'food' as VibeTagCategory,
    displayName: 'Sağlıklı'
  },
  comfort: {
    bg: 'bg-orange-50',
    text: 'text-orange-800',
    border: 'border-orange-200',
    hover: 'hover:bg-orange-100',
    icon: '🍲',
    category: 'food' as VibeTagCategory,
    displayName: 'Ev Yemeği'
  }
} as const;

// Type for vibe tag names
export type VibeTagName = keyof typeof VIBE_TAG_STYLES;

// Default fallback style for unknown vibe tags
export const DEFAULT_VIBE_STYLE = {
  bg: 'bg-gray-50',
  text: 'text-gray-800',
  border: 'border-gray-200',
  hover: 'hover:bg-gray-100',
  icon: '🏷️',
  category: 'atmosphere' as VibeTagCategory,
  displayName: 'Diğer'
};

// Helper function to get vibe tag style
export function getVibeTagStyle(tagName: string) {
  if (!tagName || typeof tagName !== 'string') {
    return DEFAULT_VIBE_STYLE;
  }
  
  const normalizedName = tagName.toLowerCase().replace(/\s+/g, '').replace(/[^a-z]/g, '') as VibeTagName;
  return VIBE_TAG_STYLES[normalizedName] || DEFAULT_VIBE_STYLE;
}

// Helper function to get vibe tag by category
export function getVibeTagsByCategory(category: VibeTagCategory) {
  return Object.entries(VIBE_TAG_STYLES)
    .filter(([_, style]) => style.category === category)
    .map(([name, style]) => ({ name, ...style }));
}

// Popular vibe tags for homepage (most commonly used)
export const POPULAR_VIBE_TAGS: VibeTagName[] = [
  'romantic',
  'calm', 
  'energetic',
  'luxury',
  'family',
  'student',
  'liveMusic',
  'authentic'
];

// Vibe tag categories with display names
export const VIBE_CATEGORIES = {
  atmosphere: 'Atmosfer',
  service: 'Hizmet',
  crowd: 'Kitle',
  music: 'Müzik',
  food: 'Yemek'
} as const;