
# ZIP 4 — UI & Integration Layer (Next.js App Router + A2 server layer)

This package wires the Core (ZIP 1), DocuSign (ZIP 2), and Jotform (ZIP 3) layers into a
working Next.js app experience.

## What you get
- Next.js App Router UI that renders the provider component
- Provider Factory (client-side) selecting provider by server-exposed config
- API routes bridging to server modules (no secrets leak)
- Environment-based logging levels surfaced to client logger
- Error boundary page

## Environment
Add to your `.env` at the root of the combined project:

```env
# Select which provider the UI should use
PROVIDER=jotform # or docusign

# Client log level (non-secret)
PUBLIC_LOG_LEVEL=debug
```

## Start
1) Merge ZIP 1, ZIP 2, ZIP 3, then this ZIP into the same project root.
2) Run `npm run dev` and open http://localhost:3000
