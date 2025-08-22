import React, { createContext, useContext, useState, ReactNode } from 'react';
import { BookingFormData } from '../types';

interface BookingContextType {
  bookingData: Partial<BookingFormData>;
  currentStep: number;
  isOpen: boolean;
  updateBookingData: (data: Partial<BookingFormData>) => void;
  nextStep: () => void;
  prevStep: () => void;
  setStep: (step: number) => void;
  openBooking: (serviceId: string) => void;
  closeBooking: () => void;
  submitBooking: () => Promise<void>;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

const initialBookingData: Partial<BookingFormData> = {
  serviceId: '',
  eventDate: '',
  eventTime: '',
  duration: 4,
  guestCount: 50,
  eventType: '',
  specialRequests: '',
  contactInfo: {
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  },
  location: {
    venue: '',
    address: '',
    city: '',
    zipCode: ''
  }
};

export const BookingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [bookingData, setBookingData] = useState<Partial<BookingFormData>>(initialBookingData);
  const [currentStep, setCurrentStep] = useState(1);
  const [isOpen, setIsOpen] = useState(false);

  const updateBookingData = (data: Partial<BookingFormData>) => {
    setBookingData(prev => ({ ...prev, ...data }));
  };

  const nextStep = () => {
    setCurrentStep(prev => Math.min(prev + 1, 3));
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const setStep = (step: number) => {
    setCurrentStep(Math.max(1, Math.min(step, 3)));
  };

  const openBooking = (serviceId: string) => {
    setBookingData({ ...initialBookingData, serviceId });
    setCurrentStep(1);
    setIsOpen(true);
  };

  const closeBooking = () => {
    setIsOpen(false);
    setBookingData(initialBookingData);
    setCurrentStep(1);
  };

  const submitBooking = async (): Promise<void> => {
    // Mock booking submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Booking submitted:', bookingData);
    closeBooking();
  };

  return (
    <BookingContext.Provider
      value={{
        bookingData,
        currentStep,
        isOpen,
        updateBookingData,
        nextStep,
        prevStep,
        setStep,
        openBooking,
        closeBooking,
        submitBooking
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};