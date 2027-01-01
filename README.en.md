<div align="right">
  <a href="README.md"><img src="https://img.shields.io/badge/Tiếng_Việt-red" alt="Tiếng Việt"></a>
  <a href="README.en.md"><img src="https://img.shields.io/badge/English-blue" alt="English"></a>
</div>

# AI Life Assistant

Productivity app for tasks, goals, habits, memory and optional AI chat.


## Demo

<p align="center"><img src="docs/images/overview.svg" width="880" alt="AI Life Assistant"></p>

Concept illustration, not a screenshot.

Public demo URL: **[CẦN BỔ SUNG]**. Run locally using the instructions below.

## Table of contents

- [Introduction](#introduction)
- [Features](#features)
- [Technology](#technology)
- [System requirements and installation](#system-requirements-and-installation)
- [Usage](#usage)
- [Configuration](#configuration)
- [Directory structure](#directory-structure)
- [Testing](#testing)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [FAQ](#faq)
- [License and contact](#license-and-contact)

## Introduction

For individuals tracking tasks, goals, habits and saved memories.

## Features

- Supabase Auth sign-up/login.
- CRUD tasks, goals, habits, check-ins and memories.
- OpenAI-compatible chat; desktop/mobile interface.

## Technology

Next.js, React, TypeScript, Tailwind CSS, Supabase.

## System requirements and installation

Node.js 20.9+, npm, Git and a Supabase account. Install:

```bash
git clone https://github.com/duongdvh/life-assistant.git
cd life-assistant
npm ci
```

Configure below, then `npm run dev`; open http://localhost:3000/.

## Usage

Create an account, open the workspace, add tasks, goals, habits and memory. AI chat requires a configured provider.

## Configuration

Run the [migration](supabase/migrations/0001_init.sql) in Supabase. Copy `.env.example` to `.env.local`, set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`; optional `AI_API_KEY`, `AI_BASE_URL`, `AI_MODEL`. Configure Auth Site URL/redirect. Use `npm run build` and `npm run start` for production or a Next.js host with server runtime; never expose secrets on Pages.

## Directory structure

- `app/`
- `components/`
- `lib/`
- `supabase/migrations/`
- `.env.example`
- `SPEC.md`
- `CAPABILITY_MAP.md`
- `PLAN.md`

## Testing

```sh
npm run lint && npm run build
```

## Roadmap

Track scope and plans in [PLAN.md](PLAN.md); planned items do not imply completed features.

## Contributing

Dedicated `CONTRIBUTING.md`: [CẦN BỔ SUNG]. Open an issue or PR, keep the scope focused, verify changes and do not commit tokens or private data.

## FAQ

**Is chat history stored in the DB?** Not currently. Messages go to the configured provider; avoid secrets. For table errors, check migration and RLS.

## License and contact

See the terms and scope in the [existing LICENSE](LICENSE). This documentation does not modify licensing or asset rights.

Repository owner / contact: [@duongdvh](https://github.com/duongdvh). Report issues via [Issues](https://github.com/duongdvh/life-assistant/issues).

**Detailed documentation before standardization:** [README.en.md](https://github.com/duongdvh/life-assistant/blob/fdcb1b74ba61842566f2eec72970d5616b93f606/README.en.md). Retained for advanced instructions and prior conventions; recheck against current source.
