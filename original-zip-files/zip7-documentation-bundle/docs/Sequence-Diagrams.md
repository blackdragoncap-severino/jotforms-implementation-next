
# Sequence Diagrams

## DocuSign Embedded Signing
```mermaid
sequenceDiagram
  participant U as User
  participant UI as Next.js UI
  participant API as Next.js API (DocuSign)
  participant S as Server Layer (DocuSign)
  participant D as DocuSign Demo

  U->>UI: Click Start Signing
  UI->>API: POST /api/docusign/envelopes
  API->>S: createEnvelope()
  S->>D: JWT + Envelope Create
  D-->>S: envelopeId
  S-->>API: { envelopeId }
  API-->>UI: { envelopeId }
  UI->>API: POST /api/docusign/recipient-view
  API->>S: createRecipientView()
  S->>D: Recipient View URL
  D-->>S: { url }
  S-->>API: { url }
  API-->>UI: { url }
  UI->>U: Render Iframe (embedded signing)
```

## Jotform PDF Embed + Form Creation
```mermaid
sequenceDiagram
  participant U as User
  participant UI as Next.js UI
  participant API as Next.js API (Jotform)
  participant S as Server Layer (Jotform)
  participant J as Jotform API

  U->>UI: Click Start Signing
  UI->>API: POST /api/jotform/forms
  API->>S: uploadPdf()
  S->>J: Upload PDF
  J-->>S: { pdfUrl }
  API->>S: detectPdfWidget()
  S->>J: Probe Widgets / Metadata
  J-->>S: Available Widgets
  API->>S: createJotform()
  S->>J: Create Form (fields + widget)
  J-->>S: { formId, formUrl }
  S-->>API: { formId, url }
  API-->>UI: { url }
  UI->>U: Render Iframe (Jotform)
```
