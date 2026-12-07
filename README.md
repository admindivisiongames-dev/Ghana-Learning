# Akora — Ghana Learning

A student learning platform prototype for Ghanaian SHS learners.

## Project structure

- `app/` — Next.js website
- `apps/mobile/` — Expo / React Native Android app

## Run the website

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Run the Android app

```bash
cd apps/mobile
npm install
npx expo start
```

Install Expo Go on an Android device and scan the QR code.

## Current prototype

- Responsive student dashboard
- SHS subject overview and search
- Sample learning progress cards
- Interactive practice question
- First mobile dashboard screen

The displayed student progress and lesson data are demo content. Authentication, synced progress, content management, and AI tutoring will be connected after the separate Supabase backend is approved and configured.
