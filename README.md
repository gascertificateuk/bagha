# Bagha (বাঘা) website

Farmer–investor partnership platform for Bangladesh. Bangla is the default language (`/bn`), English at `/en`.

## Run it on your computer
1. Install Node.js 20 or newer (https://nodejs.org).
2. In this folder run `npm install`, then `npm run dev`.
3. Open http://localhost:3000. It opens in Bangla; use the EN / বাংলা switch at the top.

## Pages
| Address | What it is |
|---|---|
| `/bn` | Homepage |
| `/bn/farmers` | Find farmers (5-level location picker + filters) |
| `/bn/investors` | Find investors |
| `/bn/projects` and `/bn/projects/<id>` | Project list and project details |
| `/bn/farmers/<id>` | Farmer profile |
| `/bn/dashboard/farmer`, `/bn/dashboard/investor`, `/bn/admin` | Dashboards |

## Where things live
- Text in both languages: `src/lib/i18n/bn.ts` and `en.ts`
- Colours, fonts and spacing: `src/app/globals.css`
- Sample farmers, investors, projects: `src/lib/data/` (to be replaced by a real database)
- Photos: `src/assets/images/` (Wikimedia Commons, CC BY / CC BY-SA; replace with your own before launch)

All people and numbers are sample data. Sign-in, saving data and payments are not built yet.
