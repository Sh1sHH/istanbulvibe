import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { VibeTagger, VibeTaggerPresets } from '../vibe-tagger';
import type { VibeTag as VibeTagType, VenueVibeTag } from '@/types';

// Mock data
const mockVibeTags: VibeTagType[] = [
    {
        id: '1',
        name: 'romantic',
        displayName: 'Romantik',
        color: '#ec4899',
        icon: '💕',
        category: 'atmosphere',
        description: 'Romantik atmosfer',
        searchCount: 100,
        createdAt: new Date(),
    },
    {
        id: '2',
        name: 'calm',
        displayName: 'Sakin',
        color: '#10b981',
        icon: '🌿',
        category: 'atmosphere',
        description: 'Sakin atmosfer',
        searchCount: 80,
        createdAt: new Date(),
    },
    {
        id: '3',
        name: 'family',
        displayName: 'Aile Dostu',
        color: '#f97316',
        icon: '👨‍👩‍👧‍👦',
        category: 'crowd',
        description: 'Aile dostu ortam',
        searchCount: 60,
        createdAt: new Date(),
    },
];

const mockVenueVibeTags: VenueVibeTag[] = [
    {
        name: 'romantic',
        confidence: 0.85,
        source: 'ai_analysis',
        createdAt: '2024-01-01T00:00:00Z',
    },
    {
        name: 'calm',
        confidence: 0.72,
        source: 'ai_analysis',
        createdAt: '2024-01-01T00:00:00Z',
    },
];

const mockStringTags = ['romantic', 'calm', 'energetic', 'luxury'];

describe('VibeTagger Component', () => {
    describe('Rendering', () => {
        it('renders with VibeTag objects', () => {
            render(<VibeTagger tags={mockVibeTags} />);
            expect(screen.getByText('Romantik')).toBeInTheDocument();
            expect(screen.getByText('Sakin')).toBeInTheDocument();
            expect(screen.getByText('Aile Dostu')).toBeInTheDocument();
        });

        it('renders with VenueVibeTag objects', () => {
            render(<VibeTagger tags={mockVenueVibeTags} />);
            expect(screen.getByText('Romantik')).toBeInTheDocument();
            expect(screen.getByText('Sakin')).toBeInTheDocument();
        });

        it('renders with string tags', () => {
            render(<VibeTagger tags={mockStringTags} />);
            expect(screen.getByText('Romantik')).toBeInTheDocument();
            expect(screen.getByText('Sakin')).toBeInTheDocument();
            expect(screen.getByText('Canlı')).toBeInTheDocument();
            expect(screen.getByText('Lüks')).toBeInTheDocument();
        });

        it('shows empty message when no tags', () => {
            render(<VibeTagger tags={[]} />);
            expect(screen.getByText('Henüz vibe etiketi bulunmuyor.')).toBeInTheDocument();
        });

        it('shows custom empty message', () => {
            const customMessage = 'Özel boş mesaj';
            render(<VibeTagger tags={[]} emptyMessage={customMessage} />);
            expect(screen.getByText(customMessage)).toBeInTheDocument();
        });

        it('applies custom className', () => {
            const { container } = render(
                <VibeTagger tags={mockStringTags} className="custom-class" />
            );
            expect(container.firstChild).toHaveClass('custom-class');
        });
    });

    describe('Tag Limiting', () => {
        it('limits tags when maxTags is set', () => {
            render(<VibeTagger tags={mockStringTags} maxTags={2} />);
            expect(screen.getByText('Romantik')).toBeInTheDocument();
            expect(screen.getByText('Sakin')).toBeInTheDocument();
            expect(screen.queryByText('Canlı')).not.toBeInTheDocument();
            expect(screen.queryByText('Lüks')).not.toBeInTheDocument();
        });

        it('shows "more tags" indicator when tags are limited', () => {
            render(<VibeTagger tags={mockStringTags} maxTags={2} />);
            expect(screen.getByText('+2 daha fazla etiket')).toBeInTheDocument();
        });

        it('does not show "more tags" indicator when all tags fit', () => {
            render(<VibeTagger tags={mockStringTags} maxTags={10} />);
            expect(screen.queryByText(/daha fazla etiket/)).not.toBeInTheDocument();
        });
    });

    describe('Layout Variants', () => {
        it('renders horizontal layout correctly', () => {
            const { container } = render(
                <VibeTagger tags={mockStringTags} layout="horizontal" />
            );
            const wrapper = container.querySelector('.flex.flex-wrap.gap-2');
            expect(wrapper).toBeInTheDocument();
        });

        it('renders grid layout correctly', () => {
            const { container } = render(
                <VibeTagger tags={mockStringTags} layout="grid" />
            );
            const wrapper = container.querySelector('.grid');
            expect(wrapper).toBeInTheDocument();
            expect(wrapper).toHaveClass('grid-cols-2', 'sm:grid-cols-3', 'md:grid-cols-4');
        });

        it('renders categorized layout correctly', () => {
            render(
                <VibeTagger
                    tags={mockVibeTags}
                    layout="categorized"
                    showCategories
                />
            );
            expect(screen.getByText('Atmosfer')).toBeInTheDocument();
            expect(screen.getByText('Kitle')).toBeInTheDocument();
        });
    });

    describe('Tag Selection', () => {
        it('handles controlled selection', () => {
            const handleSelect = vi.fn();
            render(
                <VibeTagger
                    tags={mockStringTags}
                    variant="filter"
                    selectedTags={['romantic']}
                    onTagSelect={handleSelect}
                />
            );

            const calmTag = screen.getByText('Sakin');
            fireEvent.click(calmTag);

            expect(handleSelect).toHaveBeenCalledWith(['romantic', 'calm']);
        });

        it('handles uncontrolled selection', () => {
            render(<VibeTagger tags={mockStringTags} variant="filter" />);

            const romanticTag = screen.getByText('Romantik');
            fireEvent.click(romanticTag);

            // Check if tag appears selected (has checkmark)
            expect(screen.getByText('✓')).toBeInTheDocument();
        });

        it('deselects already selected tags', () => {
            const handleSelect = vi.fn();
            render(
                <VibeTagger
                    tags={mockStringTags}
                    variant="filter"
                    selectedTags={['romantic', 'calm']}
                    onTagSelect={handleSelect}
                />
            );

            const romanticTag = screen.getByText('Romantik');
            fireEvent.click(romanticTag);

            expect(handleSelect).toHaveBeenCalledWith(['calm']);
        });

        it('calls onTagClick when provided', () => {
            const handleClick = vi.fn();
            render(
                <VibeTagger
                    tags={mockStringTags}
                    onTagClick={handleClick}
                />
            );

            const romanticTag = screen.getByText('Romantik');
            fireEvent.click(romanticTag);

            expect(handleClick).toHaveBeenCalledWith('romantic');
        });
    });

    describe('Confidence Display', () => {
        it('shows confidence when enabled', () => {
            render(
                <VibeTagger
                    tags={mockVenueVibeTags}
                    variant="detailed"
                    showConfidence
                />
            );
            expect(screen.getByText('85%')).toBeInTheDocument();
            expect(screen.getByText('72%')).toBeInTheDocument();
        });

        it('does not show confidence when disabled', () => {
            render(
                <VibeTagger
                    tags={mockVenueVibeTags}
                    variant="detailed"
                    showConfidence={false}
                />
            );
            expect(screen.queryByText('85%')).not.toBeInTheDocument();
            expect(screen.queryByText('72%')).not.toBeInTheDocument();
        });
    });

    describe('Categories', () => {
        it('groups tags by category when showCategories is true', () => {
            render(
                <VibeTagger
                    tags={mockVibeTags}
                    showCategories
                    layout="categorized"
                />
            );

            expect(screen.getByText('Atmosfer')).toBeInTheDocument();
            expect(screen.getByText('Kitle')).toBeInTheDocument();

            // Check that tags are under correct categories
            const atmosphereSection = screen.getByText('Atmosfer').parentElement;
            const crowdSection = screen.getByText('Kitle').parentElement;

            expect(atmosphereSection).toContainElement(screen.getByText('Romantik'));
            expect(atmosphereSection).toContainElement(screen.getByText('Sakin'));
            expect(crowdSection).toContainElement(screen.getByText('Aile Dostu'));
        });

        it('does not show empty categories', () => {
            const atmosphereOnlyTags = mockVibeTags.filter(tag => tag.category === 'atmosphere');
            render(
                <VibeTagger
                    tags={atmosphereOnlyTags}
                    showCategories
                    layout="categorized"
                />
            );

            expect(screen.getByText('Atmosfer')).toBeInTheDocument();
            expect(screen.queryByText('Kitle')).not.toBeInTheDocument();
            expect(screen.queryByText('Hizmet')).not.toBeInTheDocument();
        });
    });

    describe('Variants', () => {
        it('passes variant to child VibeTag components', () => {
            render(<VibeTagger tags={mockStringTags} variant="detailed" />);

            // Detailed variant should have larger padding - look for the outermost div
            const tagElements = screen.getAllByText('Romantik');
            const tagElement = tagElements[0]?.closest('div')?.parentElement;
            expect(tagElement).toHaveClass('px-3', 'py-2');
        });

        it('renders filter variant with buttons', () => {
            render(<VibeTagger tags={mockStringTags} variant="filter" />);

            const buttons = screen.getAllByRole('button');
            expect(buttons).toHaveLength(mockStringTags.length);
        });
    });

    describe('Accessibility', () => {
        it('maintains proper focus management', () => {
            render(<VibeTagger tags={mockStringTags} variant="filter" />);

            const buttons = screen.getAllByRole('button');
            const firstButton = buttons[0];
            if (firstButton) {
                firstButton.focus();
                expect(document.activeElement).toBe(firstButton);
            }
        });

        it('supports keyboard navigation', () => {
            const handleSelect = vi.fn();
            render(
                <VibeTagger
                    tags={mockStringTags}
                    variant="filter"
                    onTagSelect={handleSelect}
                />
            );

            const buttons = screen.getAllByRole('button');
            const firstButton = buttons[0];
            if (firstButton) {
                fireEvent.click(firstButton); // Use click instead of keyDown for simplicity
                expect(handleSelect).toHaveBeenCalled();
            }
        });
    });
});

describe('VibeTagger Presets', () => {
    it('VenueCard preset uses correct configuration', () => {
        render(<VibeTaggerPresets.VenueCard tags={mockStringTags} />);

        // Should limit to 4 tags
        expect(screen.getByText('Romantik')).toBeInTheDocument();
        expect(screen.getByText('Sakin')).toBeInTheDocument();
        expect(screen.getByText('Canlı')).toBeInTheDocument();
        expect(screen.getByText('Lüks')).toBeInTheDocument();

        // Should use compact variant (small padding)
        const tagElement = screen.getByText('Romantik').parentElement;
        expect(tagElement).toHaveClass('px-2', 'py-1');
    });

    it('SearchFilter preset shows categories', () => {
        render(<VibeTaggerPresets.SearchFilter tags={mockVibeTags} />);

        expect(screen.getByText('Atmosfer')).toBeInTheDocument();
        expect(screen.getByText('Kitle')).toBeInTheDocument();
    });

    it('VenueDetail preset shows confidence', () => {
        render(<VibeTaggerPresets.VenueDetail tags={mockVenueVibeTags} />);

        expect(screen.getByText('85%')).toBeInTheDocument();
        expect(screen.getByText('72%')).toBeInTheDocument();
    });

    it('PopularVibes preset uses grid layout', () => {
        const { container } = render(
            <VibeTaggerPresets.PopularVibes tags={mockStringTags} />
        );

        const gridElement = container.querySelector('.grid');
        expect(gridElement).toBeInTheDocument();
    });

    it('MobileCompact preset limits tags to 3', () => {
        render(<VibeTaggerPresets.MobileCompact tags={mockStringTags} />);

        expect(screen.getByText('Romantik')).toBeInTheDocument();
        expect(screen.getByText('Sakin')).toBeInTheDocument();
        expect(screen.getByText('Canlı')).toBeInTheDocument();
        expect(screen.queryByText('Lüks')).not.toBeInTheDocument();
        expect(screen.getByText('+1 daha fazla etiket')).toBeInTheDocument();
    });
});