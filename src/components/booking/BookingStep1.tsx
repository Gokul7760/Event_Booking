import React from 'react';
import { Calendar, Clock, Users, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useBooking } from '@/context/BookingContext';

export const BookingStep1: React.FC = () => {
  const { bookingData, updateBookingData, nextStep } = useBooking();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!bookingData.eventDate || !bookingData.eventTime || !bookingData.eventType) {
      return;
    }
    
    nextStep();
  };

  const eventTypes = [
    'Wedding',
    'Birthday Party',
    'Anniversary',
    'Corporate Event',
    'Baby Shower',
    'Graduation',
    'Holiday Party',
    'Other'
  ];

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM',
    '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM'
  ];

  // Get minimum date (today)
  const today = new Date().toISOString().split('T')[0];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-primary" />
          Event Details
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Event Date */}
          <div>
            <Label htmlFor="eventDate">Event Date *</Label>
            <Input
              id="eventDate"
              type="date"
              min={today}
              value={bookingData.eventDate || ''}
              onChange={(e) => updateBookingData({ eventDate: e.target.value })}
              required
            />
          </div>

          {/* Event Time */}
          <div>
            <Label htmlFor="eventTime">Event Time *</Label>
            <Select
              value={bookingData.eventTime || ''}
              onValueChange={(value) => updateBookingData({ eventTime: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select time" />
              </SelectTrigger>
              <SelectContent>
                {timeSlots.map((time) => (
                  <SelectItem key={time} value={time}>
                    {time}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Duration */}
          <div>
            <Label htmlFor="duration" className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Duration (hours)
            </Label>
            <Input
              id="duration"
              type="number"
              min="1"
              max="12"
              value={bookingData.duration || 4}
              onChange={(e) => updateBookingData({ duration: Number(e.target.value) })}
            />
          </div>

          {/* Guest Count */}
          <div>
            <Label htmlFor="guestCount" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Number of Guests
            </Label>
            <Input
              id="guestCount"
              type="number"
              min="1"
              value={bookingData.guestCount || 50}
              onChange={(e) => updateBookingData({ guestCount: Number(e.target.value) })}
            />
          </div>
        </div>

        {/* Event Type */}
        <div className="mt-4">
          <Label htmlFor="eventType">Event Type *</Label>
          <Select
            value={bookingData.eventType || ''}
            onValueChange={(value) => updateBookingData({ eventType: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select event type" />
            </SelectTrigger>
            <SelectContent>
              {eventTypes.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Special Requests */}
        <div className="mt-4">
          <Label htmlFor="specialRequests">Special Requests or Requirements</Label>
          <Textarea
            id="specialRequests"
            placeholder="Any special requests, dietary restrictions, or important details..."
            rows={3}
            value={bookingData.specialRequests || ''}
            onChange={(e) => updateBookingData({ specialRequests: e.target.value })}
          />
        </div>
      </div>

      {/* Continue Button */}
      <div className="flex justify-end">
        <Button type="submit" size="lg">
          Continue to Contact Info
        </Button>
      </div>
    </form>
  );
};