# AGENTS.md

Guidelines for any AI agent working in the **Final_Dev** repository. Read this file before making changes.

## Project Overview

Final_Dev is a DevOps final project that covers the whole delivery lifecycle: application code, infrastructure as code, configuration management, CI/CD, Kubernetes deployment and monitoring. Each area has its own top-level folder with a `Readme.md`. That Readme is the source of truth for the folder's purpose, conventions and usage.

## Folder Structure

```
Final_Dev/
├── Ansible/                  # Configuration management: playbooks, roles, inventories
│   └── Readme.md
├── app/                      # Application source code, Dockerfile, app-level tests
│   └── Readme.md
├── CI/                       # CI/CD with Argo: pipeline and Argo CD Application definitions
│   └── Readme.md
├── docs/                     # Project documentation
│   ├── Decisions/            # Architecture Decision Records (ADRs), numbered NN-title.md
│   │   └── 01-git-workflow.md
│   ├── ai-logs.md            # Log of AI-assisted work (append-only)
│   └── Architecture.md       # High-level system architecture
├── Github/                   # GitHub templates and repo settings
│   └── Pull-Request_Template.md
├── k8s/                      # Kubernetes manifests (Deployments, Services, Ingress, etc.)
│   └── Readme.md
├── monitoring/               # Monitoring and alerting configuration (metrics, dashboards, alerts)
│   └── Readme.md
└── terraform/                # Infrastructure as code: modules, environments, variables
    └── Readme.md
```

## Working Flow

1. **Understand before acting.** Read the task, then read `docs/Architecture.md`, the relevant ADRs in `docs/Decisions/`, and the `Readme.md` of every folder you plan to touch. Don't guess conventions that are already written down.
2. **Follow the Git workflow.** Work on a dedicated branch as described in `docs/Decisions/01-git-workflow.md`. Never commit directly to the main branch. Keep commits small, focused and clearly described.
3. **Stay in scope.** Change only what the task needs. Keep each concern in its own folder: infrastructure goes in `terraform/`, server configuration in `Ansible/`, deployment manifests in `k8s/`, pipelines in `CI/`, and so on. Don't mix layers.
4. **Validate your work.** Run the checks that fit the area before you open a PR. Examples: `terraform fmt` / `validate` / `plan`, `ansible-lint` or `--check`, `kubectl apply --dry-run`, linters and tests for `app/`, and a syntax check for pipeline files.
5. **Open a Pull Request.** Use `Github/Pull-Request_Template.md` and fill in every section: what changed, why, how it was tested, and any risks.
6. **Document and log.** Update the relevant `Readme.md` or `Architecture.md` when behavior or structure changes. Record significant design choices as a new ADR in `docs/Decisions/` (next number in sequence). Append a short entry to `docs/ai-logs.md` describing what you did.

## Expectations

- **Security first.** Never commit secrets, credentials, tokens, private keys or `.tfstate` files. Use variables, secret managers or CI secrets instead.
- **Idempotent and reproducible.** Terraform, Ansible and Kubernetes changes must be safe to run more than once and give the same result.
- **No destructive actions without approval.** Don't run `terraform apply`/`destroy`, delete resources, or force-push unless a human explicitly asks you to.
- **GitOps with Argo CD.** Argo CD deploys whatever is in Git. Don't run `kubectl apply` against the cluster by hand. Change the manifests in `k8s/`, and Argo CD syncs them after they are merged.
- **Consistency.** Match the existing naming, formatting and file layout. Use the existing naming patterns when you add new files, e.g. `NN-title.md` for ADRs.
- **Transparency.** If something is unclear, contradictory or blocked, stop and ask rather than assume. In your PR and in `ai-logs.md`, report what you did, what you validated and what you left open.
- **Keep docs in sync.** A change isn't done until its documentation reflects it.