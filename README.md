# Atelier Gentlemen

A responsive luxury men's grooming and barbershop landing page with an interactive appointment booking demo.

## Requirements
- Node.js 18+
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Production build
```bash
npm run build
npm run preview
```

## What's included
- Responsive landing page with navigation, hero, services, studio story, barbers, gallery, reviews and footer.
- Appointment modal with studio or home service selection.
- Service, barber, date, time and customer detail steps.
- Client-side demo confirmation. It does not send or store real bookings.
- Framer Motion transitions and scroll reveals.
- Three.js / React Three Fiber decorative 3D brass sculpture in the hero.
- Reusable components and data separated into files.

## Customise
- Update services, barbers, opening hours and prices in `src/data/siteData.js`.
- Update images in `src/data/siteData.js`. The current demo uses Unsplash-hosted editorial photography. Replace these with licensed images or your own salon photos before production.
- Update brand details and contact links in `src/components/Footer.jsx` and `src/components/TopBar.jsx`.

## Before going live
Connect the booking form to your backend/API, validate appointment availability server-side, add authentication/admin tools if needed, configure email/SMS notifications, and publish a privacy policy. The current booking flow is front-end demo only.

# SlonGentelmen
