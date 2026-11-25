# Real n8n workflows, standalone Workers

These examples were imported, published and executed in n8n 2.48.8, then exported and compiled into TypeScript. The generated code also ran in Cloudflare workerd and contacted the same live public HTTP services.

**Supported n8n compilation is live in [DECOMMISSION Studio](https://studio.decommission.dev/#assessment), verified on 25 November 2026.** These are real executable workflows with fictional inputs, not client production case studies.

| Example | What it does | What was compared |
| --- | --- | --- |
| [Lead intake](lead-intake-current/workflow.json) | Forwards a JSON webhook body to httpbin's public echo endpoint | JSON payload, method, destination and status |
| [Package release lookup](npm-release-current/workflow.json) | Fetches current n8n package metadata from the npm registry | Complete JSON response and status |
| [Upstream failure](failure-propagation/workflow.json) | Calls an endpoint returning HTTP 503 | Both workflows return 500; generated error is redacted |

Each directory contains the actual generated `worker.ts`, exported `workflow.json`, deployment configuration and fictional test input. Sharing metadata and local workflow identifiers were removed from the exports. No compiler implementation, private keys or client data are included.

## Try an example in Studio

1. Clone this repository or download it using GitHub’s Code menu.
2. Open [Studio](https://studio.decommission.dev/#assessment) and upload `lead-intake-current/workflow.json`. Alternatively, select “Try an n8n sample” to load the built-in workflow and its matching replay fixtures.
3. Review the compatibility result. The assessment is free.
4. For replay verification, use fixtures matching the workflow and inspect the signed result. The `input.json` files here are request bodies for the live comparison below, not complete Studio replay fixtures.

Studio replay simulates external HTTP responses. The real n8n versus Worker execution evidence below is a separate check. A passing replay does not mean that your customer systems were contacted or that every n8n workflow is supported.

Your own supported workflow can be purchased for $199 once, or as part of six scenarios for $499 once. These public example files can be inspected and run directly under the repository licence without buying a conversion. Cloud hosting and external API costs remain your responsibility.

## Run a comparison

Use a separate local n8n **2.48.8** instance. Import one `workflow.json` through n8n, then publish it. The two successful examples use Webhook 2.2 and HTTP Request 4.5; the failure example uses Webhook 2 and HTTP Request 4.2.

Start its generated Worker locally with Wrangler, from that example's directory:

```sh
printf 'WEBHOOK_SECRET=local-example-only\n' > .dev.vars
npx wrangler dev --ip 127.0.0.1 --port 8791
```

Keep the process running. In a second terminal, from `examples/n8n-live`, run (Node.js 22+):

```sh
N8N_WEBHOOK_URL=http://127.0.0.1:5678/webhook/dc-lead-intake-current \
WORKER_URL=http://127.0.0.1:8791/ \
WEBHOOK_SECRET=local-example-only \
node compare-live.mjs lead-intake-current
```

Use the corresponding webhook path and example name for the other cases. n8n may use a different local port. The comparison accepts only localhost URLs to prevent accidental execution against customer systems. It makes real outbound calls to httpbin.org or registry.npmjs.org. Use only the supplied fictional data. Public service outages or a package release between requests can cause a comparison to fail; inspect the failure before repeating it.

The local sample key is not a production secret. Never commit `.dev.vars`. No Cloudflare account is needed for local execution; installation requires internet access. For cloud deployment, use your own account and a new secret, review costs and test separately before changing any production caller.

## Exact supported shape

One POST Webhook returning the last node's first JSON item, connected to one HTTP Request. Static public HTTPS destination; explicit JSON response; redirects disabled. GET lookup or POST forwarding the whole `$json.body` object. Generated entrypoint is `/` and requires `x-decommission-key`, so the caller URL and authentication change during migration.

No credentials, general expressions, branches, schedules, polling, custom error handling, retries, persistence, binary input or multiple input items are supported here. Runtime headers differ between n8n and Workers. No n8n execution engine or DECOMMISSION service is called by the generated code.

## Evidence

[Verification summary](verification-summary.json) records 17 passing live cases across this narrow contract, including arrays, null, boolean, number, string and error responses. It is a redacted historical record, not a claim of universal n8n compatibility, load testing, customer cutover or performance improvement. File hashes identify the published examples; they are not issuer signatures. The rerunnable comparison checks the three examples above. No public network tests run automatically in repository CI.

The existing [Make example](../webhook-routing) remains separate. These workflows use n8n only as the source and validation runtime. This project is independent of n8n, Cloudflare and the public test services.
