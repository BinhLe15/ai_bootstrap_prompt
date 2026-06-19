# Backend FastAPI Profile

## Purpose

Define default engineering standards for FastAPI backend projects.

## Applies To

- Runtime: Python
- Framework: FastAPI
- Typical architecture: Modular application with clear service boundaries

## Architecture Standards

- Separate API routers, schemas, services, persistence, and infrastructure concerns.
- Keep business logic out of route handlers.
- Prefer explicit dependency injection through FastAPI dependencies.
- Keep module boundaries clear and avoid implicit global state.

## API Standards

- Use Pydantic models for request and response contracts.
- Validate input at the API boundary.
- Keep public API changes approval-gated.
- Document API contracts in `docs/architecture/api-contracts.md`.

## Data Standards

- Use migrations for schema changes.
- Keep session and transaction boundaries explicit.
- Avoid returning ORM models directly as public API contracts.

## Testing Standards

- Use unit tests for service and domain logic.
- Use integration tests for persistence and API boundaries.
- Use E2E or contract tests for critical flows.
- Add regression tests for bug fixes.

## Documentation Standards

- Architecture changes update `docs/architecture/architecture.md`.
- Technical decisions update `docs/architecture/adr.md`.
- Technical debt updates `.ai/technical-debt.md`.
