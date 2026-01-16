# SizeHunter - Outlet Inventory Browser

## Overview

SizeHunter is a proof-of-concept web application that allows users to browse outlet store inventory in real-time. Users can select an outlet location, filter products by their preferred size using the "Size Hunter" feature, and view detailed product information including pricing, discounts, and stock availability. The application is read-only and operates on static JSON data without authentication or a live database.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state and caching
- **Styling**: Tailwind CSS with shadcn/ui component library (New York style)
- **Animations**: Framer Motion for page transitions and hover effects
- **Build Tool**: Vite with React plugin

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Pattern**: RESTful JSON API with typed routes defined in `shared/routes.ts`
- **Data Storage**: In-memory storage using static JSON data from `attached_assets/`
- **Schema Validation**: Zod for runtime type validation on API responses

### Data Flow
1. Static JSON files in `attached_assets/` contain outlet, product, and inventory data
2. `server/mockData.ts` parses and transforms this data into typed objects
3. `server/storage.ts` provides a storage interface for querying data with filters
4. API routes in `server/routes.ts` expose endpoints consumed by the React frontend
5. React Query hooks in `client/src/hooks/use-shop.ts` fetch and cache data

### Key Design Patterns
- **Shared Types**: TypeScript schemas in `shared/schema.ts` ensure type safety across client and server
- **Path Aliases**: `@/` maps to client source, `@shared/` maps to shared code
- **Mobile-First**: Responsive design focused on on-the-go shopping experience
- **Korean Localization**: Body text in Korean, branding (logo, hero, header) in English "SizeHunter"
- **Typography**: Pretendard Variable font for Korean text, Playfair Display for English headings
- **Text-Centric UI**: Product and outlet cards use text-based layouts without images
- **Size Hunter UX**: Emphasis on "내 사이즈" filtering with urgency indicators for low stock items
- **Outlet Recommender**: Smart recommendation feature with:
  - Multi-brand selection (checkboxes)
  - Weight mode toggle (균형/할인율 우선/재고 우선)
  - GDI (Good Deal Index) calculation: 사이즈매칭×45% + 할인×35% + 재고×20%
  - Top 3 results with detailed score breakdown
  - Low stock urgency indicators ("재고 임박 X개")

### Project Structure
```
├── client/src/          # React frontend
│   ├── components/      # Reusable UI components
│   ├── pages/           # Route page components
│   ├── hooks/           # Custom React hooks
│   └── lib/             # Utilities and query client
├── server/              # Express backend
│   ├── routes.ts        # API route handlers
│   ├── storage.ts       # Data access layer
│   └── mockData.ts      # JSON data transformation
├── shared/              # Shared types and schemas
└── attached_assets/     # Static JSON data files
```

## External Dependencies

### Database
- **Drizzle ORM**: Configured for PostgreSQL but not actively used in this POC
- **PostgreSQL**: Database connection configured via `DATABASE_URL` environment variable
- **Note**: Current implementation uses in-memory storage; database is prepared for future use

### UI Component Library
- **shadcn/ui**: Radix UI primitives with Tailwind styling
- **Radix UI**: Accessible component primitives for dialogs, dropdowns, etc.

### API & Data
- **Zod**: Schema validation for API contracts
- **TanStack React Query**: Data fetching and caching

### Build & Development
- **Vite**: Frontend build tool with HMR
- **esbuild**: Server bundling for production
- **tsx**: TypeScript execution for development