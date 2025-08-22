import React, { useEffect } from 'react';
import { Header } from '@/components/layout/Header';
import { ServiceList } from '@/components/services/ServiceList';
import { BookingModal } from '@/components/booking/BookingModal';
import { useServices } from '@/context/ServicesContext';
import heroImage from '@/assets/hero-event-image.jpg';

const Index = () => {
  const { searchServices } = useServices();

  // Load initial services
  useEffect(() => {
    searchServices();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section 
        className="relative py-24 md:py-32 overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(99, 102, 241, 0.9), rgba(239, 68, 68, 0.8)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative container mx-auto px-4 text-center text-white z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg">
            Find Perfect Event Services
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto drop-shadow-md">
            Connect with trusted DJs, photographers, caterers, and more for your special events
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="text-sm text-white/90 bg-white/10 backdrop-blur-sm rounded-full px-6 py-2 border border-white/20">
              ✓ Verified providers  ✓ Instant booking  ✓ Secure payments
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <ServiceList />
      </main>

      {/* Booking Modal */}
      <BookingModal />
    </div>
  );
};

export default Index;
