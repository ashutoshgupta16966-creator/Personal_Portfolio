# Backend

This directory is reserved for future backend services (for example, an Express or FastAPI server for contact form submissions, API routes, or AI integrations).

## Current Status

This portfolio is currently a **static frontend-only** React + Vite application located in `../frontend/`. There are no existing server entry files, API routes, controllers, models, middleware, upload folders, `requirements.txt`, or `.env` files in this repository yet (the contact form runs client-side).

When adding a backend service later:
- Place server entry files, routes, controllers, models, middleware, and backend dependency manifests (`package.json` / `package-lock.json` or `requirements.txt`) inside this `backend/` directory.
- Keep secrets in a local `backend/.env` file (never commit it) and document required variable names in `backend/.env.example`.
- If the backend serves the production frontend build, point its static directory to `../frontend/dist`.
