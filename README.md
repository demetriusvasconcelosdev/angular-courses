# Course Forms

Edit nested course modules and lessons with Angular reactive forms.

## Run locally

Use Node 24.18+. Run `npm install`, then `npm run api` and `npm run dev` in separate terminals.

The Vite development server forwards /courses to the included local SQLite service. It is intended for single-user experiments.

## Project structure

The editor uses typed courses and nested modules. The REST adapter in src/infrastructure owns network requests. The standalone API runs in a separate Node process.

## Verification

Run `npm run build` and test creating, editing and removing a course.
