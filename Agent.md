# Agent rules and project notes

## Goal

FitAkhada is a frontend-only sample website for gyms and fitness centres, shown to owners in Bokaro Steel City to sell them
a website. React, Vite, Tailwind. English. No backend.

## Editing

- Name, phone, address, hours, prices and the "Website by" line: `src/site.ts`.
- Logic (totals, WhatsApp messages): `src/logic.js`, tested in `test/`.
- Commands: `npm run dev` (port 5185), `npm test`, `npm run check`, `npm run build`.
- Live: https://aman-0402.github.io/FitAkhada/

## Rules

- After every change, commit and push to `origin/main` without waiting to be asked.
- No `Co-Authored-By` line or other co-author or tool attribution in commits.
- Add a log entry below with every change.
- Keep the "Sample website" banner and `noindex`. No real business's name, prices or photos, no
  invented reviews or ratings. No online payment.
- This repository is public: no lead data, no secrets.

## Log

- First version of the gym demo.
- Added a Content Security Policy to the built page.
