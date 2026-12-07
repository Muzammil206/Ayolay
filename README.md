# Ayolay Global Services: web

One Next.js 15 app serving three sites:

| Site | Production | Local |
|---|---|---|
| Group (overview) | `ayolay-domain.com` | `/` |
| Crestlynk | `crestlynk.ayolay-domain.com` | `/crestlynk` |
| Pulsecrest | `pulsecrest.ayolay-domain.com` | `/pulsecrest` |

```bash
npm install
npm run dev          # http://localhost:3000
```

## Subdomains
`middleware.ts` rewrites `crestlynk.<root>` and `pulsecrest.<root>` to their company page.
Set `NEXT_PUBLIC_ROOT_DOMAIN` (see `.env.example`) and add a wildcard DNS record `*.<root>` pointing at your host (Vercel supports this).
Local test: `NEXT_PUBLIC_ROOT_DOMAIN=localhost:3000`, then open `http://crestlynk.localhost:3000`.

## Where things live
- `lib/content.ts`: all copy, services and focus areas (edit here, or swap for a CMS client)
- `components/Scenes.tsx`: generated Field and Lab illustrations (replace with real photography when available)
- `components/Hero.tsx`: draggable field/lab split
- `app/api/enquiry/route.ts`: enquiry endpoint, add email delivery (Resend/SMTP) at the TODO
- `components/Logo.tsx`: placeholder mark, replace with the client's logo files

## Before launch
Verify service wording against the client's masterplan, add real contact email, privacy page, favicon/OG image.
# Ayolay
