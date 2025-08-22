import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Service, FilterState, SearchState } from '../types';
import { searchServices } from '../data/mockData';

interface ServicesContextType {
  services: Service[];
  loading: boolean;
  searchState: SearchState;
  setSearchQuery: (query: string) => void;
  setFilters: (filters: Partial<FilterState>) => void;
  setViewMode: (mode: 'grid' | 'list') => void;
  searchServices: () => Promise<void>;
}

const ServicesContext = createContext<ServicesContextType | undefined>(undefined);

const initialFilters: FilterState = {
  category: [],
  priceRange: [0, 5000],
  rating: 0,
  location: '',
  availability: '',
  sortBy: 'rating'
};

const initialSearchState: SearchState = {
  query: '',
  filters: initialFilters,
  viewMode: 'grid'
};

export const ServicesProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchState, setSearchState] = useState<SearchState>(initialSearchState);

  const setSearchQuery = (query: string) => {
    setSearchState(prev => ({ ...prev, query }));
  };

  const setFilters = (newFilters: Partial<FilterState>) => {
    setSearchState(prev => ({
      ...prev,
      filters: { ...prev.filters, ...newFilters }
    }));
  };

  const setViewMode = (mode: 'grid' | 'list') => {
    setSearchState(prev => ({ ...prev, viewMode: mode }));
  };

  const performSearch = async () => {
    setLoading(true);
    try {
      const results = await searchServices(searchState.query, searchState.filters);
      setServices(results);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ServicesContext.Provider
      value={{
        services,
        loading,
        searchState,
        setSearchQuery,
        setFilters,
        setViewMode,
        searchServices: performSearch
      }}
    >
      {children}
    </ServicesContext.Provider>
  );
};

export const useServices = () => {
  const context = useContext(ServicesContext);
  if (context === undefined) {
    throw new Error('useServices must be used within a ServicesProvider');
  }
  return context;
};