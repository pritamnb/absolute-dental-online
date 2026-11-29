# Absolute Dental Online

Website for Dr. Prachi Laddha, BDS: online dental consultations, booking via WhatsApp, and a patient signup list.

Rebuilt from the Emergent project "Welcome Page 315" (Prachis Website workspace) as a plain Vite + React + Tailwind site, so it can be hosted on any static host with PHP (Hostinger).

Live: https://absolutedental.in (Hostinger)

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
```

## Deploy to Hostinger

1. `npm run build`
2. Upload the **contents** of `dist/` to `public_html/` (File Manager or FTP).

`dist/` includes `api/signup.php`, which emails each signup to the clinic address set in `TO_EMAIL`. The signup form posts to `/api/signup.php`.

## Edit content

- WhatsApp number: `src/components/site/contact.js`
- Sections: `src/components/site/*.jsx`
- Images: `public/img/` (currently stock photos; replace with clinic photos)

## Still to do

- State Dental Council registration number (About + footer)
- Privacy policy page (the site collects names, emails and phone numbers)
- Real clinic and portrait photos

## Auto-deploy

Pushing to `main` deploys to production automatically:

1. GitHub Actions (`.github/workflows/deploy.yml`) runs `npm run build` and publishes `dist/` to the `production` branch.
2. Hostinger (absolutedental.in → Advanced → Git) is linked to the `production` branch and pulls it whenever GitHub calls its deploy webhook.

Don't commit to `production` by hand; it is overwritten on every deploy.
