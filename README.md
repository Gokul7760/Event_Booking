# Event Harmony - Event Services Booking Platform

## Setup Instructions
### Follow the steps to run locally.

- Step1: `git clone https://github.com/Gokul7760/Event_Booking/`
- Step2: `npm install`
- Step3: `npm run dev`

A modern, responsive web application for browsing and booking event services including DJs, photographers, caterers, venues, and decorators.

## 🚀 Features

### Core Functionality
- **Service Listing**: Browse services in grid or list view with advanced filtering
- **Advanced Search**: Real-time search with debouncing across service names, descriptions, and categories
- **Service Details**: Comprehensive modal with image carousel, reviews, and provider information
- **Multi-step Booking**: 3-step booking flow with form validation and confirmation
- **Responsive Design**: Mobile-first approach with seamless desktop experience

### Technical Features
- **TypeScript**: Full type safety throughout the application
- **State Management**: Context API for global state management
- **Form Validation**: Comprehensive validation for booking forms
- **Loading States**: Smooth loading animations and skeleton screens
- **Error Handling**: Graceful error handling with user feedback
- **Accessibility**: WCAG compliant with proper ARIA labels and keyboard navigation

## 🛠️ Technology Stack

- **Frontend Framework**: React 18 with hooks (useState, useEffect, useContext)
- **Build Tool**: Vite for fast development and optimized builds
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Shadcn/ui component library
- **State Management**: React Context API
- **Form Handling**: React Hook Form with validation
- **Icons**: Lucide React icons
- **Typography**: Inter font family

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/                 # Reusable UI components (shadcn/ui)
│   ├── layout/
│   │   └── Header.tsx      # Main navigation header
│   ├── services/
│   │   ├── ServiceCard.tsx     # Service card component
│   │   ├── ServiceList.tsx     # Service listing with search/filters
│   │   ├── ServiceDetail.tsx   # Service detail modal
│   │   └── ServiceFilters.tsx  # Advanced filtering component
│   ├── booking/
│   │   ├── BookingModal.tsx    # Multi-step booking modal
│   │   ├── BookingStep1.tsx    # Event details step
│   │   ├── BookingStep2.tsx    # Contact & location step
│   │   └── BookingStep3.tsx    # Review & confirmation step
│   └── common/
│       ├── SearchBar.tsx       # Search with view toggle
│       └── ImageCarousel.tsx   # Image gallery component
├── context/
│   ├── ServicesContext.tsx     # Services state management
│   └── BookingContext.tsx      # Booking flow state management
├── hooks/
│   └── useDebounce.ts          # Search debouncing hook
├── types/
│   └── index.ts                # TypeScript type definitions
├── data/
│   └── mockData.ts             # Mock API and data
├── assets/
│   └── hero-event-image.jpg    # Hero section background
└── pages/
    └── Index.tsx               # Main page component
```

## 🎨 Design System

The application uses a comprehensive design system with:

- **Color Palette**: Deep purple/blue primary with warm coral accents
- **Typography**: Inter font family with semantic sizing
- **Components**: Consistent spacing, shadows, and animations
- **Responsive Breakpoints**: Mobile-first approach
- **Dark Mode Ready**: CSS variables for easy theme switching

## 🔧 Setup Instructions

### Prerequisites
- Node.js 18+ and npm (install with [nvm](https://github.com/nvm-sh/nvm#installing-and-updating))
- Git

### Installation

1. Clone the repository:
```bash
git clone <YOUR_GIT_URL>
cd event-harmony-booking
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:8080`

### Build for Production

```bash
npm run build
npm run preview  # Preview production build locally
```

## 📋 Usage Guide

### For Users
1. **Browse Services**: Use the search bar and filters to find event services
2. **View Details**: Click on any service card to see detailed information
3. **Book Service**: Use the "Book Now" button to start the 3-step booking process
4. **Complete Booking**: Fill out event details, contact information, and confirm

### For Developers
1. **Adding Services**: Modify `src/data/mockData.ts` to add more services
2. **Customizing Design**: Update `src/index.css` and `tailwind.config.ts`
3. **Adding Features**: Follow the existing component structure and patterns
4. **State Management**: Use the existing Context providers or add new ones

## 🧪 Testing

The application includes comprehensive error handling and validation:

- Form validation on all booking steps
- Search functionality with debouncing
- Responsive design testing
- Accessibility compliance

## 🚀 Deployment

This project is optimized for deployment on:
- Vercel (recommended)
- Netlify
- GitHub Pages
- Any static hosting service

## 📊 Performance Features

- **Code Splitting**: Automatic code splitting with Vite
- **Image Optimization**: Responsive images with lazy loading
- **Bundle Optimization**: Tree shaking and minification
- **Fast Refresh**: Hot module replacement during development

## 🔒 Security & Privacy

- Form validation and sanitization
- No sensitive data in localStorage
- HTTPS-ready configuration
- Privacy-focused design

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Support

For support, email support@eventharmony.com or create an issue in this repository.

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
