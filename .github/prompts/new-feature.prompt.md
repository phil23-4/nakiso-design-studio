---
mode: 'agent'
description: 'Scaffold a new feature folder with types, TanStack Query hooks, and a Tailwind UI component'
---
Create a new feature in `src/features/${input:featureName}/` following all rules in `.github/copilot-instructions.md`:

1. **`types.ts`**: Define TypeScript interfaces for the feature's data models and API payloads.
2. **`api.ts`**: Create typed async functions using our base client in `src/lib/api.ts`.
3. **`queries.ts`**: Create a `queryKeys` factory and custom TanStack Query v5 `useQuery` / `useMutation` hooks.
4. **`${input:featureName}View.tsx`**: Create a responsive Tailwind component that consumes the hooks and renders loading, error, and empty states.

After generating the files, run `npx tsc --noEmit` to verify there are no type errors.
