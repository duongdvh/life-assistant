<p align="right"><a href="./README.md"><img src="https://img.shields.io/badge/VN-Ti%E1%BA%BFng%20Vi%E1%BB%87t-138c78?style=for-the-badge" alt="Tiếng Việt"></a> <a href="./README.en.md"><img src="https://img.shields.io/badge/EN-English-355d91?style=for-the-badge" alt="English"></a></p>

# AI Life Assistant

<p align="center"><strong>Productivity app for tasks, goals, habits and optional AI chat.</strong></p>

<p align="center">[GitHub](https://github.com/duongdvh/life-assistant)</p>

<p align="center"><img src="docs/images/overview.svg" alt="AI Life Assistant" width="880"></p>

<p align="center"><sub>Concept illustration, not an application screenshot.</sub></p>

| Highlights | Overview |
| :-- | :-- |
| 01 | Next.js & Supabase |
| 02 | Task management |
| 03 | Optional AI chat |

---


Productivity app for tasks, goals, habits and optional AI chat.

## Complete English guide

## Overview

AI Life Assistant is a personal full-stack web app for AI chat and managing tasks, goals, habits, and memories. The MVP uses Next.js, React, TypeScript, and Supabase. You configure your own database and authentication; AI chat is optional.

## Features

- Sign up and sign in with Supabase Auth.
- Manage tasks, goals, habits, and habit check-ins.
- Add, edit, and delete saved memories.
- Chat through an OpenAI-compatible API. Messages go to your configured AI provider; chat history is not currently stored in the database.
- Responsive desktop and mobile UI.

## Prerequisites

| Tool/account | Requirement |
| --- | --- |
| Node.js | Version 20.9 or newer; current LTS recommended |
| npm | Included with Node.js |
| Git | Clone the repository |
| Supabase | An account and a dedicated project |
| AI API | Optional; needed for chat |
| Browser | Updated Chrome, Edge, Firefox, or Safari |

Check with `node --version`, `npm --version`, and `git --version` in PowerShell, macOS, or Linux.

## Installation

### 1. Clone the project

```bash
git clone https://github.com/duongdvh/life-assistant.git
cd life-assistant
npm install
```

If Node.js is unsupported, install Node.js 20.9+ and open a fresh terminal.

### 2. Create a Supabase project

1. Create a project at [supabase.com](https://supabase.com/) and wait until it is ready.
2. Open **SQL Editor** and run all of `supabase/migrations/0001_init.sql`.
3. In the project's API settings, copy the **Project URL** and **publishable key** (older projects may call it the anon key).
4. In **Authentication → URL Configuration**, set the Site URL to `http://localhost:3000` and add it to Redirect URLs.
5. If email confirmation is enabled, open the email link before signing in.

The migration creates tables and RLS policies so each user can access their own data. Never use a service-role key in the browser.

### 3. Set environment variables

Create `.env.local` from `.env.example`.

Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
notepad .env.local
```

macOS/Linux:

```bash
cp .env.example .env.local
```

Enter your Supabase URL and publishable key:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
```

Replace the sample values with your project details; quotation marks are not required. Do not commit `.env.local` or share API keys and passwords publicly.

### 4. AI chat (optional)

Add these values if you want to use chat:

```dotenv
AI_API_KEY=YOUR_SECRET_API_KEY
AI_BASE_URL=https://api.openai.com/v1
AI_MODEL=YOUR_MODEL_NAME
```

`AI_API_KEY` is a server-side secret and must never have a `NEXT_PUBLIC_` prefix. `AI_BASE_URL` is the base URL (usually ending in `/v1`); do not append `/chat/completions`. Enter a model supported by your provider. For another provider, follow its documented URL and model. Leave AI values empty if you do not need chat. Restart the server after editing `.env.local`.

### 5. Run the app

```bash
npm run dev
```

Open `http://localhost:3000`, sign up/sign in, then try creating a task, goal, habit, and memory. Stop with `Ctrl+C`.

## Useful commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |
| `npm run lint` | Run ESLint checks |

## Main folders

- `app/`: Next.js UI and server routes.
- `components/`: reusable UI components.
- `lib/`: Supabase clients and shared utilities.
- `supabase/migrations/`: schema, indexes, and RLS policies.
- `.env.example`: configuration template without secrets.

## Privacy and security

Tasks, goals, habits, and memories live in your Supabase project. Chat sends the current message, part of the session history, and some memories to your AI provider. Review its data policy before sending sensitive information. Chat is not stored in the database and may disappear after a page reload. RLS helps isolate account data; before making the app public, independently assess security, rate limits, backups, monitoring, and privacy requirements. Never commit `.env.local`, API keys, service-role keys, passwords, or user data.

## Troubleshooting

| Issue | How to resolve |
| --- | --- |
| Unsupported Node version | Run `node --version`, install Node.js 20.9+, and open a new terminal. |
| Missing Supabase URL/key or data does not load | Check variable names and values in `.env.local`, then restart `npm run dev`. |
| Table queries fail | Run the migration on the correct project and check RLS/policies. |
| Confirmation email redirects incorrectly | Check Site URL and Redirect URLs in Supabase Auth. |
| Chat provider/configuration error | Check API key, base URL, model, quota, then restart the server. |
| Port 3000 is busy | Run `npm run dev -- --port 3001` and open `http://localhost:3001`. |

## Deployment

Choose a host that supports Next.js/Node.js. Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and optional AI variables in the host's environment/secret settings. Update Supabase Site URL and Redirect URLs to your production domain, then run `npm run build`. This repository does not provision hosting or a domain; do not upload `.env.local` as a public file.

## License

This repository is licensed under the MIT License. See [LICENSE](LICENSE) for the full terms; redistributions must retain the copyright and license notice.


## Naming and commit conventions

These notes describe the current structure and suggest a consistent approach for new changes; existing file names and history are not automatically renamed or rewritten.

### Naming

- Preserve Next.js `page.tsx`, `layout.tsx`, and `route.ts` names. Use `PascalCase` for components, `camelCase` for TypeScript variables/functions, and the existing kebab-case file style. Do not rename applied Supabase migrations; follow the existing `AGENTS.md` when developing code.
- Prefer descriptive names for new files and folders; use lowercase kebab-case where appropriate, without overriding framework conventions or existing Python/module names. Paths are case-sensitive; update references if a rename is necessary.
- New branch names may describe their purpose, e.g. `feat/short-description` or `fix/short-description`; keep the existing default branch.

### Commits

Recent history mainly uses direct English descriptions. Use a concise imperative subject for new commits, e.g. `Add image preview`, `Fix mobile layout`, `Update setup guide`; do not rewrite existing history.

- Keep each commit focused; inspect `git status`, `git diff`, and `git diff --cached`, then run the checks relevant to the change.
- Never commit secrets, real `.env` files, private data, or unnecessary generated files. Check third-party licenses and retain required notices and attribution.
- Add a `Co-authored-by: Name <email>` trailer only for a real consenting co-author; do not rewrite shared history. On GitHub use **Commit changes…**, or stage specific files and use `git commit -m "Describe the change"`.
