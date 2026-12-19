---
applyTo: "src/**/api.ts"
---
# API Layer Guidelines

- Every exported function must have explicit parameter types and a `Promise<T>` return type.
- Never catch and swallow errors silently; throw typed error objects so TanStack Query's `isError` and `error` states trigger properly.
- Keep API functions pure—do not import React hooks or UI state here.
