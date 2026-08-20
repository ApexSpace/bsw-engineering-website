# BSW Engineering Website (Next.js)

One Next.js app for the website **and** Hostinger SMTP email. No separate API host, no WordPress, no PHP.

## Requirements

- Node.js 18+
- Hostinger plan with **Node.js** app support (not static-only `public_html`)

## Setup

```bash
cp .env.example .env.local
```

Fill Hostinger SMTP values in `.env.local`:

- `SMTP_HOST=smtp.hostinger.com`
- `SMTP_PORT=465` (or `587` with `SMTP_ENCRYPTION=tls`)
- `SMTP_USER` / `SMTP_PASS` — real mailbox
- `SMTP_FROM_EMAIL` / `SMTP_ADMIN_EMAIL`

## Develop

```bash
npm install
npm run dev
```

Open http://localhost:3000

Contact form posts to the same app: `/api/email`.

## Build & run (production)

```bash
npm run build
npm start
```

This serves pages and `/api/email` from **one** Node process.

### Hostinger Node.js deploy

1. Create a Node.js app in hPanel (point to this project).
2. Set Node 18+.
3. Add the same SMTP variables in the Hostinger app environment.
4. Build command: `npm run build`
5. Start command: `npm start` (or `next start -p $PORT` if Hostinger provides `PORT`)
6. Attach your domain to that Node app.

Do **not** upload only an `out/` static folder — that cannot send SMTP mail from Next.js.

## Email helpers

```ts
import { sendContactEmail, sendQuoteEmail } from "@/lib/email";
```

Templates live in `src/lib/email/templates`. SMTP sending runs only on the server (`src/lib/email/server.ts`).
