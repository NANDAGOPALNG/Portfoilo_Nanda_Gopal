# Nanda Gopal D - AI/ML Portfolio

## Overview

A personal portfolio website for an AI/ML Research Engineer showcasing experience in GenAI, LLM, and Agentic AI systems. Built as a single-page React application with a dark theme, smooth scrolling navigation, and a contact form that persists messages to a PostgreSQL database.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing (single-page with section-based navigation)
- **Styling**: Tailwind CSS with shadcn/ui component library (New York style variant)
- **Animations**: Framer Motion for scroll effects and transitions
- **Smooth Scrolling**: react-scroll for section navigation
- **State Management**: TanStack React Query for server state and API calls
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript with ESM modules
- **API Pattern**: RESTful endpoints defined in shared route schemas
- **Build Tool**: esbuild for server bundling, Vite for client

### Data Storage
- **Database**: PostgreSQL via Drizzle ORM
- **Schema Location**: `shared/schema.ts` (shared between client and server)
- **Migrations**: Drizzle Kit with `db:push` command
- **Schema Validation**: Zod schemas generated from Drizzle tables using drizzle-zod

### Project Structure
```
client/          # React frontend
  src/
    components/  # UI components including shadcn/ui
    pages/       # Route pages (Home, NotFound)
    hooks/       # Custom React hooks
    lib/         # Utilities and query client
server/          # Express backend
  index.ts       # Server entry point
  routes.ts      # API route handlers
  storage.ts     # Database operations
  db.ts          # Database connection
shared/          # Shared code between client/server
  schema.ts      # Drizzle database schema
  routes.ts      # API route definitions with Zod validation
```

### Key Design Decisions
1. **Shared Schema Pattern**: Database schema and API types defined once in `shared/` and imported by both client and server, ensuring type safety across the stack
2. **Dark Mode Only**: Single theme design focusing on a slate/blue/purple tech aesthetic
3. **Component Library**: shadcn/ui provides accessible, customizable primitives
4. **Monorepo Structure**: Client and server code in same repository with shared type definitions

## External Dependencies

### Database
- **PostgreSQL**: Primary database accessed via `DATABASE_URL` environment variable
- **Drizzle ORM**: Type-safe database queries and schema management

### Frontend Libraries
- **@tanstack/react-query**: API state management
- **framer-motion**: Animation library
- **react-scroll**: Smooth scrolling between sections
- **react-icons**: Icon library (LeetCode, social icons)
- **Radix UI**: Headless component primitives (via shadcn/ui)

### Build & Development
- **Vite**: Frontend dev server and bundler with HMR
- **esbuild**: Server-side TypeScript bundling
- **tsx**: TypeScript execution for development