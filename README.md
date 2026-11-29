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

### Consultation checkout

The PHP API creates an INR 199 order and verifies the checkout signature, the
server-issued order in the browser session, and the captured amount with Razorpay.
Enable automatic capture in the merchant account. In test mode the verified
booking panel permits previewing time preferences. Live payments enable the
WhatsApp appointment request with the payment reference. The clinic confirms
the actual slot and can reconcile the reference in its Razorpay dashboard.

For a local test, create a private project-root `.env` with `RAZORPAY_KEY_ID`
and `RAZORPAY_KEY_SECRET`. Optionally set `VITE_RAZORPAY_KEY_ID` to the same
public key ID. By default the checkout uses the key ID returned by the PHP API.

With Node 22+, Composer, and PHP with cURL, OpenSSL and sessions, run from the project root:

```sh
composer install --no-dev
npm ci
npm run build
cp -R vendor dist/api/vendor
set -a
. ./.env
set +a
php -S 127.0.0.1:8080 -t dist
```

Open http://127.0.0.1:8080/#booking and select **Pay ₹199 for consultation**.
Use Razorpay's test payment methods. Cancelling or declining keeps the booking
panel closed. A successful test payment unlocks time preferences. If verification
is interrupted, keep the same browser tab and use **Check payment and continue**.

For Hostinger, set both RAZORPAY variables in the PHP runtime outside the public
document root. The production workflow installs and packages the locked SDK.
Keep secrets out of Vite variables, GitHub Pages artifacts, and public_html.
