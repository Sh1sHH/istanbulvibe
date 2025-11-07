import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { VibeTag, VibeTagPresets } from '../vibe-tag';
import type { VibeTag as VibeTagType, VenueVibeTag } from '@/types';

// Mock data
const mockVibeTag: VibeTagType = {
  id: '1',
  name: 'romantic',
  displayName: 'Romantik',
  color: '#ec4899',
  icon: '💕',
  category: 'atmosphere',
  description: 'Romantik atmosfer',
  searchCount: 100,
  createdAt: new Date(),
};

const mockVenueVibeTag: VenueVibeTag = {
  name: 'romantic',
  confidence: 0.85,
  source: 'ai_analysis',
  createdAt: '2024-01-01T00:00:00Z',
};

describe('VibeTag Component', () => {
  describe('Rendering', () => {
    it('renders with string tag', () => {
      render(<VibeTag tag="romantic" />);
      expect(screen.getByText('Romantik')).toBeInTheDocument();
      expect(screen.getByText('💕')).toBeInTheDocument();
    });

    it('renders with VibeTag object', () => {
      render(<VibeTag tag={mockVibeTag} />);
      expect(screen.getByText('Romantik')).toBeInTheDocument();
      expect(screen.getByText('💕')).toBeInTheDocument();
    });

    it('renders with VenueVibeTag object', () => {
      render(<VibeTag tag={mockVenueVibeTag} />);
      expect(screen.getByText('Romantik')).toBeInTheDocument();
      expect(screen.getByText('💕')).toBeInTheDocument();
    });

    it('applies custom className', () => {
      const { container } = render(
        <VibeTag tag="romantic" className="custom-class" />
      );
      expect(container.firstChild).toHaveClass('custom-class');
    });
  });

  describe('Variants', () => {
    it('renders compact variant correctly', () => {
      render(<VibeTag tag="romantic" variant="compact" />);
      const element = screen.getByText('Romantik').parentElement;
      expect(element).toHaveClass('px-2', 'py-1', 'text-xs');
    });

    it('renders detailed variant correctly', () => {
      const { container } = render(<VibeTag tag={mockVibeTag} variant="detailed" />);
      const element = container.firstChild as HTMLElement;
      expect(element).toHaveClass('px-3', 'py-2', 'text-sm');
    });

    it('renders filter variant correctly', () => {
      render(<VibeTag tag="romantic" variant="filter" />);
      const element = screen.getByRole('button');
      expect(element).toHaveClass('px-3', 'py-2', 'text-sm');
      expect(element).toHaveAttribute('type', 'button');
    });
  });

  describe('Confidence Display', () => {
    it('shows confidence when enabled and available', () => {
      render(
        <VibeTag 
          tag={mockVenueVibeTag} 
          variant="detailed" 
          showConfidence 
        />
      );
      expect(screen.getByText('Güven:')).toBeInTheDocument();
      expect(screen.getByText('85%')).toBeInTheDocument();
    });

    it('does not show confidence when disabled', () => {
      render(
        <VibeTag 
          tag={mockVenueVibeTag} 
          variant="detailed" 
          showConfidence={false} 
        />
      );
      expect(screen.queryByText('Güven:')).not.toBeInTheDocument();
    });

    it('does not show confidence for string tags', () => {
      render(
        <VibeTag 
          tag="romantic" 
          variant="detailed" 
          showConfidence 
        />
      );
      expect(screen.queryByText('Güven:')).not.toBeInTheDocument();
    });
  });

  describe('Selection State', () => {
    it('shows selected state correctly', () => {
      render(<VibeTag tag="romantic" variant="filter" isSelected />);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('aria-pressed', 'true');
      expect(button).toHaveClass('ring-2', 'ring-offset-1', 'ring-blue-500');
      expect(screen.getByText('✓')).toBeInTheDocument();
    });

    it('shows unselected state correctly', () => {
      render(<VibeTag tag="romantic" variant="filter" isSelected={false} />);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('aria-pressed', 'false');
      expect(button).not.toHaveClass('ring-2');
      expect(screen.queryByText('✓')).not.toBeInTheDocument();
    });
  });

  describe('Interactions', () => {
    it('calls onClick when clicked', () => {
      const handleClick = vi.fn();
      render(<VibeTag tag="romantic" onClick={handleClick} />);
      
      fireEvent.click(screen.getByText('Romantik'));
      expect(handleClick).toHaveBeenCalledWith('romantic');
    });

    it('calls onClick with correct tag object', () => {
      const handleClick = vi.fn();
      render(<VibeTag tag={mockVibeTag} onClick={handleClick} />);
      
      fireEvent.click(screen.getByText('Romantik'));
      expect(handleClick).toHaveBeenCalledWith(mockVibeTag);
    });

    it('handles keyboard navigation (Enter)', () => {
      const handleClick = vi.fn();
      render(<VibeTag tag="romantic" onClick={handleClick} />);
      
      const element = screen.getByText('Romantik');
      fireEvent.keyDown(element, { key: 'Enter' });
      expect(handleClick).toHaveBeenCalledWith('romantic');
    });

    it('handles keyboard navigation (Space)', () => {
      const handleClick = vi.fn();
      render(<VibeTag tag="romantic" onClick={handleClick} />);
      
      const element = screen.getByText('Romantik');
      fireEvent.keyDown(element, { key: ' ' });
      expect(handleClick).toHaveBeenCalledWith('romantic');
    });

    it('does not call onClick when not provided', () => {
      render(<VibeTag tag="romantic" />);
      const element = screen.getByText('Romantik');
      
      // Should not throw error
      fireEvent.click(element);
      expect(element).not.toHaveAttribute('tabIndex');
    });
  });

  describe('Accessibility', () => {
    it('has proper ARIA attributes for interactive elements', () => {
      render(<VibeTag tag="romantic" variant="filter" onClick={vi.fn()} />);
      const button = screen.getByRole('button');
      
      expect(button).toHaveAttribute('type', 'button');
      expect(button).toHaveAttribute('aria-pressed');
    });

    it('has proper role and aria-label for icons', () => {
      render(<VibeTag tag="romantic" />);
      const icon = screen.getByRole('img');
      
      expect(icon).toHaveAttribute('aria-label', 'Romantik');
    });

    it('sets tabIndex correctly for interactive elements', () => {
      render(<VibeTag tag="romantic" onClick={vi.fn()} />);
      const element = screen.getByText('Romantik').parentElement;
      
      expect(element).toHaveAttribute('tabIndex', '0');
    });

    it('does not set tabIndex for non-interactive elements', () => {
      render(<VibeTag tag="romantic" />);
      const element = screen.getByText('Romantik');
      
      expect(element).not.toHaveAttribute('tabIndex');
    });
  });

  describe('Description Display', () => {
    it('shows description in detailed variant when available', () => {
      render(<VibeTag tag={mockVibeTag} variant="detailed" />);
      expect(screen.getByText('Romantik atmosfer')).toBeInTheDocument();
    });

    it('does not show description for string tags', () => {
      render(<VibeTag tag="romantic" variant="detailed" />);
      expect(screen.queryByText('Romantik atmosfer')).not.toBeInTheDocument();
    });
  });

  describe('Styling', () => {
    it('applies correct color classes for romantic vibe', () => {
      const { container } = render(<VibeTag tag="romantic" />);
      const element = container.firstChild as HTMLElement;
      
      expect(element).toHaveClass('bg-pink-50', 'text-pink-800', 'border-pink-200');
    });

    it('applies hover classes when interactive', () => {
      const { container } = render(<VibeTag tag="romantic" onClick={vi.fn()} />);
      const element = container.firstChild as HTMLElement;
      
      expect(element).toHaveClass('hover:bg-pink-100');
    });

    it('applies cursor pointer when interactive', () => {
      const { container } = render(<VibeTag tag="romantic" onClick={vi.fn()} />);
      const element = container.firstChild as HTMLElement;
      
      expect(element).toHaveClass('cursor-pointer');
    });

    it('applies cursor default when not interactive', () => {
      const { container } = render(<VibeTag tag="romantic" />);
      const element = container.firstChild as HTMLElement;
      
      expect(element).toHaveClass('cursor-default');
    });
  });
});

describe('VibeTag Presets', () => {
  it('VenueCard preset uses compact variant', () => {
    const { container } = render(<VibeTagPresets.VenueCard tag="romantic" />);
    const element = container.firstChild as HTMLElement;
    expect(element).toHaveClass('px-2', 'py-1', 'text-xs');
  });

  it('FilterOption preset uses filter variant', () => {
    render(<VibeTagPresets.FilterOption tag="romantic" />);
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('type', 'button');
  });

  it('DetailedAnalysis preset shows confidence', () => {
    render(<VibeTagPresets.DetailedAnalysis tag={mockVenueVibeTag} />);
    expect(screen.getByText('Güven:')).toBeInTheDocument();
  });

  it('PopularVibe preset uses detailed variant', () => {
    const { container } = render(<VibeTagPresets.PopularVibe tag="romantic" />);
    const element = container.firstChild as HTMLElement;
    expect(element).toHaveClass('px-3', 'py-2', 'text-sm');
  });
});