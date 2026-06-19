# AI Bootstrap Prompt

A reusable prompt, skill, playbook, and preset collection for setting up AI assistants around an AI-driven Development Life Cycle (DLC).

The repository is organized around a platform-neutral core first, then adapters for specific AI tools.

## Structure

```txt
docs/       Guides and concepts for using the project.
prompts/    Reusable prompt blocks grouped by purpose and lifecycle stage.
skills/     Structured agent skills with instructions, references, and scripts.
playbooks/  End-to-end workflows that combine prompts and skills.
presets/    Ready-to-use bundles for different user/team profiles.
adapters/   Tool-specific packaging for Codex, Cursor, Claude Code, and generic assistants.
registry/   Machine-readable indexes for prompts, skills, playbooks, and presets.
schemas/    JSON schemas for validating repository metadata.
examples/   Example setups and workflows.
tools/      Local scripts for validation, indexing, and adapter generation.
```

## Recommended Flow

1. Pick a preset from `presets/`.
2. Read the matching guide in `docs/guides/`.
3. Use playbooks from `playbooks/` for common development workflows.
4. Extend prompts and skills from `prompts/` and `skills/`.
5. Generate or copy adapter files from `adapters/` into your AI tool.

## Status

This repository is currently a starter scaffold. Prompt and skill content will be added incrementally.
