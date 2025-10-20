# EquiFuel Pro - Professional Equine Sports Nutrition Management Platform

## Overview

EquiFuel Pro is a comprehensive web application designed for managing equine sports nutrition. The platform enables trainers, veterinarians, and horse owners to create, manage, and monitor nutrition plans for sport horses. The system supports feed database management, nutritional requirement calculations, feeding schedule generation, and performance analysis to optimize horse health and athletic performance.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 19 with TypeScript for type safety and modern development practices
- **Build Tool**: Vite for fast development and optimized production builds
- **Styling**: TailwindCSS for utility-first responsive design
- **Component Structure**: Modular React components with proper separation of concerns
- **Testing**: Playwright for end-to-end testing to ensure user workflows function correctly
- **Development Server**: Configured to run on port 5000 with host binding for container compatibility

### Backend Architecture
- **Framework**: FastAPI for high-performance async API with automatic OpenAPI documentation
- **Database ORM**: SQLAlchemy for database operations with planned Alembic migrations
- **Data Validation**: Pydantic models for request/response validation and serialization
- **Database**: Currently SQLite for development, designed to scale to PostgreSQL for production
- **API Documentation**: Automatic interactive documentation at `/docs` endpoint
- **CORS**: Configured for cross-origin requests to support frontend-backend communication
- **Testing**: pytest for comprehensive unit and integration testing

### Project Structure
- **Monorepo Design**: Separate frontend and backend directories for clear separation of concerns
- **Containerization**: Docker configuration for consistent development and deployment environments
- **Development Workflow**: Poetry for Python dependency management, npm for JavaScript dependencies

### Core Data Models (Planned)
- **Horse Management**: Horse profiles with breed, age, activity level, and health information
- **Feed Database**: Comprehensive feed catalog with nutritional values and composition data
- **Nutrition Plans**: Custom feeding plans based on individual horse requirements
- **Feeding Schedules**: Daily and weekly feeding schedules with portion control
- **User Management**: Role-based access for trainers, veterinarians, and owners

### Authentication & Authorization (Planned)
- **JWT Tokens**: Secure token-based authentication for API access
- **Role-Based Access**: Different permission levels for trainers, veterinarians, and horse owners
- **User Profiles**: Comprehensive user management with profile customization

### API Design Principles
- **RESTful Architecture**: Standard HTTP methods and status codes for predictable API behavior
- **Health Monitoring**: Health check endpoints for system monitoring and deployment verification
- **Error Handling**: Structured error responses with appropriate HTTP status codes
- **Documentation**: Automatic API documentation generation with FastAPI

## Recent Changes
- **October 20, 2025**: App finalization with responsive design, robust states, and style guide:
  - Created global LoadingBar component showing API call progress at top of page
  - Added comprehensive Footer with version info, build date, git SHA, and dev mode badge
  - Built complete /style route with component showcase (typography, buttons, colors, interactive demos) - dev-only
  - Verified mobile responsiveness: all grids use breakpoints, buttons meet 40px touch targets, hamburger menu functional
  - Fixed all TypeScript errors: corrected Badge variants (warning/destructive), fixed FeedItem types, proper icon prop names
  - Production build optimized: 295.82 kB gzipped, CSS 4.40 kB gzipped
  - Error handling via toast notifications with retry capability through "Re-Analyze" button
  - Empty states with onboarding flow already implemented in Dashboard
  - System fonts (Inter, Source Serif Pro) loaded via Google Fonts with display=swap for performance
  - Dark mode WCAG AA contrast compliance via semantic HSL color variables
- **October 20, 2025**: Comprehensive accessibility and visualization enhancements:
  - Enhanced NutrientBar component with 0-150% scale, color-coded status bands (<90% red, 90-110% green, >130% yellow), and target range indicator
  - Added Recharts library for future per-meal starch load visualization
  - Created Accordion and RecommendationsAccordion components with contextual icons (Bolt, Droplet, Shield, Brain) and Apply action buttons
  - Implemented global focus-visible ring styling on all interactive elements with brand-teal color
  - Added comprehensive ARIA labels to all navigation links (desktop and mobile)
  - Built Dialog focus trap with tab cycling, ESC to close, auto-focus first element, and empty content guards
  - Created SkipToContent component and integrated into AppShell for keyboard navigation
  - Added AnimatedCard component with fade+translate mount animation
  - Implemented prefers-reduced-motion media query for accessibility (disables all animations)
  - Enhanced navigation: Added "About" link to both desktop and mobile menus with proper accessibility
  - Production build verified at 293.36 kB gzipped
- **October 20, 2025**: Major UI/UX upgrade to core user flows (Dashboard, Schedule Editor, Results):
  - Created StatusCard component with status variants (ok/warning/danger), icons, and delta display
  - Completely redesigned Dashboard with live nutrition metrics grid (Energy, Protein/Lysine, Electrolytes, Vitamin E, Ca:P, Starch) pulling from analysis data
  - Added Dashboard quick actions ("Add 28g Salt", "+120ml Oil", "Re-Analyze") wired to store with automatic re-analysis
  - Implemented comprehensive empty state with friendly illustration and CTA for new users
  - Enhanced Schedule Editor with Card timeline view for meals, editable labels, HH:MM validation, and improved work blocks list
  - Created TimingCard component for Results page showing meal-to-work timing analysis with <4h warning system for grain feeding safety
  - All changes tested with successful production build and LSP validation
- **September 23, 2025**: Completed comprehensive frontend UI upgrade to modern professional design foundation including complete component kit (Button, Card, Input, Select, Badge, Tabs, Tooltip, Dialog, Skeleton), global AppShell layout with sticky navigation and dark mode toggle, mobile-responsive hamburger menu, Tailwind CSS configuration with design tokens and CSS variables, and successful production build verification
- **December 22, 2025**: Implemented comprehensive UX polish including professional tooltips explaining nutrition constants (grain/meal limits, salt requirements, vitamin E targets), discipline chips on recommendations, and traffic-light color system for nutrient status visualization
- **December 22, 2025**: Added complete toast notification system with error handling integrated across API interactions
- **December 22, 2025**: Implemented robust Playwright E2E testing framework with happy-path test covering 600kg jumper nutrition workflow
- **December 22, 2025**: Updated documentation with proper testing commands and deployment instructions

## External Dependencies

### Development Tools
- **Python Environment**: Poetry for dependency management and virtual environment handling
- **Node.js Ecosystem**: npm for frontend package management and build processes
- **Code Quality**: ESLint with TypeScript support for frontend code linting
- **Testing Frameworks**: pytest for backend testing (18/18 tests passing), Playwright for frontend E2E testing

### Frontend Libraries
- **React Ecosystem**: React 19 with React DOM for modern component-based UI
- **Routing**: React Router DOM for client-side navigation
- **State Management**: Zustand for lightweight global state
- **Data Visualization**: Recharts for nutrition charts and graphs
- **Development Tools**: Vite dev server with hot module replacement
- **CSS Framework**: TailwindCSS with PostCSS for utility-first styling
- **TypeScript**: Full TypeScript support with strict configuration

### Backend Libraries
- **Web Framework**: FastAPI with Uvicorn ASGI server for high-performance API
- **Database**: SQLAlchemy ORM with SQLite for development (PostgreSQL planned for production)
- **Data Validation**: Pydantic for request/response model validation
- **Migration Tool**: Alembic for database schema management (to be implemented)
- **CORS Support**: FastAPI CORS middleware for cross-origin request handling

### Deployment & Infrastructure
- **Containerization**: Docker and Docker Compose for consistent deployment environments
- **Cloud Platform**: Replit-compatible configuration for easy cloud deployment
- **Production Server**: Uvicorn with proper host binding for container deployment
- **Static Assets**: Vite build optimization for production frontend deployment