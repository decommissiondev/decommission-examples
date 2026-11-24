import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const names=['lead-intake-current','npm-release-current','failure-propagation'];
const name=process.argv[2];if(!names.includes(name))throw Error('Choose: '+names.join(', '));
const source=process.env.N8N_WEBHOOK_URL,target=process.env.WORKER_URL,key=process.env.WEBHOOK_SECRET;
if(!source||!target||!key)throw Error('Set N8N_WEBHOOK_URL, WORKER_URL and WEBHOOK_SECRET');
for(const value of [source,target]){const url=new URL(value);if(!['127.0.0.1','localhost','[::1]'].includes(url.hostname))throw Error('This comparison only accepts local test runtimes');}
const input=JSON.parse(readFileSync(new URL(`./${name}/input.json`,import.meta.url),'utf8'));
async function run(url,secret){const response=await fetch(url,{method:'POST',headers:{'content-type':'application/json',...(secret?{'x-decommission-key':secret}:{})},body:JSON.stringify(input),signal:AbortSignal.timeout(45000)});return {status:response.status,body:await response.json()};}
const native=await run(source),worker=await run(target,key);
assert.equal(native.status,name==='failure-propagation'?500:200);assert.equal(worker.status,native.status);
if(name==='lead-intake-current'){for(const result of [native,worker]){assert.deepEqual(result.body.json,input);assert.equal(result.body.method,'POST');assert.equal(result.body.url,'https://httpbin.org/anything');}}
else if(name==='npm-release-current'){assert.equal(native.body.name,'n8n');assert.deepEqual(worker.body,native.body);}
else assert.deepEqual(worker.body,{error:'Workflow execution failed'});
console.log(JSON.stringify({case:name,passed:true,recordedAt:new Date().toISOString(),comparison:name==='lead-intake-current'?'Forwarded JSON, method, URL and status; runtime headers/IP excluded':name==='failure-propagation'?'Error status; generated error redacted':'Full JSON and status'}));
