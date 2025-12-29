# Overview

This is a professional portfolio website for Vincent Söder Willhans (REWD), a Swedish beatboxer. The site showcases his achievements, performances, and provides functionality for visitors to leave reviews and sign up for merchandise notifications. The application is built as a full-stack web application with a React frontend and Express.js backend, featuring a modern design with Tailwind CSS and shadcn/ui components.

**Progressive Web App (PWA)**: The site is a fully functional PWA that can be installed on mobile devices (iOS and Android) for quick access to daily quests and other features directly from the home screen.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with custom CSS variables for theming (red/black/white color scheme)
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management with optimistic updates for instant UI feedback
- **Form Handling**: React Hook Form with Zod validation
- **PWA Features**: Service worker for offline functionality, manifest.json for installability, iOS-optimized meta tags

The frontend is structured as a single-page application with component-based architecture. The main page displays sections for hero, about, portfolio, performances, reviews, contact, and merchandise signup.

### Progressive Web App (PWA) Implementation
- **Manifest**: `/client/public/manifest.json` - Defines app metadata, icons, theme colors, and shortcuts
- **Service Worker**: `/client/public/sw.js` - Handles offline caching, network-first strategy with cache fallback
- **Offline Page**: `/client/public/offline.html` - Friendly offline experience when network is unavailable
- **Registration**: Service worker registered in production mode via `client/src/utils/registerSW.ts`
- **iOS Support**: Apple-specific meta tags for home screen installation and status bar styling
- **Icons**: 192x192 and 512x512 PWA icons, plus apple-touch-icon for iOS
- **Shortcuts**: Deep link to Daily Quests section for quick access from home screen

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM for database operations
- **Session Storage**: PostgreSQL-backed session store using `connect-pg-simple` (production-ready, scalable)
- **Schema Validation**: Zod schemas for API request/response validation
- **Storage Pattern**: Interface-based storage layer with in-memory implementation for development
- **API Design**: RESTful endpoints for reviews and merchandise signups
- **Security Features**: 
  - Password hashing with bcrypt (10 rounds + unique salt per password)
  - Rate limiting on login endpoint (5 attempts per 15 minutes per IP)
  - Session-based authentication with httpOnly cookies
  - Secure cookies in production (HTTPS only)
  - SQL injection protection via Drizzle ORM parameterized queries
  - Input validation on all API endpoints using Zod schemas
  - Proxy trust enabled for proper IP detection behind load balancers
  - No hardcoded passwords - uses environment variables or generates secure random passwords
  - Initial admin password either set via `INITIAL_ADMIN_PASSWORD` env var or auto-generated (16-character random string)

The backend follows a layered architecture with route handlers, storage abstractions, and shared schema definitions between frontend and backend.

## Data Storage
- **Primary Database**: PostgreSQL configured via Drizzle ORM
- **Connection**: Neon Database serverless PostgreSQL via HTTP driver
- **Schema Management**: Automatic table creation and migrations via `server/initialize-db.ts`
- **Migration Strategy**: Smart migrations that handle existing data - updates NULL values before enforcing constraints
- **Tables**: Reviews, merchandise signups, users, products, bookings, videos, competitions, visits (analytics), cart_events (shopping analytics), daily_quests (personal task tracker with progress tracking), push_subscriptions (web push notifications), admin_chat_messages (team communication)

### Database Optimization (Minimize Neon Compute Usage)
The application is optimized to minimize Neon PostgreSQL compute costs:
- **Stateless HTTP Connections**: Uses Neon's HTTP driver where each query is an independent HTTP request (no persistent TCP connections)
- **Background Schedulers Disabled**: Notification and recurring quest schedulers are disabled to prevent polling (located in `server/index.ts`)
- **Minimal Session Pool**: Session store uses `max:1` connection with 10-second idle timeout and `allowExitOnIdle: true`
- **In-Memory Caching**: Products, videos, and competitions are cached in memory with 5-minute TTL (invalidated on mutations)
- **Short-lived Initialization**: Database initialization uses a temporary connection that's closed immediately after setup
- **Daily Quests Features**: 
  - Target amounts, current progress tracking, completion timestamps
  - Optimistic UI updates for instant feedback
  - Role-based permissions: Admin users can assign quests to any user; regular users can only create/manage their own quests
  - Multi-user support with quest assignment capabilities
- **User Management Features**:
  - Admin can create team member accounts (non-admin users)
  - Admin can view and delete user accounts
  - Protection against self-deletion (admins cannot delete their own account)
  - User accounts shown in Admin Panel → Users tab
- **Admin Chat Features**:
  - Real-time team communication between authenticated admin users
  - Messages stored in PostgreSQL with sender info and timestamps
  - Chat polls for new messages every 5 seconds
  - Own messages styled differently (right-aligned, red background)
  - Date dividers for message groups (Today, Yesterday, or full date)
  - Accessible via Admin Panel → Chat tab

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