# FitArena

Competitive fitness gaming platform — real-time bodyweight exercise battles with AI pose detection, ELO rankings, and esports-style progression.

## Stack

- **Next.js 16** (App Router) + TypeScript
- **PostgreSQL** + Prisma ORM
- **NextAuth.js** (Email, Google, Discord)
- **Socket.io** + Redis (matchmaking)
- **Tailwind CSS** + shadcn/ui
- **MediaPipe Pose** (Sprint 2)
- **Zustand** + TanStack Query

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Start infrastructure

```bash
npm run docker:dev
```

### 3. Configure environment

```bash
cp .env.example .env
```

Update `.env` with your values. For local dev, defaults work with Docker Compose.

### 4. Set up database

```bash
npm run db:generate
npm run db:push
npm run db:seed
```

### 5. Run development servers

```bash
# Terminal 1 — Next.js
npm run dev

# Terminal 2 — Socket.io (optional)
npm run socket:dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/           # Next.js App Router pages & API
├── components/    # UI components
├── lib/           # Utilities, auth, ELO, pose detection
├── server/        # Socket.io server, services, repositories
├── stores/        # Zustand state
├── hooks/         # React hooks
└── types/         # TypeScript types
```

## Development Roadmap

| Sprint | Focus | Status |
|--------|-------|--------|
| 0 | Foundation (auth, schema, UI shell) | ✅ Current |
| 1 | User profiles & settings | Planned |
| 2 | MediaPipe pose detection | Planned |
| 3 | Realtime battles (Socket.io) | Planned |
| 4 | Ranked matchmaking (Redis) | Planned |
| 5 | Achievements, challenges, notifications | Planned |
| 6 | Clans & seasons | Planned |
| 7 | Admin dashboard & polish | Planned |

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Next.js dev server |
| `npm run socket:dev` | Start Socket.io server |
| `npm run db:migrate` | Run Prisma migrations |
| `npm run db:seed` | Seed achievements & season |
| `npm run docker:dev` | Start Postgres + Redis |

## License

Private — All rights reserved.
