# Crossway Platform

A modern church website and private member community for Crossway Castletroy.

## Stack

- Next.js App Router + React + TypeScript
- Tailwind CSS v4
- Supabase (Auth, PostgreSQL and Storage) — integration scaffold included
- Lucide icons

## 1. Requirements

Install Node.js 22 or newer and npm.

## 2. Install

```bash
npm install
```

## 3. Configure Supabase

1. Create a Supabase project at https://supabase.com.
2. Open **Project Settings → API**.
3. Copy the Project URL and the publishable key (or legacy anon key).
4. Copy `.env.example` to `.env.local` and fill in the values:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_PUBLISHABLE_OR_ANON_KEY
```

Never put a `service_role` or secret key in a `NEXT_PUBLIC_` variable or in browser code.

Supabase is scaffolded but not yet connected to a database schema. Authentication, member approval, RLS policies and storage rules will be added in later stages.

## 4. Run locally

```bash
npm run dev
```

Open http://localhost:3000.

## 5. Verify

```bash
npm run typecheck
npm run lint
npm run build
```

## 6. Upload to GitHub

Create or open the repository `crosswaylimerick/Crossway`, then upload the contents of this folder to the repository root. Do not upload the outer ZIP file as the project itself.

If the repository already contains files, review before replacing anything. Keep any existing README or configuration you need.

## Current release

Foundation / Stage 1:
- Public homepage starter
- Members-area placeholder
- Next.js and TypeScript configuration
- Tailwind CSS styling
- Supabase browser and server client helpers
- Environment variable template

Not implemented yet:
- Login and registration
- Membership approval workflow
- Database schema and RLS policies
- Community posts, events and volunteer scheduling
- Admin dashboard
