---
name: project-bootstrap
description: Use when initializing a greenfield project, onboarding an existing codebase, creating AI-DLC governance documents, generating project memory, or resetting a new AI agent's project context from Bootstrap Prompt V5.
---

# Project Bootstrap

## Core Rule

Apply `prompts/core/system/ai-project-bootstrap-v5.md`.

Never create governance documents for an existing codebase before discovery report approval.

## Workflow

1. Detect project type.
2. If greenfield, ask discovery questions and propose the governance baseline.
3. If existing, analyze repository structure, stack, architecture, domains, APIs, data layer, tests, integrations, and risks.
4. Produce the required proposal or Project Discovery Report.
5. Wait for approval when the change is significant or when onboarding an existing codebase.
6. Generate governance files from `templates/governance/`.
7. Copy selected engineering profiles from `profiles/` into `.ai/profiles/`.
8. Update `.ai/project-summary.md` with active profiles and current project state.

## Context Loading

After bootstrap, load these files first for daily work:

1. `.ai/project-summary.md`
2. `.ai/constitution.md`
3. active profiles declared in `.ai/project-summary.md`
4. `docs/requirements/requirements.md`
5. `docs/architecture/architecture.md`
6. `docs/architecture/adr.md`

Resolve conflicts using the priority order defined in Bootstrap Prompt V5.

## Outputs

For greenfield projects, produce governance documents after discovery.

For existing projects, produce a Project Discovery Report first, then generate governance documents only after approval.
