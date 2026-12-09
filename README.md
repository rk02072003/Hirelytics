# Hirelytics

Hirelytics is a candidate assessment and hiring-analytics interface. It guides candidates from resume upload through coding, behavioral, and rapid-fire assessments, while providing HR dashboards for reviewing results.

## Architecture

The project is a **Next.js 16** application using the App Router, React, TypeScript, and Tailwind CSS.

- `app/` contains route-level screens and flows: login, resume upload/review, assessment onboarding, coding and behavioral assessments, outcomes, and candidate/HR dashboards.
- `components/` contains reusable UI and experience primitives, including cards, buttons, loaders, toast notifications, timer display, and the Monaco editor wrapper.
- `lib/` holds shared application logic: assessment question/problem data, scenario generators, Zustand client state, animation definitions, API helpers, and the Supabase client.
- `app/candidate-dashboard/[id]` and `app/hr-dashboard/[id]` support detail views keyed by candidate ID.

## Key integrations

- **Zustand** manages client-side assessment state.
- **Supabase** is configured as the backend client.
- **Monaco Editor** powers code-entry experiences.
- **Recharts** supports dashboard visualizations.
- **Framer Motion** provides UI transitions and animation.

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Useful commands

```bash
npm run lint
npm run build
npm start
```
