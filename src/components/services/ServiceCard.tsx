import React from 'react';
import { Star, MapPin, Clock, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Service } from '@/types';
import { useBooking } from '@/context/BookingContext';

interface ServiceCardProps {
  service: Service;
  viewMode?: 'grid' | 'list';
  onViewDetails: (service: Service) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ 
  service, 
  viewMode = 'grid', 
  onViewDetails 
}) => {
  const { openBooking } = useBooking();

  const formatPrice = () => {
    if (service.priceType === 'per-person') {
      return `$${service.price}/person`;
    }
    return `$${service.price.toLocaleString()}`;
  };

  const getCategoryLabel = (category: string) => {
    const labels = {
      dj: 'DJ & Entertainment',
      photographer: 'Photography',
      caterer: 'Catering',
      venue: 'Venue',
      decorator: 'Decoration'
    };
    return labels[category as keyof typeof labels] || category;
  };

  if (viewMode === 'list') {
    return (
      <div className="bg-card rounded-xl border shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden">
        <div className="flex flex-col md:flex-row">
          {/* Image */}
          <div className="w-full md:w-48 h-48 md:h-40 relative overflow-hidden">
            <img
              src={service.images[0]}
              alt={service.name}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            />
            <Badge className="absolute top-3 left-3 bg-primary text-white">
              {getCategoryLabel(service.category)}
            </Badge>
          </div>

          {/* Content */}
          <div className="flex-1 p-6">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-lg font-semibold text-foreground">{service.name}</h3>
                  {service.provider.verified && (
                    <Check className="w-4 h-4 text-success" />
                  )}
                </div>

                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{service.rating}</span>
                    <span>({service.reviewCount} reviews)</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{service.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>Responds {service.provider.responseTime}</span>
                  </div>
                </div>

                <p className="text-muted-foreground text-sm line-clamp-2 mb-3">
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {service.features.slice(0, 3).map((feature, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {feature}
                    </Badge>
                  ))}
                  {service.features.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{service.features.length - 3} more
                    </Badge>
                  )}
                </div>
              </div>

              {/* Price and Actions */}
              <div className="flex flex-col items-end gap-3 md:min-w-[160px]">
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary">{formatPrice()}</div>
                  <div className="text-xs text-muted-foreground">{service.priceType}</div>
                </div>

                <div className="flex flex-col gap-2 w-full md:w-auto">
                  <Button
                    onClick={() => onViewDetails(service)}
                    variant="outline"
                    size="sm"
                    className="w-full md:w-auto"
                  >
                    View Details
                  </Button>
                  <Button
                    onClick={() => openBooking(service.id)}
                    size="sm"
                    className="w-full md:w-auto"
                  >
                    Book Now
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-xl border shadow-sm hover:shadow-md card-hover overflow-hidden group">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={service.images[0]}
          alt={service.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <Badge className="absolute top-3 left-3 bg-primary text-white">
          {getCategoryLabel(service.category)}
        </Badge>
        {service.provider.verified && (
          <div className="absolute top-3 right-3 bg-success text-white rounded-full p-1">
            <Check className="w-3 h-3" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-foreground line-clamp-1">{service.name}</h3>
          <div className="text-right flex-shrink-0 ml-2">
            <div className="text-lg font-bold text-primary">{formatPrice()}</div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
            <span className="font-medium">{service.rating}</span>
            <span>({service.reviewCount})</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            <span className="truncate">{service.location}</span>
          </div>
        </div>

        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
          {service.description}
        </p>

        <div className="flex flex-col gap-2">
          <Button
            onClick={() => onViewDetails(service)}
            variant="outline"
            size="sm"
            className="w-full"
          >
            View Details
          </Button>
          <Button
            onClick={() => openBooking(service.id)}
            size="sm"
            className="w-full"
          >
            Book Now
          </Button>
        </div>
      </div>
    </div>
  );
};