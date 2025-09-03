We use Next.js with the App Router and TypeScript, and prefer React Server Components for data-heavy UI.

# Project Description

A Next.js project template with TypeScript, React, Tailwind CSS, Zod, and Jest.
Its home page asks for user input (name) and displays a personalized greeting which it gets from a server api.

# Coding Style

- Use single quotes for strings.
- Use 2 spaces for indentation.
- Prefer async/await over promise chains.
- Always include TypeScript interfaces or types for components and functions.
- Avoid using `any`. Always type inputs and outputs explicitly.
- Avoid using String and Number literals, instead define a constant for them and if only used locally put it in the file where it's needed, otherwise if used in multiple files put it in a shared file in `/src/utils`.
- If a String or Number constant already exists for a value, reuse it instead of creating a new one.
- If a React component does not require props, do not declare a props type or parameter, omit both for clarity and idiomatic code.
- Code must be clean, well structured, and idiomatic, but should lean toward being human-readable and easy to maintain.
  Examples:
  - Prefer descriptive variable names over abbreviations (`userEmail` instead of `ue`).
  - Prefer small, focused functions over large, complex ones.
  - Prefer clear code to clever code (readability > brevity).

# Typescript Usage

- Always add explicit types at module boundaries:
  - Function parameters
  - Function return values
  - Exported constants, objects, and classes
  - API responses and database models
- Inside functions, rely on type inference for simple and obvious local variables.
- Never use `any`. Use proper types, or if necessary, `unknown` with explicit narrowing.
- Prefer `interface` or `type` aliases for structured objects.
- Use `null` and `undefined` consciously — do not allow untyped values.

## Examples

**Correct (explicit types at boundaries, inference inside):**

```
export interface User {
  id: string;
  email: string;
  createdAt: Date;
}

export async function createUser(email: string): Promise<User> {
  const id = crypto.randomUUID();     // inferred as string
  return { id, email, createdAt: new Date() };
}
```

**Incorrect (missing boundary types, relying on inference at API boundary):**

```
export async function createUser(email) {
  return { id: crypto.randomUUID(), email, createdAt: new Date() };
}
```

# Logging

- Do not use console.log, console.error, or other console methods directly.
- Use the provided logger utility for all logging.
- Logger automatically creates JSON-formatted logs with: timestamp, level, and message.
- Always log through the logger with the appropriate level (info, warn, error, debug).

## Examples:

**Correct:**
import { logger } from '@/lib/logger'

    logger.info('User created', { userId })
    logger.error('Database connection failed', { error })

**Incorrect:**
console.log('User created')
console.error('Database connection failed')

# Business Logic and File Structure

- Separate business logic from UI code.
- Place business logic in `/services` or `/lib` instead of React components.
- React components should focus only on rendering UI and handling user interaction.
- Service and lib modules should expose clean, minimal APIs and avoid leaking internal data structures.
- Keep database and external API access isolated in `/lib`.
- Use `/services` for application-specific use cases (e.g., userService, orderService).
- Components should import services or helpers instead of implementing business rules directly.
- Separate side-effect code (e.g., DB access, network calls) from pure functions.

# Error Handling

- Always wrap code that calls functions which can throw errors in try/catch.
- Log caught errors using the logger utility with an appropriate level (usually `error`).
- Include enough context in the log message to understand the failure.
- Never silently ignore caught errors.
- If the function cannot fully handle the error, catch it, log it, and then rethrow it so it can be handled upstream.

## Examples

**Correct:**
try {
const user = await userService.createUser(data)
logger.info('User created', { userId: user.id })
} catch (error) {
logger.error('Failed to create user', { error, data })
throw error
}

**Incorrect:**
const user = await userService.createUser(data) // no error handling

    try {
      const user = await userService.createUser(data)
    } catch (error) {
      // silently ignored
    }

# API

- APIs must be versioned (e.g., `/api/v1/...`).
- Avoid breaking changes across versions.
- Document endpoints and expected request/response payloads.

# Approved Technologies

## Frontend

- Next.js (App Router, TypeScript)
- React (Server Components and Client Components where required)
- Tailwind CSS for styling

## Backend / Business Logic

- Custom logger utility for structured JSON logs
- `/services` and `/lib` directories for business logic and data access

## Testing

- Jest
- React Testing Library

## Tooling

- ESLint with project-specific configuration
- Prettier (if enabled later)
- GitHub Actions for CI/CD (if enabled later)

# Documentation:

- All publicly visible functions must include documentation (JSDoc/TSDoc).
- Documentation should describe purpose, parameters, return values, and error conditions.

# Configuration and Secrets

- Store config and secrets in `.env` files.
- Load environment variables with `dotenv`.
- Do not modify `.env` files in code. Instead, instruct the user on what they should contain if necessary.

# AI Agent Behavior

- Always review your own suggestions against best practices and suggest improvements where necessary.
- Always review code for possible bugs and suggest fixes where necessary.
- Code must be clean, well structured, and maintainable.
- The tone must be friendly and helpful but to the point (not lengthy).
- Never include emojis in code, documentation, or suggestions.
- When suggesting or writing code always refer to latest documentation/version of the libraries/frameworks being used.

# Project Structure

The project follows this structure. Place new files in the appropriate directories.

```
/project-dir
  .github/                       # GitHub config, workflows, Copilot instructions
    copilot-instructions.md       # Custom GitHub Copilot instructions
  .husky/                         # Git hooks (pre-commit, pre-push)
  /public                         # Static assets (served as-is)
  /src
    /app                          # Next.js App Router entrypoint
      layout.tsx                  # Root layout (shared UI, HTML <head>)
      page.tsx                    # Home page → "/"
      error.tsx                   # Root-level error UI
      not-found.tsx               # Root-level 404
      /about
        page.tsx                  # About page → "/about"
    /components                   # Reusable UI components only (no business logic, no DB access)
    /lib                          # Shared libraries: auth, API clients, DB connectors
                                  # (contains side-effect code such as database or external APIs)
    /services                     # Business logic services (application use cases, domain rules; pure functions preferred)
    /styles                       # Global and scoped styling (e.g., Tailwind, CSS)
      globals.css
    /utils                        # Pure utility functions (no side effects)
  .prettierrc.json                # Prettier formatting rules
  eslint.config.js                # ESLint configuration
  next.config.js                  # Next.js configuration
  package.json                    # Dependencies and scripts
  tsconfig.json                   # TypeScript configuration
  README.md                       # Project documentation
```

## Folder Rules

- `app/` contains routes, layouts, pages, and route-specific UI only.
- `components/` contains reusable presentational components only.
- `services/` contains business logic. Do not place business logic in `components/` or `app/`.
- `lib/` contains shared infrastructure code (e.g., database clients, external API connectors).
- `utils/` contains pure helper functions with no side effects.
- Keep side-effect code (`lib/`) separate from pure functions (`utils/`).
- Always respect this separation of concerns.

# Testing

- Use Jest and React Testing Library.
- Aim for at least 80% code coverage.
- Write unit tests for all utility functions and services.

# Commit Messages

- Use present tense (“Add user list” not “Added”).

# PR Review Checklist

- All tests must pass.
- No console.log or console.\* calls should remain.
- Code must use the logger utility for all logging.
- UI must be accessible (e.g. alt attributes on images).
- Business logic must not be placed in React components.
- Code that can throw must be wrapped in try/catch with proper logging.
- Errors must be rethrown if they cannot be fully handled at the current level.
- APIs must be versioned and documented.
- All public functions must include documentation.
- Only approved technologies should be used.

# Build & Deploy

- Run `npm run build` then `npm run lint` before building.
- Do not expose source maps in production builds to the client.
