# Next.js Bootstrap

The purpose of this project is to provide a simple but good baseline for creating an application using Next.js with Typescript.

- Use this project to bootstrap other Next.js projects.
- Unmodified, it contains a simple greeting application consisting of a React page which takes a name and sends it to the server to receive back a greeting and an about page.
  - TypeScript is used everywhere.
  - It uses Next.js on the backend for APIs, rendering pages serverside and handling business logic.
  - React is used (by Next.js) for the frontend.
  - Tailwind is used for styling on the pages.
  - Zod is used for schema validation.
  - Jest is used for unit testing.
  - Supertest is used for HTTP api testing.
- It is intended to showcase/use some of the frameworks main features so that it can easily be modified or extended for other projects.
- This project is opinionated about libraries, coding style, patterns etc - these are enforced and configured via...
  - ESLint: For flagging errors and bugs.
  - Prettier: For auto fixing code format issues.
  - Husky: For running git pre commit and push hooks that check for errors.
  - Github Copilot instructions: For providing guidance to the Github Copilot agent so that it produces code that follows our pre-approved patterns and guidelines.
- After cloning this project, you will want to review and modify `.github/copilot-instructions.md` to reflect your own standards and project i.e.
  - Your project description and name.
  - Your own custom instructions, patterns, styles etc.

> You may want to keep everything below this. This and everything above can be removed once you have read any understood it.

# Instructions

## Development Setup (Visual Studio Code)

1. Install dependencies
1. From inside the project directory run `npm install`.
1. Install the following Visual Studio Code plugins:
1. ESLint
1. CSS IntelliSense extension
1. Prettier - Code formatter
1. Github Copilot (if you are going to use an AI agent)
1. Github Copilot Chat (as above)
1. Configure Prettier to format the code on save.
1. Open VS Code settings (Ctrl/Cmd + ,)
1. Search for “Format On Save” → enable it
1. Set default formatter to Prettier or if editing `settings.json` directly...

```
// .vscode/settings.json (inside your project)
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode"
}
```

# Running the Application

## Development

> With hot reload and error overlays on pages.

`npm run dev`

The app will be running and accessible on `http://localhost:3000`.

## Production

1. Build: `npm run build`
2. Start: `npm run start`

The app will be running and accessible on `http://localhost:3000`.

> Note: The port can be changed by using `npm run start -- -p 4000` or `PORT=4000 npm run start`. If running on wsl2 (Ubuntu on Windows), you will need to bind the app to `0.0.0.0` so add `-- --hostname 0.0.0.0` e.g. `npm run dev -- -p 4000 --hostname 0.0.0.0`

# Technical Information

## Github Copilot AI Agent configuration

This project includes a `.github` directory containing:

- **copilot-instructions.md**: Defines how GitHub Copilot assists with code generation, architecture, and best practices for this project. Update this file to match your project's context, tech stack, and conventions if you fork or reuse this template.

## Code Quality Automation

- **Linting & Formatting:** ESLint and Prettier enforce code style and catch errors.
- **Git Hooks:** Husky and lint-staged automatically run linting and formatting on staged files before each commit.
- **How it works:** When you commit code, lint-staged runs `prettier --write` and `eslint --max-warnings=0` on changed files. If any issues are found, the commit is blocked until they are fixed.

You can also run checks manually:

- Lint: `npm run lint`
- Format (check): `npm run format:check`
- Format (write): `npm run format`

## Project Structure

```
/nextjs-bootstrap
  .github/                       # GitHub config, workflows, Copilot instructions
    copilot-instructions.md       # Custom GitHub Copilot instructions
  .husky/                         # Git pre-commit/push hooks
  /public                         # Static assets (served as-is)
  /src
    /app
      layout.tsx                  # Root layout (shared UI, HTML <head>)
      page.tsx                    # Home page → "/"
      error.tsx                   # Root-level error UI
      not-found.tsx               # Root-level 404
      /about
        page.tsx                  # About page → "/about"
    /components                   # Reusable UI components (presentational only)
    /lib                          # Shared libraries: auth, API clients, DB connectors
    /services                     # Business logic services (application/domain use cases)
    /styles
      globals.css                 # Global styles (CSS, Tailwind, etc.)
    /utils                        # Pure utility functions (no side effects)
  .prettierrc.json                # Prettier code formatting rules
  eslint.config.js                # ESLint configuration
  next.config.js                  # Next.js configuration
  package.json
  tsconfig.json                   # TypeScript configuration
  README.md
```
