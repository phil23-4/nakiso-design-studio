# Project Guidelines — Nakiso Design Studio

## Tech Stack
- **Core**: React 19 + TypeScript (Strict mode) + Vite
- **Styling**: Tailwind CSS v4 (use semantic tokens in `src/index.css`; avoid arbitrary hex values)
- **Server State**: TanStack Query v5 (`@tanstack/react-query`)
- **Icons**: Lucide React (`lucide-react`)

## Verification Commands
Run these via terminal before marking any task complete:
- Type-check: `npx tsc --noEmit`
- Lint: `npm run lint`
- Build: `npm run build`

## Architecture & Folders
- `src/components/ui/` — Reusable, stateless UI primitives
- `src/components/layout/` — Persistent layout shells (Navbar, Footer)
- `src/features/<feature-name>/` — Feature-specific components, hooks, and API functions
- `src/lib/` — Base fetch client (`api.ts`), query client (`query-client.ts`), and helpers (`utils.ts`)

## React & TypeScript Rules
- Use functional components with named exports (`export function UserCard()`), never default exports.
- Never use `any`. Define explicit `interface` types for all component props and API responses.
- Access Vite environment variables strictly via `import.meta.env.VITE_*`.
- Use `@/` path aliases (mapped to `src/`) instead of deep relative imports.

## TanStack Query Rules (v5)
- Never fetch server data inside `useEffect`. Wrap queries and mutations in custom hooks inside the feature folder.
- Use object syntax strictly (`useQuery({ queryKey: [...], queryFn: ... })`).
- Always handle `isPending` and `isError` states in UI components.

## Nakiso Brand & UI Tone
- Design with an **editorial luxury interior studio** aesthetic: generous padding (`py-20 md:py-32`), subtle hairline borders (`border-sand`), and warm neutral surfaces (`bg-alabaster`, `bg-linen`, `text-obsidian`).
- Pair serif headings (`font-editorial tracking-tight`) with clean sans-serif body copy (`leading-relaxed`).
- Keep animations calm and architectural (`transition-all duration-500 ease-out`).

## Strict Boundaries
- Do NOT modify `vite.config.ts`, `tsconfig.json`, or `package.json` without asking first.
- Do NOT install new npm packages without explicit approval.
