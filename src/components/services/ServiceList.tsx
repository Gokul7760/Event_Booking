import React, { useState, useEffect } from 'react';
import { ServiceCard } from './ServiceCard';
import { ServiceDetail } from './ServiceDetail';
import { ServiceFilters } from './ServiceFilters';
import { SearchBar } from '../common/SearchBar';
import { useServices } from '@/context/ServicesContext';
import { Service } from '@/types';

export const ServiceList: React.FC = () => {
  const { services, loading, searchState } = useServices();
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const handleViewDetails = (service: Service) => {
    setSelectedService(service);
  };

  const handleCloseDetails = () => {
    setSelectedService(null);
  };

  // Loading skeleton component
  const LoadingSkeleton = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {[...Array(6)].map((_, index) => (
        <div key={index} className="bg-card rounded-xl border shadow-sm overflow-hidden">
          <div className="h-48 loading-pulse" />
          <div className="p-4 space-y-3">
            <div className="h-6 loading-pulse" />
            <div className="h-4 loading-pulse w-3/4" />
            <div className="h-4 loading-pulse w-1/2" />
            <div className="space-y-2">
              <div className="h-8 loading-pulse" />
              <div className="h-8 loading-pulse" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  if (loading) {
    return (
      <div className="space-y-6">
        <SearchBar onFilterToggle={() => setShowFilters(true)} />
        <LoadingSkeleton />
        <ServiceFilters
          isOpen={showFilters}
          onClose={() => setShowFilters(false)}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <SearchBar onFilterToggle={() => setShowFilters(true)} />
      
      {/* Results count */}
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground">
          {services.length} {services.length === 1 ? 'service' : 'services'} found
          {searchState.query && (
            <span> for "{searchState.query}"</span>
          )}
        </p>
      </div>

      {/* Services Grid/List */}
      {services.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-24 h-24 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
            <span className="text-2xl">🔍</span>
          </div>
          <h3 className="text-lg font-medium text-foreground mb-2">No services found</h3>
          <p className="text-muted-foreground">
            Try adjusting your search criteria or filters
          </p>
        </div>
      ) : (
        <div
          className={
            searchState.viewMode === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'
              : 'space-y-4'
          }
        >
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              viewMode={searchState.viewMode}
              onViewDetails={handleViewDetails}
            />
          ))}
        </div>
      )}

      {/* Modals */}
      <ServiceFilters
        isOpen={showFilters}
        onClose={() => setShowFilters(false)}
      />
      
      {selectedService && (
        <ServiceDetail
          service={selectedService}
          isOpen={!!selectedService}
          onClose={handleCloseDetails}
        />
      )}
    </div>
  );
};