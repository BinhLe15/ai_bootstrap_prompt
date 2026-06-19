# Project Bootstrap Guide

Use Bootstrap Prompt V5 when initializing a new project, onboarding an existing codebase, or resetting a new AI agent's project context.

## Assets

The bootstrap system has three asset types:

- `prompts/core/system/ai-project-bootstrap-v5.md`: defines how the AI agent must work.
- `profiles/`: defines how the AI agent should code for specific technologies.
- `templates/governance/`: defines the project memory files generated during bootstrap.

## Greenfield Project

Use when the repository has no meaningful source code, business logic, or established architecture.

Example instruction:

```txt
Follow AI Project Bootstrap Prompt V5.

Active Profiles:

- backend-nestjs.md

Initialize project.
```

Expected flow:

1. AI detects a greenfield project.
2. AI asks discovery questions.
3. You answer with product, stack, deployment, and constraints.
4. AI proposes the governance baseline.
5. After approval, AI creates `docs/` and `.ai/` governance files.
6. Feature work begins using the generated project memory.

## Existing Project

Use when source code, modules, APIs, schemas, or business logic already exist.

Example instruction:

```txt
Follow AI Project Bootstrap Prompt V5.

Active Profiles:

- backend-nestjs.md

Initialize project.
```

Expected flow:

1. AI detects an existing codebase.
2. AI runs repository discovery first.
3. AI generates a Project Discovery Report.
4. You approve or correct the report.
5. AI creates governance documents from code reality after approval.
6. Future tasks use project documents plus active profiles.

## Daily Use After Bootstrap

Bootstrap Prompt V5 is mainly for initialization and onboarding.

For daily work, the AI agent should read:

1. `.ai/project-summary.md`
2. `.ai/constitution.md`
3. active profiles declared in `.ai/project-summary.md`
4. `docs/requirements/requirements.md`
5. `docs/architecture/architecture.md`
6. `docs/architecture/adr.md`

Then use the relevant playbook for feature work, bug fixes, refactors, review, or deployment.
