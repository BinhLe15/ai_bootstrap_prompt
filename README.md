# AI Bootstrap Prompt

A reusable prompt, skill, playbook, and preset collection for setting up AI assistants around an AI-driven Development Life Cycle (DLC).

The repository is organized around a platform-neutral core first, then adapters for specific AI tools.

## Structure

```txt
docs/       Guides and concepts for using the project.
prompts/    Reusable prompt blocks grouped by purpose and lifecycle stage.
skills/     Structured agent skills with instructions, references, and scripts.
profiles/   Technology-specific engineering standards copied into `.ai/profiles/`.
playbooks/  End-to-end workflows that combine prompts and skills.
presets/    Ready-to-use bundles for different user/team profiles.
adapters/   Tool-specific packaging for Codex, Cursor, Claude Code, and generic assistants.
registry/   Machine-readable indexes for prompts, skills, playbooks, and presets.
schemas/    JSON schemas for validating repository metadata.
templates/  Governance document templates for bootstrapped projects.
examples/   Example setups and workflows.
tools/      Local scripts for validation, indexing, and adapter generation.
```

## Recommended Flow

1. Start with `prompts/core/system/ai-project-bootstrap-v5.md`.
2. Pick active engineering profiles from `profiles/`.
3. Follow `playbooks/project-bootstrap.md` for greenfield or existing projects.
4. Generate governance documents from `templates/governance/`.
5. Continue daily work with project files, active profiles, and playbooks.

## Status

This repository is currently a starter scaffold. Prompt and skill content will be added incrementally.
