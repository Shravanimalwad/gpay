# Google Pay Growth Intelligence Dashboard

A responsive React + Vite dashboard concept based on the supplied GPay DB metric specification and UI references.

## Run locally
1. Install Node.js 20+
2. `npm install`
3. `npm run dev`

## Build
`npm run build`

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Framework preset: **Vite**; build command: `npm run build`; output directory: `dist`.
4. Click **Deploy**.

## Important data note
All values in this build are illustrative demo data for layout review. The supplied document defines metric formulas, not actual reporting values or a data feed. Replace `src/data.js` with approved AppsFlyer, P360, Google Pay transaction, retention and event data before using this as a live reporting dashboard. The app does not connect to Google Pay or AppsFlyer.

## Metric coverage
- Level 1: fraud by source/reason, CTIT bands, clean first-transaction event rate, install-to-first-transaction time, acquired user profile.
- Level 2 (optional): validated first-transaction users, validation rate, transaction count/value, average transaction value, D7/D30 repeat rate, new/reactivated mix.
- Level 3: D1/D7/D30 retention, D7/D30 uninstall rate, D30/D60/D90 repeat retention, 30-day transaction frequency, M1 high-frequency share, active days, feature adoption.
