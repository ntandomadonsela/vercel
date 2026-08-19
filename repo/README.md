# NesAI Nova

A digital library of past exam papers, memos, and study notes, paired with a
Socratic AI tutor for High School and University students.

## Development

You need Node.js (or Bun) installed.

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

Copy `.env.example` to `.env` and fill in the required values for local development.
For a Vercel deployment, add the same values in the project's Environment Variables
settings (Settings → Environment Variables); never commit a populated `.env` file.

## Deploying to Vercel

1. Push this repository to GitHub.
2. In Vercel: **Add New → Project** → import the GitHub repo. Vercel detects
   TanStack Start + Nitro automatically, so no build command or output directory
   needs to be set manually.
3. Add every variable from `.env.example` under Settings → Environment Variables
   (for Production, and Preview/Development if you use those too).
4. Deploy. SSR pages, API routes, and server functions run as Vercel Functions.

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
- Supabase
