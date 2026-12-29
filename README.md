# Spotless Facilities

Corporate website for Spotless Facilities Private Limited. Next.js, TypeScript, Tailwind CSS and shadcn/ui. Frontend only.

## Setup
Needs [Bun](https://bun.sh).

```bash
bun install
cp .env.example .env.local
bun run dev
```

Open http://localhost:3000.

## Scripts
| Script | Purpose |
|---|---|
| `bun run dev` | Development server |
| `bun run lint` | ESLint |
| `bun run typecheck` | TypeScript |
| `bun run build` | Production build |
| `bun run start` | Serve the build |

## Environment
| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public website address, used for SEO links |

## Documentation
[Project](docs/PROJECT.md) · [Design](docs/DESIGN.md) · [Architecture](docs/ARCHITECTURE.md) · [Rules](docs/RULES.md) · [Tasks](docs/TASKS.md)
