# Ćao

Mobile-first private events app — Expo React Native + TypeScript + Supabase.

## Setup

```bash
cd Projects/cao
npm install
cp .env.example .env   # optional — app runs on mock data without Supabase
npm start
npm run typecheck
```

## Documentation

| Doc | Description |
|-----|-------------|
| [`docs/checkpoint-12.md`](docs/checkpoint-12.md) | Final polish checkpoint — UI states, components, verification |
| [`docs/navigation-action-map.md`](docs/navigation-action-map.md) | Navigation control registry — every tab, button, card, and gesture with destinations and wiring gaps |
| [`docs/current-navigation-action-schema.md`](docs/current-navigation-action-schema.md) | Live navigation action schema — control targets, back behavior, and wiring status |

## Architecture

- `src/constants/theme.ts` — single source of design tokens
- `src/constants/brand.ts` — brand name, tagline, invite URL
- `src/services/*` — business logic (screens never call Supabase directly)
- `src/data/*` — mock data when env vars are unset
- `src/navigation/*` — typed React Navigation
- `supabase/migrations/*` — SQL schema (deploy separately)

## Mock mode

Without `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY`, all services fall back to mock data. Sign in from Auth with any email/password to enter the app.

## Assets

Add Expo default assets to `./assets/` (`icon.png`, `splash-icon.png`, `adaptive-icon.png`, `favicon.png`) or run `npx create-expo-app` in a temp folder and copy them.
