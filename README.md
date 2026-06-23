# Streamline GR — Business Process Optimizer Website

Built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, **Supabase**, deployed on **Vercel**.

---

## Quick start

### 1. Install dependencies
```bash
npm install
```

### 2. Set up environment variables
```bash
cp .env.local.example .env.local
```
Then open `.env.local` and fill in your Supabase project URL and anon key.
Find these in your Supabase dashboard → Project Settings → API.

### 3. Set up the database
In your Supabase project, open the **SQL Editor** and run the contents of `supabase-schema.sql`.
This creates the `contact_submissions` and `quiz_submissions` tables with Row Level Security enabled.

### 4. Run locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

---

## Project structure

```
streamline-gr/
├── app/
│   ├── layout.tsx          # Root layout — fonts, Nav, metadata
│   ├── globals.css         # Tailwind directives + global component classes
│   ├── page.tsx            # Home page
│   ├── about/
│   │   └── page.tsx        # About page
│   ├── quiz/
│   │   └── page.tsx        # Intake quiz (client component, scored, saves to Supabase)
│   └── contact/
│       └── page.tsx        # Contact form (saves to Supabase)
├── components/
│   └── Nav.tsx             # Sticky nav with active-link highlighting
├── lib/
│   ├── supabase.ts         # Supabase client (typed)
│   └── quiz.ts             # Quiz questions, result profiles, scoring logic
├── types/
│   └── database.ts         # TypeScript types for Supabase tables
├── supabase-schema.sql     # Run this in Supabase SQL editor to set up tables
├── .env.local.example      # Copy to .env.local and fill in your keys
└── tailwind.config.ts      # Custom colors and fonts
```

---

## Customization checklist

### Content
- [ ] Replace `Streamline GR` with your real business name in `components/Nav.tsx` and `app/layout.tsx`
- [ ] Fill in all `[bracketed placeholders]` in `app/about/page.tsx`
- [ ] Replace the placeholder testimonial quote in `app/page.tsx`
- [ ] Update service area cities in `app/contact/page.tsx` if needed

### Quiz
The quiz scoring lives in `lib/quiz.ts`. Each answer option maps to one of four result profiles:
- **dependency** — owner is the single point of failure
- **team** — team lacks structure and documentation
- **growth** — scaling is exposing process gaps
- **recurring** — same problems keep happening

Once you've defined your formal consulting process, you can add more profiles or adjust the tips in `resultProfiles` to better match your methodology.

### Branding
- Colors: `tailwind.config.ts` → `navy` and `amber.brand`
- Fonts: `app/layout.tsx` (Google Fonts) + `tailwind.config.ts` → `fontFamily`

---

## Deploying to Vercel

1. Push this repo to GitHub
2. Import the repo in [vercel.com](https://vercel.com)
3. Add environment variables in Vercel dashboard → Settings → Environment Variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy — Vercel auto-detects Next.js, no config needed

---

## Generating TypeScript types from Supabase (optional but recommended)

Once you've run the schema SQL, you can auto-generate accurate types:
```bash
npx supabase gen types typescript --project-id YOUR_PROJECT_ID > types/database.ts
```
Replace `YOUR_PROJECT_ID` with the ID from your Supabase project URL.
