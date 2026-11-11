# Webhook lookup and conditional routing

This synthetic blueprint receives a customer field, makes a mocked HTTP lookup and selects active/inactive routing branches. worker.ts is unchanged compiler output. On 11 November 2026 it was compared byte for byte with current production-source compiler output and matched.

Run npm ci and npm test in this directory. The tests verify routing and outbound request mapping with mock responses, webhook authentication, disabled replay access, and the recorded report signature. They make no real API calls.

replay-cases.json is the Studio replay input. The signed replay-report.json was requested from production Studio using this public blueprint and these mocks. issuer-public-key.pem is the public key retrieved from Studio, not a private signing key. Verify the key independently at https://studio.decommission.dev/api/verification-key before relying on provenance; a key stored alongside a report is not an independent trust anchor.

The report proves agreement for the recorded mocked cases. Local tests exercise the checked-in Worker separately. No live Make run, CRM integration, latency comparison or production cutover is claimed.

For optional deployment, read DEPLOYMENT.md. The example destination is a placeholder; adapt and independently validate a real integration before deployment. Cloudflare/API costs and external actions can occur after deployment.

## Readiness and client handover

Run `node dc-readiness.cjs` to inspect local configuration. A fresh clone will report a missing customer account until you configure your own; this is expected and does not stop the mocked tests. The checker makes no network requests and does not read .env or validate live credentials.

[HANDOVER.md](HANDOVER.md) covers operating responsibilities, isolated live testing, cutover and rollback, with an agency document template. The existing Worker, blueprint and signed replay evidence have not been changed by this documentation and tooling update. Agency labels or branding do not alter the report signature.
