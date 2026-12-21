# Colist

Shared shopping lists. Monorepo: `apps/api` (NestJS) + `apps/web` (Vite SPA).

## Installation

1. Install [mise](https://mise.jdx.dev/getting-started.html) and activate it in your shell
2. `mise install` at the repo root (bun, node, terraform at pinned versions)
3. Install [Docker](https://docs.docker.com/get-docker/)
4. `bun install`
5. Copy every `.env.example` to `.env.development.local` next to it (root, `apps/api`, `apps/web`)
6. `bun run start:services` then `bun run dev`

Before committing, run `bun run fix`. See [CONTRIBUTING.md](CONTRIBUTING.md) for script conventions.

## Ports

Colist uses the `5xxx` range (voto-a-voto owns `4xxx`), locally and in production: both projects share one host, where an edge Caddy (owned by `heloineto/iac`) terminates TLS on 80/443 and proxies to the web on `5000`.

| Port Range | Service                     |
| ---------- | --------------------------- |
| 5000       | Web (Vite)                  |
| 5050-5099  | Frontend services           |
| 5100-5199  | Backend services (API 5100) |
| 5200-5299  | Databases (Postgres 5200)   |
| 5300-5399  | Testing (Postgres 5300)     |

## Deploy

Every push to `main` builds the `api` and `web` images and rolls the ECS service (`.github/workflows/main.yml`). CI here only pushes images and rolls the service, through the `colist-ecr-push` and `colist-deploy` roles.

The infra (EC2, ECS, SSM secrets, env vars, uploads bucket, DNS) lives in [`heloineto/iac`](https://github.com/heloineto/iac). Infra changes go through a PR there and are applied **before** the deploy that depends on them. Example: a new secret in the task definition. The iac apply registers the task definition, and the next deploy copies it with the new images.
