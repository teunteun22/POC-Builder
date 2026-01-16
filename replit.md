# SizeHunter - Outlet Inventory Browser

## Overview

SizeHunter is a proof-of-concept web application that allows users to browse outlet store inventory in real-time. Users can select an outlet location, filter products by their preferred size using the "Size Hunter" feature, and view detailed product information including pricing, discounts, and stock availability. The application is a static site that can be deployed to Netlify, operating on embedded JSON data with LocalStorage for user preferences.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for local data caching
- **Styling**: Tailwind CSS with shadcn/ui component library (New York style)
- **Animations**: Framer Motion for page transitions and hover effects
- **Build Tool**: Vite with React plugin
- **Navigation**: shadcn Sidebar component with 6 menu items

### Static Data Architecture (Netlify-ready)
- **Data Source**: JSON files embedded directly in frontend bundle
- **Data Module**: `client/src/data/staticData.ts` - processes and exports all data
- **Local Storage**: User preferences, favorites, inventory overrides, posts stored in browser
- **No Backend Required**: All data is bundled with the frontend

### Data Flow
1. JSON data in `client/src/data/outlet_inventory_*.json` contains all outlet and product data
2. `client/src/data/staticData.ts` parses and exports typed data objects
3. React Query hooks in `client/src/hooks/use-shop.ts` return static data with LocalStorage overrides
4. LocalStorage utilities in `client/src/lib/localStorage.ts` handle user preferences

### Key Design Patterns
- **Shared Types**: TypeScript schemas in `shared/schema.ts` ensure type safety
- **Path Aliases**: `@/` maps to client source, `@shared/` maps to shared code
- **Mobile-First**: Responsive design focused on on-the-go shopping experience
- **Korean Localization**: Body text in Korean, branding (logo, hero, header) in English "SizeHunter"
- **Typography**: Pretendard Variable font for Korean text, Playfair Display for English headings
- **Text-Centric UI**: Product and outlet cards use text-based layouts without images
- **Size Hunter UX**: Emphasis on "내 사이즈" filtering with urgency indicators for low stock items
- **Sidebar Navigation**: shadcn Sidebar with favorites badge count
- **Outlet Recommender**: Smart recommendation feature with:
  - Multi-brand selection (checkboxes)
  - Weight mode toggle (균형/할인율 우선/재고 우선)
  - GDI (Good Deal Index) calculation: 사이즈매칭×45% + 할인×35% + 재고×20%
  - Top 3 results with detailed score breakdown
  - Low stock urgency indicators ("재고 임박 X개")

### Project Structure
```
├── client/src/          # React frontend
│   ├── components/      # Reusable UI components (AppSidebar, OutletRecommender, etc.)
│   ├── pages/           # Route page components
│   │   ├── Home.tsx           # Landing page with hero and recommender
│   │   ├── Outlets.tsx        # Outlet list page
│   │   ├── OutletDetails.tsx  # Single outlet with products
│   │   ├── Browse.tsx         # Browse all products
│   │   ├── InventoryUpdate.tsx # CSV inventory update
│   │   ├── Community.tsx      # Posts and chat
│   │   └── ShoppingAlerts.tsx # Event alerts with favorites
│   ├── hooks/           # Custom React hooks (use-shop.ts)
│   ├── lib/             # Utilities (localStorage.ts, favoritesContext.tsx)
│   └── data/            # Static data files and processors
│       ├── staticData.ts      # Data processing module
│       ├── events.ts          # Shopping events data
│       └── outlet_inventory_*.json # Raw inventory data
├── shared/              # Shared types and schemas
├── netlify.toml         # Netlify deployment configuration
└── attached_assets/     # Original JSON data files
```

## Netlify Deployment

### Configuration
- **netlify.toml**: Build command and redirect rules configured
- **Build Command**: `npm install && npx vite build`
- **Publish Directory**: `dist/public`
- **SPA Routing**: Redirect rule for client-side routing

### Deployment Steps
1. Push code to GitHub repository
2. Connect repository to Netlify
3. Netlify auto-detects settings from netlify.toml
4. Deploy triggers on every push

## LocalStorage Features

### Inventory Overrides
- Key: `sizehunter_inventory_overrides`
- Structure: `{ outletId: { productId: { size: { quantity, updatedAt } } } }`
- Purpose: Allow users to update stock quantities via CSV upload

### Favorites
- Key: `sizehunter_favorites`
- Structure: `string[]` (event IDs)
- Context: `FavoritesContext` provides real-time updates across components

### Community Posts
- Key: `sizehunter_posts`
- Structure: Array of post objects with comments

### Chat Messages
- Key: `sizehunter_chat`
- Structure: Array of chat messages (demo feature)

## External Dependencies

### UI Component Library
- **shadcn/ui**: Radix UI primitives with Tailwind styling
- **Radix UI**: Accessible component primitives for dialogs, dropdowns, etc.

### Data Processing
- **PapaParse**: CSV parsing for inventory updates
- **react-dropzone**: File upload component
- **Zod**: Schema validation for data types
- **TanStack React Query**: Data caching layer

### Build & Development
- **Vite**: Frontend build tool with HMR
- **TypeScript**: Type-safe development
