# HiFAF 2026 · Artist Call Sheet & Live Schedule Web App

Official live schedule, call sheet, sound check tracker, and deck portal for the **Himachal International Film & Art Festival (HiFAF)** — **Dec 11–13, 2026** at **Devlok, Baragrahan, Manali**.

## Core Features

1. **Three Live Schedule Sheets (with Day 1 / Day 2 / Day 3 Toggle)**:
   - **Sheet 1: Artist Line-up** — Genre, act type, act category, stage count, suggested set time, and live `Pending` / `Done` badge.
   - **Sheet 2: Sound Check Slots** — Morning call times, sound check windows, live requirements & remarks, and live `Pending` / `Done` badge.
   - **Sheet 3: Music Lineup Schedule** — Evening performance slots, set durations, changeover windows, and live `Pending` / `Done` badge.
2. **My Call Sheet**: Personalized artist lookup with morning report time, sound check slot, evening stage slot, and live status.
3. **4 Festival Deck PDFs**: Interactive deck showcase with mobile Safari-friendly full-screen viewing, inline preview, and download for:
   - *Mountains Sound Lab* (`public/decks/mountains-sound-lab.pdf`)
   - *Reforge Himalayas* (`public/decks/reforge-himalayas.pdf`)
   - *Colours of HiFAF* (`public/decks/colours-of-hifaf.pdf`)
   - *Ride. Shoot. Edit. — Adventure Film* (`public/decks/adventure-film-ride-shoot-edit.pdf`)
4. **Admin Panel (`/admin`)**: Passcode-protected control console to toggle `Pending` / `Done` across any sheet/day and edit Sound Check remarks. Normal-view users sync automatically.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` for the public festival view and `http://localhost:3000/admin` (default passcode: `hifaf2026`) for the Admin Panel.

## Deploying to Vercel

1. Push this repository to GitHub (or deploy directly via `npx vercel`).
2. In **Vercel Project Settings → Environment Variables**, optionally set:
   - `ADMIN_PIN` (your custom admin passcode)
   - `ADMIN_SESSION_SECRET` (random secret string)
3. **For persistent multi-user live sync across serverless cold starts**:
   - In the Vercel Dashboard, go to **Storage → Create Database → Upstash Redis (or Vercel KV)** and connect it to the project.
   - Vercel automatically injects `KV_REST_API_URL` and `KV_REST_API_TOKEN` (also supports `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`), and `/api/status` switches to Redis automatically.
