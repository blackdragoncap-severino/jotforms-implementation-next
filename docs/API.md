
# API Endpoints

## GET /api/config
Returns the active provider and public log level used by the client.

## POST /api/docusign/envelopes
Body: { signer, subject, message }
Returns: { envelopeId }

## POST /api/docusign/recipient-view
Body: { envelopeId, signer }
Returns: { url }

## POST /api/jotform/forms
Body: { signer }
Returns: { formId, url }
