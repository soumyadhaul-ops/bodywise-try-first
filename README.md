# BODYWISE TRY FIRST

A browser-based consumer product-discovery platform prototype for **Be Bodywise** built around the core idea: **"Try it before you commit."**

## Features

1. **Homepage (`HomePage.jsx`)**: Editorial overview introducing the 3-step discovery flow (*Find your match*, *Choose your size*, *Upgrade when you're ready*) and featured customisable discovery kits.
2. **Personalisation Quiz (`QuizPage.jsx`)**: 5-step interactive questionnaire (category, skin profile, concerns, prototype budget, and pack size preference) with progress bar, Back/Next navigation, and zero collection of personal contact details.
3. **Personalised Results (`ResultsPage.jsx`)**: Deterministic routine recommendations matched to questionnaire answers, displaying selection reasoning, purpose, application order, plain-English ingredient notes, active-pairing safety guidance, patch-test reminders, and illustrative prototype pricing.
4. **Mini Product Store (`StorePage.jsx`)**: 10 personal-care formulations across **Face Care**, **Body Care**, and **Hair Care** with interactive Sample Size vs. Travel Size toggles and detailed usage/ingredient modals.
5. **Build Your Own Kit (`KitBuilderPage.jsx`)**: Custom kit builder with 3 editable starter bundles (*The First Try Kit*, *The Daily Essentials Kit*, *The Travel Light Kit*), duplicate prevention, dynamic illustrative pricing, and active-ingredient pairing checks.
6. **My Trials (`TrialsPage.jsx`)**: Local-storage experience tracker (no sign-up required) to record start dates, texture & comfort ratings, suitability, private notes, and full-size readiness.

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Lucide React (`lucide-react`)

## Running Locally & Deploying

Requires Node.js 18+.

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
```

Ready for zero-config deployment on **Vercel** (`vercel.json` included) or **Netlify** (`netlify.toml` included).

> **Prototype Disclaimer:** All product sizes and prices are illustrative concept specifications created for consumer-experience prototyping and do not represent existing Be Bodywise retail prices, stock levels, or medical claims.
