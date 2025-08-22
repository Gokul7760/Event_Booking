import { Service, Review } from '../types';

export const mockServices: Service[] = [
  {
    id: '1',
    name: 'Elite Wedding Photography',
    category: 'photographer',
    price: 1500,
    priceType: 'per-event',
    rating: 4.9,
    reviewCount: 127,
    location: 'New York, NY',
    availability: ['2024-03-15', '2024-03-22', '2024-03-29', '2024-04-05'],
    images: [
      '/api/placeholder/600/400',
      '/api/placeholder/600/400',
      '/api/placeholder/600/400'
    ],
    description: 'Capturing your special moments with artistic excellence. Specializing in wedding photography with a modern, romantic style.',
    features: ['Full-day coverage', 'Edited gallery', '2 photographers', 'Online gallery', 'Print release'],
    provider: {
      name: 'Sarah Chen',
      verified: true,
      responseTime: 'within 1 hour',
      avatar: '/api/placeholder/100/100'
    }
  },
  {
    id: '2',
    name: 'Beats & Rhythms DJ Service',
    category: 'dj',
    price: 800,
    priceType: 'per-event',
    rating: 4.8,
    reviewCount: 89,
    location: 'Los Angeles, CA',
    availability: ['2024-03-16', '2024-03-23', '2024-03-30'],
    images: [
      '/api/placeholder/600/400',
      '/api/placeholder/600/400'
    ],
    description: 'Professional DJ service for weddings, corporate events, and parties. Custom playlists and state-of-the-art sound systems.',
    features: ['Professional sound system', 'Wireless microphones', 'Custom playlist', 'Lighting package', 'MC services'],
    provider: {
      name: 'Mike Rodriguez',
      verified: true,
      responseTime: 'within 2 hours',
      avatar: '/api/placeholder/100/100'
    }
  },
  {
    id: '3',
    name: 'Gourmet Catering Co.',
    category: 'caterer',
    price: 85,
    priceType: 'per-person',
    rating: 4.7,
    reviewCount: 203,
    location: 'Chicago, IL',
    availability: ['2024-03-20', '2024-03-27', '2024-04-03'],
    images: [
      '/api/placeholder/600/400',
      '/api/placeholder/600/400',
      '/api/placeholder/600/400'
    ],
    description: 'Farm-to-table catering with customizable menus. Specializing in contemporary cuisine with dietary accommodations.',
    features: ['Custom menu planning', 'Dietary accommodations', 'Professional service staff', 'Table setup', 'Cleanup included'],
    provider: {
      name: 'Chef Amanda White',
      verified: true,
      responseTime: 'within 30 minutes',
      avatar: '/api/placeholder/100/100'
    }
  },
  {
    id: '4',
    name: 'Elegant Event Decor',
    category: 'decorator',
    price: 1200,
    priceType: 'per-event',
    rating: 4.6,
    reviewCount: 156,
    location: 'Miami, FL',
    availability: ['2024-03-18', '2024-03-25', '2024-04-01'],
    images: [
      '/api/placeholder/600/400',
      '/api/placeholder/600/400'
    ],
    description: 'Transform your event space with stunning decorations. Specializing in luxury weddings and corporate events.',
    features: ['Custom design consultation', 'Floral arrangements', 'Lighting design', 'Linens & furniture', 'Setup & breakdown'],
    provider: {
      name: 'Isabella Martinez',
      verified: true,
      responseTime: 'within 1 hour',
      avatar: '/api/placeholder/100/100'
    }
  },
  {
    id: '5',
    name: 'Grand Ballroom Venue',
    category: 'venue',
    price: 2500,
    priceType: 'per-event',
    rating: 4.8,
    reviewCount: 92,
    location: 'San Francisco, CA',
    availability: ['2024-03-17', '2024-03-24', '2024-03-31'],
    images: [
      '/api/placeholder/600/400',
      '/api/placeholder/600/400',
      '/api/placeholder/600/400'
    ],
    description: 'Stunning ballroom venue with panoramic city views. Perfect for weddings, galas, and corporate events.',
    features: ['Capacity for 300 guests', 'In-house AV equipment', 'Bridal suite', 'Valet parking', 'Event coordinator'],
    provider: {
      name: 'Grand Events LLC',
      verified: true,
      responseTime: 'within 4 hours',
      avatar: '/api/placeholder/100/100'
    }
  },
  {
    id: '6',
    name: 'Signature Sound DJ',
    category: 'dj',
    price: 650,
    priceType: 'per-event',
    rating: 4.5,
    reviewCount: 67,
    location: 'Austin, TX',
    availability: ['2024-03-19', '2024-03-26', '2024-04-02'],
    images: [
      '/api/placeholder/600/400'
    ],
    description: 'Interactive DJ experience with crowd engagement. Specializing in weddings and private parties.',
    features: ['Interactive entertainment', 'Karaoke setup', 'Dance floor lighting', 'Song requests app', 'Backup equipment'],
    provider: {
      name: 'DJ Alex Turner',
      verified: false,
      responseTime: 'within 6 hours',
      avatar: '/api/placeholder/100/100'
    }
  }
];

export const mockReviews: Review[] = [
  {
    id: '1',
    serviceId: '1',
    userName: 'Jennifer Smith',
    userAvatar: '/api/placeholder/50/50',
    rating: 5,
    comment: 'Sarah was absolutely amazing! The photos turned out better than we could have imagined. Professional, creative, and so easy to work with.',
    date: '2024-02-15',
    eventType: 'Wedding'
  },
  {
    id: '2',
    serviceId: '1',
    userName: 'Mark Johnson',
    userAvatar: '/api/placeholder/50/50',
    rating: 5,
    comment: 'Incredible attention to detail and artistic vision. Every shot was perfect. Highly recommend for any special event!',
    date: '2024-01-28',
    eventType: 'Anniversary'
  },
  {
    id: '3',
    serviceId: '2',
    userName: 'Lisa Rodriguez',
    userAvatar: '/api/placeholder/50/50',
    rating: 5,
    comment: 'Mike kept our wedding reception alive all night! Great music selection and read the crowd perfectly.',
    date: '2024-02-10',
    eventType: 'Wedding'
  },
  {
    id: '4',
    serviceId: '3',
    userName: 'David Chen',
    userAvatar: '/api/placeholder/50/50',
    rating: 4,
    comment: 'Delicious food and excellent service. The staff was professional and accommodating to all our dietary needs.',
    date: '2024-02-05',
    eventType: 'Corporate Event'
  }
];

// Mock API functions
export const searchServices = async (query: string, filters: any): Promise<Service[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  let results = [...mockServices];
  
  // Apply search query
  if (query) {
    results = results.filter(service => 
      service.name.toLowerCase().includes(query.toLowerCase()) ||
      service.description.toLowerCase().includes(query.toLowerCase()) ||
      service.category.toLowerCase().includes(query.toLowerCase())
    );
  }
  
  // Apply filters
  if (filters.category?.length > 0) {
    results = results.filter(service => filters.category.includes(service.category));
  }
  
  if (filters.priceRange) {
    results = results.filter(service => {
      const price = service.priceType === 'per-person' ? service.price * 50 : service.price;
      return price >= filters.priceRange[0] && price <= filters.priceRange[1];
    });
  }
  
  if (filters.rating) {
    results = results.filter(service => service.rating >= filters.rating);
  }
  
  // Apply sorting
  if (filters.sortBy) {
    results.sort((a, b) => {
      switch (filters.sortBy) {
        case 'price':
          return a.price - b.price;
        case 'rating':
          return b.rating - a.rating;
        case 'reviews':
          return b.reviewCount - a.reviewCount;
        case 'name':
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });
  }
  
  return results;
};

export const getServiceById = async (id: string): Promise<Service | null> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockServices.find(service => service.id === id) || null;
};

export const getServiceReviews = async (serviceId: string): Promise<Review[]> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockReviews.filter(review => review.serviceId === serviceId);
};