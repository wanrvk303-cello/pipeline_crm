# Pipeline CRM — Full Build Plan

## 1. Project Scaffolding

**Create InsForge project + Next.js app**

```
npx @insforge/cli create --name pipeline --json
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir
npm install @insforge/sdk@latest
```

**Install dependencies:**
- `@insforge/sdk` — auth, database, storage
- `@hello-pangea/dnd` — drag-and-drop for pipeline board (maintained fork of react-beautiful-dnd)
- `lucide-react` — icons (shadcn default)
- `date-fns` — date formatting
- `recharts` — optional, for dashboard sparklines if needed later

**Create `.env.local`:**
```
NEXT_PUBLIC_INSFORGE_URL=...
NEXT_PUBLIC_INSFORGE_ANON_KEY=...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## 2. Database Schema (SQL Migration)

Single migration file: `migrations/20260720000000_pipeline-schema.sql`

**Tables:**

```sql
-- companies
CREATE TABLE companies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  industry TEXT,
  website TEXT,
  phone TEXT,
  address TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- contacts
CREATE TABLE contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id) ON DELETE SET NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  title TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- deals
CREATE TABLE deals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  contact_id UUID REFERENCES contacts(id) ON DELETE SET NULL,
  owner_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  value NUMERIC(12,2) NOT NULL DEFAULT 0,
  stage TEXT NOT NULL DEFAULT 'lead'
    CHECK (stage IN ('lead','contacted','proposal','won','lost')),
  expected_close_date DATE,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_contacts_company_id ON contacts(company_id);
CREATE INDEX idx_deals_contact_id ON deals(contact_id);
CREATE INDEX idx_deals_owner_id ON deals(owner_id);
CREATE INDEX idx_deals_stage ON deals(stage);
```

**RLS policies — the core of the manager/rep split:**

```sql
-- Helper: check if user is a manager
CREATE OR REPLACE FUNCTION is_manager()
RETURNS BOOLEAN AS $$
  SELECT COALESCE(
    (SELECT profile->>'role' FROM auth.users WHERE id = auth.uid()),
    'rep'
  ) = 'manager';
$$ LANGUAGE sql STABLE SECURITY DEFINER;

-- COMPANIES: all authenticated users can read, anyone can create/edit
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
CREATE POLICY "auth read companies" ON companies
  FOR SELECT TO authenticated USING (true);
CREATE POLICY "auth insert companies" ON companies
  FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "auth update companies" ON companies
  FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON companies TO authenticated;

-- CONTACTS: all authenticated users can read, anyone can create/edit
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "auth read contacts" ON contacts
  FOR SELECT TO authenticated USING (true);
CREATE POLICY "auth insert contacts" ON contacts
  FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "auth update contacts" ON contacts
  FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
GRANT SELECT, INSERT, UPDATE, DELETE ON contacts TO authenticated;

-- DEALS: managers see all, reps see only their own
ALTER TABLE deals ENABLE ROW LEVEL SECURITY;
CREATE POLICY "managers read all deals" ON deals
  FOR SELECT TO authenticated
  USING (is_manager());
CREATE POLICY "reps read own deals" ON deals
  FOR SELECT TO authenticated
  USING (owner_id = (SELECT auth.uid()));
CREATE POLICY "managers insert deals" ON deals
  FOR INSERT TO authenticated
  WITH CHECK (is_manager() OR owner_id = (SELECT auth.uid()));
CREATE POLICY "reps insert own deals" ON deals
  FOR INSERT TO authenticated
  WITH CHECK (owner_id = (SELECT auth.uid()));
CREATE POLICY "managers update deals" ON deals
  FOR UPDATE TO authenticated
  USING (is_manager())
  WITH CHECK (is_manager());
CREATE POLICY "reps update own deals" ON deals
  FOR UPDATE TO authenticated
  USING (owner_id = (SELECT auth.uid()))
  WITH CHECK (owner_id = (SELECT auth.uid()));
CREATE POLICY "managers delete deals" ON deals
  FOR DELETE TO authenticated
  USING (is_manager());
CREATE POLICY "reps delete own deals" ON deals
  FOR DELETE TO authenticated
  USING (owner_id = (SELECT auth.uid()));
GRANT SELECT, INSERT, UPDATE, DELETE ON deals TO authenticated;

-- Updated_at triggers
CREATE TRIGGER companies_updated_at BEFORE UPDATE ON companies
  FOR EACH ROW EXECUTE FUNCTION system.update_updated_at();
CREATE TRIGGER contacts_updated_at BEFORE UPDATE ON contacts
  FOR EACH ROW EXECUTE FUNCTION system.update_updated_at();
CREATE TRIGGER deals_updated_at BEFORE UPDATE ON deals
  FOR EACH ROW EXECUTE FUNCTION system.update_updated_at();
```

**Important RLS note:** The `is_manager()` function uses `SECURITY DEFINER` so it bypasses RLS on `auth.users` when checking the profile role, preventing infinite recursion.

---

## 3. Auth Setup (Next.js SSR)

Follow the SSR integration pattern:

**Files:**
- `src/app/lib/insforge/client.ts` — `createBrowserClient()`
- `src/app/lib/insforge/server.ts` — `createServerClient()` with cookies
- `src/app/api/auth/refresh/route.ts` — `createRefreshAuthRouter()`
- `src/app/api/auth/sign-in/route.ts` — email/password sign-in with `setAuthCookies()`
- `src/app/api/auth/sign-up/route.ts` — registration, handle email verification
- `src/middleware.ts` — `updateSession()` for Server Components
- `src/app/providers.tsx` — `AuthProvider` context with `useAuth()` hook

**Role assignment on signup:** After `signUp()`, call `setProfile({ role: 'rep' })` by default. Managers are pre-seeded via SQL and their profile already has `role: 'manager'`.

**Auth pages:**
- `/login` — email + password form, link to forgot password
- `/signup` — name + email + password form, handle verification (code or link based on config)
- `/forgot-password` — email input, send reset email
- `/reset-password` — new password form (handles token from email link)

---

## 4. Seed Data (SQL Migration)

Second migration: `migrations/20260720000001_seed-data.sql`

**Demo users (via auth.users directly):**
- 1 manager: `sarah.chen@pipeline.app` / `password123`
- 3 reps: `james.wilson@pipeline.app`, `maya.patel@pipeline.app`, `alex.rodriguez@pipeline.app` / all `password123`

**Companies (8-10):**
Acme Corp, TechVault Solutions, Greenfield Industries, Nexus Dynamics, Quantum Logistics, Stellar Brands, Evergreen Consulting, Pinnacle Systems, Meridian Health, Horizon Media

**Contacts (12-15):** spread across companies

**Deals (20-25):** spread across all 5 stages, owned by different reps, values from $2k to $250k, realistic names like "Enterprise License Q3", "Onboarding Package", "Annual Renewal"

---

## 5. App Layout & Navigation

**`src/app/layout.tsx`** — root layout with AuthProvider, Tailwind, Inter font

**`src/app/(auth)/` route group** — login, signup, forgot-password, reset-password (no sidebar)

**`src/app/(app)/` route group** — authenticated pages with sidebar layout:

```
Sidebar:
  - Logo "Pipeline"
  - Dashboard (/dashboard)
  - Pipeline (/pipeline)
  - Deals (/deals)
  - Contacts (/contacts)
  - Companies (/companies)
  - User avatar + name + role badge + sign out
```

**`src/app/(app)/layout.tsx`** — sidebar + main content area, auth gate (redirect to /login if not authenticated)

---

## 6. Pages

### Dashboard (`/dashboard`)

**Manager view (4 metric tiles):**
| Tile | Value |
|------|-------|
| Total Pipeline Value | Sum of all deal values (non-won/lost) |
| Deals Won This Month | Count of stage=won where updated_at is current month |
| Win Rate | won / (won + lost) percentage |
| Active Deals | Count of deals NOT in won/lost |

Plus: a table of recent deals, and a breakdown by rep.

**Rep view:** Same 4 tiles but filtered to `owner_id = current user`.

**Data fetching:** Server Component query using `insforge.database.from('deals').select(...)`. Use RPC for aggregated metrics if performance matters, or simple SDK queries for the seed data volume.

### Pipeline Board (`/pipeline`)

**5 columns:** Lead | Contacted | Proposal | Won | Lost

**Each card shows:** deal name, value (formatted as currency), contact name, expected close date, rep avatar/initials

**Drag and drop:** Use `@hello-pangea/dnd`. On drop, update deal stage via `insforge.database.from('deals').update({ stage: newStage })`. Reps can only drag their own deals. Managers can drag any deal.

**Filters:** Search by deal name, filter by rep (manager only), filter by date range

**"New Deal" button:** Opens a slide-over or modal form

### Deals Table (`/deals`)

Sortable, filterable table with columns: Deal Name, Value, Stage (badge), Contact, Company, Owner, Expected Close, Created

Click row → deal detail (could be a modal or `/deals/[id]` page)

Reps see only their deals. Managers see all with a rep filter dropdown.

### Contacts (`/contacts`)

Table: Name, Email, Phone, Company, Title, # Deals

Click → contact detail page showing contact info + all their deals + company link

CRUD: Create/edit contact form (modal or separate page)

### Companies (`/companies`)

Table: Name, Industry, Website, # Contacts, # Deals

Click → company detail page showing company info + all contacts + all deals at this company

CRUD: Create/edit company form

### Deal Detail (`/deals/[id]`)

Full deal info: name, value, stage, owner, contact (linked), company (linked), expected close date, notes, created/updated timestamps

Edit form inline or via modal. Stage can be changed here too.

---

## 7. Shared Components

- `StageBadge` — colored pill per stage (lead=gray, contacted=blue, proposal=yellow, won=green, lost=red)
- `MetricTile` — stat card with label, value, optional trend
- `DataTable` — reusable sortable/filterable table with shadcn Table
- `DealCard` — card used on pipeline board
- `Sidebar` — navigation sidebar
- `AuthForm` — reusable form layout for login/signup
- `Modal` / `SlideOver` — for create/edit forms
- `EmptyState` — shown when no deals/contacts/companies

---

## 8. File Structure

```
src/
  app/
    (auth)/
      login/page.tsx
      signup/page.tsx
      forgot-password/page.tsx
      reset-password/page.tsx
    (app)/
      layout.tsx              # sidebar + auth gate
      dashboard/page.tsx
      pipeline/page.tsx
      deals/
        page.tsx              # table view
        [id]/page.tsx         # deal detail
      contacts/
        page.tsx
        [id]/page.tsx
      companies/
        page.tsx
        [id]/page.tsx
    api/
      auth/
        refresh/route.ts
        sign-in/route.ts
        sign-up/route.ts
    layout.tsx                # root layout
    page.tsx                  # redirect to /dashboard or /login
    providers.tsx             # AuthProvider
  lib/
    insforge/
      client.ts               # createBrowserClient
      server.ts               # createServerClient
    utils.ts                  # cn() helper, formatters
  components/
    ui/                       # shadcn components (button, input, table, badge, etc.)
    auth/
      auth-form.tsx
    dashboard/
      metric-tiles.tsx
      recent-deals.tsx
      rep-breakdown.tsx
    pipeline/
      pipeline-board.tsx
      deal-card.tsx
      new-deal-form.tsx
    deals/
      deals-table.tsx
      deal-detail.tsx
      deal-form.tsx
    contacts/
      contacts-table.tsx
      contact-form.tsx
    companies/
      companies-table.tsx
      company-form.tsx
    layout/
      sidebar.tsx
      user-menu.tsx
    shared/
      stage-badge.tsx
      metric-tile.tsx
      empty-state.tsx
migrations/
  20260720000000_pipeline-schema.sql
  20260720000001_seed-data.sql
insforge.toml                  # config export
```

---

## 9. Build Order

| Step | What | Why first |
|------|------|-----------|
| 1 | `npx @insforge/cli create` + `create-next-app` | Scaffold |
| 2 | Install deps, configure env | Foundation |
| 3 | Migration 1: schema + RLS + triggers | Database must exist before anything |
| 4 | Migration 2: seed data | App looks alive immediately |
| 5 | InsForge client setup + auth SSR wiring | Auth gate for all pages |
| 6 | Auth pages (login, signup, forgot/reset) | Users can log in |
| 7 | App layout + sidebar + auth provider | Shell for all pages |
| 8 | Dashboard page | First thing users see |
| 9 | Pipeline board (drag & drop) | Core feature |
| 10 | Deals table | Alternative view |
| 11 | Contact/company CRUD + detail pages | Supporting data |
| 12 | Polish: empty states, loading, error handling | Quality |

---

## 10. Key Technical Decisions

| Decision | Choice | Why |
|----------|--------|-----|
| RLS for manager/rep split | `is_manager()` SECURITY DEFINER function | Prevents recursion, checks profile JSONB |
| Drag and drop | `@hello-pangea/dnd` | Maintained, accessible, works with Next.js |
| Role storage | `auth.users.profile->>'role'` | No extra table, SDK supports it natively |
| Data fetching | Server Components + SDK queries | Fast, no client waterfall, RLS enforced |
| Seed data | SQL migration inserts | Deterministic, no running app needed |

---

## 11. Open Questions (Answered)

1. **Email verification** — TBD at build time
2. **Deal creation** — Contacts can be created inline during deal creation
3. **Rep assignment** — Managers can reassign deals to different reps

---

## Tech Stack Summary

- **Frontend:** Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui
- **Backend:** InsForge (auth, database, RLS, edge functions)
- **Drag & Drop:** @hello-pangea/dnd
- **Database:** PostgreSQL (via InsForge) with Row Level Security
- **Auth:** InsForge Auth (SSR pattern with httpOnly refresh cookies)
