# Real Estate Deal Analyzer

## Overview

The Real Estate Deal Analyzer is a React-based web application designed to help users analyze real estate investment opportunities. The application provides a multi-step form interface for entering property details, financing information, and development costs to calculate potential returns and cash flow. Built with modern web technologies, it features a clean, utility-focused design system optimized for complex financial data entry and analysis.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The application uses a **React + TypeScript** frontend with modern tooling:
- **Build System**: Vite for fast development and optimized production builds
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React hooks with local component state, TanStack Query for server state
- **UI Framework**: Radix UI primitives with shadcn/ui components for accessible, customizable interfaces
- **Styling**: Tailwind CSS with custom design tokens following Material Design principles
- **Theme System**: Built-in light/dark mode support with CSS custom properties

### Backend Architecture
The backend follows a **Node.js + Express** architecture:
- **Runtime**: Node.js with ES modules
- **Framework**: Express.js for HTTP server and API routes
- **Development Setup**: Integrated Vite development server with hot module replacement
- **Session Management**: PostgreSQL-backed sessions using connect-pg-simple
- **API Structure**: RESTful API with `/api` prefix for all endpoints

### Data Layer
The application uses **PostgreSQL** with **Drizzle ORM**:
- **Database**: PostgreSQL (configured for Neon serverless)
- **ORM**: Drizzle for type-safe database operations
- **Schema Management**: Drizzle migrations with schema-first approach
- **Validation**: Zod schemas for runtime type checking and form validation
- **Connection**: Neon serverless driver for scalable database connections

### Form Architecture
The application features a sophisticated multi-step form system:
- **Step Management**: Progressive disclosure with visual step indicators
- **Auto-calculations**: Real-time computation of derived values (loan amounts, monthly payments, totals)
- **Validation**: Zod-based schema validation with real-time feedback
- **Responsive Design**: Mobile-first approach with responsive breakpoints
- **Data Persistence**: Form state preservation across navigation

### Design System
The UI follows a **utility-focused Material Design approach**:
- **Component Library**: Radix UI primitives with custom styling
- **Color System**: HSL-based color tokens with automatic dark mode variants
- **Typography**: Inter font family optimized for form interfaces
- **Spacing**: Consistent Tailwind spacing units (3, 4, 6, 8)
- **Interactive States**: Hover and active elevation effects for better feedback

### Development Workflow
The architecture supports modern development practices:
- **Type Safety**: End-to-end TypeScript with shared schemas
- **Hot Reloading**: Vite HMR for instant development feedback
- **Code Organization**: Feature-based component structure with shared utilities
- **Build Optimization**: Separate client and server builds with appropriate bundling

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle Kit**: Database migration and schema management tools

### UI and Styling
- **Radix UI**: Headless component primitives for accessibility and customization
- **Tailwind CSS**: Utility-first CSS framework with PostCSS processing
- **Lucide React**: Consistent icon library for UI elements
- **Class Variance Authority**: Type-safe CSS class composition

### Development Tools
- **Vite**: Modern build tool with plugin ecosystem for React development
- **TanStack Query**: Server state management with caching and synchronization
- **React Hook Form**: Form state management with validation integration
- **Wouter**: Lightweight routing solution for single-page application navigation

### Runtime Dependencies
- **Express.js**: Web framework for API endpoints and static file serving
- **Connect PG Simple**: PostgreSQL session store for user authentication
- **Date-fns**: Date manipulation and formatting utilities
- **Zod**: Runtime type validation and schema definition

### Authentication and Session Management
- **PostgreSQL Sessions**: Server-side session storage with automatic cleanup
- **Session Middleware**: Express session handling with secure cookie configuration