# Support Academy AI Masterclass

## Overview

This is an educational web application called "Support Academy AI Masterclass" - a learning platform for artificial intelligence concepts. The application presents structured educational content organized into sessions and blocks, providing a distraction-free learning experience with clean navigation and progress tracking. Users can browse AI-related courses, navigate through learning sessions, and progress through educational blocks in a linear fashion.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, using Vite as the build tool and development server.

**UI Component System**: The application uses shadcn/ui components built on top of Radix UI primitives, providing an accessible and customizable component library. The design system follows a "new-york" style with a focus on educational excellence, inspired by modern learning platforms like Coursera and Khan Academy combined with productivity tools like Notion and Linear.

**Routing**: Client-side routing is handled by Wouter, a lightweight React router. The application has three main routes:
- Home page (`/`) - displays all available sessions
- Session page (`/session/:id`) - shows blocks within a specific session
- Block page (`/session/:sessionId/block/:blockId`) - displays individual learning block content

**State Management**: Uses @tanstack/react-query (v5) for server state management and data fetching, with custom query client configuration. Currently, the application uses static in-memory data (defined in `client/src/data/content.ts`) rather than API calls.

**Styling System**: Tailwind CSS with custom design tokens for consistent theming. The application supports both light and dark modes with a comprehensive color palette defined in CSS variables. Custom utility classes for elevation effects (`hover-elevate`, `active-elevate-2`) provide interactive feedback.

**Typography**: Uses Inter font family for headings and body text, with JetBrains Mono available for code snippets.

### Backend Architecture

**Server Framework**: Express.js server with TypeScript support, running in ESM module mode.

**Development Setup**: Custom Vite integration for development mode with HMR (Hot Module Replacement) support. The server acts as a middleware host for Vite during development and serves static files in production.

**Storage Layer**: Currently implements an in-memory storage interface (`MemStorage`) for user data. The storage interface is abstracted through an `IStorage` interface, allowing for easy swapping to a database-backed implementation.

**API Structure**: Routes are registered through a centralized `registerRoutes` function, with all API endpoints prefixed with `/api`. Currently minimal API implementation as the app uses static data.

### Data Architecture

**Database Schema**: Uses Drizzle ORM configured for PostgreSQL with Neon serverless driver. The schema currently defines a basic `users` table with:
- UUID primary key (auto-generated)
- Username (unique, required)
- Password (required)

**Schema Definition**: Located in `shared/schema.ts`, using Drizzle's declarative schema definition with Zod validation schemas for type-safe inserts.

**Data Flow**: Content is currently hard-coded in `client/src/data/content.ts` with a hierarchical structure:
- Sessions contain multiple Blocks
- Each Block contains 4 sections: EL PROBLEMA, LA SOLUCIÓN, CÓMO IMPLEMENTARLO, AHORA TÚ
- Block 1 ("El Escriba Personal") has complete Spanish content from PDF source
- Other blocks use placeholder content
- Data is typed with TypeScript interfaces
- Note: PLAN B section has been removed from the structure

### Design System

**Color Palette Strategy**: Monochrome + Purple accent system with light and dark mode support:
- Primary: Purple/Indigo (#6366f1) for active states, buttons, and "Profesional" badges
- Secondary: Gray palette (#e2e8f0, #64748b) for disabled states and "Próximamente" badges
- Text: Hierarchical grays from very dark (#0f172a) for headings to light gray (#94a3b8) for muted text
- Accent: Light purple (#ede9fe) for badge backgrounds
- Special: Golden yellow (#fbbf24) for star ratings only
- NO orange/coral colors anywhere in the application
- CSS custom properties enable dynamic theming

**Layout System**: Consistent spacing using Tailwind's spacing scale (2, 4, 6, 8, 12, 16 units). Responsive design with mobile-first approach using Tailwind breakpoints.

**Component Patterns**: 
- Card-based layouts for content presentation
- Breadcrumb navigation for context awareness
- Block navigation with previous/next controls
- Theme toggle for user preference
- Consistent elevation and interaction states

### Authentication & Authorization

**Current State**: Basic user schema defined but no authentication implementation yet. The storage interface includes methods for user creation and retrieval by username/ID, suggesting planned authentication features.

**Session Management**: Package includes `connect-pg-simple` for PostgreSQL-based session storage, indicating planned session-based authentication.

## External Dependencies

### Core Framework Dependencies
- **React 18** - UI framework
- **Vite** - Build tool and development server with HMR
- **TypeScript** - Type safety across the codebase
- **Express.js** - Backend HTTP server

### Database & ORM
- **Drizzle ORM** (v0.39.1) - Type-safe SQL query builder and ORM
- **@neondatabase/serverless** - Neon PostgreSQL serverless driver
- **drizzle-zod** - Zod schema generation from Drizzle schemas
- **connect-pg-simple** - PostgreSQL session store for Express

### UI Component Libraries
- **Radix UI** - Extensive collection of unstyled, accessible component primitives (@radix-ui/* packages)
- **shadcn/ui** - Pre-built component system using Radix UI (configured in components.json)
- **Tailwind CSS** - Utility-first CSS framework
- **class-variance-authority** - Variant-based component styling
- **Lucide React** - Icon library

### Form & Validation
- **React Hook Form** - Form state management
- **@hookform/resolvers** - Validation resolver integration
- **Zod** - Schema validation library

### Data Fetching & State
- **@tanstack/react-query** (v5.60.5) - Server state management
- **Wouter** - Lightweight client-side routing

### Utility Libraries
- **clsx** & **tailwind-merge** - Conditional CSS class management
- **date-fns** - Date manipulation and formatting
- **nanoid** - Unique ID generation
- **cmdk** - Command menu component

### UI Enhancement Libraries
- **embla-carousel-react** - Carousel/slider functionality
- **react-day-picker** - Calendar/date picker
- **vaul** - Drawer component library
- **input-otp** - OTP input component
- **recharts** - Charting library (included but not currently used)

### Development Tools
- **Replit Plugins** - Development tooling for Replit environment:
  - `@replit/vite-plugin-runtime-error-modal` - Error overlay
  - `@replit/vite-plugin-cartographer` - Code mapping
  - `@replit/vite-plugin-dev-banner` - Development banner

### Build Tools
- **esbuild** - JavaScript bundler for server code
- **tsx** - TypeScript execution for development
- **autoprefixer** & **postcss** - CSS processing