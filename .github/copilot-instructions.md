# JS/TS Learning — Code Review Quiz App

Personal LeetCode-style SPA for practising JavaScript, TypeScript, and React code review skills. 50-question randomised tests with AI-powered question regeneration.

## Architecture

Monorepo with npm workspaces:

```
js_ts_learning/
├── client/   # Vite + React 18 + TypeScript + Tailwind CSS v3
└── server/   # Express + TypeScript + better-sqlite3 + OpenAI SDK
```

- Dev: `npm run dev` from root (starts both client on :5173 and server on :3001)
- Build: `npm run build` from root

## Build & Dev Commands

```bash
npm install          # Install all workspace deps
npm run dev          # Start both client and server (concurrently)
npm run dev:client   # Client only
npm run dev:server   # Server only
npm run build        # Build both
```

## Key Conventions

- **Shared types** live in both `server/src/types/index.ts` and `client/src/types/index.ts` — keep them in sync manually (no shared package)
- **API proxy**: Vite proxies `/api/*` → `http://localhost:3001` — never hardcode server URLs in client code
- **Database**: SQLite file at `server/data/quiz.db` (gitignored). On first run the server seeds 60 questions
- **OpenAI**: Optional. Set `OPENAI_API_KEY` in `server/.env` to enable AI question regeneration

## Question Format

```typescript
interface Question {
  id: number;
  title: string;
  description: string;
  buggyCode: string;       // Wrong code shown to user
  correctCode: string;     // Correct version (shown in explanation)
  options: string[];       // 4 choices
  correctAnswer: number;   // 0-3 index
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  category: 'javascript' | 'typescript' | 'react';
  language: 'javascript' | 'typescript' | 'jsx' | 'tsx';
}
```

## Feature Notes

- Test always has exactly 50 questions drawn randomly from the pool (60+ in DB)
- After test completion, "Generate New Questions" button calls `POST /api/reseed` (requires `OPENAI_API_KEY`)
- Results include per-category breakdown and per-question explanations
- No auth — purely local, single-user
