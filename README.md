# Online Learning and Course Management System

A college project planned for deployment on Vercel, using Next.js, TypeScript and Supabase.

## Current status

The first faculty-preview source is implemented: searchable catalog, course curriculum, lesson navigation, demo enrollment, local progress and dashboard reset. Account login, signup, and the authenticated classroom/faculty workspace have been removed from this preview. The sample progress stays in the visitor's browser and is not an account. The application does not connect to Supabase. A previously created Supabase development project still exists separately; no cloud data was deleted. Live deployment has not happened. See [the release checklist](docs/RELEASE_CHECKLIST.md) for evidence.

Deadline: **1 December 2026**. First deliver a basic website for faculty review, then iterate on feedback. The confirmed stack is Next.js, TypeScript, Tailwind CSS and Supabase on Vercel. The full feature backlog is not the first-preview scope.

- [Project goals](PROJECT_GOALS.md): purpose, first-review success criteria and team workflow.
- [Project plan](PROJECT_PLAN.md): scope, architecture, roles, data model, security, schedule and growth.
- [Release checklist](docs/RELEASE_CHECKLIST.md): evidence required before launch.
- [Agent instructions](AGENTS.md): working rules for this repository.

## Environment

`.env` is local and must never be committed. `.env.example` documents the optional catalog webhook configuration without credentials. The preview does not need Supabase credentials.

For a fresh checkout, copy `.env.example` to `.env`. Configure production values in Vercel separately; do not upload the local environment file. Do not place secrets into chat or source code.

## Dependencies and next implementation step

This is a JavaScript/TypeScript architecture. `requirements.txt` intentionally has no Python dependencies. Dependencies are declared in `package.json`. Install with `npm install`, then run `npm run dev` and open http://localhost:3000. Verification commands: `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build`. Use Node 22.18+ or a newer compatible LTS runtime.

Next: deploy the public preview to Vercel and collect faculty feedback. Revisit accounts only when they are needed for the next review.



Verification: production build, lint, TypeScript and seven focused tests pass. Core learning journey and reload/reset persistence verified in the browser on 27 November 2026. Full mobile/keyboard audit and Vercel deployment remain pending.


The website brand is Curio. Its interface emphasizes curiosity, small learning steps and self-paced progress. Public catalog APIs and an operator-triggered signed catalog webhook sender are implemented. See docs/INTEGRATIONS.md for batchmate setup. No live webhook recipient is connected yet.


Curio integration verification: eleven tests, lint and production build pass; API responses and first-lesson time filtering verified. Batchmate setup: [Integration guide](docs/INTEGRATIONS.md). Real webhook delivery requires a recipient URL and shared secret; no external delivery has been performed.

