# Bianca Weber Law Website

## Overview

This is a professional institutional website for lawyer Bianca Weber, specializing in Family Law and Inventory Law. The application is built using a modern full-stack architecture with React (Vite) on the frontend and Express.js on the backend, featuring a warm, welcoming design that emphasizes humanized legal services for middle-income clients (R$6,000-R$12,000 ticket range).

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom warm color palette (beiges, browns, soft greens, darker brown tones)
- **UI Components**: Shadcn/ui component library with Radix UI primitives
- **State Management**: TanStack Query (React Query) for server state management
- **Forms**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM configured for PostgreSQL with type-safe operations
- **Database Provider**: Neon Database (serverless PostgreSQL) - now actively connected
- **Data Storage**: DatabaseStorage class implementing IStorage interface for contact form submissions
- **Validation**: Zod schemas for type-safe data validation
- **Development**: Hot reload with Vite integration in development mode

### Key Components

#### Layout Components
- **Header**: Fixed navigation with lawyer photo integration and smooth scrolling
- **Footer**: Contact information, social links, and professional credentials

#### Content Sections
- **Hero**: Landing section with welcoming message and call-to-action
- **About**: Personal introduction emphasizing young, modern, humanized approach
- **Services**: Two main specializations (Family Law and Inventory Law)
- **My Way**: Differentiated service approach with multiple contact methods
- **Testimonials**: Client feedback and reviews
- **Blog**: Legal tips and guidance in accessible language
- **Contact**: Contact form with case type selection

#### UI Features
- **Floating WhatsApp**: Persistent contact button
- **Smooth Scrolling**: Enhanced navigation experience
- **Mobile Responsive**: Full mobile optimization
- **Warm Design**: Organic shapes, soft gradients, earthy color palette

## Data Flow

### Contact Form Flow
1. User fills contact form with name, email, phone, case type, and message
2. Form validation using Zod schemas
3. Data sent to `/api/contact` endpoint
4. Server validates and stores contact in database
5. Success/error feedback displayed to user
6. Future integration planned for email notifications

### Content Management
- Static content managed through React components
- Blog posts and testimonials structured as data arrays
- Asset management through Vite's asset handling

## External Dependencies

### Frontend Dependencies
- **UI Framework**: React, Radix UI components, Lucide React icons
- **Styling**: Tailwind CSS, class-variance-authority for component variants
- **Data Fetching**: TanStack Query for API state management
- **Form Handling**: React Hook Form with Hookform resolvers
- **Date Handling**: date-fns for date manipulation
- **Routing**: Wouter for client-side routing

### Backend Dependencies
- **Database**: Drizzle ORM with Neon Database serverless PostgreSQL
- **Validation**: Zod for schema validation and type safety
- **Development**: tsx for TypeScript execution, esbuild for production builds

### Development Tools
- **Build**: Vite with React plugin and runtime error overlay
- **Database Management**: Drizzle Kit for migrations and schema management
- **Replit Integration**: Cartographer plugin for Replit-specific features

## Deployment Strategy

### Build Process
1. **Frontend Build**: Vite builds React app to `dist/public`
2. **Backend Build**: esbuild bundles server code to `dist/index.js`
3. **Static Assets**: Images and assets processed through Vite

### Environment Configuration
- **Development**: Uses tsx for hot reloading with Vite middleware
- **Production**: Serves built React app as static files with Express
- **Database**: Environment-based PostgreSQL connection via DATABASE_URL

### Scripts
- `npm run dev`: Development server with hot reload
- `npm run build`: Production build for both frontend and backend
- `npm run start`: Production server
- `npm run db:push`: Apply database schema changes

### Database Schema
- **Users Table**: Basic user management with PostgreSQL backend
- **Contacts Table**: Contact form submissions with case type categorization and timestamps
- **Cases Table**: Legal case management with client information, status tracking, and timeline updates
- **Case Updates Table**: Timeline of case events and communications visible to clients
- **Database System**: Neon PostgreSQL with Drizzle ORM for type-safe database operations
- **Migration System**: Drizzle Kit for schema synchronization (`npm run db:push`)

### Recent Changes (July 2025)
- **Color Scheme Updated**: Changed from golden/amber tones to darker brown throughout the entire site
- **Client Portal**: Full implementation with case tracking, email-based login, and timeline updates
- **Portal Integration**: Added "Portal do Cliente" link to main navigation menu
- **Sample Data**: Created test cases with client emails: maria.silva@email.com, joao.santos@email.com, ana.costa@email.com
- **Button Visibility Fix**: Resolved invisibility issues caused by shimmer animations and color conflicts
- **Image Upload System**: Added drag-and-drop image upload functionality for testimonials section with preview and removal capabilities
- **My Way Section Enhancement**: Enhanced with larger icons, branded logos (Google Meet, WhatsApp), improved cards, and removed background animations per user preference
- **Button Color Fix**: Corrected "Fale comigo" button color from light gradient to solid dark brown (#8B4513) for better visibility
- **Professional Photo Update**: Replaced all instances of Bianca's photo across the site with new professional image
- **Clean Design Implementation**: Removed decorative elements and distracting animations per user preference for cleaner, more professional appearance
- **CTA Button Enhancement**: Modified "Fale comigo" button to scroll to contact form instead of redirecting to WhatsApp
- **Sophisticated Background Animations**: Implemented elegant, minimalist background animations inspired by 21st.dev across all major sections (Hero, About, My Way, Contact) featuring animated gradients, floating geometric elements, subtle particles, and light effects

### Hosting Considerations
- Designed for deployment on platforms supporting Node.js and PostgreSQL
- Static assets served efficiently through Express in production
- Environment variables required: DATABASE_URL for database connection
- HTTPS recommended for contact form security