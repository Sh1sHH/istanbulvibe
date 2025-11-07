'use client';

import { useState } from 'react';
import { VibeTag, VibeTagger } from '@/components/ui';
import { POPULAR_VIBE_TAGS } from '@/lib/vibe-config';
import type { VibeTag as VibeTagType, VenueVibeTag } from '@/types';

// Mock data for demonstration
const mockVibeTags: VibeTagType[] = POPULAR_VIBE_TAGS.map((tagName, index) => ({
  id: `${index + 1}`,
  name: tagName,
  displayName: tagName.charAt(0).toUpperCase() + tagName.slice(1),
  color: '#000000',
  icon: '🏷️',
  category: 'atmosphere',
  description: `${tagName} atmosfer`,
  searchCount: Math.floor(Math.random() * 100) + 50,
  createdAt: new Date(),
}));

const mockVenueVibeTags: VenueVibeTag[] = [
  {
    name: 'romantic',
    confidence: 0.92,
    source: 'ai_analysis',
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    name: 'calm',
    confidence: 0.78,
    source: 'ai_analysis',
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    name: 'luxury',
    confidence: 0.85,
    source: 'ai_analysis',
    createdAt: '2024-01-01T00:00:00Z',
  },
];

export function VibeTagsDemo() {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Vibe Tags System Demo
        </h1>
        <p className="text-gray-600">
          AI destekli atmosfer etiketleri sistemi
        </p>
      </div>

      {/* Individual VibeTag Examples */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-800">
          VibeTag Variants
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-3">
            <h3 className="font-medium text-gray-700">Compact</h3>
            <div className="flex flex-wrap gap-2">
              <VibeTag tag="romantic" variant="compact" />
              <VibeTag tag="calm" variant="compact" />
              <VibeTag tag="energetic" variant="compact" />
            </div>
          </div>
          
          <div className="space-y-3">
            <h3 className="font-medium text-gray-700">Detailed</h3>
            <div className="space-y-2">
              <VibeTag tag="luxury" variant="detailed" />
              {mockVenueVibeTags[0] && (
                <VibeTag 
                  tag={mockVenueVibeTags[0]} 
                  variant="detailed" 
                  showConfidence 
                />
              )}
            </div>
          </div>
          
          <div className="space-y-3">
            <h3 className="font-medium text-gray-700">Filter</h3>
            <div className="space-y-2">
              <VibeTag 
                tag="family" 
                variant="filter" 
                isSelected={selectedTags.includes('family')}
                onClick={(tag) => {
                  const tagName = typeof tag === 'string' ? tag : tag.name;
                  setSelectedTags(prev => 
                    prev.includes(tagName) 
                      ? prev.filter(t => t !== tagName)
                      : [...prev, tagName]
                  );
                }}
              />
              <VibeTag 
                tag="student" 
                variant="filter" 
                isSelected={selectedTags.includes('student')}
                onClick={(tag) => {
                  const tagName = typeof tag === 'string' ? tag : tag.name;
                  setSelectedTags(prev => 
                    prev.includes(tagName) 
                      ? prev.filter(t => t !== tagName)
                      : [...prev, tagName]
                  );
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* VibeTagger Examples */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-800">
          VibeTagger Layouts
        </h2>
        
        <div className="space-y-6">
          <div className="space-y-3">
            <h3 className="font-medium text-gray-700">Horizontal Layout (Venue Card)</h3>
            <div className="p-4 border rounded-lg bg-gray-50">
              <VibeTagger 
                tags={mockVenueVibeTags} 
                variant="compact" 
                layout="horizontal"
                maxTags={4}
              />
            </div>
          </div>
          
          <div className="space-y-3">
            <h3 className="font-medium text-gray-700">Grid Layout (Popular Vibes)</h3>
            <div className="p-4 border rounded-lg bg-gray-50">
              <VibeTagger 
                tags={POPULAR_VIBE_TAGS.slice(0, 6)} 
                variant="detailed" 
                layout="grid"
              />
            </div>
          </div>
          
          <div className="space-y-3">
            <h3 className="font-medium text-gray-700">Categorized Layout (Search Filters)</h3>
            <div className="p-4 border rounded-lg bg-gray-50">
              <VibeTagger 
                tags={mockVibeTags} 
                variant="filter" 
                layout="categorized"
                showCategories
                selectedTags={selectedTags}
                onTagSelect={setSelectedTags}
              />
            </div>
          </div>
        </div>
      </section>

      {/* AI Analysis Example */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-800">
          AI Analysis Example
        </h2>
        
        <div className="p-6 border rounded-lg bg-gradient-to-r from-blue-50 to-purple-50">
          <h3 className="font-semibold text-gray-800 mb-3">
            🤖 Bu Mekanın AI Analizi
          </h3>
          <VibeTagger 
            tags={mockVenueVibeTags} 
            variant="detailed" 
            showConfidence
            layout="horizontal"
          />
          <p className="mt-4 text-sm text-gray-600">
            AI güven skorları müşteri yorumlarının analizi sonucu oluşturulmuştur.
          </p>
        </div>
      </section>

      {/* Selected Tags Display */}
      {selectedTags.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-800">
            Seçilen Etiketler
          </h2>
          
          <div className="p-4 border rounded-lg bg-green-50">
            <VibeTagger 
              tags={selectedTags} 
              variant="compact" 
              layout="horizontal"
            />
            <button 
              onClick={() => setSelectedTags([])}
              className="mt-3 px-3 py-1 text-sm bg-red-100 text-red-800 rounded-full hover:bg-red-200 transition-colors"
            >
              Tümünü Temizle
            </button>
          </div>
        </section>
      )}
    </div>
  );
}

export default VibeTagsDemo;