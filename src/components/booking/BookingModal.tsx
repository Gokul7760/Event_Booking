import React from 'react';
import { X, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useBooking } from '@/context/BookingContext';
import { BookingStep1 } from './BookingStep1';
import { BookingStep2 } from './BookingStep2';
import { BookingStep3 } from './BookingStep3';

export const BookingModal: React.FC = () => {
  const { isOpen, currentStep, closeBooking } = useBooking();

  if (!isOpen) return null;

  const steps = [
    { number: 1, title: 'Event Details', component: BookingStep1 },
    { number: 2, title: 'Contact & Location', component: BookingStep2 },
    { number: 3, title: 'Review & Confirm', component: BookingStep3 }
  ];

  const currentStepData = steps.find(step => step.number === currentStep);
  const StepComponent = currentStepData?.component || BookingStep1;

  const progressValue = (currentStep / steps.length) * 100;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-card border-b px-6 py-4 flex items-center justify-between rounded-t-xl">
          <div>
            <h2 className="text-xl font-semibold">Book Your Service</h2>
            <p className="text-sm text-muted-foreground">
              Step {currentStep} of {steps.length}: {currentStepData?.title}
            </p>
          </div>
          <Button variant="ghost" size="icon" onClick={closeBooking}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Progress Bar */}
        <div className="px-6 py-4">
          <div className="flex items-center justify-between mb-2">
            {steps.map((step) => (
              <div
                key={step.number}
                className={`flex items-center gap-2 text-sm ${
                  step.number <= currentStep ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                    step.number < currentStep
                      ? 'bg-primary text-white'
                      : step.number === currentStep
                      ? 'bg-primary text-white'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {step.number < currentStep ? (
                    <Check className="w-3 h-3" />
                  ) : (
                    step.number
                  )}
                </div>
                <span className="hidden sm:inline">{step.title}</span>
              </div>
            ))}
          </div>
          <Progress value={progressValue} className="h-2" />
        </div>

        {/* Step Content */}
        <div className="px-6 pb-6">
          <StepComponent />
        </div>
      </div>
    </div>
  );
};