# Dynamic Form Builder

A React application with dynamic form rendering, MSW for API mocking, Apollo GraphQL, and shadcn/ui components.

## Features

- ✅ Dynamic form rendering from GraphQL API
- ✅ React Hook Form + Zod validation (with min/max length, number ranges, regex)
- ✅ MSW for API mocking
- ✅ Apollo GraphQL client
- ✅ shadcn/ui components
- ✅ Tailwind CSS styling
- ✅ Feature-based architecture
- ✅ Storybook for component development
- ✅ Docker support
- ✅ All field types: text, email, number, textarea, select, radio, checkbox

## Setup

1. Install dependencies:
```bash
npm install
```

2. Initialize MSW:
```bash
npx msw init public/
```

3. Create `.env` file from `.env.example`:
```bash
copy .env.example .env
```

4. Start development server:
```bash
npm run dev
```

5. Run Storybook:
```bash
npm run storybook
```

## Docker

**Note:** Docker runs in production mode without MSW. You'll see an error component since there's no real GraphQL backend.

For demo purposes, use development mode:
```bash
npm run dev
```

To run with Docker (shows production build):
```bash
docker-compose up --build
```

Access at http://localhost:3000

## Tech Stack

- React 18
- Vite
- Apollo GraphQL
- MSW (Mock Service Worker)
- React Hook Form
- Zod
- shadcn/ui
- Tailwind CSS
- Storybook
- Docker
