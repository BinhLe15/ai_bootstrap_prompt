# Backend NestJS Profile

## Purpose

Define default engineering standards for NestJS backend projects.

## Applies To

- Runtime: Node.js
- Framework: NestJS
- Language: TypeScript
- Typical architecture: Modular monolith

## Architecture Standards

- Prefer modular monolith before microservices unless scaling or ownership requires service extraction.
- Keep module boundaries explicit.
- Keep controller, service, DTO, entity, repository, and integration concerns separated.
- Put cross-cutting concerns in shared infrastructure modules only when reuse is proven.
- Avoid circular dependencies between modules.

## API Standards

- Use DTO-first request and response contracts.
- Validate input at the boundary.
- Keep public API changes behind approval gates.
- Document public API changes in `docs/architecture/api-contracts.md`.

## Data Standards

- Use migrations for schema changes.
- Treat database schema changes as approval-gated.
- Keep transaction boundaries explicit.
- Avoid leaking ORM entities directly through public API responses.

## Testing Standards

- Add unit tests for domain and service logic.
- Add integration tests for module boundaries and persistence behavior.
- Add E2E tests for critical user-facing API flows.
- Add regression tests for bug fixes.

## Documentation Standards

- Architecture changes update `docs/architecture/architecture.md`.
- Technical decisions update `docs/architecture/adr.md`.
- Technical debt updates `.ai/technical-debt.md`.
