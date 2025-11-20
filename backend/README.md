# NutriSense API

Express + MongoDB service powering the AI nutrition recommender.

## Setup

1. `cp .env.example .env` and update `MONGODB_URI` with your MongoDB Atlas connection string.
2. `npm install`

## Scripts

- `npm run dev` – start with live reload.
- `npm test` – run Jest + supertest suite with coverage.

## API

`POST /api/recommendations`

```json
{
  "householdSize": 2,
  "budgetPerDay": 14,
  "cuisineBias": ["Mediterranean", "Latin"],
  "allergies": ["gluten"],
  "healthGoals": ["heart-health"],
  "pantryHighlights": ["lentils"],
  "preferredMealCount": 3
}
```

Response includes ranked `recommendations`, `insights` (micro-coaching) and `cadence` (weekly rhythm).
