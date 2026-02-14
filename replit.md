# FarmConnect - Farm Fresh Marketplace PWA

## Overview
FarmConnect is a React Progressive Web App that connects local farmers with customers. It features 5 main pages: Home, Farmers, Customers, Admin, and Contact Us. Each page requires authentication via username/password login.

## Current State
- MVP complete with all 5 pages, authentication system, and admin dashboard
- In-memory storage with seed data (no database required)
- PWA configured with manifest.json

## User Preferences
- Front-end focused app with green/earthy farming theme
- Authentication required on each page section
- Responsive design with sidebar navigation

## Project Architecture
- **Frontend**: React + Vite + Tailwind CSS + Shadcn UI + Wouter routing
- **Backend**: Express.js with in-memory storage
- **Auth**: Simple username/password (admin/admin123 or demo/demo123)
- **Theme**: Green/earthy color palette suitable for farming marketplace
- **PWA**: manifest.json configured for installable web app

### Key Files
- `client/src/App.jsx` - Main app with sidebar layout and routing
- `client/src/pages/` - All 5 page components
- `client/src/components/login-dialog.jsx` - Reusable auth dialog
- `client/src/lib/auth-context.jsx` - Authentication state management
- `client/src/lib/theme-provider.jsx` - Dark/light mode
- `server/routes.ts` - API endpoints
- `server/storage.ts` - In-memory data storage with seed data
- `shared/schema.ts` - Data models and validation schemas

### Test Credentials
- Admin: username=`admin`, password=`admin123`
- Customer: username=`demo`, password=`demo123`
