# Overview

This is a professional portfolio website for Vincent Söder Willhans (REWD), a Swedish beatboxer. The site showcases his achievements, performances, and provides functionality for visitors to leave reviews and sign up for merchandise notifications. The application is built as a full-stack web application with a React frontend and Express.js backend, featuring a modern design with Tailwind CSS and shadcn/ui components.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with custom CSS variables for theming (red/black/white color scheme)
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management
- **Form Handling**: React Hook Form with Zod validation

The frontend is structured as a single-page application with component-based architecture. The main page displays sections for hero, about, portfolio, performances, reviews, contact, and merchandise signup.

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM for database operations
- **Schema Validation**: Zod schemas for API request/response validation
- **Storage Pattern**: Interface-based storage layer with in-memory implementation for development
- **API Design**: RESTful endpoints for reviews and merchandise signups

The backend follows a layered architecture with route handlers, storage abstractions, and shared schema definitions between frontend and backend.

## Data Storage
- **Primary Database**: PostgreSQL configured via Drizzle ORM
- **Connection**: Neon Database serverless PostgreSQL
- **Schema Management**: Drizzle migrations with schema definitions in TypeScript
- **Tables**: Reviews, merchandise signups, and users (with UUID primary keys)

## Development Setup
- **Build System**: Vite for frontend bundling and development server
- **Development Mode**: Hot module replacement with Vite middleware integration
- **TypeScript Configuration**: Shared tsconfig.json with path mapping for imports
- **Code Organization**: Monorepo structure with client/, server/, and shared/ directories
- **Asset Management**: All images stored in `client/public/assets/` for reliable Render.com builds (not in `attached_assets/`)

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting via `@neondatabase/serverless`
- **Drizzle ORM**: Database toolkit for TypeScript with PostgreSQL dialect

## UI and Styling
- **Radix UI**: Headless UI components for accessibility and functionality
- **Tailwind CSS**: Utility-first CSS framework with PostCSS processing
- **Lucide React**: Icon library for UI elements

## Development Tools
- **Replit Integration**: Vite plugins for Replit development environment
- **Google Fonts**: Custom font loading (Inter, DM Sans, Architects Daughter, Fira Code, Geist Mono)

## Media Integration
- **YouTube**: Embedded video content for performance showcases
- **Unsplash**: Stock photography for portfolio and about sections

## Validation and Forms
- **Zod**: Schema validation for both client and server
- **React Hook Form**: Form state management with validation integration
- **Hookform Resolvers**: Bridge between React Hook Form and Zod validation