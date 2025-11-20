# NutriSense — AI-Powered Affordable Nutrition

NutriSense is a full-stack MERN experience that transforms budgets, household constraints, and cultural cues into an actionable nutrition playbook. Unlike ad-hoc chatbot prompts, NutriSense layers affordability analytics, rhythm planning, and micro-coaching so every recommendation is grounded in the user's real-world constraints.

## Architecture

- `backend/` – Express API with recommendation engine, affordability scoring, MongoDB Atlas logging, and Jest tests.
- `frontend/` – Vite + React client with glassmorphism UI, cadence planning, and Vitest coverage.
- `Makefile` – helper targets for installing dependencies and running both test suites.

## Getting Started

```bash
make install-backend
make install-frontend
```

Create `backend/.env` (see `.env.example`) with your MongoDB Atlas URI and start both services:

```bash
cd backend && npm run dev
cd frontend && npm run dev
```

Run the entire test stack:

```bash
make test
```

## Why it feels different from a chatbot prompt

- **Budget-aware by design** – scoring weights household size multipliers and cost lanes before any AI narrative is produced.
- **Operational cadence** – the API emits weekly rhythm anchors to help people execute, not just imagine, their plan.
- **Micro-coaching** – each recipe carries swap suggestions derived from the user's pantry, budget, and biomarker goals.