# Grocery List Mobile

Production foundation for a grocery list and meal-planning mobile app built from the original Figma prototype.

## Product Scope

The app is now focused on grocery list creation, not checkout. Users browse grocery items, review calories, save favorites, create lists, and convert AI meal plans into organized grocery lists.

The product catalog can now run from Supabase, local seed data, or an external adapter-backed food API.

## Production Stack

- Expo + React Native + TypeScript
- Expo Router for file-based navigation
- Zustand for local list, favorites, and meal-plan draft state
- TanStack Query for server state
- Supabase for auth, Postgres, storage, RLS, and Edge Functions
- Adapter-based external catalog integration, currently wired for Open Food Facts
- OpenAI API from Supabase Edge Functions for AI meal planning
- Zod + React Hook Form for validation and forms
- NativeWind/Tailwind config for scalable design tokens, plus React Native StyleSheet primitives

## Folder Structure

```txt
app/
  (auth)/                  onboarding, sign in, sign up
  (tabs)/                  home, search, lists, favorites, profile
  lists/                   create/edit and list detail
  meal-planner/            AI planner flow and results
  products/[id].tsx        product details with calories
src/
  components/              shared layout, UI, and feedback components
  constants/               theme tokens
  features/                feature-specific components, schemas, and flows
  hooks/                   React Query and app hooks
  lib/                     env, Supabase, query client, formatting
  services/                backend-ready service layer
  store/                   Zustand stores
  types/                   app and database types
supabase/
  schema.sql               list-focused data model and RLS policies
  functions/               Edge Functions for secure server work
```

## Local Setup

```bash
npm install
cp .env.example .env
npm run web -- --port 8081
```

For local seed data without Supabase, add this to `.env`:

```bash
EXPO_PUBLIC_USE_LOCAL_SEED=true
```

Run type checks:

```bash
npm run typecheck
```

## Supabase Setup

1. Create a Supabase project.
2. Run `supabase/schema.sql`.
3. Add these public values to `.env`:

```bash
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_ANON_KEY=
```

## External Catalog API

The grocery catalog service now supports provider adapters through `src/services/catalog/`.

Current provider:

- `open_food_facts`

Add these values to `.env` to enable the external product catalog:

```bash
EXPO_PUBLIC_CATALOG_PROVIDER=open_food_facts
EXPO_PUBLIC_CATALOG_API_BASE_URL=https://world.openfoodfacts.org
EXPO_PUBLIC_CATALOG_API_KEY=
```

Notes:

- Open Food Facts does not currently require an API key for the read paths used here, so `EXPO_PUBLIC_CATALOG_API_KEY` can stay empty.
- When the external catalog is enabled, the home screen and empty search state load a broader set of common grocery products from the API, with the local seed catalog used only as fallback fill.
- The catalog service now paginates external results and can load up to 1,000 products for search and category browsing.
- If you switch to another provider later, keep the adapter pattern and replace only the provider-specific implementation in `src/services/catalog/`.
- Search requests are debounced in the UI to be gentler on provider rate limits.

4. Deploy the meal planner Edge Function:

```bash
supabase functions deploy generate-meal-plan
supabase secrets set OPENAI_API_KEY=your_openai_key
```

## AI Meal Planning

The app sends the user's goal, period, household size, dietary preferences, allergies, and optional budget to `generate-meal-plan`. The Edge Function calls OpenAI server-side and returns structured JSON:

- plan title
- selected goal and period
- meals with calories, ingredients, and steps
- merged grocery items ready to add to a list

## Data Model

The Supabase schema includes:

- `profiles`
- `categories`
- `products` with `serving_size`, `calories`, and nutrition metadata
- `favorites`
- `grocery_lists`
- `grocery_list_items`
- `household_profiles`
- `meal_plans`
- `meal_plan_items`

RLS policies are included so users can manage only their own profile, favorites, lists, household profiles, and meal plans. Products and categories are public read models.

## Current Foundation Status

This repo contains the production app foundation and working route scaffolds for a list-first grocery app. Next milestones:

- Persist lists and favorites to Supabase.
- Add manual custom item creation with calories.
- Add household nutrition goals and list calorie summaries.
- Add shared lists and reminder notifications.
- Add recipe import and admin product nutrition management.
