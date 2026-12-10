# Final_Dev

A complete DevOps final project that takes an application from source code to a monitored production deployment. It covers infrastructure as code, configuration management, CI/CD, Kubernetes and observability.

## Overview

The project shows the full delivery lifecycle:

1. **Build:** the application in `app/` is containerized.
2. **Provision:** cloud infrastructure is created with Terraform.
3. **Configure:** servers and tooling are configured with Ansible.
4. **Integrate & Deliver:** pipelines build and test every change, and Argo CD deploys it to the cluster using GitOps (Git is the source of truth).
5. **Run:** the application runs on Kubernetes.
6. **Observe:** metrics, dashboards and alerts track the system's health.

See [docs/Architecture.md](docs/Architecture.md) for the full architecture.

## Project Structure

```
Final_Dev/
├── Ansible/                  # Configuration management: playbooks, roles, inventories
├── app/                      # Application source code and Dockerfile
├── CI/                       # CI/CD pipeline definitions
├── docs/                     # Project documentation
│   ├── Decisions/            # Architecture Decision Records (ADRs)
│   ├── ai-logs.md            # Log of AI-assisted work
│   └── Architecture.md       # System architecture
├── Github/                   # GitHub templates (PR template)
├── k8s/                      # Kubernetes manifests
├── monitoring/               # Monitoring and alerting configuration
├── terraform/                # Infrastructure as code
├── AGENTS.md                 # Guidelines for AI agents working in this repo
└── README.md                 # This file
```

Each folder has its own `Readme.md` with details and usage instructions.

## Tech Stack

| Area                     | Tool                   |
|--------------------------|------------------------|
| Infrastructure as Code   | Terraform              |
| Configuration Management | Ansible                |
| Containerization         | Docker                 |
| Orchestration            | Kubernetes             |
| CI/CD                    | Argo (Argo CD, GitOps) |
| Monitoring               | _to be defined_        |
| Version Control          | Git & GitHub           |

## Getting Started

### Prerequisites

- Git
- Docker
- Terraform
- Ansible
- kubectl and access to a Kubernetes cluster
- Argo CD installed on the cluster (and the `argocd` CLI)
- Cloud provider credentials (configured locally, **never committed**)

### Quick Start

```bash
# 1. Clone the repository
git clone <repo-url>
cd Final_Dev

# 2. Provision infrastructure
cd terraform && terraform init && terraform plan && terraform apply

# 3. Configure servers
cd ../Ansible && ansible-playbook -i <inventory> <playbook>.yml

# 4. Deploy the application
#    Argo CD watches the k8s/ folder and syncs it to the cluster.
#    Push your changes to Git and Argo CD deploys them automatically.
argocd app sync <app-name>   # optional: trigger a manual sync
```

> See each folder's `Readme.md` for exact commands and variables.

## Workflow

- Development follows the Git workflow defined in [docs/Decisions/01-git-workflow.md](docs/Decisions/01-git-workflow.md).
- All changes go through a Pull Request using the [PR template](Github/Pull-Request_Template.md).
- Significant design decisions are recorded as ADRs in [docs/Decisions/](docs/Decisions/).
- AI agents must follow [AGENTS.md](AGENTS.md), and AI-assisted work is logged in [docs/ai-logs.md](docs/ai-logs.md).

## Documentation

| Document | Description |
|----------|-------------|
| [Architecture](docs/Architecture.md) | System design and components |
| [Decisions](docs/Decisions/) | Architecture Decision Records |
| [AI Logs](docs/ai-logs.md) | Record of AI-assisted changes |
| [AGENTS.md](AGENTS.md) | Rules and flow for AI agents |

## Author

Ori Molco: Final DevOps Project