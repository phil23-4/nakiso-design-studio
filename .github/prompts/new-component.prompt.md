---
mode: 'agent'
description: 'Create a reusable, typed Tailwind UI primitive in src/components/ui/'
---
Create a new UI component named `${input:componentName}` in `src/components/ui/${input:componentName}.tsx`:

1. **Props**: Define an explicit `${input:componentName}Props` interface extending standard HTML attributes.
2. **Styling**: Use Nakiso semantic Tailwind tokens (`alabaster`, `linen`, `sand`, `terracotta`, `obsidian`) and accept an optional `className` prop merged via `cn()` from `@/lib/utils`.
3. **Export**: Use a named export (`export function ${input:componentName}(...)`).
4. **Accessibility**: Include proper ARIA attributes and keyboard focus states (`focus-visible:ring-2`).

Run `npx tsc --noEmit` after creating the file to verify types.
