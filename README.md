# COMSATS Campus Events Hub (CSC337 Assignment 3)

Next.js App Router + TypeScript application built for **CSC337 Advanced Web Technologies** (COMSATS University Islamabad, Fall 2026).

## Requirements Covered
1. Created with `create-next-app` using **App Router** and **TypeScript**
2. Multiple routes reachable via navigation: `/`, `/events`, `/events/[id]`, `/about`
3. Shared `layout.tsx` with persistent `Header` and `Footer`
4. Dynamic route `/events/[id]` with static params and `notFound()` fallback
5. Server Components loading JSON data from `src/data/events.json`
6. Client Components (`"use client"`) with interactive search, category filter, bookmark counter, and RSVP toggle
7. Route Handlers (`src/app/api/events/route.ts` and `[id]/route.ts`) returning JSON
8. Server-only environment variables (`COMSATS_CAMPUS_NAME`, `EVENTS_EDITION_KEY`) excluded from Git
9. Custom 404 page (`src/app/not-found.tsx`)
10. Full name and registration number rendered in the footer of every page

## Local Setup
```bash
npm install
cp .env.example .env.local
npm run dev
```

## Production Build
```bash
npm run build
npm start
```
