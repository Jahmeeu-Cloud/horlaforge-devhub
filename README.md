# HorlaForge Developer Hub

The developer portal for **HorlaForge** — a self-service platform for modern engineering teams.

HorlaForge Developer Hub is built on [Backstage](https://backstage.io) and provides the foundation for a unified developer experience across service ownership, software templates, documentation, and delivery workflows.

## Project status

HorlaForge Developer Hub is a working prototype of the HorlaForge Internal Developer Platform (IDP).

### Implemented and validated

- **Software Catalog:** Centralized service discovery and ownership metadata.
- **Golden Path Templates:** A Backstage Software Template for generating Node.js services.
- **GitHub Publishing:** Automated publishing of generated services to existing GitHub repositories.
- **Catalog Registration:** Automatically registers generated services in the Backstage Software Catalog.
- **Service Starter:** Generated Node.js application with a health endpoint, automated tests, and a non-root Docker image configuration.
- **GitHub Integration:** Configured for repository access through an environment-provided GitHub token.

### Planned enhancements

- Verify automatic association of generated services with the HorlaForge System.
- Improve catalog metadata and discoverability.
- Integrate with HorlaForge CI/CD and GitOps workflows.
- Expand golden paths to additional service technologies.
- Add centralized documentation and operational visibility.

The platform is being implemented and validated incrementally.


## Technology

- Backstage
- React and TypeScript
- Node.js
- Yarn 4
- GitHub integration
- TechDocs

## Repository structure

```text
horlaforge-devhub/
├── packages/
│   ├── app/          # Backstage frontend
│   └── backend/      # Backstage backend
├── plugins/          # Custom Backstage plugins
├── examples/         # Example catalog entities and templates
├── app-config.yaml   # Local application configuration
└── app-config.production.yaml
```

## Local development

### Prerequisites

- Node.js 24
- Corepack
- Yarn 4.13.0

### Install dependencies

```bash
yarn install
```

### Start the developer portal

```bash
yarn start
```

The local frontend is available at `http://localhost:3001`, with the backend at `http://localhost:7007`.

### Validate the TypeScript project

```bash
yarn tsc
```

### Build the complete repository

```bash
yarn build:all
```

## Configuration and security

- Keep access tokens, credentials, and secrets outside source control.
- Use environment variables for sensitive configuration.
- Guest authentication is intended for local development only.
- Production authentication, database configuration, and deployment security must be configured before production use.

## Scope

HorlaForge V1 is a conventional Internal Developer Platform. AI agents, MCP integrations, and AI-powered automation are explicitly outside the scope of this release.

## Product

**HorlaForge — A self-service platform for modern engineering teams.**

Maintained by [CloudWithHorla](https://github.com/Jahmeeu-Cloud).
