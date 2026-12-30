# harshal-site upgrade: how to install (about 10 minutes)

This zip contains new and replacement files for your existing project at
`C:\Users\harshal.nanekar\harshal-site`. It was compile-tested with Next.js 16.5.3.

## What you get
- Public home page (about, skills, projects, interactive demo with fake data)
- Dashboard with a top menu and an Overview page
- Trackers: Expenses, Income and savings, Goals, Gym, Books, Learning, Family time, Stocks
- AI review page (needs an Anthropic API key, optional)
- Session refresh file (proxy.ts) so you are not logged out after an hour
- One SQL file for all database tables with security rules

## Step 1: Copy the files
1. Close `npm run dev` (Ctrl + C in the terminal).
2. Unzip this file anywhere (right-click, Extract All).
3. Copy everything from the unzipped folder INTO `C:\Users\harshal.nanekar\harshal-site`.
   When Windows asks, choose "Replace the files in the destination".
   Do NOT delete your `.env.local` or `node_modules`; this zip does not contain them.

Files that get replaced: `next.config.ts`, `app/page.tsx`, `app/login/page.tsx`,
`app/dashboard/layout.tsx`, `app/dashboard/page.tsx`, `app/dashboard/expenses/page.tsx`,
`lib/supabase/server.ts`.

## Step 2: Install one new package
In the VS Code terminal (prompt must end in `harshal-site>`):

    npm install @anthropic-ai/sdk

## Step 3: Create the database tables
1. Open Supabase, then SQL Editor, then New query.
2. Open `supabase/schema.sql` from the project, copy everything, paste, click Run.
3. Expected: "Success". Table Editor now lists 8 tables. Your existing expenses are kept.

## Step 4: Run it
    npm run dev
Open http://localhost:3000 (public page) and http://localhost:3000/login.

## Step 5 (optional): AI review
1. Create an API key in the Claude Console and add credits (API use is billed separately from chat).
2. Add this line to `.env.local`, then restart `npm run dev`:

       ANTHROPIC_API_KEY=your-key-here

3. On Netlify add the same variable. Mark it as secret.

## Step 6: Edit your public profile
Open `lib/profile.ts` and replace every line marked CHANGE ME with your real details.

## Step 7: Save and deploy
    git add .
    git commit -m "Add trackers, public page and AI review"
    git push
Netlify redeploys automatically. If the Netlify build fails, copy the red error lines to Claude.
If the error mentions `proxy` or `middleware`, delete `proxy.ts` and `lib/supabase/proxy.ts`,
push again, and tell Claude.

## Troubleshooting
- "Could not load data ... Did you run supabase/schema.sql?" -> do Step 3.
- Redirected to /login after signing in -> OWNER_EMAIL must match your Supabase user email exactly.
- Red text about ANTHROPIC_API_KEY -> Step 5.
