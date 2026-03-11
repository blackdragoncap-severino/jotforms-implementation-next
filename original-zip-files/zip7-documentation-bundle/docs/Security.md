
# Security
- Secrets are **only** provided via environment variables or Kubernetes Secrets.
- Never commit secrets to source control.
- Ensure HTTPS termination at the ingress.
- Restrict egress if possible (only DocuSign/Jotform endpoints).
- Consider JWT and API request signing between client and backend if needed.
