
# Architecture Overview

The system is a Next.js App Router application with a dedicated server layer (A2).
It integrates DocuSign (JWT + embedded recipient view) and Jotform (PDF upload + widget auto-detect),
with a shared resilience layer: circuit breaker, timeouts, and retries.

```mermaid
flowchart TD
  UI[Next.js UI] -->|/api/config| CFG[Config API]
  UI -->|/api/docusign/*| DS[DocuSign Server Layer]
  UI -->|/api/jotform/*| JF[Jotform Server Layer]
  DS -->|JWT + REST| DSDemo[DocuSign Demo API]
  JF -->|Files + Forms| JFApi[Jotform API]
```

## Key Components
- **Core Infra**: env, logger, retry, timeout, circuit breaker
- **Providers**: Jotform + DocuSign
- **UI**: Provider factory and embedded signing components
- **API Routes**: Next.js server functions calling server modules
