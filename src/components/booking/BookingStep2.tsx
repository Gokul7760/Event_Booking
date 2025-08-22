import React from 'react';
import { User, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useBooking } from '@/context/BookingContext';

export const BookingStep2: React.FC = () => {
  const { bookingData, updateBookingData, nextStep, prevStep } = useBooking();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    const { contactInfo, location } = bookingData;
    if (!contactInfo?.firstName || !contactInfo?.lastName || !contactInfo?.email || 
        !contactInfo?.phone || !location?.venue || !location?.city) {
      return;
    }
    
    nextStep();
  };

  const updateContactInfo = (field: string, value: string) => {
    updateBookingData({
      contactInfo: {
        ...bookingData.contactInfo,
        [field]: value
      }
    });
  };

  const updateLocation = (field: string, value: string) => {
    updateBookingData({
      location: {
        ...bookingData.location,
        [field]: value
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Contact Information */}
      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <User className="w-5 h-5 text-primary" />
          Contact Information
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="firstName">First Name *</Label>
            <Input
              id="firstName"
              value={bookingData.contactInfo?.firstName || ''}
              onChange={(e) => updateContactInfo('firstName', e.target.value)}
              required
            />
          </div>

          <div>
            <Label htmlFor="lastName">Last Name *</Label>
            <Input
              id="lastName"
              value={bookingData.contactInfo?.lastName || ''}
              onChange={(e) => updateContactInfo('lastName', e.target.value)}
              required
            />
          </div>

          <div>
            <Label htmlFor="email" className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Email Address *
            </Label>
            <Input
              id="email"
              type="email"
              value={bookingData.contactInfo?.email || ''}
              onChange={(e) => updateContactInfo('email', e.target.value)}
              required
            />
          </div>

          <div>
            <Label htmlFor="phone" className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              Phone Number *
            </Label>
            <Input
              id="phone"
              type="tel"
              value={bookingData.contactInfo?.phone || ''}
              onChange={(e) => updateContactInfo('phone', e.target.value)}
              required
            />
          </div>
        </div>
      </div>

      {/* Event Location */}
      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-primary" />
          Event Location
        </h3>
        
        <div className="space-y-4">
          <div>
            <Label htmlFor="venue">Venue Name *</Label>
            <Input
              id="venue"
              placeholder="e.g., Grand Ballroom, Home Address, etc."
              value={bookingData.location?.venue || ''}
              onChange={(e) => updateLocation('venue', e.target.value)}
              required
            />
          </div>

          <div>
            <Label htmlFor="address">Street Address</Label>
            <Input
              id="address"
              placeholder="123 Main Street"
              value={bookingData.location?.address || ''}
              onChange={(e) => updateLocation('address', e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="city">City *</Label>
              <Input
                id="city"
                value={bookingData.location?.city || ''}
                onChange={(e) => updateLocation('city', e.target.value)}
                required
              />
            </div>

            <div>
              <Label htmlFor="zipCode">ZIP Code</Label>
              <Input
                id="zipCode"
                value={bookingData.location?.zipCode || ''}
                onChange={(e) => updateLocation('zipCode', e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button type="button" variant="outline" onClick={prevStep}>
          Back to Event Details
        </Button>
        <Button type="submit" size="lg">
          Continue to Review
        </Button>
      </div>
    </form>
  );
};