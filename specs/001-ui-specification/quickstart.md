# Quickstart Guide: UI Specification for Todo Application Frontend

**Feature**: UI Specification for Todo Application Frontend
**Created**: 2026-01-16

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Git for version control

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd <project-directory>
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the frontend directory with:
   ```
   NEXT_PUBLIC_API_BASE_URL=<backend-api-url>
   NEXT_PUBLIC_BETTER_AUTH_API_BASE_URL=<auth-api-url>
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open the application**
   Visit `http://localhost:3000` in your browser

## Key Scripts

- `npm run dev` - Start development server with hot reloading
- `npm run build` - Build the application for production
- `npm run start` - Start production server
- `npm run lint` - Run linting checks
- `npm run test` - Run unit tests

## Project Structure

```
frontend/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Authentication pages
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── dashboard/page.tsx # Task dashboard
│   ├── tasks/
│   │   ├── new/page.tsx   # Create new task
│   │   └── [id]/edit/page.tsx # Edit task
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable UI components
│   ├── ui/               # Base UI components
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   └── card.tsx
│   ├── auth/             # Authentication components
│   │   └── auth-card.tsx
│   ├── tasks/            # Task-related components
│   │   ├── task-list.tsx
│   │   ├── task-item.tsx
│   │   └── task-form.tsx
│   └── navigation/       # Navigation components
│       └── navbar.tsx
├── lib/                  # Utility functions
│   ├── api.ts            # API client
│   ├── auth.ts           # Authentication helpers
│   └── utils.ts          # General utilities
├── styles/               # Global styles
│   └── globals.css       # Tailwind and custom styles
├── hooks/                # Custom React hooks
│   └── use-task-actions.ts
├── types/                # TypeScript type definitions
│   └── index.ts
└── public/               # Static assets
```

## Environment Variables

- `NEXT_PUBLIC_API_BASE_URL` - Base URL for the backend API
- `NEXT_PUBLIC_BETTER_AUTH_API_BASE_URL` - Base URL for Better Auth API
- `NEXT_PUBLIC_JWT_SECRET` - Secret for JWT verification (should match backend)

## API Integration

The frontend communicates with the backend through a centralized API client that handles:
- JWT token attachment to requests
- Error handling and user feedback
- Request/response transformation

## Authentication Flow

1. User visits `/login` or `/register`
2. Form data is validated client-side
3. Credentials are sent to Better Auth
4. JWT token is received and stored
5. User is redirected to `/dashboard`
6. Token is attached to all subsequent API requests