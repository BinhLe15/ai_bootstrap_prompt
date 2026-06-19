---
id: playbook.project-bootstrap
title: Project Bootstrap
version: 0.1.0
tags: [bootstrap, onboarding, governance, ai-dlc]
---

# Project Bootstrap

## Use Cases

- Initialize a new greenfield project.
- Onboard an existing codebase.
- Reset context for a new AI agent.
- Establish AI-DLC governance and project memory.

## Inputs

- Bootstrap Prompt V5
- Active engineering profiles
- Existing codebase, if any
- Product and technical constraints

## Greenfield Flow

1. Detect that no meaningful source code or architecture exists.
2. Ask discovery questions.
3. Capture stack, product scope, constraints, deployment target, and quality expectations.
4. Propose the governance baseline.
5. Create governance files after approval or explicit initialization instruction.
6. Start the first feature using the generated project memory.

## Existing Project Flow

1. Detect existing code, modules, APIs, schemas, or business logic.
2. Analyze repository structure, framework, dependencies, configuration, build system, and infrastructure.
3. Infer architecture, module boundaries, domains, APIs, data layer, tests, integrations, and risks.
4. Generate a Project Discovery Report.
5. Wait for approval or corrections.
6. Generate governance files from code reality after approval.
7. Continue daily work from `.ai/project-summary.md`.

## Generated Governance

Use templates from `templates/governance/` to create:

- `docs/requirements/requirements.md`
- `docs/requirements/backlog.md`
- `docs/architecture/architecture.md`
- `docs/architecture/adr.md`
- `docs/architecture/api-contracts.md`
- `.ai/constitution.md`
- `.ai/project-summary.md`
- `.ai/engineering-notes.md`
- `.ai/risk-register.md`
- `.ai/technical-debt.md`
- `.ai/lessons-learned.md`

## Completion Criteria

- Project type is explicitly identified.
- Active profiles are declared.
- Existing projects have an approved discovery report before governance generation.
- Governance files exist and match project reality.
- `.ai/project-summary.md` is usable as the primary entry point for future AI agents.
