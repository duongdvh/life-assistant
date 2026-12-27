# AI Life Assistant

> Ch?n **Ti?ng Vi?t** ho?c **English** b�n d�?i. M?i ph?n c� th? thu g?n/m? r?ng �?c l?p �? ch? xem ng�n ng? b?n mu?n.

<details>
<summary>???? Ti?ng Vi?t</summary>

## Gi?i thi?u

AI Life Assistant l� ?ng d?ng web fullstack c� nh�n �? tr? chuy?n v?i AI v� qu?n l? c�ng vi?c, m?c ti�u, th�i quen, ghi nh?. MVP d�ng Next.js, React, TypeScript v� Supabase. B?n t? c?u h?nh database/auth; chat AI l� t�y ch?n.

## T�nh n�ng

- ��ng k?, ��ng nh?p qua Supabase Auth.
- Qu?n l? c�ng vi?c, m?c ti�u, th�i quen v� l?n ho�n th�nh th�i quen.
- T? th�m, s?a, x�a ghi nh?.
- Chat qua API t��ng th�ch OpenAI. N?i dung ��?c g?i t?i nh� cung c?p AI b?n c?u h?nh; l?ch s? chat hi?n kh�ng l�u trong database.
- Giao di?n responsive cho m�y t�nh v� �i?n tho?i.

## C?n chu?n b?

| C�ng c?/t�i kho?n | Y�u c?u |
| --- | --- |
| Node.js | Phi�n b?n 20.9 tr? l�n, khuy�n d�ng b?n LTS |
| npm | �i k�m Node.js |
| Git | �? clone repository |
| Supabase | M?t t�i kho?n v� project ri�ng |
| API AI | T�y ch?n, c?n �? d�ng chat |
| Tr?nh duy?t | Chrome, Edge, Firefox ho?c Safari c?p nh?t |

Ki?m tra trong PowerShell, macOS ho?c Linux: `node --version`, `npm --version`, `git --version`.

## C�i �?t

### 1. Clone d? �n

```bash
git clone https://github.com/duongdvh/life-assistant.git
cd life-assistant
npm install
```

N?u Node.js kh�ng t��ng th�ch, c�i Node.js 20.9+ r?i m? terminal m?i.

### 2. T?o Supabase project

1. T?o project t?i [supabase.com](https://supabase.com/) v� ch? kh?i t?o xong.
2. V�o **SQL Editor**, ch?y to�n b? `supabase/migrations/0001_init.sql`.
3. Trong ph?n API c?a project, sao ch�p **Project URL** v� **publishable key** (project c? c� th? g?i l� anon key).
4. V�o **Authentication ? URL Configuration**, �?t Site URL l� `http://localhost:3000` v� th�m URL v�o Redirect URLs.
5. N?u b?t x�c nh?n email, h?y m? link trong email tr�?c khi ��ng nh?p.

Migration t?o b?ng v� ch�nh s�ch RLS �? ng�?i d�ng ch? truy c?p d? li?u c?a m?nh. Kh�ng d�ng service-role key ? tr?nh duy?t.

### 3. Khai b�o bi?n m�i tr�?ng

T?o `.env.local` t? `.env.example`.

Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
notepad .env.local
```

macOS/Linux:

```bash
cp .env.example .env.local
```

�i?n URL v� publishable key c?a Supabase:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
```

Thay gi� tr? m?u b?ng th�ng tin project, kh�ng c?n d?u ngo?c k�p. Kh�ng commit `.env.local`, kh�ng chia s? API key ho?c m?t kh?u c�ng khai.

### 4. Chat AI (t�y ch?n)

Th�m c�c bi?n sau n?u b?n mu?n d�ng chat:

```dotenv
AI_API_KEY=YOUR_SECRET_API_KEY
AI_BASE_URL=https://api.openai.com/v1
AI_MODEL=YOUR_MODEL_NAME
```

`AI_API_KEY` l� key b� m?t ph�a server, kh�ng bao gi? �?t ti?n t? `NEXT_PUBLIC_`. `AI_BASE_URL` l� URL g?c (th�?ng k?t th�c `/v1`), kh�ng th�m `/chat/completions`. �i?n model m� nh� cung c?p h? tr?. V?i nh� cung c?p kh�c, d�ng URL/model theo t�i li?u c?a h?. C� th? �? tr?ng c�c bi?n AI n?u kh�ng chat. Kh?i �?ng l?i server sau khi s?a `.env.local`.

### 5. Ch?y ?ng d?ng

```bash
npm run dev
```

M? `http://localhost:3000`, ��ng k?/��ng nh?p r?i th? t?o c�ng vi?c, m?c ti�u, th�i quen v� ghi nh?. D?ng b?ng `Ctrl+C`.

## L?nh ti?n �ch

| L?nh | M?c ��ch |
| --- | --- |
| `npm run dev` | Ch?y dev server |
| `npm run build` | T?o production build |
| `npm run start` | Ch?y build production �? t?o |
| `npm run lint` | Ki?m tra ESLint |

## Th� m?c ch�nh

- `app/`: giao di?n v� server routes c?a Next.js.
- `components/`: th�nh ph?n giao di?n d�ng l?i.
- `lib/`: Supabase client v� ti?n �ch chung.
- `supabase/migrations/`: schema, index v� RLS policies.
- `.env.example`: m?u c?u h?nh kh�ng ch?a secret.

## Ri�ng t� v� an to�n

D? li?u c�ng vi?c, m?c ti�u, th�i quen v� ghi nh? n?m trong Supabase project c?a b?n. Chat g?i tin hi?n t?i, m?t ph?n l?ch s? phi�n v� m?t s? ghi nh? �?n nh� cung c?p AI. �?c ch�nh s�ch d? li?u c?a h? tr�?c khi g?i th�ng tin nh?y c?m. Chat kh�ng l�u trong database v� c� th? m?t khi t?i l?i trang. RLS h? tr? t�ch d? li?u theo t�i kho?n; tr�?c khi m? c�ng khai, c?n t? ��nh gi� b?o m?t, gi?i h?n s? d?ng, sao l�u, gi�m s�t v� quy?n ri�ng t�. Kh�ng commit `.env.local`, API key, service-role key, m?t kh?u hay d? li?u ng�?i d�ng.

## X? l? l?i

| L?i | C�ch x? l? |
| --- | --- |
| Node kh�ng h? tr? | Ch?y `node --version`, c�i Node.js 20.9+ v� m? terminal m?i. |
| Thi?u Supabase URL/key ho?c kh�ng t?i d? li?u | Ki?m tra t�n bi?n trong `.env.local`, URL/key, r?i kh?i �?ng l?i `npm run dev`. |
| Truy v?n b?ng th?t b?i | Ch?y migration tr�n ��ng project v� ki?m tra RLS/policies. |
| Email x�c nh?n chuy?n sai �?a ch? | Ki?m tra Site URL v� Redirect URLs trong Supabase Auth. |
| Chat l?i c?u h?nh/provider | Ki?m tra API key, base URL, model, h?n m?c; kh?i �?ng l?i server. |
| C?ng 3000 b?n | Ch?y `npm run dev -- --port 3001`, r?i m? `http://localhost:3001`. |

## Tri?n khai

Ch?n hosting h? tr? Next.js/Node.js. Th�m `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` v� c�c bi?n AI t�y ch?n trong ph?n secret/environment c?a hosting. C?p nh?t Site URL v� Redirect URLs trong Supabase sang domain production r?i ch?y `npm run build`. Repository n�y ch�a t? t?o hosting ho?c domain; kh�ng t?i `.env.local` l�n hosting nh� m?t t?p c�ng khai.

## Gi?y ph�p

Repository ch�a c� t?p LICENSE. H?y li�n h? ch? d? �n tr�?c khi t�i s? d?ng ho?c ph�n ph?i m? ngu?n.

</details>

<details>
<summary>???? English</summary>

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
4. In **Authentication ? URL Configuration**, set the Site URL to `http://localhost:3000` and add it to Redirect URLs.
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

There is no LICENSE file yet. Contact the project owner before reusing or redistributing the source.

</details>

