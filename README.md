# Dance Factory

Official website and digital landing page for **Dance Factory**, an urban dance academy in Rho founded by Marco Stra.

## Tech Stack

- **Framework**: [TanStack Start](https://tanstack.com/start) (SSR + Nitro)
- **Routing**: [TanStack Router](https://tanstack.com/router)
- **UI & Components**: [React 19](https://react.dev/), [shadcn/ui](https://ui.shadcn.com/), [Lucide React](https://lucide.dev/), [Sonner](https://sonner.emilkowal.ski/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Data Fetching**: [TanStack React Query](https://tanstack.com/query)
- **Build Tool**: [Vite](https://vitejs.dev/)

## Getting Started

### Prerequisites

- Node.js 24 LTS (24.x, as required by the package engines)
- npm (use the committed npm lockfile for reproducible installs)

### Installation

```bash
npm ci
```

### Development

```bash
npm run dev
```

The application will start on [http://localhost:8080](http://localhost:8080).

### Build

```bash
npm run build
```

### Quality Checks and Tests

- `npm run typecheck` — check application code and Vite/Vitest configuration without emitting files.
- `npm run lint` — run ESLint.
- `npm run format:check` — check formatting without modifying files.
- `npm test` — run Vitest in watch mode.
- `npm run test:run` — run the test suite once.
- `npm run check` — run type checking, lint, formatting checks, tests, and the production build.

The production build is a local verification step, not proof of deployment compatibility or readiness.
Validate the target host's Node runtime, server configuration, and environment variables before deployment.
