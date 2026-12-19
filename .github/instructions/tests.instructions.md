---
applyTo: "**/*.{test,spec}.{ts,tsx}"
---
# Testing Guidelines (Vitest + React Testing Library)

- Use `describe`, `it`, and `expect` from `vitest`.
- Query elements by user-visible roles and text (`screen.getByRole`, `screen.getByText`) rather than `data-testid` or CSS classes.
- Wrap components that use TanStack Query in a fresh `QueryClientProvider` with `retry: false`.
- Mock network calls at the boundary (MSW or `vi.spyOn` on `src/lib/api.ts`), never mock React Query hooks directly.
