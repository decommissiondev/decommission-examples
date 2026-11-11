# Deployment readiness and handover

Run `node dc-readiness.cjs` from this extracted project. This local check prints only check names and pass/fail status. It does not read .env, send requests or upload anything. It checks the Node version, required files, account configuration consistency and local Wrangler installation. It does not prove that secrets or remote bindings exist.

## Before deploying

1. Preserve the original signed ZIP separately. Verify its provenance before editing. Customer changes are not covered by the original signature.
2. Install dependencies and run `npm test`. The local authentication and disabled-replay tests do not execute external APIs. Review the signed replay evidence separately; mocked responses do not establish live parity.
3. Configure a dedicated test Worker name and customer account. Run `node dc-cloudflare.cjs` to check account access. Configure secrets directly with Cloudflare using the provided helper. Never paste secret values into this handover or support requests.
4. Review outbound destinations, API permissions, retention, quotas and optional R2 bindings. Use test credentials and test destinations for authenticated workflow execution.
5. Deploy to the separate test environment, then exercise representative cases with the customer's approval. Record results and expected downstream side effects. A passing local test is not production approval.

## Cutover and rollback

Record the existing Make scenario state, webhook routing, previous Worker deployment/version, configuration and responsible operator before cutover. Keep the previous source artifact available. Agree on failure thresholds and a rollback owner.

Pause ingress or use an agreed buffering mechanism before moving traffic. Avoid running both implementations against production write destinations. Reconcile in-flight requests before re-enabling either implementation. Test traffic must not create duplicate customer actions.

If rollback is needed, pause ingress, assess completed downstream writes, restore the previous route and known deployment using the customer's deployment tooling, and verify configuration before resuming. Restoring code does not undo API writes, payments, email or database changes. Reconcile those separately. Never replay failed records blindly.

## Operational evidence

Record timestamp, deployed version, HTTP status, affected module ID and a non-sensitive incident reference. Do not include payloads, credential values, authorization headers or stack traces in support exports. Optional private R2 failed-payload records may contain sensitive data and remain the customer's responsibility. Optional alerts contain only the metadata described in runtime/README.md.

## Agency handover template

Copy this section into your agency's branded document. Keep the DECOMMISSION issuer and original provenance files intact; agency branding does not alter the compiler's signature or imply independent certification.

- Agency / delivery owner:
- Client / project:
- Scenario name and original artifact reference:
- Scope delivered and excluded behavior:
- Customer repository and deployment owner:
- Test evidence and known gaps:
- Required secret names (never values):
- Operating costs, monitoring and retention owner:
- Cutover criteria and approval:
- Rollback owner and previous deployment reference:
- Customer acceptance date:

Store one handover per client/project in your own repository or document system. This is a customer-managed record, not a shared DECOMMISSION tenancy or access-control system.
