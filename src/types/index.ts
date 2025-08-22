// Event Harmony - Type Definitions

export interface Service {
  id: string;
  name: string;
  category: 'dj' | 'photographer' | 'caterer' | 'venue' | 'decorator';
  price: number;
  priceType: 'per-hour' | 'per-event' | 'per-person';
  rating: number;
  reviewCount: number;
  location: string;
  availability: string[];
  images: string[];
  description: string;
  features: string[];
  provider: {
    name: string;
    verified: boolean;
    responseTime: string;
    avatar: string;
  };
}

export interface Review {
  id: string;
  serviceId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: string;
  eventType: string;
}

export interface BookingFormData {
  serviceId: string;
  eventDate: string;
  eventTime: string;
  duration: number;
  guestCount: number;
  eventType: string;
  specialRequests: string;
  contactInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };
  location: {
    venue: string;
    address: string;
    city: string;
    zipCode: string;
  };
}

export interface FilterState {
  category: string[];
  priceRange: [number, number];
  rating: number;
  location: string;
  availability: string;
  sortBy: 'price' | 'rating' | 'reviews' | 'name';
}

export interface SearchState {
  query: string;
  filters: FilterState;
  viewMode: 'grid' | 'list';
}