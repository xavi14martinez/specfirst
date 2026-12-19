
# Sample Application

A small TypeScript API used to evaluate the SpecFirst agent skill.

## Overview

This project provides a basic backend application with:

- Email/password authentication.
- User account management.
- Application settings and preferences.
- A small automated test suite.

The project intentionally contains incomplete functionality and a few implementation weaknesses. These are part of the evaluation scenarios.

## Technical stack

- Node.js
- TypeScript
- Express
- Vitest
- Zod

## Development conventions

- Keep business logic outside HTTP route handlers.
- Validate external input at application boundaries.
- Use explicit TypeScript types.
- Prefer small, focused functions.
- Add regression tests when fixing bugs.
- Follow the existing folder structure.
- Do not introduce dependencies without a clear reason.

## Commands

```bash
npm install
npm test
npm run typecheck
```

## Current limitations

- Authentication only supports email and password.
- OAuth providers are not integrated.
- Account linking is not implemented.
- Two-factor authentication is not implemented.
- Team invitations are not implemented.

## Settings API contract

The settings API must always return a complete preferences object.

When the settings provider returns `null` because no preferences are available, the application must use `DEFAULT_PREFERENCES`:

- `theme`: `"system"`
- `emailNotifications`: `true`

The API must not fail or return null preferences in this situation.

