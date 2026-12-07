# REVIEW.md

Review guidance for Kilo on JobPilot PRs. Focus on behavior, security, and correctness. Never report formatting or naming nits.

## 1. Project summary

- **Stack**: Next.js 16 App Router, React 19, TypeScript (strict), Tailwind CSS v4, InsForge (hosted Postgres + Auth + Storage) via `@insforge/sdk`. Agent code additionally uses Adzuna, OpenRouter/OpenAI, and Browserbase/Stagehand.
- **Deploy**: Cloudflare Workers through vinext + `@vinext/cloudflare` (`npm run build:vinext`, then `npm run deploy:vinext` or `cf deploy`). There is no Render service. The whole Next app (pages and route handlers) runs as one Worker; Node-only libraries are aliased to `lib/edge-stubs/*` in `vite.config.ts`.
- **Auth**: InsForge Auth with Google and GitHub OAuth. Server code reads the `insforge_access_token` cookie via `lib/insforge-server.ts`; client code uses `lib/insforge-client.ts`. `proxy.ts` guards `/dashboard`, `/profile`, and `/find-jobs`; `/api/auth/*` is excluded from its matcher.

## 2. Priorities (in order)

1. **Cloudflare/vinext-only runtime errors**: Node APIs (`fs`, `child_process`, native addons), `next/image` `getImageProps` inside a Server Component (crashes the Worker), `@napi-rs/canvas`, `pdfjs-dist`, or Stagehand imports used outside the edge stubs. These pass `next build` but fail on the edge.
2. **Auth and authorization** on every private page and API endpoint: missing `getCurrentUser()` check, missing cookie check, missing redirect to `/login?next=`, or trusting a client-supplied user id.
3. **Cross-user data leaks**: InsForge queries without `.eq("user_id", user.id)` (or RLS-backed `auth.uid()`), storage paths not scoped to the user, or signed URLs for another user's files.
4. **Secrets and keys**: committed keys, `NEXT_PUBLIC_` on a secret, service keys reaching the client, or tokens/keys written to logs.
5. **Unvalidated input**: request bodies, search params, form data, `next` redirects (must use `sanitizeNextPath`), and uploads (type and size).
6. **Missing error handling that can 500**: route handlers or Server Actions without try/catch, floating promises, or raw error messages returned to the client.

## 3. Severity

- **critical**: security hole, cross-user data leak, secret exposure, or a crash on a main page (home, login, dashboard, find-jobs, profile).
- **warning**: a bug or edge case that is not critical.
- **info**: a suggestion or minor improvement.

Never report formatting or naming nits.

## 4. Skip

- Lockfiles (`package-lock.json`, `pnpm-lock.yaml`).
- Generated output (`.next/`, `.cloudflare/`, `.vinext/`, `dist/`).
- Images and binary assets.
- `context/*.md` documentation files.

## 5. Verification

Expect these to pass:

- `npm run lint`
- `npx tsc --noEmit`
- `npm run build:vinext`

Flag any PR that changes behavior without evidence of these checks. For edge-facing changes, also expect a smoke test on the local Cloudflare runtime (`cf dev`): `/`, `/terms`, and `/login` return 200. A `next build` alone is not sufficient proof for Cloudflare runtime behavior.

## 6. Summary style

- Keep the summary short: one or two lines per item.
- List critical items first, then warnings, then info.
- State clearly when there are none: "No critical issues found."
- Cite `file:line` and explain the impact, not just the symptom.

## 7. Sub-agents

- **0** for tiny or docs-only PRs.
- **1** for focused PRs under ~300 changed lines.
- More (2-4) only for large cross-cutting PRs, split by area (auth/security, edge runtime, data layer).
