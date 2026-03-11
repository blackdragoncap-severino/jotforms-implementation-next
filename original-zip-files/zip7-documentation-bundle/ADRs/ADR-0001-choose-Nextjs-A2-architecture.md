
# ADR-0001: Choose Next.js App Router with Dedicated Server Layer (A2)

## Context
We require a full-stack framework with first-class API routing and simple deployment.

## Decision
Use Next.js App Router with an internal server layer to separate provider logic.

## Consequences
- Simpler developer experience
- Clear boundary between UI and secret-bearing backend logic
- Easy containerization and deployability
