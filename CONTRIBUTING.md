# Contributing

Contributions should keep the core content platform-neutral whenever possible.

## Guidelines

- Put reusable prompt blocks in `prompts/`.
- Put structured agent behavior in `skills/`.
- Put full workflows in `playbooks/`.
- Put tool-specific files in `adapters/`.
- Add or update registry entries when adding public content.
- Prefer small, composable files over large all-in-one prompts.

## Metadata

New prompts, skills, playbooks, and presets should include stable IDs, versions, tags, expected inputs, and expected outputs.
