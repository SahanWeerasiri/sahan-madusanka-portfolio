# 2. Hybrid Firestore and Static Seed Data Layer

Date: 2026-10-21

## Status

Accepted

## Context

The portfolio showcases projects, publications, experience items, and campus activities. The data needs to be easily updatable via a cloud CMS/database (Firebase Firestore) while remaining 100% resilient and functional when deployed without cloud credentials, running offline, or in local development.

## Alternatives Considered

1. **Pure Firestore Only:** Rely entirely on Firestore network calls.
   - *Cons:* App crashes or renders blank if Firebase credentials are missing, offline, or rate-limited.
2. **Pure Static JSON / TypeScript File Only:** Hardcode all project records in TypeScript.
   - *Cons:* Requires a new git commit and redeploy to add or edit a project.
3. **Hybrid Firestore with Static Seed Fallback:** Attempt Firestore fetch first; if empty, uninitialized, or failing, fall back transparently to embedded static seed data. Include a client-side database seeder.

## Decision

We chose **Alternative 3: Hybrid Architecture**:
- Defined TypeScript data types and offline seed content in `src/data/portfolioData.ts`.
- Implemented `fetchPortfolioData()` in `src/data/firestoreData.ts` to query collections (`projects`, `publications`, `experience`, `universityLife`).
- If collections are empty or unreachable, the frontend gracefully renders the static seed data.
- Provided a `seedPortfolioData()` utility that can write the initial static dataset into Firestore in a single atomic batch.

## Consequences

* **Positive:** Zero setup required for local development; fully functional preview even without environment variables; easy to migrate to live production Firestore by simply adding `.env.local` keys.
* **Negative:** Updates made in Firestore must be synchronized back to the static seed file if local development offline parity is desired.
