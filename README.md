# simple-budgett-clone

Small Vite + React + TypeScript project (simple-budgett-clone).

## Setup

1. Install dependencies:

```powershell
npm install
```

2. Create a `.env` file in the project root with your Supabase keys (client-side keys must be prefixed with `VITE_`):

```
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=public-anon-key
```

3. Run the dev server:

```powershell
npm run dev
```

4. Build for production:

```powershell
npm run build
```

Notes
- This repo uses Vite; client-exposed env variables must start with `VITE_`. The Supabase client in `lib/supabase.ts` will throw if the required env values are missing.
- Don't commit secrets. Keep private keys out of the repo and use environment variables.
<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1Amq1nXeoB3YZMy_YagiIsI_HRpqMpoLv

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
