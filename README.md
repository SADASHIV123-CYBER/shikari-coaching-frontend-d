# Shikari Coaching Classes

prepared by sadashiv kale

coaching platform with:
- Public website
- Admin dashboard
- Student dashboard
- JWT authentication
- Fee / notes / enquiry / gallery / faculty management
- Cloudinary upload integration

## Structure

- `src/` — Vite React frontend bootstrap
- `Components/` — reusable UI, sections, layout, tweaks panel
- `Pages/` — route-level page wrappers (kept for maintainability)
- `server/` — Express + MongoDB API
- `assets/` — logo and static media
- `uploads/` — local upload placeholder

## Run locally

Frontend:
```bash
npm install
npm run dev
```

Backend:
```bash
cd server
npm install
npm run dev
```

## Environment

`server/.env` 

## Seed account

After backend setup:
```bash
cd server
npm run seed
```