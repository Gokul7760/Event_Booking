import React, { useEffect } from 'react';
import { Search, SlidersHorizontal, Grid, List } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useServices } from '@/context/ServicesContext';
import { useDebounce } from '@/hooks/useDebounce';

interface SearchBarProps {
  onFilterToggle: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onFilterToggle }) => {
  const { searchState, setSearchQuery, setViewMode, searchServices } = useServices();
  const debouncedQuery = useDebounce(searchState.query, 300);

  // Trigger search when debounced query changes
  useEffect(() => {
    searchServices();
  }, [debouncedQuery, searchState.filters]);

  return (
    <div className="bg-card border rounded-xl p-4 shadow-sm">
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search Input */}
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search for DJs, photographers, caterers..."
            value={searchState.query}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-11"
          />
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          {/* Filters Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={onFilterToggle}
            className="flex items-center gap-2"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </Button>

          {/* View Toggle */}
          <div className="flex border rounded-lg p-1">
            <Button
              variant={searchState.viewMode === 'grid' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('grid')}
              className="px-3 h-8"
            >
              <Grid className="w-4 h-4" />
            </Button>
            <Button
              variant={searchState.viewMode === 'list' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('list')}
              className="px-3 h-8"
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};