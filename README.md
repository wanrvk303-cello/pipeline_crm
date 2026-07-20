# Pipeline CRM

A full-stack sales CRM with a Kanban pipeline board, role-based access, and real-time deal tracking — built with Next.js 16, Drizzle ORM, and Neon PostgreSQL.

## Features

- **Kanban Pipeline Board** — drag-and-drop deals across Lead, Contacted, Proposal, Won, and Lost stages
- **Role-Based Access** — managers see all data; reps see only their own deals
- **Dashboard KPIs** — pipeline value, win rate, deals won this month, active deals
- **Contacts & Companies** — full CRUD with relational linking to deals
- **Deal Management** — sortable/filterable tables, inline search, detail pages with edit/delete
- **Auth** — email/password login via Auth.js v5 with JWT sessions and bcrypt hashing
- **Responsive UI** — mobile sidebar, skeleton loading states, toast notifications

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Database | Neon PostgreSQL |
| ORM | Drizzle ORM |
| Auth | Auth.js v5 (Credentials provider) |
| Styling | Tailwind CSS v4 |
| DnD | @hello-pangea/dnd |
| Icons | Lucide React |
| Deployment | Vercel |

## Getting Started

### Prerequisites

- Node.js 18+
- A Neon PostgreSQL connection string

### Installation

```bash
git clone <repo-url>
cd proj2
npm install
```

### Environment Variables

Create `.env.local`:

```env
DATABASE_URL=postgresql://user:password@host/dbname?sslmode=require
AUTH_SECRET=<random-secret>
AUTH_URL=http://localhost:3000
NEXTAUTH_URL=http://localhost:3000
```

Generate `AUTH_SECRET` with:

```bash
openssl rand -base64 32
```

### Database Setup

```bash
node scripts/setup-db.mjs
```

This creates four tables (`users`, `companies`, `contacts`, `deals`) and seeds demo data.

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production

```bash
npm run build
npm start
```

## Demo Credentials

| Name | Email | Password | Role |
|---|---|---|---|
| Admin | admin@pipeline.app | `password123` | Manager |
| James Wilson | james.wilson@pipeline.app | `password123` | Rep |
| Maya Patel | maya.patel@pipeline.app | `password123` | Rep |
| Alex Rodriguez | alex.rodriguez@pipeline.app | `password123` | Rep |

## Project Structure

```
src/
├── app/
│   ├── (auth)/            # Login, signup, password reset
│   ├── (app)/             # Authenticated pages
│   │   ├── dashboard/     # KPIs and overview
│   │   ├── pipeline/      # Kanban board
│   │   ├── deals/         # Deal list and detail
│   │   ├── contacts/      # Contact list and detail
│   │   └── companies/     # Company list and detail
│   └── api/               # REST API routes
├── components/
│   ├── dashboard/         # Metric tiles, rep breakdown
│   ├── pipeline/          # Board and deal cards
│   ├── deals/             # Table and form
│   ├── contacts/          # Table and form
│   ├── companies/         # Table and form
│   └── shared/            # DataTable, Badge, Toast, etc.
├── lib/
│   ├── auth.ts            # NextAuth config
│   ├── db/                # Drizzle schema and connection
│   ├── utils.ts           # formatCurrency, cn, etc.
│   └── hooks.ts           # Custom React hooks
└── types/                 # TypeScript interfaces
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/register` | Register a new user |
| `GET/POST` | `/api/deals` | List or create deals |
| `GET/PUT/DELETE` | `/api/deals/[id]` | Read, update, or delete a deal |
| `GET/POST` | `/api/contacts` | List or create contacts |
| `GET/PUT/DELETE` | `/api/contacts/[id]` | Read, update, or delete a contact |
| `GET/POST` | `/api/companies` | List or create companies |
| `GET/PUT/DELETE` | `/api/companies/[id]` | Read, update, or delete a company |

All endpoints except auth require an active session. Deal listing is role-filtered automatically.

## License

MIT
