# ✦ My Tasks — Next.js To-Do App

A beautiful, dark-themed to-do list app built with Next.js 14. Deploys to Vercel in minutes.

## Features

- Add, edit, delete tasks
- Priority levels (High / Medium / Low) with colour coding
- Categories: Personal, Work, Shopping, Health, Other
- Due dates with overdue detection
- Filter by status (All / Active / Done) and category
- Search tasks
- Progress stats bar
- Data persisted in localStorage (no backend needed)
- Press **N** anywhere to quickly add a task
- **Cmd/Ctrl + Enter** to save inside the modal

---

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Deploy to Vercel

### Option A — Vercel CLI (fastest)

```bash
npm install -g vercel
vercel
```

Follow the prompts. Done — you'll get a live URL instantly.

### Option B — GitHub + Vercel Dashboard

1. Push this folder to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/todo-app.git
   git push -u origin main
   ```

2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import your GitHub repo
4. Leave all settings as default — Vercel auto-detects Next.js
5. Click **Deploy**

You'll have a live HTTPS URL in ~30 seconds.

---

## Project Structure

```
├── app/
│   ├── layout.tsx        # Root layout + fonts
│   ├── globals.css       # Design tokens + global styles
│   └── page.tsx          # Entry point
├── components/
│   ├── TodoApp.tsx        # Main state container
│   ├── Header.tsx         # Title, search, add button
│   ├── StatsBar.tsx       # Progress card
│   ├── FilterBar.tsx      # Status tabs + category chips
│   ├── TaskList.tsx       # Task list + empty state
│   ├── TaskCard.tsx       # Individual task row
│   └── AddTaskModal.tsx   # Add / edit modal
├── lib/
│   ├── types.ts           # TypeScript interfaces
│   └── storage.ts         # localStorage helpers
├── vercel.json
└── package.json
```
