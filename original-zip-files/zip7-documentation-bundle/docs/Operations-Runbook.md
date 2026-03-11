
# Operations Runbook
- **Health**: Check pod logs, replica count, and ingress routing.
- **Secrets**: Rotated via Kubernetes Secret updates.
- **Scaling**: Modify replicas in Helm values or HPA.
- **Incidents**: Use circuit breaker metrics and server logs for diagnostics.
