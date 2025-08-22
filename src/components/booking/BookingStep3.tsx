import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Users, MapPin, User, Mail, Phone, Check, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { useBooking } from '@/context/BookingContext';
import { useServices } from '@/context/ServicesContext';
import { getServiceById } from '@/data/mockData';
import { Service } from '@/types';

export const BookingStep3: React.FC = () => {
  const { bookingData, prevStep, submitBooking } = useBooking();
  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchService = async () => {
      if (bookingData.serviceId) {
        setLoading(true);
        try {
          const serviceData = await getServiceById(bookingData.serviceId);
          setService(serviceData);
        } catch (error) {
          console.error('Failed to fetch service:', error);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchService();
  }, [bookingData.serviceId]);

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      await submitBooking();
      // Success - the context will handle closing the modal
    } catch (error) {
      console.error('Booking failed:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const calculateTotal = () => {
    if (!service) return 0;
    
    if (service.priceType === 'per-person') {
      return (bookingData.guestCount || 50) * service.price;
    } else if (service.priceType === 'per-hour') {
      return (bookingData.duration || 4) * service.price;
    }
    
    return service.price;
  };

  const formatEventDateTime = () => {
    if (!bookingData.eventDate || !bookingData.eventTime) return '';
    
    const date = new Date(bookingData.eventDate);
    return `${date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })} at ${bookingData.eventTime}`;
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="loading-pulse h-8 rounded" />
        <div className="loading-pulse h-32 rounded" />
        <div className="loading-pulse h-24 rounded" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Check className="w-5 h-5 text-primary" />
        Review & Confirm Booking
      </h3>

      {/* Service Summary */}
      {service && (
        <Card>
          <CardContent className="p-4">
            <div className="flex items-start gap-4">
              <img
                src={service.images[0]}
                alt={service.name}
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div className="flex-1">
                <h4 className="font-semibold">{service.name}</h4>
                <p className="text-sm text-muted-foreground">{service.provider.name}</p>
                <Badge variant="outline" className="mt-1">
                  {service.category}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Event Details Summary */}
      <Card>
        <CardContent className="p-4 space-y-3">
          <h4 className="font-semibold mb-3">Event Details</h4>
          
          <div className="flex items-center gap-3">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm">{formatEventDateTime()}</span>
          </div>

          <div className="flex items-center gap-3">
            <Clock className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm">{bookingData.duration} hours duration</span>
          </div>

          <div className="flex items-center gap-3">
            <Users className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm">{bookingData.guestCount} guests</span>
          </div>

          {bookingData.eventType && (
            <div className="flex items-center gap-3">
              <Badge variant="secondary">{bookingData.eventType}</Badge>
            </div>
          )}

          {bookingData.specialRequests && (
            <div className="mt-3 p-3 bg-muted rounded-lg">
              <p className="text-sm">
                <span className="font-medium">Special Requests:</span> {bookingData.specialRequests}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Contact & Location Summary */}
      <Card>
        <CardContent className="p-4 space-y-3">
          <h4 className="font-semibold mb-3">Contact & Location</h4>
          
          <div className="flex items-center gap-3">
            <User className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm">
              {bookingData.contactInfo?.firstName} {bookingData.contactInfo?.lastName}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Mail className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm">{bookingData.contactInfo?.email}</span>
          </div>

          <div className="flex items-center gap-3">
            <Phone className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm">{bookingData.contactInfo?.phone}</span>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
            <div className="text-sm">
              <div className="font-medium">{bookingData.location?.venue}</div>
              {bookingData.location?.address && (
                <div>{bookingData.location.address}</div>
              )}
              <div>
                {bookingData.location?.city}
                {bookingData.location?.zipCode && `, ${bookingData.location.zipCode}`}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Pricing Summary */}
      <Card>
        <CardContent className="p-4">
          <h4 className="font-semibold mb-3">Pricing</h4>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Service fee</span>
              <span>${service ? service.price.toLocaleString() : 0}</span>
            </div>
            
            {service?.priceType === 'per-person' && (
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>× {bookingData.guestCount} guests</span>
                <span>${calculateTotal().toLocaleString()}</span>
              </div>
            )}
            
            {service?.priceType === 'per-hour' && (
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>× {bookingData.duration} hours</span>
                <span>${calculateTotal().toLocaleString()}</span>
              </div>
            )}
            
            <Separator />
            
            <div className="flex justify-between font-semibold">
              <span>Total</span>
              <span className="text-primary">${calculateTotal().toLocaleString()}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button type="button" variant="outline" onClick={prevStep}>
          Back to Contact Info
        </Button>
        <Button 
          onClick={handleSubmit} 
          disabled={submitting}
          size="lg"
          className="flex items-center gap-2"
        >
          {submitting ? (
            <>
              <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <CreditCard className="w-4 h-4" />
              Confirm Booking
            </>
          )}
        </Button>
      </div>

      <p className="text-xs text-muted-foreground text-center">
        By confirming, you agree to our terms of service and privacy policy.
      </p>
    </div>
  );
};