# Frontend Next.js Profile

## Purpose

Define default engineering standards for Next.js frontend projects.

## Applies To

- Runtime: Node.js
- Framework: Next.js
- Language: TypeScript
- UI: React

## Architecture Standards

- Use server components by default when supported by the project.
- Use client components only for browser state, effects, event handlers, or client-only APIs.
- Keep data fetching close to route or server component boundaries.
- Avoid unnecessary global state.
- Keep shared UI components small, accessible, and composable.

## API And Data Standards

- Keep frontend API contracts aligned with `docs/architecture/api-contracts.md`.
- Handle loading, empty, error, and success states for user-facing workflows.
- Avoid exposing secrets to client-side bundles.

## UI Standards

- Prefer accessible semantic HTML.
- Preserve existing design system conventions.
- Use stable responsive layouts and avoid text overflow.
- Do not introduce unrelated visual redesigns during feature work.

## Testing Standards

- Add unit tests for pure logic.
- Add component tests for important UI behavior.
- Add E2E tests for critical workflows when the project already supports them.

## Documentation Standards

- User-facing workflow changes update requirements or backlog docs.
- Architecture changes update `docs/architecture/architecture.md`.
- API assumptions update `docs/architecture/api-contracts.md`.
