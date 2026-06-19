# DevOps AWS Profile

## Purpose

Define default engineering standards for AWS deployment and infrastructure work.

## Applies To

- Cloud: AWS
- Scope: infrastructure, deployment, operations, observability

## Infrastructure Standards

- Prefer infrastructure as code.
- Keep environment differences explicit.
- Avoid manual production changes unless they are documented emergency actions.
- Treat IAM, network, database, and secret-management changes as approval-gated.

## Deployment Standards

- Define pre-flight checks before deployment.
- Define rollback or mitigation steps before production release.
- Verify production health after deployment.
- Document deployment-impacting changes in `.ai/engineering-notes.md` or `docs/architecture/adr.md`.

## Security Standards

- Do not store secrets in repository documents.
- Store sensitive findings only under `.ai/private/`.
- Keep least-privilege access as the default.

## Observability Standards

- Include logs, metrics, and alerts for critical production flows.
- Document operational risks in `.ai/risk-register.md` when they are not security-sensitive.

## Validation

- Run relevant IaC validation and formatting tools.
- Confirm target account, region, and environment before changes.
- Require explicit approval for production-affecting operations.
