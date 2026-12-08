# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in this project.

## Cross-device notes

The notepad stores notes in Supabase so they are available after signing in on another device.

1. Create a Supabase project at [supabase.com](https://supabase.com/).
2. In the Supabase SQL Editor, run the SQL files in `supabase/migrations/` in order. They create the notes table, add per-day notes, and set row-level security so each account can only access its own notes.
3. In the project settings, enable email/password sign-in under Authentication.
4. Copy `.env.example` to `.env.local`. Set `VITE_SUPABASE_URL` to the project URL and `VITE_SUPABASE_ANON_KEY` to the project's publishable key (or legacy anon key).
5. Restart the Vite server with `npm run dev`, then create an account from the Notepad screen. Sign in with that same account on other devices.

The publishable/anon key is intended for browser use; never put a Supabase secret or service-role key in a `VITE_` variable. For a deployed site, add the same two variables in the hosting provider's environment settings and redeploy. Existing notes saved in this browser are imported to the first account signed into it.

## Open Library Reading Room

The Reading Room displays the public `currently-reading`, `already-read`, and `want-to-read` shelves for the Open Library username configured in `src/components/ReadingRoom.jsx`. Change `USERNAME` there to your Open Library username.

Run both processes in separate terminals during local development: `npm run dev` for Vite and `npm --prefix server run dev` for the local Open Library API proxy. On Vercel, set the Root Directory to the repository root so the `api/` serverless function and Vite frontend are deployed together. Books and shelf status are managed in Open Library; this app displays the shelves.
