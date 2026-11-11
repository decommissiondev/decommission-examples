# From Make blueprint to customer handover

1. Get permission to assess the blueprint and remove credentials and confidential data. Keep real client blueprints out of this public repository.
2. Run the free [Studio assessment](https://studio.decommission.dev/#assessment). Download the report. Review known blockers and required secret names; resolving a blocker can reveal another.
3. Prepare representative synthetic replay fixtures and inspect the results. Replay compares supported behavior with a restricted reference interpreter using mocks, not a live Make run.
4. Decide whether ownership, operating control or avoidable costs justify conversion. The cost calculator is optional. One supported scenario costs $199 once; six cost $499 once, delivered over time. Only successful delivery uses a bundle place.
5. Preserve the original artifact and verify issuer identity independently. Review source, permissions, destinations and tests before configuring real credentials in your own Cloudflare environment.
6. Run the local readiness checker. It checks Node, required files, account consistency and local Wrangler installation, without reading secrets or contacting services. It does not verify remote credentials, bindings or live correctness.
7. Test real integrations in a separate customer environment with approval. Agree on expected side effects, failure handling and operating responsibilities before cutover. Avoid simultaneous production writes from both workflows.
8. Complete the [handover template](../examples/webhook-routing/HANDOVER.md). Record acceptance evidence and rollback ownership. Restoring old code does not undo external writes.

Studio's client/project labels are browser-local, account-scoped convenience records, not shared tenancy or a synchronized agency dashboard. Export the handover before clearing browser data. Agency branding does not change original DECOMMISSION provenance. Newly generated packages include readiness files; old purchased ZIPs remain immutable.

Cloudflare hosting, external APIs and maintenance remain the customer's responsibility. No DECOMMISSION runtime subscription or execution charge is introduced.
