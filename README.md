# DECOMMISSION examples

**Turn supported Make and n8n workflows into software you own.**

Inspect a real generated TypeScript Cloudflare Worker, run its tests locally, then check your own blueprint in [DECOMMISSION Studio](https://studio.decommission.dev/?utm_source=github&utm_medium=repository&utm_campaign=examples#assessment).

[![Example tests](https://github.com/decommissiondev/decommission-examples/actions/workflows/test.yml/badge.svg)](https://github.com/decommissiondev/decommission-examples/actions/workflows/test.yml)

[Watch the guided walkthrough](https://decommission.dev/demo) · [Read the technical walkthrough](https://decommission.dev/make-to-cloudflare) · [Download the captioned video](https://github.com/decommissiondev/decommission-examples/releases/tag/v0.1.0)

## Try it in a few minutes

Requires Node.js 22+ and npm. No DECOMMISSION account, Cloudflare account or API credentials are needed for local tests.

```sh
git clone https://github.com/decommissiondev/decommission-examples.git
cd decommission-examples/examples/webhook-routing
npm ci
npm test
```

Tests use synthetic data and mocked HTTP. They do not contact a CRM, deploy a Worker, or incur Cloudflare charges. Installing npm dependencies requires internet access.

## Follow one complete example

| File | What you can inspect |
| --- | --- |
| [Blueprint](examples/webhook-routing/blueprint.json) | Webhook → HTTP lookup → filtered routes |
| [Generated Worker](examples/webhook-routing/worker.ts) | The actual compiler output, not a hand-written stand-in |
| [Replay fixtures](examples/webhook-routing/replay-cases.json) | Active and inactive lookup responses |
| [Signed replay report](examples/webhook-routing/replay-report.json) | Agreement with the restricted reference interpreter on these fixtures |
| [Example guide](examples/webhook-routing/README.md) | Behaviour, tests and provenance limits |
| [Deployment guide](examples/webhook-routing/DEPLOYMENT.md) | Optional deployment to your own account |
| [Readiness checker](examples/webhook-routing/dc-readiness.cjs) | Local configuration checks without reading secrets or contacting services |
| [Handover guide](examples/webhook-routing/HANDOVER.md) | Agency template, operating responsibilities, cutover and rollback |

The HTTP address uses api.example.com, a placeholder. This is a runnable **mocked example**, not a live CRM integration. Review destinations, secrets and real API behaviour before deploying an adapted scenario.

## n8n execution examples

Inspect [three real n8n workflows and their generated Cloudflare Workers](examples/n8n-live): JSON lead handover, a public package lookup and upstream failure handling. They were executed in n8n 2.48.8 and Cloudflare workerd against live public HTTP services. The guide includes a rerunnable comparison and the precise supported scope. **This supported n8n subset is now live in [Studio](https://studio.decommission.dev/#assessment).** Start with the lead intake example or select “Try an n8n sample” in Studio.

## Try your own scenario

1. Read the [compatibility guide](docs/compatibility.md).
2. Remove credentials and personal or confidential data from your Make blueprint or n8n workflow export.
3. Open [Studio](https://studio.decommission.dev/?utm_source=github&utm_medium=repository&utm_campaign=examples#assessment), consent to private assessment and upload the blueprint. Compatibility assessment is free.
4. For supported scenarios, supply representative replay fixtures and review the results before purchase and independent live testing.

Custom source delivery costs **$199 for one scenario** or **$499 for six scenarios submitted over time**. Only a successful delivery uses a bundle place. Repeat downloads and executions do not use places. There is no DECOMMISSION runtime subscription or execution charge; your hosting, third-party APIs and maintenance may cost money.

The cost comparison is optional. Its 3:1 reference is guidance, not a compilation or purchase requirement. You can convert for ownership, control or maintainability regardless of estimated savings. Compatibility, consent, server replay verification and payment protections still apply.

## From assessment to handover

Studio lets you download a compatibility report with recognized modules, known blockers, required secret names and next steps. It excludes the raw blueprint and secret values. Fixing a blocker may reveal additional unsupported behavior.

Delivered scenarios can have agency, client and project labels and an exported handover. Labels stay in the current browser, separately for each signed-in account; they do not sync across devices or create shared team access. Export before clearing browser data.

Newly generated packages include the readiness checker and handover guide shown here. Existing purchased ZIPs remain unchanged. Read the [migration readiness guide](docs/migration-readiness.md) for a practical review sequence.

## What this proves and its limits

The compiler is deterministic and does not use AI to generate code. The example demonstrates a defined supported subset and reproducible local behaviour. Replay uses simulated external services; it does **not** establish Make or n8n production equivalence, latency improvements or guaranteed savings. Source output and tests are inspectable; unsupported semantics are rejected.

This repository contains public example output and documentation. The commercial compiler and hosted Studio source are private. The MIT licence applies to this repository, not to the private compiler or your Studio purchase terms.

## Feedback

Use [Issues](https://github.com/decommissiondev/decommission-examples/issues) for reproducible example problems and [Discussions](https://github.com/decommissiondev/decommission-examples/discussions) for questions. Never post client blueprints, credentials or personal data publicly. See [SECURITY.md](SECURITY.md) for private security reports.

[Website](https://decommission.dev/?utm_source=github&utm_medium=repository&utm_campaign=examples) · [Studio](https://studio.decommission.dev/?utm_source=github&utm_medium=repository&utm_campaign=examples#assessment) · [Compatibility](docs/compatibility.md)

Independent software; not affiliated with or endorsed by Make, n8n or Cloudflare.
