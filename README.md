# TeamFlow - Project Management Application

A modern fullstack monorepo application for project management and team collaboration.

## 🏗️ Architecture

This monorepo uses npm workspaces and contains:

- **Frontend** (`apps/frontend`): Next.js 14 with TypeScript and Tailwind CSS
- **Backend** (`apps/backend`): Express.js with TypeScript
- **Shared** (`packages/shared`): Shared types and utilities

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0

### Installation

1. Install all dependencies:
```bash
npm install
```

### Development

Start both frontend and backend in development mode:

```bash
npm run dev
```

This will start:
- Frontend at http://localhost:3000
- Backend at http://localhost:3001

### Individual Commands

Run only the frontend:
```bash
npm run dev --workspace=@teamflow/frontend
```

Run only the backend:
```bash
npm run dev --workspace=@teamflow/backend
```

### Build

Build all packages:
```bash
npm run build
```

Build individual packages:
```bash
npm run build:frontend
npm run build:backend
```

### Production

Start production build:
```bash
# Build first
npm run build

# Start frontend
npm run start:frontend

# Start backend (in another terminal)
npm run start:backend
```

## 📁 Project Structure

```
teamflow-monorepo/
├── apps/
│   ├── frontend/          # Next.js frontend application
│   │   ├── app/          # Next.js app directory
│   │   ├── public/       # Static assets
│   │   └── package.json
│   │
│   └── backend/          # Express.js backend API
│       ├── src/
│       │   ├── server.ts # Main server file
│       │   └── types/    # Type definitions
│       └── package.json
│
├── packages/
│   └── shared/           # Shared utilities and types
│       ├── src/
│       │   ├── types.ts  # Shared TypeScript types
│       │   └── utils.ts  # Shared utility functions
│       └── package.json
│
├── package.json          # Root package.json with workspaces
└── README.md            # This file
```

## 🛠️ Technology Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **React**: 18.3

### Backend
- **Framework**: Express.js
- **Language**: TypeScript
- **Features**: RESTful API, CORS enabled

### Shared
- TypeScript types and interfaces
- Utility functions
- Common business logic

## 📝 Available Scripts

### Root Level
- `npm run dev` - Start both frontend and backend in development mode
- `npm run build` - Build all packages
- `npm run build:frontend` - Build only the frontend
- `npm run build:backend` - Build only the backend
- `npm run lint` - Lint all packages

### Frontend (`@teamflow/frontend`)
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Backend (`@teamflow/backend`)
- `npm run dev` - Start development server with hot reload
- `npm run build` - Compile TypeScript to JavaScript
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🔧 Configuration

### Environment Variables

Create a `.env` file in `apps/backend` for backend configuration:

```env
PORT=3001
NODE_ENV=development
```

Create a `.env.local` file in `apps/frontend` for frontend configuration:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## 📦 Adding New Packages

To add a new workspace package:

1. Create a new directory under `apps/` or `packages/`
2. Initialize with `npm init -y`
3. Add your package name to the root `package.json` workspaces array
4. Install dependencies from the root: `npm install`

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📄 License

MIT

