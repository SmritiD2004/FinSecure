# FinSecure

FinSecure is a comprehensive financial security platform designed to provide robust tools for monitoring, investigating, and managing financial transactions and security threats. Built as a monorepo using modern web technologies, it includes an API server, a user dashboard, and shared libraries for seamless integration.

## Features

- **API Server**: A Node.js/Express backend providing RESTful APIs for data management and security operations.
- **Dashboard**: A React-based frontend for visualizing data, managing investigations, and generating reports.
- **Shared Libraries**: Reusable components for API clients, data validation, and database interactions.
- **Mockup Sandbox**: A development environment for prototyping UI components.
- **Database Integration**: Uses Drizzle ORM for type-safe database operations.

## Tech Stack

- **Backend**: Node.js, Express, TypeScript, Drizzle ORM, Pino (logging)
- **Frontend**: React, Vite, TypeScript, Tailwind CSS, Radix UI
- **Database**: Configurable via Drizzle (supports various SQL databases)
- **Build Tools**: pnpm (workspace management), esbuild, TypeScript
- **Development**: Prettier (code formatting)

## Project Structure

```
FinSecure/
├── artifacts/
│   ├── api-server/          # Backend API server
│   ├── finsecure-dashboard/ # React dashboard application
│   └── mockup-sandbox/      # UI prototyping environment
├── lib/
│   ├── api-client-react/    # React API client library
│   ├── api-spec/            # OpenAPI specifications
│   ├── api-zod/             # Zod schemas for API validation
│   └── db/                  # Database schema and utilities
├── scripts/                 # Utility scripts
├── package.json             # Root workspace configuration
├── pnpm-workspace.yaml      # pnpm workspace setup
└── tsconfig.base.json       # Base TypeScript configuration
```

## Installation

Ensure you have [pnpm](https://pnpm.io/) installed. This project requires pnpm for dependency management.

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd FinSecure
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Set up the database (if using a local database):
   - Configure your database connection in `lib/db/`.
   - Run migrations if applicable.

## Usage

### Development

1. **API Server**:
   ```bash
   cd artifacts/api-server
   pnpm run dev
   ```
   The server will start on the configured port (check `src/index.ts`).

2. **Dashboard**:
   ```bash
   cd artifacts/finsecure-dashboard
   pnpm run dev
   ```
   Open your browser to `http://localhost:5173` (default Vite port).

3. **Mockup Sandbox**:
   ```bash
   cd artifacts/mockup-sandbox
   pnpm run dev
   ```

### Building

To build all packages:
```bash
pnpm run build
```

To type-check the entire project:
```bash
pnpm run typecheck
```

## API Documentation

The API is documented using OpenAPI. Check `lib/api-spec/openapi.yaml` for the specification.

## Contributing

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-feature`.
3. Make your changes and ensure tests pass.
4. Run `pnpm run typecheck` and `pnpm run build` before committing.
5. Submit a pull request.

## License

This project is licensed under the MIT License. See the LICENSE file for details.