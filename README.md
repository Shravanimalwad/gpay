# Google Pay — User Profile Graduation Dashboard

A responsive React + Vite + Tailwind CSS dashboard inspired by the supplied Google Pay reference screenshots and the accompanying metric specification.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this project folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Click **Deploy**.

## Notes

- Dashboard figures are illustrative demo data, not live Google Pay or AppsFlyer records.
- CSV export, date-range selector, source search/filter and dashboard tabs are interactive.
- Replace the demo arrays in `src/main.jsx` with approved production data/API responses before business use.
