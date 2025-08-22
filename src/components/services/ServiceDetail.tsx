import React, { useState, useEffect } from 'react';
import { X, Star, MapPin, Clock, Check, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ImageCarousel } from '../common/ImageCarousel';
import { Service, Review } from '@/types';
import { useBooking } from '@/context/BookingContext';
import { getServiceReviews } from '@/data/mockData';

interface ServiceDetailProps {
  service: Service;
  isOpen: boolean;
  onClose: () => void;
}

export const ServiceDetail: React.FC<ServiceDetailProps> = ({ service, isOpen, onClose }) => {
  const { openBooking } = useBooking();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(true);

  useEffect(() => {
    if (isOpen && service) {
      const fetchReviews = async () => {
        setLoadingReviews(true);
        try {
          const serviceReviews = await getServiceReviews(service.id);
          setReviews(serviceReviews);
        } catch (error) {
          console.error('Failed to fetch reviews:', error);
        } finally {
          setLoadingReviews(false);
        }
      };

      fetchReviews();
    }
  }, [isOpen, service]);

  if (!isOpen) return null;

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

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < Math.floor(rating)
            ? 'fill-yellow-400 text-yellow-400'
            : index < rating
            ? 'fill-yellow-200 text-yellow-400'
            : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-card border-b px-6 py-4 flex items-center justify-between rounded-t-xl">
          <div>
            <h2 className="text-xl font-semibold">{service.name}</h2>
            <Badge className="mt-1">{getCategoryLabel(service.category)}</Badge>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Images and Details */}
            <div className="lg:col-span-2 space-y-6">
              {/* Image Carousel */}
              <ImageCarousel images={service.images} alt={service.name} />

              {/* Service Info */}
              <div>
                <h3 className="text-lg font-semibold mb-3">About This Service</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </div>

              {/* Features */}
              <div>
                <h3 className="text-lg font-semibold mb-3">What's Included</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {service.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-success flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Availability */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Available Dates</h3>
                <div className="flex flex-wrap gap-2">
                  {service.availability.map((date, index) => (
                    <Badge key={index} variant="outline" className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(date).toLocaleDateString()}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Reviews */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Reviews ({service.reviewCount})</h3>
                
                {loadingReviews ? (
                  <div className="space-y-4">
                    {[...Array(3)].map((_, index) => (
                      <div key={index} className="loading-pulse h-20 rounded-lg" />
                    ))}
                  </div>
                ) : reviews.length > 0 ? (
                  <div className="space-y-4">
                    {reviews.map((review) => (
                      <div key={review.id} className="border rounded-lg p-4">
                        <div className="flex items-start gap-3">
                          <img
                            src={review.userAvatar}
                            alt={review.userName}
                            className="w-10 h-10 rounded-full"
                          />
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium">{review.userName}</span>
                              <Badge variant="outline" className="text-xs">
                                {review.eventType}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-2 mb-2">
                              <div className="flex gap-1">
                                {renderStars(review.rating)}
                              </div>
                              <span className="text-sm text-muted-foreground">
                                {new Date(review.date).toLocaleDateString()}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground">{review.comment}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground">No reviews yet.</p>
                )}
              </div>
            </div>

            {/* Right Column - Booking Card */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 bg-card border rounded-xl p-6 shadow-sm">
                {/* Provider Info */}
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={service.provider.avatar}
                    alt={service.provider.name}
                    className="w-12 h-12 rounded-full"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{service.provider.name}</span>
                      {service.provider.verified && (
                        <Check className="w-4 h-4 text-success" />
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        <span>{service.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>Responds {service.provider.responseTime}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator className="mb-4" />

                {/* Pricing */}
                <div className="mb-6">
                  <div className="text-3xl font-bold text-primary mb-1">{formatPrice()}</div>
                  <div className="text-sm text-muted-foreground">{service.priceType}</div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-2 mb-6 text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{service.location}</span>
                </div>

                {/* Book Now Button */}
                <Button
                  onClick={() => {
                    openBooking(service.id);
                    onClose();
                  }}
                  className="w-full mb-4"
                  size="lg"
                >
                  Book Now
                </Button>

                <div className="text-center text-xs text-muted-foreground">
                  You won't be charged yet
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};